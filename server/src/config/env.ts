import dotenv from 'dotenv';

dotenv.config();

const rawPort = Number(process.env.PORT ?? 5000);
if (!Number.isFinite(rawPort) || rawPort <= 0 || rawPort > 65535) {
  throw new Error('Invalid PORT environment variable. Expected integer between 1 and 65535.');
}

export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  isProduction: process.env.NODE_ENV === 'production',
  port: rawPort,
  /** Loaded strictly from backend environment — never hardcoded, never exposed to client */
  mongodbUri: process.env.MONGODB_URI?.trim() || '',
  mongodbDbName: process.env.MONGODB_DB_NAME?.trim() || 'myg_ecommerce',
  corsOrigin: process.env.CORS_ORIGIN ?? 'http://localhost:5173,http://localhost:5174',
  /** Read strictly from environment — no hardcoded fallback secret */
  jwtSecret: process.env.JWT_SECRET?.trim() || '',
} as const;
