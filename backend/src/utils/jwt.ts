import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { Role, AdminRole } from '@prisma/client';

export interface TokenPayload {
  userId: string;
  email: string;
  role: Role;
}

export interface AdminTokenPayload {
  adminId: string;
  email: string;
  name: string;
  college: string;
  role: AdminRole;
}

export const generateAccessToken = (payload: TokenPayload): string => {
  return jwt.sign(payload, env.JWT_SECRET, { expiresIn: '1d' }); // Extended to 1d for better UX
};

export const generateRefreshToken = (payload: TokenPayload): string => {
  return jwt.sign(payload, env.JWT_REFRESH_SECRET, { expiresIn: '7d' });
};

export const verifyAccessToken = (token: string): TokenPayload => {
  return jwt.verify(token, env.JWT_SECRET) as TokenPayload;
};

export const verifyRefreshToken = (token: string): TokenPayload => {
  return jwt.verify(token, env.JWT_REFRESH_SECRET) as TokenPayload;
};

export const generateAdminToken = (payload: AdminTokenPayload): string => {
  return jwt.sign(payload, env.ADMIN_JWT_SECRET, { expiresIn: '1d' });
};

export const verifyAdminToken = (token: string): AdminTokenPayload => {
  return jwt.verify(token, env.ADMIN_JWT_SECRET) as AdminTokenPayload;
};

export interface RecruiterTokenPayload {
  recruiterId: string;
  email: string;
  company: string;
  role: 'RECRUITER';
}

export const generateRecruiterToken = (payload: RecruiterTokenPayload): string => {
  return jwt.sign(payload, env.RECRUITER_JWT_SECRET, { expiresIn: '1d' });
};

export const verifyRecruiterToken = (token: string): RecruiterTokenPayload => {
  return jwt.verify(token, env.RECRUITER_JWT_SECRET) as RecruiterTokenPayload;
};

