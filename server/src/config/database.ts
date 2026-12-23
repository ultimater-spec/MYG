import mongoose from 'mongoose';
import { env } from './env.js';

export type DatabaseState =
  | 'disconnected'
  | 'connected'
  | 'connecting'
  | 'disconnecting'
  | 'uninitialized';

const STATE_MAP: Record<number, DatabaseState> = {
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting',
  99: 'uninitialized',
};

let connectionPromise: Promise<boolean> | null = null;
let listenersRegistered = false;

/**
 * Strips credentials and query tokens from MongoDB URIs or driver errors before logging.
 */
export function sanitizeMongoMessage(message: string): string {
  return message
    .replace(/mongodb(\+srv)?:\/\/[^@\s]+@/gi, 'mongodb$1://[REDACTED]@')
    .replace(/(password|pwd|token|secret)=[^&\s]+/gi, '$1=[REDACTED]');
}

function registerConnectionListeners(): void {
  if (listenersRegistered) return;
  listenersRegistered = true;

  mongoose.connection.on('connected', () => {
    console.log(`[DB] Connected to MongoDB Atlas (db: ${mongoose.connection.name})`);
  });

  mongoose.connection.on('reconnected', () => {
    console.log('[DB] Reconnected to MongoDB Atlas.');
  });

  mongoose.connection.on('disconnected', () => {
    console.warn('[DB] MongoDB Atlas connection lost.');
  });

  mongoose.connection.on('error', (err: Error) => {
    console.error('[DB] MongoDB connection error:', sanitizeMongoMessage(err.message));
  });
}

export function isDatabaseConnected(): boolean {
  return mongoose.connection.readyState === 1;
}

export function getDatabaseStatus(): {
  configured: boolean;
  connected: boolean;
  state: DatabaseState;
  databaseName: string | null;
} {
  const readyState = mongoose.connection.readyState;
  return {
    configured: env.mongodbUri.length > 0,
    connected: readyState === 1,
    state: STATE_MAP[readyState] ?? 'disconnected',
    databaseName: readyState === 1 ? mongoose.connection.name : null,
  };
}

/**
 * Singleton, duplicate-connection-safe MongoDB Atlas connector.
 * Reuses an existing active connection or an in-flight connection promise.
 */
export async function connectDatabase(): Promise<boolean> {
  if (mongoose.connection.readyState === 1) {
    return true;
  }

  if (connectionPromise) {
    return connectionPromise;
  }

  if (!env.mongodbUri) {
    console.warn(
      '[DB] MONGODB_URI is not set in server/.env — database disabled (API running in offline readiness mode).',
    );
    return false;
  }

  if (
    !env.mongodbUri.startsWith('mongodb://') &&
    !env.mongodbUri.startsWith('mongodb+srv://')
  ) {
    console.error(
      '[DB] Invalid MONGODB_URI scheme. Expected "mongodb+srv://" or "mongodb://".',
    );
    return false;
  }

  registerConnectionListeners();

  connectionPromise = (async () => {
    try {
      await mongoose.connect(env.mongodbUri, {
        dbName: env.mongodbDbName,
        maxPoolSize: 10,
        minPoolSize: 1,
        serverSelectionTimeoutMS: 6000,
        socketTimeoutMS: 45000,
        retryWrites: true,
        autoIndex: !env.isProduction,
      });
      return true;
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      console.error('[DB] Failed to connect to MongoDB Atlas:', sanitizeMongoMessage(msg));
      return false;
    } finally {
      connectionPromise = null;
    }
  })();

  return connectionPromise;
}

export async function disconnectDatabase(): Promise<void> {
  if (mongoose.connection.readyState === 0) return;
  try {
    await mongoose.disconnect();
    console.log('[DB] MongoDB Atlas disconnected cleanly.');
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    console.error('[DB] Error while disconnecting MongoDB:', sanitizeMongoMessage(msg));
  }
}
