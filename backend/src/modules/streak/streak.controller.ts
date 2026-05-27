import { Response, NextFunction } from 'express';
import { StreakService } from './streak.service.js';
import { sendSuccess } from '../../utils/response.js';
import { AuthenticatedRequest } from '../../middleware/auth.js';

export class StreakController {
  static async getStreak(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const userId = req.params.studentId || req.user?.userId;

      if (!userId) {
        throw { statusCode: 400, message: 'studentId param or auth session is required.' };
      }

      const streak = await StreakService.getStreak(userId);
      return sendSuccess(res, streak, 'Streak data retrieved successfully');
    } catch (error) {
      return next(error);
    }
  }

  static async checkIn(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const userId = req.user?.userId;

      if (!userId) {
        throw { statusCode: 401, message: 'Authentication required' };
      }

      const result = await StreakService.checkIn(userId);
      return sendSuccess(res, result, 'Daily check-in logged successfully');
    } catch (error) {
      return next(error);
    }
  }

  static async useFreeze(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const userId = req.user?.userId;

      if (!userId) {
        throw { statusCode: 401, message: 'Authentication required' };
      }

      const result = await StreakService.useFreeze(userId);
      return sendSuccess(res, result, 'Streak freeze used successfully');
    } catch (error) {
      return next(error);
    }
  }
}
