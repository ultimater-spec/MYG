import type { CategorySlug } from './category';

export type ProductCondition = 'new' | 'refurbished' | 'luxury' | 'accessory' | 'service';

export type RefurbishedGrade = 'A+' | 'A' | 'B';

export type StockStatus = 'in-stock' | 'low-stock' | 'out-of-stock';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  verified: boolean;
}

export interface UsedDeviceDetails {
  condition: string;
  batteryHealth: string;
  storage: string;
  ram: string;
  color: string;
  warranty: string;
  accessoriesIncluded: string[];
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  brand: string;
  category: CategorySlug;
  condition: ProductCondition;
  refurbishedGrade?: RefurbishedGrade;
  price: number;
  compareAtPrice?: number;
  shortDescription: string;
  description: string;
  imageUrl: string;
  gallery?: string[];
  inStock: boolean;
  stockCount?: number;
  featured?: boolean;
  badge?: string;
  warranty?: string;
  rating?: number;
  reviewCount?: number;
  popularity?: number;
  createdAt?: string;
  isDemoData?: boolean;
  usedDetails?: UsedDeviceDetails;
  reviews?: ProductReview[];
  specs: ProductSpec[];
  options?: {
    label: string;
    values: string[];
  }[];
}

export type ProductSortOption =
  | 'featured'
  | 'popularity'
  | 'newest'
  | 'price-asc'
  | 'price-desc';

export interface ProductQueryParams {
  category?: CategorySlug;
  condition?: ProductCondition;
  brands?: string[];
  minPrice?: number;
  maxPrice?: number;
  availability?: 'all' | 'in-stock';
  minRating?: number;
  search?: string;
  featured?: boolean;
  sort?: ProductSortOption;
  page?: number;
  limit?: number;
}
