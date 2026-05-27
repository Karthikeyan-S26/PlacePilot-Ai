import { Response, NextFunction } from 'express';
import { NotificationsService } from './notifications.service.js';
import { sendSuccess } from '../../utils/response.js';
import { AuthenticatedRequest } from '../../middleware/auth.js';

export class NotificationsController {
  static async getNotifications(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) {
        throw { statusCode: 401, message: 'Unauthorized' };
      }
      const list = await NotificationsService.getNotifications(req.user.userId);
      return sendSuccess(res, list, 'Notifications fetched successfully');
    } catch (error) {
      return next(error);
    }
  }

  static async markAsRead(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      if (!req.user) {
        throw { statusCode: 401, message: 'Unauthorized' };
      }
      const updated = await NotificationsService.markAsRead(req.user.userId, id);
      return sendSuccess(res, updated, 'Notification marked as read');
    } catch (error) {
      return next(error);
    }
  }
}
