import { prisma } from '../../config/db.js';
import { generateAssessmentQuestionsFromAI } from '../../utils/gemini.js';
import { ProgressStatus } from '@prisma/client';
import { RoadmapService } from '../roadmap/roadmap.service.js';

export interface AnswerSubmission {
  questionId: string;
  selectedOption: string;
}

export interface ProctoringFlagInput {
  type: string; // TAB_SWITCH, MULTI_FACE, NO_FACE, COPY_PASTE
  timestamp: string;
}

export class AssessmentService {
  /**
   * Retrieves an assessment for a specific roadmap node.
   * If it doesn't exist, dynamically generates it using Gemini API and persists it!
   */
  static async getByNode(userId: string, nodeId: string) {
    // Check if node exists
    const node = await prisma.roadmapNode.findUnique({
      where: { id: nodeId },
    });

    if (!node) {
      throw { statusCode: 404, message: 'Roadmap node not found' };
    }

    // Attempt to locate an existing assessment
    let assessment = await prisma.assessment.findUnique({
      where: { nodeId },
    });

    // If it doesn't exist, dynamically generate and store it!
    if (!assessment) {
      console.log(`[Assessment Service] Generating dynamic questions for node: ${node.title}`);
      const aiQuestions = await generateAssessmentQuestionsFromAI(
        node.title,
        node.category,
        node.difficulty
      );

      assessment = await prisma.assessment.create({
        data: {
          nodeId,
          title: `Assessment: ${node.title}`,
          duration: 10, // 10 minutes default
          totalMarks: 100,
          passMark: 60,
          questions: aiQuestions as any,
        },
      });
    }

    // Safely parse questions JSON, shuffle options, and hide correct answers
    const questionsList = JSON.parse(JSON.stringify(assessment.questions));
    const cleanQuestions = questionsList.map((q: any) => {
      // Create a copied options array and shuffle it
      const optionsCopy = [...q.options];
      for (let i = optionsCopy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [optionsCopy[i], optionsCopy[j]] = [optionsCopy[j], optionsCopy[i]];
      }

      return {
        id: q.id,
        question: q.question,
        options: optionsCopy,
      };
    });

    return {
      assessmentId: assessment.id,
      nodeId: assessment.nodeId,
      title: assessment.title,
      duration: assessment.duration,
      totalMarks: assessment.totalMarks,
      questions: cleanQuestions,
    };
  }

  /**
   * Evaluates a submitted assessment, calculates the credibility score, 
   * updates the student's progress, awards XP, and increments their streak.
   */
  static async submit(
    userId: string,
    assessmentId: string,
    answers: AnswerSubmission[],
    flags: ProctoringFlagInput[]
  ) {
    const assessment = await prisma.assessment.findUnique({
      where: { id: assessmentId },
      include: { node: true },
    });

    if (!assessment) {
      throw { statusCode: 404, message: 'Assessment not found' };
    }

    const dbQuestions = JSON.parse(JSON.stringify(assessment.questions)) as any[];
    let correctCount = 0;

    // 1. Grade the assessment
    const gradedQuestionsFeedback = dbQuestions.map((q) => {
      const userSubmission = answers.find((ans) => ans.questionId === q.id);
      const isCorrect = userSubmission
        ? userSubmission.selectedOption === q.correctAnswer
        : false;

      if (isCorrect) correctCount++;

      return {
        questionId: q.id,
        question: q.question,
        selectedOption: userSubmission?.selectedOption || null,
        correctAnswer: q.correctAnswer,
        isCorrect,
      };
    });

    const score = (correctCount / dbQuestions.length) * 100;
    const passed = score >= assessment.passMark;

    // 2. Compute credibility score based on anti-cheat proctoring flags
    let credibilityScore = 100.0;
    const flagDeductions: Record<string, number> = {
      TAB_SWITCH: 15.0,
      MULTI_FACE: 25.0,
      NO_FACE: 10.0,
      COPY_PASTE: 20.0,
    };

    flags.forEach((flag) => {
      const deduction = flagDeductions[flag.type.toUpperCase()] || 10.0;
      credibilityScore -= deduction;
    });

    if (credibilityScore < 0.0) credibilityScore = 0.0;

    // 3. Save attempt and flags inside a Prisma transaction
    const result = await prisma.$transaction(async (tx) => {
      const attempt = await tx.assessmentAttempt.create({
        data: {
          userId,
          assessmentId,
          score,
          credibilityScore,
          passed,
          answersSubmitted: answers as any,
        },
      });

      // Save proctoring flags to database
      if (flags.length > 0) {
        await tx.proctoringFlag.createMany({
          data: flags.map((f) => ({
            attemptId: attempt.id,
            type: f.type,
            timestamp: new Date(f.timestamp),
          })),
        });
      }

      let xpEarned = 0;
      let nextNodeUnlockedDetails = null;

      if (passed) {
        // Update user node progress to COMPLETED
        await tx.studentNodeProgress.update({
          where: {
            userId_nodeId: {
              userId,
              nodeId: assessment.nodeId,
            },
          },
          data: {
            status: ProgressStatus.COMPLETED,
            score,
          },
        });

        // Unlock next node
        nextNodeUnlockedDetails = await RoadmapService.unlockNextNode(userId, assessment.nodeId);

        // Award XP logic
        xpEarned = 100; // Base completion XP
        if (score >= 90.0) xpEarned += 50; // Performance bonus
        if (credibilityScore >= 95.0) xpEarned += 30; // Anti-cheat credibility bonus

        await tx.xPHistory.create({
          data: {
            userId,
            amount: xpEarned,
            activityType: `ASSESSMENT_${assessment.node.category}`,
          },
        });

        // Trigger Streak logic within transaction safely
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const streakRecord = await tx.streak.findUnique({
          where: { userId },
        });

        if (streakRecord) {
          const lastActive = new Date(streakRecord.lastActiveAt);
          lastActive.setHours(0, 0, 0, 0);

          const timeDiff = today.getTime() - lastActive.getTime();
          const dayDiff = Math.floor(timeDiff / (1000 * 60 * 60 * 24));

          let newCount = streakRecord.currentCount;
          let newLongest = streakRecord.longestStreak;

          if (dayDiff === 1) {
            // Consecutive day! Increment streak
            newCount += 1;
            if (newCount > newLongest) newLongest = newCount;
          } else if (dayDiff > 1) {
            // Streak broken! Reset to 1
            newCount = 1;
          } else if (streakRecord.currentCount === 0) {
            // First time checkin
            newCount = 1;
          }

          // Record streak activity history
          await tx.streakHistory.upsert({
            where: {
              userId_date: {
                userId,
                date: today,
              },
            },
            create: { userId, date: today },
            update: {},
          });

          await tx.streak.update({
            where: { userId },
            data: {
              currentCount: newCount,
              longestStreak: newLongest,
              lastActiveAt: new Date(),
            },
          });
        }
      }

      return {
        attemptId: attempt.id,
        score,
        credibilityScore,
        passed,
        xpEarned,
        nextNodeUnlockedDetails,
      };
    });

    return {
      ...result,
      questionsFeedback: gradedQuestionsFeedback,
    };
  }
}
