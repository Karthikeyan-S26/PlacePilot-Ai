import { Response, NextFunction } from 'express';
import { RoadmapService } from './roadmap.service.js';
import { sendSuccess } from '../../utils/response.js';
import { AuthenticatedRequest } from '../../middleware/auth.js';

export class RoadmapController {
  static async generate(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const { company, role } = req.body;
      const userId = req.user?.userId;

      if (!userId) {
        throw { statusCode: 401, message: 'User context is missing' };
      }

      if (!company || !role) {
        throw { statusCode: 400, message: 'Target company and target role must be supplied to generate a pilot preparation path.' };
      }

      const roadmap = await RoadmapService.generate(userId, company, role);
      return sendSuccess(res, roadmap, 'Dynamic placement roadmap created successfully', 201);
    } catch (error) {
      return next(error);
    }
  }

  static async getByStudent(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const userId = req.params.studentId || req.user?.userId;

      if (!userId) {
        throw { statusCode: 400, message: 'studentId param or user context is required.' };
      }

      const roadmaps = await RoadmapService.getByStudent(userId);
      return sendSuccess(res, roadmaps, 'Active student roadmaps loaded successfully');
    } catch (error) {
      return next(error);
    }
  }

  static async unlockNode(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      const { nodeId } = req.params;
      const userId = req.user?.userId;

      if (!userId) {
        throw { statusCode: 401, message: 'Authentication required' };
      }

      if (!nodeId) {
        throw { statusCode: 400, message: 'nodeId parameter is required' };
      }

      const result = await RoadmapService.unlockNextNode(userId, nodeId);
      return sendSuccess(res, result, 'Next preparation node unlocked successfully');
    } catch (error) {
      return next(error);
    }
  }
}
