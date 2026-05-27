import { Router } from 'express';
import { StreakController } from './streak.controller.js';
import { authenticate } from '../../middleware/auth.js';

const router = Router();

// Secure all gamification and streak operations
router.use(authenticate as any);

router.get('/:studentId', StreakController.getStreak as any);
router.post('/checkin', StreakController.checkIn as any);
router.post('/freeze', StreakController.useFreeze as any);

export default router;
