import { Request, Response, NextFunction } from 'express';
import { AuthService } from './auth.service.js';
import { sendSuccess } from '../../utils/response.js';
import { AuthenticatedRequest } from '../../middleware/auth.js';

export class AuthController {
  static async register(req: Request, res: Response, next: NextFunction) {
    try {
      const { name, email, password, college, year, branch, role } = req.body;
      
      if (!name || !email || !password || !college || !year || !branch) {
        throw { statusCode: 400, message: 'Missing required onboarding profile fields' };
      }

      const result = await AuthService.register({
        name,
        email,
        password,
        college,
        year: Number(year),
        branch,
        role,
      });

      return sendSuccess(
        res,
        result,
        'Student profile registered and onboarded successfully',
        201
      );
    } catch (error) {
      return next(error);
    }
  }

  static async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password } = req.body;
      const result = await AuthService.login(email, password);

      return sendSuccess(res, result, 'User logged in successfully');
    } catch (error) {
      return next(error);
    }
  }

  static async refresh(req: Request, res: Response, next: NextFunction) {
    try {
      const { refreshToken } = req.body;
      const result = await AuthService.refresh(refreshToken);

      return sendSuccess(res, result, 'Access token refreshed successfully');
    } catch (error) {
      return next(error);
    }
  }

  static async getMe(req: AuthenticatedRequest, res: Response, next: NextFunction) {
    try {
      if (!req.user) {
        throw { statusCode: 401, message: 'Unauthorized' };
      }

      const user = await AuthService.getMe(req.user.userId);
      return sendSuccess(res, user, 'User profile retrieved successfully');
    } catch (error) {
      return next(error);
    }
  }
}
