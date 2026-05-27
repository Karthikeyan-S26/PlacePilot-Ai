import { prisma } from '../../config/db.js';

export class StreakService {
  /**
   * Fetches the streak data for a specific student.
   */
  static async getStreak(userId: string) {
    const streak = await prisma.streak.findUnique({
      where: { userId },
    });

    if (!streak) {
      // Lazy initialize if not present
      return prisma.streak.create({
        data: {
          userId,
          currentCount: 0,
          longestStreak: 0,
          freezesRemaining: 3,
          lastActiveAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
        },
      });
    }

    return streak;
  }

  /**
   * Records a manual check-in activity for the day.
   */
  static async checkIn(userId: string) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const streak = await this.getStreak(userId);
    const lastActive = new Date(streak.lastActiveAt);
    lastActive.setHours(0, 0, 0, 0);

    const timeDiff = today.getTime() - lastActive.getTime();
    const dayDiff = Math.floor(timeDiff / (1000 * 60 * 60 * 24));

    let newCount = streak.currentCount;
    let newLongest = streak.longestStreak;
    let message = '';

    if (dayDiff === 0 && streak.currentCount > 0) {
      // Already checked in today
      message = 'Already checked in for today!';
    } else if (dayDiff === 1) {
      // Consecutive check-in!
      newCount += 1;
      if (newCount > newLongest) newLongest = newCount;
      message = 'Streak continued! Keep it up!';
    } else {
      // Reset streak because consecutive day was missed
      newCount = 1;
      message = 'Streak restarted! Consistency is key.';
    }

    return prisma.$transaction(async (tx) => {
      // Record daily check-in history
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

      // Award small daily check-in XP
      if (dayDiff !== 0 || streak.currentCount === 0) {
        await tx.xPHistory.create({
          data: {
            userId,
            amount: 10,
            activityType: 'DAILY_CHECKIN',
          },
        });
      }

      const updatedStreak = await tx.streak.update({
        where: { userId },
        data: {
          currentCount: newCount,
          longestStreak: newLongest,
          lastActiveAt: new Date(),
        },
      });

      return {
        streak: updatedStreak,
        message,
        xpAwarded: dayDiff !== 0 || streak.currentCount === 0 ? 10 : 0,
      };
    });
  }

  /**
   * Spends 1 streak freeze to prevent a streak reset.
   * Rewrites lastActiveAt to be exactly "yesterday" so the user has another 24h to check in.
   */
  static async useFreeze(userId: string) {
    const streak = await this.getStreak(userId);

    if (streak.freezesRemaining <= 0) {
      throw { statusCode: 400, message: 'You have no streak freezes remaining!' };
    }

    // Rewrite lastActiveAt to yesterday
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    const updatedStreak = await prisma.streak.update({
      where: { userId },
      data: {
        freezesRemaining: streak.freezesRemaining - 1,
        lastActiveAt: yesterday, // saves the streak!
      },
    });

    return {
      streak: updatedStreak,
      message: 'Streak freeze activated! Your active streak has been safeguarded for 24 hours.',
    };
  }
}
