import { Request, Response, NextFunction } from 'express';
import { AdminService } from './admin.service.js';
import { sendSuccess } from '../../utils/response.js';
import { AuthenticatedAdminRequest } from '../../middleware/adminAuth.js';

export class AdminController {
  static async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        throw { statusCode: 400, message: 'Email and password are required' };
      }

      const result = await AdminService.login(email, password);
      return sendSuccess(res, result, 'Admin authenticated successfully');
    } catch (error) {
      return next(error);
    }
  }

  static async getDashboardStats(req: AuthenticatedAdminRequest, res: Response, next: NextFunction) {
    try {
      const stats = await AdminService.getDashboardStats();
      return sendSuccess(res, stats, 'Admin dashboard statistics retrieved');
    } catch (error) {
      return next(error);
    }
  }

  static async getStudentsList(req: AuthenticatedAdminRequest, res: Response, next: NextFunction) {
    try {
      const { search, company, scoreMin, scoreMax, status, year, sortBy, sortOrder, page, limit } = req.query;
      
      const result = await AdminService.getStudentsList({
        search: search as string,
        company: company as string,
        scoreMin: scoreMin ? Number(scoreMin) : undefined,
        scoreMax: scoreMax ? Number(scoreMax) : undefined,
        status: status as string,
        year: year ? Number(year) : undefined,
        sortBy: sortBy as any,
        sortOrder: sortOrder as any,
        page: page ? Number(page) : undefined,
        limit: limit ? Number(limit) : undefined,
      });

      return sendSuccess(res, result, 'Student preparation records retrieved successfully');
    } catch (error) {
      return next(error);
    }
  }

  static async getStudentDetail(req: AuthenticatedAdminRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      if (!id) {
        throw { statusCode: 400, message: 'Student ID is required' };
      }

      const detail = await AdminService.getStudentDetail(id);
      return sendSuccess(res, detail, 'Student details retrieved successfully');
    } catch (error) {
      return next(error);
    }
  }

  static async sendNudge(req: AuthenticatedAdminRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const { title, message } = req.body;

      if (!id || !title || !message) {
        throw { statusCode: 400, message: 'Student ID, nudge title, and message are required' };
      }

      const nudge = await AdminService.sendNudge(id, title, message);
      return sendSuccess(res, nudge, 'In-app student nudge sent successfully');
    } catch (error) {
      return next(error);
    }
  }

  static async addAdminNote(req: AuthenticatedAdminRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params; // student ID
      const { note } = req.body;

      if (!req.admin) {
        throw { statusCode: 401, message: 'Unauthorized admin credentials' };
      }
      if (!id || !note) {
        throw { statusCode: 400, message: 'Student ID and note body are required' };
      }

      const newNote = await AdminService.addAdminNote(req.admin.adminId, id, note);
      return sendSuccess(res, newNote, 'Admin counselor note logged successfully', 201);
    } catch (error) {
      return next(error);
    }
  }

  static async updateStudentStatus(req: AuthenticatedAdminRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params; // student ID
      const { status } = req.body;

      if (!req.admin) {
        throw { statusCode: 401, message: 'Unauthorized admin credentials' };
      }
      if (!id || !status) {
        throw { statusCode: 400, message: 'Student ID and target status are required' };
      }

      const updated = await AdminService.updateStudentStatus(id, status, req.admin.name);
      return sendSuccess(res, updated, 'Student status modified successfully');
    } catch (error) {
      return next(error);
    }
  }

  static async exportStudentsCSV(req: AuthenticatedAdminRequest, res: Response, next: NextFunction) {
    try {
      const csvContent = await AdminService.getStudentsExport();
      
      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename=PlacePilot_Students_Report.csv');
      return res.status(200).send(csvContent);
    } catch (error) {
      return next(error);
    }
  }

  static async getRecruitersList(req: AuthenticatedAdminRequest, res: Response, next: NextFunction) {
    try {
      const recruiters = await AdminService.getRecruitersList();
      return sendSuccess(res, recruiters, 'Recruiter applications retrieved successfully');
    } catch (error) {
      return next(error);
    }
  }

  static async updateRecruiterStatus(req: AuthenticatedAdminRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const { status } = req.body;

      if (!id || !status) {
        throw { statusCode: 400, message: 'Recruiter ID and target status are required' };
      }

      const updated = await AdminService.updateRecruiterStatus(id, status);
      return sendSuccess(res, updated, `Recruiter status updated to ${status}`);
    } catch (error) {
      return next(error);
    }
  }
}
