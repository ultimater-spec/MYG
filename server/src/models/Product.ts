import mongoose, { Schema, type Document, type Model } from 'mongoose';
import type {
  CategorySlug,
  ProductCondition,
  ProductOption,
  ProductSpec,
  RefurbishedGrade,
} from '../types/index.js';

export interface IProductDiscount {
  amount?: number;
  percent?: number;
  label?: string;
}

export interface IProductRatings {
  average: number;
  count: number;
}

export interface IUsedDeviceDetails {
  condition: string;
  batteryHealth: string;
  storage: string;
  ram: string;
  color: string;
  warranty: string;
  accessoriesIncluded: string[];
}

export interface IProduct extends Document {
  slug: string;
  sku: string;
  name: string;
  brand: string;
  category: CategorySlug;
  description: string;
  shortDescription: string;
  price: number;
  compareAtPrice?: number;
  discount: IProductDiscount;
  images: string[];
  imageUrl: string;
  stock: number;
  inStock: boolean;
  specifications: ProductSpec[];
  specs: ProductSpec[];
  condition: ProductCondition;
  refurbishedGrade?: RefurbishedGrade;
  batteryHealth?: string;
  warranty?: string;
  ratings: IProductRatings;
  usedDetails?: IUsedDeviceDetails;
  options: ProductOption[];
  featured: boolean;
  badge?: string;
  popularity: number;
  createdAt: Date;
  updatedAt: Date;
}

const ProductSpecSchema = new Schema<ProductSpec>(
  {
    label: { type: String, required: true, trim: true },
    value: { type: String, required: true, trim: true },
  },
  { _id: false },
);

const ProductOptionSchema = new Schema<ProductOption>(
  {
    label: { type: String, required: true, trim: true },
    values: [{ type: String, required: true, trim: true }],
  },
  { _id: false },
);

const UsedDeviceDetailsSchema = new Schema<IUsedDeviceDetails>(
  {
    condition: { type: String, required: true },
    batteryHealth: { type: String, required: true },
    storage: { type: String, required: true },
    ram: { type: String, required: true },
    color: { type: String, required: true },
    warranty: { type: String, required: true },
    accessoriesIncluded: [{ type: String }],
  },
  { _id: false },
);

const ProductSchema = new Schema<IProduct>(
  {
    slug: { type: String, required: true, unique: true, index: true, trim: true },
    sku: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true, maxlength: 180 },
    brand: { type: String, required: true, trim: true, index: true },
    category: {
      type: String,
      required: true,
      index: true,
      enum: [
        'new-smartphones',
        'refurbished-smartphones',
        'perfumes',
        'watches',
        'accessories',
        'repair-services',
      ],
    },
    description: { type: String, required: true },
    shortDescription: { type: String, default: '' },
    price: { type: Number, required: true, min: 0, index: true },
    compareAtPrice: { type: Number, min: 0 },
    discount: {
      amount: { type: Number, min: 0, default: 0 },
      percent: { type: Number, min: 0, max: 100, default: 0 },
      label: { type: String, trim: true },
    },
    images: { type: [String], default: [] },
    imageUrl: { type: String, required: true },
    stock: { type: Number, required: true, min: 0, default: 0 },
    inStock: { type: Boolean, default: true, index: true },
    specifications: { type: [ProductSpecSchema], default: [] },
    specs: { type: [ProductSpecSchema], default: [] },
    condition: {
      type: String,
      required: true,
      index: true,
      enum: ['new', 'used', 'refurbished', 'luxury', 'accessory', 'service'],
    },
    refurbishedGrade: { type: String, enum: ['A+', 'A', 'B'] },
    batteryHealth: { type: String, trim: true },
    warranty: { type: String, trim: true },
    ratings: {
      average: { type: Number, min: 0, max: 5, default: 0 },
      count: { type: Number, min: 0, default: 0 },
    },
    usedDetails: { type: UsedDeviceDetailsSchema },
    options: { type: [ProductOptionSchema], default: [] },
    featured: { type: Boolean, default: false, index: true },
    badge: { type: String, trim: true },
    popularity: { type: Number, default: 0, index: true },
  },
  { timestamps: true, collection: 'products' },
);

ProductSchema.pre('save', function syncProductFields(next) {
  if (this.images.length === 0 && this.imageUrl) {
    this.images = [this.imageUrl];
  } else if (!this.imageUrl && this.images.length > 0) {
    this.imageUrl = this.images[0];
  }
  this.inStock = this.stock > 0;
  if (this.specifications.length > 0 && this.specs.length === 0) {
    this.specs = this.specifications;
  } else if (this.specs.length > 0 && this.specifications.length === 0) {
    this.specifications = this.specs;
  }
  if (this.compareAtPrice && this.compareAtPrice > this.price) {
    this.discount.amount = this.compareAtPrice - this.price;
    this.discount.percent = Math.round(
      ((this.compareAtPrice - this.price) / this.compareAtPrice) * 100,
    );
  }
  next();
});

ProductSchema.index({ name: 'text', brand: 'text', description: 'text', shortDescription: 'text' });

export const Product: Model<IProduct> =
  (mongoose.models.Product as Model<IProduct>) ?? mongoose.model<IProduct>('Product', ProductSchema);
