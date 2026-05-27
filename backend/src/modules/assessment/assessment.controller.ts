import { Response, NextFunction } from 'express';
import { AssessmentService } from './assessment.service.js';
import { sendSuccess } from '../../utils/response.js';
import { AuthenticatedRequest } from '../../middleware/auth.js';

export class AssessmentController {
  static async getByNode(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const { nodeId } = req.params;
      const userId = req.user?.userId;

      if (!userId) {
        throw { statusCode: 401, message: 'Authentication required' };
      }

      if (!nodeId) {
        throw { statusCode: 400, message: 'nodeId parameter is required' };
      }

      const assessmentSheet = await AssessmentService.getByNode(userId, nodeId);
      return sendSuccess(res, assessmentSheet, 'Assessment loaded successfully. Options shuffled.');
    } catch (error) {
      return next(error);
    }
  }

  static async submit(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const { assessmentId, answers, flags } = req.body;
      const userId = req.user?.userId;

      if (!userId) {
        throw { statusCode: 401, message: 'Authentication required' };
      }

      if (!assessmentId) {
        throw { statusCode: 400, message: 'assessmentId is required in request body.' };
      }

      if (!Array.isArray(answers)) {
        throw { statusCode: 400, message: 'answers must be an array of user choices.' };
      }

      // Default flags to empty array if not supplied
      const proctoringFlags = Array.isArray(flags) ? flags : [];

      const result = await AssessmentService.submit(userId, assessmentId, answers, proctoringFlags);
      return sendSuccess(res, result, 'Assessment attempt graded and recorded successfully');
    } catch (error) {
      return next(error);
    }
  }
}
