import type { Request, Response } from 'express';
import type { FilterQuery, SortOrder } from 'mongoose';
import { Product, type IProduct } from '../models/Product.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const listProducts = asyncHandler(async (req: Request, res: Response) => {
  const { category, condition, search, featured, sort = 'featured', page = '1', limit = '24' } =
    req.query;

  const filter: FilterQuery<IProduct> = {};

  if (typeof category === 'string' && category) filter.category = category;
  if (typeof condition === 'string' && condition) filter.condition = condition;
  if (featured === 'true') filter.featured = true;
  if (typeof search === 'string' && search.trim()) {
    filter.$text = { $search: search.trim() };
  }

  let sortObj: Record<string, SortOrder> = { featured: -1, createdAt: -1 };
  if (sort === 'price-asc') sortObj = { price: 1 };
  else if (sort === 'price-desc') sortObj = { price: -1 };
  else if (sort === 'newest') sortObj = { createdAt: -1 };

  const pageNum = Math.max(1, Number(page) || 1);
  const limitNum = Math.min(100, Math.max(1, Number(limit) || 24));
  const skip = (pageNum - 1) * limitNum;

  const [items, total] = await Promise.all([
    Product.find(filter).sort(sortObj).skip(skip).limit(limitNum).lean(),
    Product.countDocuments(filter),
  ]);

  res.json({
    success: true,
    data: items.map(({ _id, ...rest }) => ({ id: String(_id), ...rest })),
    meta: {
      page: pageNum,
      limit: limitNum,
      total,
      totalPages: Math.ceil(total / limitNum),
    },
  });
});

export const getProductBySlug = asyncHandler(async (req: Request, res: Response) => {
  const product = await Product.findOne({ slug: req.params.slug }).lean();
  if (!product) {
    throw new ApiError(404, `Product '${req.params.slug}' not found`);
  }
  const { _id, ...rest } = product;
  res.json({
    success: true,
    data: { id: String(_id), ...rest },
  });
});

