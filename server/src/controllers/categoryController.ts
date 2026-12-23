import type { Request, Response } from 'express';
import { Category } from '../models/Category.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const listCategories = asyncHandler(async (_req: Request, res: Response) => {
  const categories = await Category.find().sort({ index: 1 }).lean();
  res.json({
    success: true,
    data: categories.map(({ _id, ...rest }) => ({ id: String(_id), ...rest })),
  });
});

export const getCategoryBySlug = asyncHandler(async (req: Request, res: Response) => {
  const category = await Category.findOne({ slug: req.params.slug }).lean();
  if (!category) {
    throw new ApiError(404, `Category '${req.params.slug}' not found`);
  }
  const { _id, ...rest } = category;
  res.json({
    success: true,
    data: { id: String(_id), ...rest },
  });
});

