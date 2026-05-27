import Redis from 'ioredis';
import { env } from './env.js';

let redis: Redis | null = null;

if (env.REDIS_URL) {
  try {
    redis = new Redis(env.REDIS_URL, {
      lazyConnect: true,
      maxRetriesPerRequest: 1,
      connectTimeout: 5000,
    });

    redis.on('error', (err) => {
      console.warn('⚠️ [Redis Error]: Failed to connect to Redis server.', err.message);
    });

    redis.on('connect', () => {
      console.log('🔌 [Redis]: Connected to Upstash/Redis Cache.');
    });
  } catch (error: any) {
    console.error('⚠️ [Redis Initialization Error]:', error.message);
  }
} else {
  console.warn('⚠️ [Redis]: REDIS_URL not configured. Redis caching is disabled.');
}

export { redis };
