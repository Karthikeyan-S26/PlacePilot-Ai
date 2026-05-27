import { Router } from 'express';
import { RecruiterController } from './recruiter.controller.js';
import { recruiterAuthGuard } from '../../middleware/recruiterAuth.js';

const router = Router();

// Public routes
router.post('/register', RecruiterController.register);
router.post('/login', RecruiterController.login);

// Protected routes (Only authorized recruiters)
router.get('/dashboard/stats', recruiterAuthGuard as any, RecruiterController.getDashboardStats as any);
router.get('/candidates', recruiterAuthGuard as any, RecruiterController.getCandidates as any);
router.get('/candidates/:studentId', recruiterAuthGuard as any, RecruiterController.getStudentDetail as any);
router.post('/shortlist/:studentId', recruiterAuthGuard as any, RecruiterController.shortlistCandidate as any);
router.delete('/shortlist/:studentId', recruiterAuthGuard as any, RecruiterController.removeShortlist as any);
router.get('/shortlist', recruiterAuthGuard as any, RecruiterController.getShortlists as any);
router.post('/shortlist/:studentId/note', recruiterAuthGuard as any, RecruiterController.addShortlistNote as any);
router.post('/contact/:studentId', recruiterAuthGuard as any, RecruiterController.requestContact as any);
router.get('/requests', recruiterAuthGuard as any, RecruiterController.getContactRequests as any);
router.get('/analytics', recruiterAuthGuard as any, RecruiterController.getAnalytics as any);
router.get('/preferences', recruiterAuthGuard as any, RecruiterController.getPreferences as any);
router.patch('/preferences', recruiterAuthGuard as any, RecruiterController.updatePreferences as any);

export default router;
