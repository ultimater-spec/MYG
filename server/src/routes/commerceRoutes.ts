import { Router } from 'express';
import {
  createReview,
  createReviewSchema,
  listReviewsByProduct,
  validateCoupon,
  validateCouponSchema,
} from '../controllers/commerceController.js';
import { requireDatabase } from '../middleware/requireDatabase.js';
import { validateBody } from '../middleware/validateRequest.js';

export const couponRoutes = Router();
couponRoutes.post('/validate', requireDatabase, validateBody(validateCouponSchema), validateCoupon);

export const reviewRoutes = Router();
reviewRoutes.get('/product/:slug', requireDatabase, listReviewsByProduct);
reviewRoutes.post('/', requireDatabase, validateBody(createReviewSchema), createReview);

