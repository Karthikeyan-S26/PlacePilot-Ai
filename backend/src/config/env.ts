import dotenv from 'dotenv';
import path from 'path';

// Load environment variables from .env file
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

export interface Env {
  PORT: number;
  DATABASE_URL: string;
  JWT_SECRET: string;
  JWT_REFRESH_SECRET: string;
  ADMIN_JWT_SECRET: string;
  RECRUITER_JWT_SECRET: string;
  GEMINI_API_KEY: string;
  REDIS_URL: string;
  NODE_ENV: 'development' | 'production' | 'test';
}

const getEnvVar = (key: string, required = true, defaultValue = ''): string => {
  const value = process.env[key];
  if (!value && required) {
    throw new Error(`Environment variable ${key} is required but was not provided.`);
  }
  return value || defaultValue;
};

export const env: Env = {
  PORT: parseInt(getEnvVar('PORT', false, '5000'), 10),
  DATABASE_URL: getEnvVar('DATABASE_URL'),
  JWT_SECRET: getEnvVar('JWT_SECRET'),
  JWT_REFRESH_SECRET: getEnvVar('JWT_REFRESH_SECRET'),
  ADMIN_JWT_SECRET: getEnvVar('ADMIN_JWT_SECRET', false, 'admin_super_secret_key_minimum_32_characters_long_for_safety'),
  RECRUITER_JWT_SECRET: getEnvVar('RECRUITER_JWT_SECRET', false, 'recruiter_super_secret_key_minimum_32_characters_long_for_safety'),
  GEMINI_API_KEY: getEnvVar('GEMINI_API_KEY'),
  REDIS_URL: getEnvVar('REDIS_URL', false, 'redis://127.0.0.1:6379'),
  NODE_ENV: (process.env.NODE_ENV as any) || 'development',
};
