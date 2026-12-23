import type { Request, Response } from 'express';
import { z } from 'zod';
import { Coupon, Product, Review } from '../models/index.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const validateCouponSchema = z.object({
  code: z.string().min(2).max(40),
  subtotal: z.number().min(0),
});

export const createReviewSchema = z.object({
  productSlug: z.string().min(2).max(160),
  authorName: z.string().min(2).max(100),
  rating: z.number().min(1).max(5),
  title: z.string().min(2).max(140),
  comment: z.string().min(4).max(1500),
});

export const validateCoupon = asyncHandler(async (req: Request, res: Response) => {
  const { code, subtotal } = req.body as z.infer<typeof validateCouponSchema>;
  const coupon = await Coupon.findOne({
    code: code.trim().toUpperCase(),
    isActive: true,
  }).lean();

  if (!coupon) {
    throw new ApiError(404, 'Coupon code is invalid or inactive.');
  }

  const now = new Date();
  if (coupon.startsAt && coupon.startsAt > now) {
    throw new ApiError(400, 'Coupon is not active yet.');
  }
  if (coupon.expiresAt && coupon.expiresAt < now) {
    throw new ApiError(400, 'Coupon has expired.');
  }
  if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
    throw new ApiError(400, 'Coupon usage limit reached.');
  }
  if (subtotal < coupon.minOrderAmount) {
    throw new ApiError(
      400,
      `Minimum order amount of $${coupon.minOrderAmount} required for ${coupon.code}.`,
    );
  }

  const rawDiscount =
    coupon.discountType === 'percentage'
      ? Math.round((subtotal * coupon.discountValue) / 100)
      : coupon.discountValue;

  const discountAmount = coupon.maxDiscountAmount
    ? Math.min(rawDiscount, coupon.maxDiscountAmount)
    : rawDiscount;

  res.json({
    success: true,
    data: {
      code: coupon.code,
      label: coupon.label,
      discountType: coupon.discountType,
      discountValue: coupon.discountValue,
      discountAmount: Math.min(discountAmount, subtotal),
    },
  });
});

export const listReviewsByProduct = asyncHandler(async (req: Request, res: Response) => {
  const product = await Product.findOne({ slug: req.params.slug }).lean();
  if (!product) {
    throw new ApiError(404, `Product '${req.params.slug}' not found`);
  }

  const reviews = await Review.find({ productId: product._id, isApproved: true })
    .sort({ createdAt: -1 })
    .lean();

  res.json({
    success: true,
    data: reviews.map(({ _id, ...rest }) => ({ id: String(_id), ...rest })),
  });
});

export const createReview = asyncHandler(async (req: Request, res: Response) => {
  const body = req.body as z.infer<typeof createReviewSchema>;
  const product = await Product.findOne({ slug: body.productSlug });
  if (!product) {
    throw new ApiError(404, `Product '${body.productSlug}' not found`);
  }

  const review = await Review.create({
    productId: product._id,
    authorName: body.authorName,
    rating: body.rating,
    title: body.title,
    comment: body.comment,
  });

  // Recompute product aggregate ratings
  const stats = await Review.aggregate<{ avg: number; count: number }>([
    { $match: { productId: product._id, isApproved: true } },
    { $group: { _id: null, avg: { $avg: '$rating' }, count: { $sum: 1 } } },
  ]);

  if (stats[0]) {
    product.ratings = {
      average: Number(stats[0].avg.toFixed(1)),
      count: stats[0].count,
    };
    await product.save();
  }

  res.status(201).json({
    success: true,
    data: {
      id: String(review._id),
      productSlug: product.slug,
      authorName: review.authorName,
      rating: review.rating,
      title: review.title,
      comment: review.comment,
      ratings: product.ratings,
    },
  });
});

