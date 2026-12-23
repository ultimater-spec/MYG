import type { Request, Response } from 'express';
import { getDatabaseStatus } from '../config/database.js';

export function getHealth(_req: Request, res: Response): void {
  const db = getDatabaseStatus();

  res.json({
    success: true,
    data: {
      service: 'myg-api',
      status: db.connected ? 'ok' : 'degraded',
      database: {
        configured: db.configured,
        connected: db.connected,
        state: db.state,
        databaseName: db.databaseName,
      },
      timestamp: new Date().toISOString(),
    },
  });
}
