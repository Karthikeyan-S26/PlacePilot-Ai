import { Router } from 'express';
import { NotificationsController } from './notifications.controller.js';
import { authenticate } from '../../middleware/auth.js';

const router = Router();

router.get('/', authenticate as any, NotificationsController.getNotifications as any);
router.patch('/:id/read', authenticate as any, NotificationsController.markAsRead as any);

export default router;
