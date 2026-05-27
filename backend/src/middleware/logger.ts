import morgan from 'morgan';
import { env } from '../config/env.js';

// Setup basic request logger using Morgan
export const requestLogger = morgan(
  env.NODE_ENV === 'development'
    ? 'dev'
    : ':remote-addr - :remote-user [:date[clf]] ":method :url HTTP/:http-version" :status :res[content-length] ":referrer" ":user-agent" - :response-time ms'
);
