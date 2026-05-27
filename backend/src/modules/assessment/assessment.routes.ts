import { Router } from 'express';
import { AssessmentController } from './assessment.controller.js';
import { authenticate } from '../../middleware/auth.js';

const router = Router();

// Secure all assessment attempts and metrics
router.use(authenticate as any);

router.get('/:nodeId', AssessmentController.getByNode as any);
router.post('/submit', AssessmentController.submit as any);

export default router;
