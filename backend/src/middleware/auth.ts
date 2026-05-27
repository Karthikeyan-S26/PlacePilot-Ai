import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken, TokenPayload } from '../utils/jwt.js';
import { sendError } from '../utils/response.js';
import { Role } from '@prisma/client';

export interface AuthenticatedRequest extends Request {
  user?: TokenPayload;
}

export const authenticate = (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return sendError(res, 'Access denied. No token provided.', 'Authorization Denied', 401);
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
      return sendError(res, 'Access denied. Invalid token format.', 'Authorization Denied', 401);
    }

    const decoded = verifyAccessToken(token);
    req.user = decoded;
    return next();
  } catch (error: any) {
    console.error('[Auth Middleware] Verification failed:', error.message);
    return sendError(res, 'Session expired or invalid token', 'Authentication Failure', 401);
  }
};

export const authorize = (roles: Role[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return sendError(res, 'User authentication context not found', 'Authorization Failure', 401);
    }

    if (!roles.includes(req.user.role)) {
      return sendError(
        res,
        `Role '${req.user.role}' is not authorized to access this resource.`,
        'Permission Denied',
        403
      );
    }

    return next();
  };
};
