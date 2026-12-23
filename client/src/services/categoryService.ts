import { env } from '@/config/env';
import { categoriesData } from '@/data/categories';
import type { ApiResponse } from '@/types/api';
import type { Category, CategorySlug } from '@/types/category';
import { apiRequest } from './apiClient';

export async function getCategories(): Promise<Category[]> {
  if (!env.useLiveApi) {
    return categoriesData;
  }

  try {
    const res = await apiRequest<ApiResponse<Category[]>>('/categories');
    return res.data;
  } catch {
    return categoriesData;
  }
}

export async function getCategoryBySlug(slug: CategorySlug | string): Promise<Category | null> {
  if (!env.useLiveApi) {
    return categoriesData.find((item) => item.slug === slug) ?? null;
  }

  try {
    const res = await apiRequest<ApiResponse<Category>>(`/categories/${slug}`);
    return res.data;
  } catch {
    return categoriesData.find((item) => item.slug === slug) ?? null;
  }
}

