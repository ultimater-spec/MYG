import type { Product } from '@/types/product';
import { Skeleton } from '@/components/ui/Skeleton';
import { StaggerGrid } from '@/animations/StaggerGrid';
import { cn } from '@/lib/cn';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  loading?: boolean;
  columns?: 3 | 4;
  emptyMessage?: string;
}

export function ProductGrid({
  products,
  loading = false,
  columns = 4,
  emptyMessage = 'No products match the current filters.',
}: ProductGridProps) {
  const gridCols =
    columns === 3
      ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';

  if (loading) {
    return (
      <div className={cn('grid gap-4', gridCols)}>
        {Array.from({ length: columns === 3 ? 6 : 4 }).map((_, idx) => (
          <div key={idx} className="border border-myg-border p-4">
            <Skeleton className="aspect-square w-full" />
            <Skeleton className="mt-4 h-3 w-20" />
            <Skeleton className="mt-2 h-5 w-3/4" />
            <Skeleton className="mt-4 h-9 w-full" />
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="border border-myg-border bg-myg-surface px-6 py-16 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-myg-muted">
          {emptyMessage}
        </p>
      </div>
    );
  }

  return (
    <StaggerGrid className={cn('grid gap-4', gridCols)}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </StaggerGrid>
  );
}
