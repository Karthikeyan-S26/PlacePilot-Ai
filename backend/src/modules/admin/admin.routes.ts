import { Router } from 'express';
import { AdminController } from './admin.controller.js';
import { adminAuthGuard } from '../../middleware/adminAuth.js';

const router = Router();

// Public routes
router.post('/login', AdminController.login);

// Protected routes (Only authorized placement admins)
router.get('/dashboard/stats', adminAuthGuard as any, AdminController.getDashboardStats as any);
router.get('/students', adminAuthGuard as any, AdminController.getStudentsList as any);
router.get('/students/:id', adminAuthGuard as any, AdminController.getStudentDetail as any);
router.post('/students/:id/nudge', adminAuthGuard as any, AdminController.sendNudge as any);
router.post('/students/:id/note', adminAuthGuard as any, AdminController.addAdminNote as any);
router.patch('/students/:id/status', adminAuthGuard as any, AdminController.updateStudentStatus as any);
router.get('/export/students', adminAuthGuard as any, AdminController.exportStudentsCSV as any);

// Recruiter portal approvals routes
router.get('/recruiters', adminAuthGuard as any, AdminController.getRecruitersList as any);
router.patch('/recruiters/:id/status', adminAuthGuard as any, AdminController.updateRecruiterStatus as any);

export default router;
