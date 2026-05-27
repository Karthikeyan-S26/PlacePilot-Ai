import { prisma } from '../../config/db.js';
import { generateRoadmapFromAI } from '../../utils/gemini.js';
import { ProgressStatus, StudentNodeProgress } from '@prisma/client';

export class RoadmapService {
  /**
   * Generates a company-specific and role-specific roadmap for a student.
   * If it already exists in the database, returns the existing one.
   */
  static async generate(userId: string, company: string, role: string) {
    if (!userId || !company || !role) {
      throw { statusCode: 400, message: 'studentId (userId), company, and role are required parameters.' };
    }

    // Check if the user exists
    const userExists = await prisma.user.findUnique({ where: { id: userId } });
    if (!userExists) {
      throw { statusCode: 404, message: 'Student user not found' };
    }

    // Check for an existing identical roadmap to prevent duplicate AI generations and data loss
    const existingRoadmap = await prisma.roadmap.findFirst({
      where: {
        userId,
        company: { equals: company, mode: 'insensitive' },
        role: { equals: role, mode: 'insensitive' },
      },
      include: {
        nodes: {
          orderBy: { orderIndex: 'asc' },
          include: {
            progress: {
              where: { userId },
            },
          },
        },
      },
    });

    if (existingRoadmap) {
      return existingRoadmap;
    }

    // 1. Call Gemini to create roadmap structure
    const rawAiRoadmap = await generateRoadmapFromAI(company, role);

    // 2. Perform a transactional creation in database
    const createdRoadmap = await prisma.$transaction(async (tx) => {
      const roadmap = await tx.roadmap.create({
        data: {
          userId,
          company: rawAiRoadmap.company,
          role: rawAiRoadmap.role,
          progress: 0.0,
        },
      });

      // Insert all nodes and initialize their progress
      for (const node of rawAiRoadmap.nodes) {
        const createdNode = await tx.roadmapNode.create({
          data: {
            roadmapId: roadmap.id,
            title: node.title,
            category: node.category,
            difficulty: node.difficulty,
            description: node.description,
            orderIndex: node.orderIndex,
            isLocked: node.isLocked,
          },
        });

        // Initialize progress for this user
        // OrderIndex 1 is active (IN_PROGRESS), others are LOCKED
        const initialStatus = node.orderIndex === 1 ? ProgressStatus.IN_PROGRESS : ProgressStatus.LOCKED;
        await tx.studentNodeProgress.create({
          data: {
            userId,
            nodeId: createdNode.id,
            status: initialStatus,
            score: null,
          },
        });
      }

      return roadmap;
    });

    // Fetch the fresh populated roadmap
    return prisma.roadmap.findUnique({
      where: { id: createdRoadmap.id },
      include: {
        nodes: {
          orderBy: { orderIndex: 'asc' },
          include: {
            progress: {
              where: { userId },
            },
          },
        },
      },
    });
  }

  /**
   * Retrieves active roadmaps for a given student.
   */
  static async getByStudent(userId: string) {
    return prisma.roadmap.findMany({
      where: { userId },
      include: {
        nodes: {
          orderBy: { orderIndex: 'asc' },
          include: {
            progress: {
              where: { userId },
            },
          },
        },
      },
    });
  }

  /**
   * Unlocks the next sequential node in a roadmap.
   * This is triggered when the student successfully passes a node's assessment.
   */
  static async unlockNextNode(userId: string, currentNodeId: string) {
    // 1. Fetch current node details
    const currentNode = await prisma.roadmapNode.findUnique({
      where: { id: currentNodeId },
      include: { roadmap: true },
    });

    if (!currentNode) {
      throw { statusCode: 404, message: 'Current roadmap node not found' };
    }

    const currentOrderIndex = currentNode.orderIndex;
    const roadmapId = currentNode.roadmapId;

    // 2. Fetch the next node in order sequence for this roadmap
    const nextNode = await prisma.roadmapNode.findFirst({
      where: {
        roadmapId,
        orderIndex: currentOrderIndex + 1,
      },
    });

    if (!nextNode) {
      // Current node was the final node in the roadmap! 
      // Update overall roadmap progress to 100%
      await prisma.roadmap.update({
        where: { id: roadmapId },
        data: { progress: 100.0 },
      });
      return { completedRoadmap: true, nextNodeUnlocked: false };
    }

    // 3. Unlock the next node and update StudentNodeProgress in a transaction
    await prisma.$transaction([
      prisma.roadmapNode.update({
        where: { id: nextNode.id },
        data: { isLocked: false },
      }),
      prisma.studentNodeProgress.update({
        where: {
          userId_nodeId: {
            userId,
            nodeId: nextNode.id,
          },
        },
        data: {
          status: ProgressStatus.IN_PROGRESS,
        },
      }),
    ]);

    // Recalculate and update the overall roadmap progress percentage
    const allNodes = await prisma.roadmapNode.findMany({
      where: { roadmapId },
      include: {
        progress: {
          where: { userId },
        },
      },
    });

    const completedCount = allNodes.filter(
      (node) => node.progress[0]?.status === ProgressStatus.COMPLETED
    ).length;
    const progressPercent = (completedCount / allNodes.length) * 100;

    await prisma.roadmap.update({
      where: { id: roadmapId },
      data: { progress: progressPercent },
    });

    return { completedRoadmap: false, nextNodeUnlocked: true, nextNodeId: nextNode.id };
  }
}
