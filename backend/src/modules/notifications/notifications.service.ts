import { prisma } from '../../config/db.js';

export class NotificationsService {
  static async getNotifications(userId: string) {
    return prisma.notification.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  static async markAsRead(userId: string, notificationId: string) {
    const notification = await prisma.notification.findUnique({
      where: { id: notificationId },
    });

    if (!notification || notification.userId !== userId) {
      throw { statusCode: 404, message: 'Notification not found or unauthorized' };
    }

    return prisma.notification.update({
      where: { id: notificationId },
      data: { read: true },
    });
  }
}
