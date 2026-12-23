import { Router } from 'express';
import { getProductBySlug, listProducts } from '../controllers/productController.js';
import { requireDatabase } from '../middleware/requireDatabase.js';

export const productRoutes = Router();

productRoutes.get('/', requireDatabase, listProducts);
productRoutes.get('/:slug', requireDatabase, getProductBySlug);
