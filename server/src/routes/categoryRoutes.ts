import { Router } from 'express';
import { getCategoryBySlug, listCategories } from '../controllers/categoryController.js';
import { requireDatabase } from '../middleware/requireDatabase.js';

export const categoryRoutes = Router();

categoryRoutes.get('/', requireDatabase, listCategories);
categoryRoutes.get('/:slug', requireDatabase, getCategoryBySlug);
