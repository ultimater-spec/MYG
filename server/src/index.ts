import { createApp } from './app.js';
import { connectDatabase, disconnectDatabase, sanitizeMongoMessage } from './config/database.js';
import { env } from './config/env.js';

const SHUTDOWN_TIMEOUT_MS = 10_000;

async function bootstrap() {
  await connectDatabase();

  const app = createApp();
  const server = app.listen(env.port, () => {
    console.log(`[API] MYG server listening on http://localhost:${env.port}/api/v1`);
  });

  let shuttingDown = false;
  const shutdown = async (signal: string, exitCode = 0) => {
    if (shuttingDown) return;
    shuttingDown = true;
    console.log(`[API] Received ${signal}, shutting down gracefully...`);

    const forceTimer = setTimeout(() => {
      console.error('[API] Forced shutdown after timeout.');
      process.exit(1);
    }, SHUTDOWN_TIMEOUT_MS);
    forceTimer.unref();

    server.close(async (closeErr) => {
      if (closeErr) {
        console.error('[API] HTTP server close error:', closeErr.message);
      }
      await disconnectDatabase();
      clearTimeout(forceTimer);
      process.exit(exitCode);
    });
  };

  process.on('SIGINT', () => void shutdown('SIGINT', 0));
  process.on('SIGTERM', () => void shutdown('SIGTERM', 0));
  process.on('unhandledRejection', (reason) => {
    const msg = reason instanceof Error ? reason.message : String(reason);
    console.error('[API] Unhandled rejection:', sanitizeMongoMessage(msg));
  });
  process.on('uncaughtException', (err) => {
    console.error('[API] Uncaught exception:', sanitizeMongoMessage(err.message));
    void shutdown('uncaughtException', 1);
  });
}

void bootstrap();
