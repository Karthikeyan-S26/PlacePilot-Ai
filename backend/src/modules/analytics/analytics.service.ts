import { prisma } from '../../config/db.js';
import { ProgressStatus, NodeCategory } from '@prisma/client';

export class AnalyticsService {
  /**
   * Generates calculated placement readiness analytics for a student.
   */
  static async getStudentAnalytics(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        profile: true,
        streak: true,
      },
    });

    if (!user) {
      throw { statusCode: 404, message: 'User not found' };
    }

    // 1. Calculate XP Total
    const xpAggregate = await prisma.xPHistory.aggregate({
      where: { userId },
      _sum: { amount: true },
    });
    const xpTotal = xpAggregate._sum.amount || 0;

    // 2. Fetch assessment attempts to calculate grading & credibility
    const attempts = await prisma.assessmentAttempt.findMany({
      where: { userId },
      include: {
        assessment: {
          include: { node: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    // 3. Fetch node progress
    const nodeProgresses = await prisma.studentNodeProgress.findMany({
      where: { userId },
      include: { node: true },
    });

    // --- METRIC 1: Placement Readiness Score (0-100) ---
    // Weighted formula:
    // - 45% average assessment score
    // - 35% nodes completion percentage (mastery)
    // - 10% consistency (active streak, capped at 15 days)
    // - 10% anti-cheat integrity (average credibility score)
    let placementReadinessScore = 15; // default base starting score

    if (attempts.length > 0 || nodeProgresses.length > 0) {
      const avgAssessmentScore = attempts.length > 0
        ? attempts.reduce((acc, curr) => acc + curr.score, 0) / attempts.length
        : 0;

      const completedNodes = nodeProgresses.filter(p => p.status === ProgressStatus.COMPLETED).length;
      const completionRate = nodeProgresses.length > 0
        ? (completedNodes / nodeProgresses.length) * 100
        : 0;

      const currentStreak = user.streak?.currentCount || 0;
      const streakConsistency = Math.min((currentStreak / 15) * 100, 100);

      const avgCredibility = attempts.length > 0
        ? attempts.reduce((acc, curr) => acc + curr.credibilityScore, 0) / attempts.length
        : 100;

      placementReadinessScore = Math.round(
        (avgAssessmentScore * 0.45) +
        (completionRate * 0.35) +
        (streakConsistency * 0.10) +
        (avgCredibility * 0.10)
      );

      // Clamp score between 0 and 100
      placementReadinessScore = Math.max(0, Math.min(100, placementReadinessScore));
    }

    // --- METRIC 2: Topic-wise Weak Area Heatmap ---
    // Calculate average scores and pass rates grouped by NodeCategory
    const categoryStats: Record<string, { totalScore: number; count: number; category: string }> = {};
    
    // Initialize stats with all Node Categories
    Object.values(NodeCategory).forEach((cat) => {
      categoryStats[cat] = { totalScore: 0, count: 0, category: cat };
    });

    attempts.forEach((attempt) => {
      const cat = attempt.assessment.node.category;
      if (categoryStats[cat]) {
        categoryStats[cat].totalScore += attempt.score;
        categoryStats[cat].count += 1;
      }
    });

    const weakAreaHeatmap = Object.values(categoryStats).map((stat) => {
      const avgScore = stat.count > 0 ? Math.round(stat.totalScore / stat.count) : null;
      return {
        category: stat.category,
        averageScore: avgScore,
        status: avgScore === null 
          ? 'UNATTEMPTED' 
          : avgScore >= 75 
            ? 'STRONG' 
            : avgScore >= 60 
              ? 'AVERAGE' 
              : 'WEAK',
      };
    });

    // --- METRIC 3: Companies Ready (Eligibility Prediction) ---
    // Fetch all active roadmaps
    const roadmaps = await prisma.roadmap.findMany({
      where: { userId },
      include: {
        nodes: {
          include: {
            progress: {
              where: { userId },
            },
          },
        },
      },
    });

    const companiesReady = roadmaps.map((roadmap) => {
      const nodes = roadmap.nodes;
      const completedCount = nodes.filter(n => n.progress[0]?.status === ProgressStatus.COMPLETED).length;
      const completionRate = nodes.length > 0 ? (completedCount / nodes.length) * 100 : 0;
      
      const roadmapAttempts = attempts.filter(att => att.assessment.node.roadmapId === roadmap.id);
      const avgScore = roadmapAttempts.length > 0 
        ? roadmapAttempts.reduce((acc, curr) => acc + curr.score, 0) / roadmapAttempts.length 
        : 0;

      // Predict selection probability: weighted combination of roadmap progress and mock scores
      const selectionProbability = Math.round((completionRate * 0.6) + (avgScore * 0.4));

      return {
        company: roadmap.company,
        role: roadmap.role,
        completionPercentage: Math.round(completionRate),
        selectionProbability,
        isEligible: completionRate >= 80 && avgScore >= 70, // threshold criteria
      };
    });

    // --- METRIC 4: Recent Activity Feed ---
    const recentActivity: any[] = [];

    // Capture the latest 4 assessment attempts
    attempts.slice(0, 4).forEach((att) => {
      recentActivity.push({
        type: 'ASSESSMENT',
        title: `Attempted ${att.assessment.title}`,
        score: att.score,
        passed: att.passed,
        timestamp: att.createdAt,
      });
    });

    // Capture the latest 4 XP awards
    const recentXP = await prisma.xPHistory.findMany({
      where: { userId },
      orderBy: { timestamp: 'desc' },
      take: 4,
    });

    recentXP.forEach((xp) => {
      recentActivity.push({
        type: 'XP_GAIN',
        title: `Earned ${xp.amount} XP from ${xp.activityType.replace('_', ' ')}`,
        amount: xp.amount,
        timestamp: xp.timestamp,
      });
    });

    // Sort recent combined activity chronologically (descending)
    recentActivity.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

    return {
      placementReadinessScore,
      xpTotal,
      weakAreaHeatmap,
      companiesReady,
      streakData: user.streak ? {
        currentStreak: user.streak.currentCount,
        longestStreak: user.streak.longestStreak,
        freezesRemaining: user.streak.freezesRemaining,
        lastActiveAt: user.streak.lastActiveAt,
      } : null,
      recentActivity: recentActivity.slice(0, 5), // return top 5
    };
  }
}
