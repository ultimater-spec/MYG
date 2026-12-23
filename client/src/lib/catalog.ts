import type { Product, ProductQueryParams, StockStatus } from '@/types/product';

export function getStockStatus(product: Product): StockStatus {
  if (!product.inStock || product.stockCount === 0) return 'out-of-stock';
  if (product.stockCount !== undefined && product.stockCount <= 5) return 'low-stock';
  return 'in-stock';
}

export function getAvailableBrands(products: Product[]): { brand: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const product of products) {
    counts.set(product.brand, (counts.get(product.brand) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([brand, count]) => ({ brand, count }))
    .sort((a, b) => a.brand.localeCompare(b.brand));
}

export function getPriceBounds(products: Product[]): { min: number; max: number } {
  if (products.length === 0) return { min: 0, max: 2000 };
  let min = Infinity;
  let max = -Infinity;
  for (const p of products) {
    if (p.price < min) min = p.price;
    if (p.price > max) max = p.price;
  }
  return {
    min: Math.floor(min / 10) * 10,
    max: Math.ceil(max / 50) * 50,
  };
}

export function filterAndSortProducts(
  source: Product[],
  params: ProductQueryParams = {},
): Product[] {
  let results = [...source];

  if (params.category) {
    results = results.filter((p) => p.category === params.category);
  }

  if (params.condition) {
    results = results.filter((p) => p.condition === params.condition);
  }

  if (params.featured) {
    results = results.filter((p) => p.featured);
  }

  if (params.brands && params.brands.length > 0) {
    const allowed = new Set(params.brands);
    results = results.filter((p) => allowed.has(p.brand));
  }

  if (params.minPrice !== undefined) {
    results = results.filter((p) => p.price >= params.minPrice!);
  }

  if (params.maxPrice !== undefined) {
    results = results.filter((p) => p.price <= params.maxPrice!);
  }

  if (params.availability === 'in-stock') {
    results = results.filter((p) => p.inStock);
  }

  if (params.minRating !== undefined && params.minRating > 0) {
    results = results.filter((p) => (p.rating ?? 0) >= params.minRating!);
  }

  if (params.search && params.search.trim()) {
    const q = params.search.trim().toLowerCase();
    results = results.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        (p.usedDetails?.color.toLowerCase().includes(q) ?? false) ||
        (p.usedDetails?.storage.toLowerCase().includes(q) ?? false),
    );
  }

  switch (params.sort) {
    case 'popularity':
      results.sort((a, b) => (b.popularity ?? 0) - (a.popularity ?? 0));
      break;
    case 'newest':
      results.sort((a, b) => {
        const tA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const tB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        return tB - tA;
      });
      break;
    case 'price-asc':
      results.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      results.sort((a, b) => b.price - a.price);
      break;
    case 'featured':
    default:
      results.sort(
        (a, b) =>
          Number(Boolean(b.featured)) - Number(Boolean(a.featured)) ||
          (b.popularity ?? 0) - (a.popularity ?? 0),
      );
      break;
  }

  if (params.limit && params.limit > 0) {
    results = results.slice(0, params.limit);
  }

  return results;
}

