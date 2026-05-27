/**
 * Environment Variables Validation Utility
 * This script runs on application startup to ensure all required client/build-time
 * environment variables are properly defined.
 */

const REQUIRED_ENV_VARS = [
  'NEXT_PUBLIC_API_URL',
  'NEXT_PUBLIC_GEMINI_API_KEY',
  'NEXT_PUBLIC_APP_URL',
] as const;

export function validateEnv() {
  const missing: string[] = [];

  REQUIRED_ENV_VARS.forEach((key) => {
    const val = process.env[key];
    if (!val || val.trim() === '' || val.includes('YOUR_GEMINI_API_KEY')) {
      missing.push(key);
    }
  });

  const environment = process.env.NODE_ENV || 'development';
  console.log(`[PlacePilot Env] Loading in ${environment} mode...`);

  if (missing.length > 0) {
    const errorMsg = `
=============================================
❌ MISSING REQUIRED ENVIRONMENT VARIABLES:
${missing.map((key) => `   - ${key}`).join('\n')}
=============================================
Please verify your .env file or deployment settings.
`;
    if (environment === 'production') {
      throw new Error(errorMsg);
    } else {
      console.warn(errorMsg);
    }
  } else {
    console.log('✅ [PlacePilot Env] All environment variables loaded and validated successfully!');
  }
}

// Auto-run validation
if (typeof window === 'undefined') {
  validateEnv();
}
