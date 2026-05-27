import { Response } from 'express';

export interface ApiResponse<T = any> {
  success: boolean;
  data: T | null;
  message: string;
  error?: string;
}

export const sendSuccess = <T = any>(
  res: Response,
  data: T,
  message = 'Request completed successfully',
  statusCode = 200
): Response => {
  const responseBody: ApiResponse<T> = {
    success: true,
    data,
    message,
  };
  return res.status(statusCode).json(responseBody);
};

export const sendError = (
  res: Response,
  errorMessage: string,
  message = 'An error occurred',
  statusCode = 500,
  errorDetails?: string
): Response => {
  const responseBody: ApiResponse = {
    success: false,
    data: null,
    message,
    error: errorMessage,
  };
  if (errorDetails && process.env.NODE_ENV === 'development') {
    (responseBody as any).details = errorDetails;
  }
  return res.status(statusCode).json(responseBody);
};
