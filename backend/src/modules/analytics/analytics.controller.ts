import { Response, NextFunction } from 'express';
import { AnalyticsService } from './analytics.service.js';
import { sendSuccess } from '../../utils/response.js';
import { AuthenticatedRequest } from '../../middleware/auth.js';

export class AnalyticsController {
  static async getStudentAnalytics(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const userId = req.params.studentId || req.user?.userId;

      if (!userId) {
        throw { statusCode: 400, message: 'studentId parameter or auth session context is required' };
      }

      const analytics = await AnalyticsService.getStudentAnalytics(userId);
      return sendSuccess(res, analytics, 'Student preparation analytics generated successfully');
    } catch (error) {
      return next(error);
    }
  }
}
