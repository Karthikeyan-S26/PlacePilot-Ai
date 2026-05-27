import { Request, Response, NextFunction } from 'express';
import { verifyRecruiterToken, RecruiterTokenPayload } from '../utils/jwt.js';
import { sendError } from '../utils/response.js';
import { prisma } from '../config/db.js';

export interface AuthenticatedRecruiterRequest extends Request {
  recruiter?: RecruiterTokenPayload;
}

export const recruiterAuthGuard = async (
  req: AuthenticatedRecruiterRequest,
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

    const decoded = verifyRecruiterToken(token);
    
    // Check if the recruiter still exists and is approved in the database
    const dbRecruiter = await prisma.recruiterUser.findUnique({
      where: { id: decoded.recruiterId },
    });

    if (!dbRecruiter) {
      return sendError(res, 'Recruiter account not found.', 'Authentication Failure', 404);
    }

    if (dbRecruiter.status !== 'APPROVED') {
      const message =
        dbRecruiter.status === 'PENDING'
          ? 'Account pending admin approval.'
          : `Account has been ${dbRecruiter.status.toLowerCase()}.`;
      return sendError(res, message, 'Access Forbidden', 403);
    }

    req.recruiter = decoded;
    return next();
  } catch (error: any) {
    console.error('[Recruiter Auth Middleware] Verification failed:', error.message);
    return sendError(res, 'Session expired or invalid recruiter token', 'Authentication Failure', 401);
  }
};
