import { env } from '@/config/env';
import { productsData } from '@/data/products';
import { filterAndSortProducts } from '@/lib/catalog';
import type { ApiResponse } from '@/types/api';
import type { Product, ProductQueryParams } from '@/types/product';
import { apiRequest } from './apiClient';

export async function getProducts(params?: ProductQueryParams): Promise<Product[]> {
  if (!env.useLiveApi) {
    return filterAndSortProducts(productsData, params);
  }

  try {
    const res = await apiRequest<ApiResponse<Product[]>>('/products', {
      params: params as Record<string, string | number | boolean | undefined>,
    });
    return filterAndSortProducts(res.data, params);
  } catch {
    return filterAndSortProducts(productsData, params);
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (!env.useLiveApi) {
    return productsData.find((p) => p.slug === slug) ?? null;
  }

  try {
    const res = await apiRequest<ApiResponse<Product>>(`/products/${slug}`);
    return res.data;
  } catch {
    return productsData.find((p) => p.slug === slug) ?? null;
  }
}
