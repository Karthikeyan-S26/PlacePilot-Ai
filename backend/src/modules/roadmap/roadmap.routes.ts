import { Router } from 'express';
import { RoadmapController } from './roadmap.controller.js';
import { authenticate } from '../../middleware/auth.js';

const router = Router();

// Apply auth middleware to all roadmap operations
router.use(authenticate as any);

router.post('/generate', RoadmapController.generate as any);
router.get('/:studentId', RoadmapController.getByStudent as any);
router.patch('/unlock/:nodeId', RoadmapController.unlockNode as any);

export default router;
