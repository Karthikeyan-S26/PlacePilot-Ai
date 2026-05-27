import { Request, Response, NextFunction } from 'express';
import { sendError } from '../utils/response.js';

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error(`[Error Handler] Triggered on ${req.method} ${req.url}:`, err);

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';
  
  if (err.name === 'ValidationError') {
    return sendError(res, err.message, 'Validation Failure', 400);
  }

  if (err.name === 'JsonWebTokenError') {
    return sendError(res, 'Invalid security token provided', 'Authentication Failure', 401);
  }

  if (err.name === 'TokenExpiredError') {
    return sendError(res, 'Security token has expired', 'Authentication Failure', 401);
  }

  // Handle unique constraints or key failures in Prisma
  if (err.code && err.code.startsWith('P')) {
    console.error('[Prisma Error]:', err.code, err.meta);
    if (err.code === 'P2002') {
      return sendError(res, 'A record with these details already exists.', 'Conflict Error', 409);
    }
    return sendError(res, 'Database operation failed', 'Database Error', 500);
  }

  return sendError(
    res,
    message,
    'Server Error',
    statusCode,
    err.stack || undefined
  );
};
