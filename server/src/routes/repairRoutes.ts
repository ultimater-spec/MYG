import { Router } from 'express';
import {
  createRepairBooking,
  createRepairBookingSchema,
  getRepairByReference,
  listRepairBookings,
  listRepairServices,
  updateRepairBookingStatus,
  updateRepairStatusSchema,
} from '../controllers/repairController.js';
import { requireDatabase } from '../middleware/requireDatabase.js';
import { validateBody } from '../middleware/validateRequest.js';

export const repairRoutes = Router();

repairRoutes.get('/services', listRepairServices);
repairRoutes.get('/', requireDatabase, listRepairBookings);
repairRoutes.get('/:reference', requireDatabase, getRepairByReference);
repairRoutes.post(
  '/',
  requireDatabase,
  validateBody(createRepairBookingSchema),
  createRepairBooking,
);
repairRoutes.patch(
  '/:reference/status',
  requireDatabase,
  validateBody(updateRepairStatusSchema),
  updateRepairBookingStatus,
);
