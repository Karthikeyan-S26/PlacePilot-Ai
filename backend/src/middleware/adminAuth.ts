import { Request, Response, NextFunction } from 'express';
import { verifyAdminToken, AdminTokenPayload } from '../utils/jwt.js';
import { sendError } from '../utils/response.js';
import { AdminRole } from '@prisma/client';

export interface AuthenticatedAdminRequest extends Request {
  admin?: AdminTokenPayload;
}

export const adminAuthGuard = (
  req: AuthenticatedAdminRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return sendError(res, 'Access denied. No admin token provided.', 'Authorization Denied', 401);
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
      return sendError(res, 'Access denied. Invalid admin token format.', 'Authorization Denied', 401);
    }

    const decoded = verifyAdminToken(token);
    req.admin = decoded;
    return next();
  } catch (error: any) {
    console.error('[Admin Auth Middleware] Verification failed:', error.message);
    return sendError(res, 'Session expired or invalid admin token', 'Authentication Failure', 401);
  }
};

export const authorizeAdmin = (roles: AdminRole[]) => {
  return (req: AuthenticatedAdminRequest, res: Response, next: NextFunction) => {
    if (!req.admin) {
      return sendError(res, 'Admin authentication context not found', 'Authorization Failure', 401);
    }

    if (!roles.includes(req.admin.role)) {
      return sendError(
        res,
        `Role '${req.admin.role}' is not authorized to access this resource.`,
        'Permission Denied',
        403
      );
    }

    return next();
  };
};
