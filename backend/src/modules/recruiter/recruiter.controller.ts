import { Request, Response, NextFunction } from 'express';
import { RecruiterService } from './recruiter.service.js';
import { sendSuccess } from '../../utils/response.js';
import { AuthenticatedRecruiterRequest } from '../../middleware/recruiterAuth.js';

export class RecruiterController {
  static async register(req: Request, res: Response, next: NextFunction) {
    try {
      const { name, email, password, company, designation } = req.body;
      if (!name || !email || !password || !company || !designation) {
        throw { statusCode: 400, message: 'All registration fields are required' };
      }

      const result = await RecruiterService.register({ name, email, password, company, designation });
      return sendSuccess(res, result, 'Recruiter application submitted successfully', 201);
    } catch (error) {
      return next(error);
    }
  }

  static async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password } = req.body;
      const result = await RecruiterService.login(email, password);
      return sendSuccess(res, result, 'Recruiter logged in successfully');
    } catch (error) {
      return next(error);
    }
  }

  static async getDashboardStats(req: AuthenticatedRecruiterRequest, res: Response, next: NextFunction) {
    try {
      if (!req.recruiter) throw { statusCode: 401, message: 'Unauthorized recruiter context' };
      const stats = await RecruiterService.getDashboardStats(req.recruiter.recruiterId);
      return sendSuccess(res, stats, 'Recruiter dashboard statistics retrieved');
    } catch (error) {
      return next(error);
    }
  }

  static async getPreferences(req: AuthenticatedRecruiterRequest, res: Response, next: NextFunction) {
    try {
      if (!req.recruiter) throw { statusCode: 401, message: 'Unauthorized recruiter context' };
      const prefs = await RecruiterService.getPreferences(req.recruiter.recruiterId);
      return sendSuccess(res, prefs, 'Recruiter match preferences retrieved');
    } catch (error) {
      return next(error);
    }
  }

  static async updatePreferences(req: AuthenticatedRecruiterRequest, res: Response, next: NextFunction) {
    try {
      if (!req.recruiter) throw { statusCode: 401, message: 'Unauthorized recruiter context' };
      const prefs = await RecruiterService.updatePreferences(req.recruiter.recruiterId, req.body);
      return sendSuccess(res, prefs, 'Recruiter match preferences updated');
    } catch (error) {
      return next(error);
    }
  }

  static async getCandidates(req: AuthenticatedRecruiterRequest, res: Response, next: NextFunction) {
    try {
      if (!req.recruiter) throw { statusCode: 401, message: 'Unauthorized recruiter context' };
      const candidates = await RecruiterService.getCandidates(req.recruiter.recruiterId, req.query);
      return sendSuccess(res, candidates, 'Candidates matching criteria retrieved successfully');
    } catch (error) {
      return next(error);
    }
  }

  static async getStudentDetail(req: AuthenticatedRecruiterRequest, res: Response, next: NextFunction) {
    try {
      const { studentId } = req.params;
      if (!req.recruiter) throw { statusCode: 401, message: 'Unauthorized recruiter context' };
      const detail = await RecruiterService.getStudentDetail(req.recruiter.recruiterId, studentId);
      return sendSuccess(res, detail, 'Candidate detail report retrieved');
    } catch (error) {
      return next(error);
    }
  }

  static async shortlistCandidate(req: AuthenticatedRecruiterRequest, res: Response, next: NextFunction) {
    try {
      const { studentId } = req.params;
      if (!req.recruiter) throw { statusCode: 401, message: 'Unauthorized recruiter context' };
      const shortlist = await RecruiterService.shortlistCandidate(req.recruiter.recruiterId, studentId);
      return sendSuccess(res, shortlist, 'Candidate added to shortlist successfully');
    } catch (error) {
      return next(error);
    }
  }

  static async removeShortlist(req: AuthenticatedRecruiterRequest, res: Response, next: NextFunction) {
    try {
      const { studentId } = req.params;
      if (!req.recruiter) throw { statusCode: 401, message: 'Unauthorized recruiter context' };
      await RecruiterService.removeShortlist(req.recruiter.recruiterId, studentId);
      return sendSuccess(res, null, 'Candidate removed from shortlist');
    } catch (error) {
      return next(error);
    }
  }

  static async getShortlists(req: AuthenticatedRecruiterRequest, res: Response, next: NextFunction) {
    try {
      if (!req.recruiter) throw { statusCode: 401, message: 'Unauthorized recruiter context' };
      const list = await RecruiterService.getShortlists(req.recruiter.recruiterId);
      return sendSuccess(res, list, 'Recruiter shortlist book retrieved');
    } catch (error) {
      return next(error);
    }
  }

  static async addShortlistNote(req: AuthenticatedRecruiterRequest, res: Response, next: NextFunction) {
    try {
      const { studentId } = req.params;
      const { note } = req.body;
      if (!note) throw { statusCode: 400, message: 'Note content is required' };
      if (!req.recruiter) throw { statusCode: 401, message: 'Unauthorized recruiter context' };
      const newNote = await RecruiterService.addShortlistNote(req.recruiter.recruiterId, studentId, note);
      return sendSuccess(res, newNote, 'Recruiter candidates notes added successfully', 201);
    } catch (error) {
      return next(error);
    }
  }

  static async requestContact(req: AuthenticatedRecruiterRequest, res: Response, next: NextFunction) {
    try {
      const { studentId } = req.params;
      if (!req.recruiter) throw { statusCode: 401, message: 'Unauthorized recruiter context' };
      const request = await RecruiterService.requestContact(req.recruiter.recruiterId, studentId);
      return sendSuccess(res, request, 'Contact reveal request dispatched successfully');
    } catch (error) {
      return next(error);
    }
  }

  static async getContactRequests(req: AuthenticatedRecruiterRequest, res: Response, next: NextFunction) {
    try {
      if (!req.recruiter) throw { statusCode: 401, message: 'Unauthorized recruiter context' };
      const list = await RecruiterService.getContactRequests(req.recruiter.recruiterId);
      return sendSuccess(res, list, 'Contact requests pipeline retrieved');
    } catch (error) {
      return next(error);
    }
  }

  static async getAnalytics(req: AuthenticatedRecruiterRequest, res: Response, next: NextFunction) {
    try {
      if (!req.recruiter) throw { statusCode: 401, message: 'Unauthorized recruiter context' };
      const analytics = await RecruiterService.getAnalytics(req.recruiter.recruiterId);
      return sendSuccess(res, analytics, 'Recruiter talent metrics analytics retrieved');
    } catch (error) {
      return next(error);
    }
  }
}
