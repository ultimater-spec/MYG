import type { NextFunction, Request, Response } from 'express';
import { isDatabaseConnected } from '../config/database.js';
import { ApiError } from '../utils/ApiError.js';

export function requireDatabase(_req: Request, _res: Response, next: NextFunction): void {
  if (!isDatabaseConnected()) {
    next(
      new ApiError(
        503,
        'Database unavailable. Configure MONGODB_URI in server/.env to enable MongoDB Atlas persistence.',
      ),
    );
    return;
  }
  next();
}

