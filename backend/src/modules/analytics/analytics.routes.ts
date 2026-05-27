import { Router } from 'express';
import { AnalyticsController } from './analytics.controller.js';
import { authenticate } from '../../middleware/auth.js';

const router = Router();

// Secure all intelligence and dashboard metrics
router.use(authenticate as any);

router.get('/:studentId', AnalyticsController.getStudentAnalytics as any);

export default router;
