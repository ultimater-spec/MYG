import mongoose, { Schema, type Document, type Model } from 'mongoose';
import type { CategorySlug } from '../types/index.js';

export interface ICategory extends Document {
  slug: CategorySlug;
  index: string;
  name: string;
  shortName: string;
  eyebrow: string;
  description: string;
  imageUrl: string;
  itemCountLabel: string;
  href: string;
  featured: boolean;
  highlights: string[];
  createdAt: Date;
  updatedAt: Date;
}

const CategorySchema = new Schema<ICategory>(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      enum: [
        'new-smartphones',
        'refurbished-smartphones',
        'perfumes',
        'watches',
        'accessories',
        'repair-services',
      ],
    },
    index: { type: String, required: true },
    name: { type: String, required: true, trim: true },
    shortName: { type: String, required: true, trim: true },
    eyebrow: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    imageUrl: { type: String, required: true },
    itemCountLabel: { type: String, required: true },
    href: { type: String, required: true },
    featured: { type: Boolean, default: true },
    highlights: [{ type: String }],
  },
  { timestamps: true, collection: 'categories' },
);

export const Category: Model<ICategory> =
  (mongoose.models.Category as Model<ICategory>) ??
  mongoose.model<ICategory>('Category', CategorySchema);
