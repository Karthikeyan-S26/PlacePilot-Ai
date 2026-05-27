import express from 'express';
import cors from 'cors';
import { env } from './config/env.js';
import { prisma } from './config/db.js';
import { redis } from './config/redis.js';
import { requestLogger } from './middleware/logger.js';
import { errorHandler } from './middleware/errorHandler.js';
import { sendError } from './utils/response.js';

// Import module routers
import authRouter from './modules/auth/auth.routes.js';
import roadmapRouter from './modules/roadmap/roadmap.routes.js';
import assessmentRouter from './modules/assessment/assessment.routes.js';
import streakRouter from './modules/streak/streak.routes.js';
import analyticsRouter from './modules/analytics/analytics.routes.js';
import adminRouter from './modules/admin/admin.routes.js';
import notificationsRouter from './modules/notifications/notifications.routes.js';
import recruiterRouter from './modules/recruiter/recruiter.routes.js';

const app = express();

// Standard express parsing and security middle-wares
const allowedOrigins = [
  process.env.NEXT_PUBLIC_APP_URL,
  'http://localhost:3000'
].filter(Boolean) as string[];

app.use(cors({
  origin: allowedOrigins.length > 0 ? allowedOrigins : '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Express Logging middle-ware
app.use(requestLogger);

// Health check endpoints (both /health and /api/health)
const healthHandler = async (req: express.Request, res: express.Response) => {
  let dbStatus = 'error';
  let redisStatus = 'error';

  try {
    // Quick test DB connection
    await prisma.$queryRaw`SELECT 1`;
    dbStatus = 'connected';
  } catch (error) {
    dbStatus = 'error';
  }

  try {
    if (redis) {
      await redis.ping();
      redisStatus = 'connected';
    } else {
      redisStatus = 'error';
    }
  } catch (error) {
    redisStatus = 'error';
  }

  const isHealthy = dbStatus === 'connected' && (!redis || redisStatus === 'connected');

  res.status(isHealthy ? 200 : 500).json({
    status: isHealthy ? 'ok' : 'degraded',
    timestamp: new Date().toISOString(),
    database: dbStatus,
    redis: redisStatus,
    version: '1.0.0'
  });
};

app.get('/health', healthHandler);
app.get('/api/health', healthHandler);

// Bind API module namespaces
app.use('/api/auth', authRouter);
app.use('/api/roadmap', roadmapRouter);
app.use('/api/assessment', assessmentRouter);
app.use('/api/streak', streakRouter);
app.use('/api/analytics', analyticsRouter);
app.use('/api/admin', adminRouter);
app.use('/api/notifications', notificationsRouter);
app.use('/api/recruiter', recruiterRouter);

// Fallback unmatched wildcard route handler
app.use((req, res) => {
  return sendError(
    res, 
    `Resource not found: ${req.method} ${req.originalUrl}`, 
    'Not Found', 
    404
  );
});

// Bind standard Express global Error Handler
app.use(errorHandler);

// Start API Server
const server = app.listen(env.PORT, () => {
  console.log(`===========================================================`);
  console.log(`🚀 PlacePilot AI API Backend running in ${env.NODE_ENV} mode`);
  console.log(`🔌 Listening on port: ${env.PORT}`);
  console.log(`===========================================================`);
});

// Handle graceful termination and database disconnections
const gracefulShutdown = async (signal: string) => {
  console.log(`\n[${signal}] Received. Starting graceful shutdown...`);
  
  server.close(async () => {
    console.log('HTTP Server closed.');
    
    try {
      await prisma.$disconnect();
      console.log('Database connection cleanly terminated.');
      process.exit(0);
    } catch (err) {
      console.error('Error during database disconnection:', err);
      process.exit(1);
    }
  });
};

process.on('SIGINT', () => gracefulShutdown('SIGINT'));
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));

export default app;
