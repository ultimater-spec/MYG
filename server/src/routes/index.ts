import { Router } from 'express';
import { healthRoutes } from './healthRoutes.js';
import { categoryRoutes } from './categoryRoutes.js';
import { productRoutes } from './productRoutes.js';
import { repairRoutes } from './repairRoutes.js';
import { couponRoutes, reviewRoutes } from './commerceRoutes.js';

export const apiRouter = Router();

apiRouter.use('/health', healthRoutes);
apiRouter.use('/categories', categoryRoutes);
apiRouter.use('/products', productRoutes);
apiRouter.use('/repairs', repairRoutes);
apiRouter.use('/coupons', couponRoutes);
apiRouter.use('/reviews', reviewRoutes);
