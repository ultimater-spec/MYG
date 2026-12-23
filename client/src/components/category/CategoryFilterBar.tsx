import { Search, SlidersHorizontal } from 'lucide-react';
import type { ProductSortOption } from '@/types/product';

interface CategoryFilterBarProps {
  totalCount: number;
  search: string;
  sort: ProductSortOption;
  onSearchChange: (value: string) => void;
  onSortChange: (value: ProductSortOption) => void;
  onOpenMobileFilters?: () => void;
  activeFilterCount?: number;
}

export function CategoryFilterBar({
  totalCount,
  search,
  sort,
  onSearchChange,
  onSortChange,
  onOpenMobileFilters,
  activeFilterCount = 0,
}: CategoryFilterBarProps) {
  return (
    <div className="flex flex-col gap-3 border border-myg-border bg-myg-surface p-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-1 items-center gap-2">
        {onOpenMobileFilters && (
          <button
            type="button"
            onClick={onOpenMobileFilters}
            className="inline-flex h-10 shrink-0 items-center gap-2 border border-myg-black bg-myg-white px-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-myg-black transition-colors hover:bg-myg-black hover:text-myg-white lg:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="inline-flex h-4 min-w-4 items-center justify-center bg-myg-orange px-1 text-[10px] font-semibold text-myg-white">
                {activeFilterCount}
              </span>
            )}
          </button>
        )}

        <div className="flex flex-1 items-center gap-2 border border-myg-border bg-myg-white px-3">
          <Search className="h-4 w-4 shrink-0 text-myg-muted" aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search models, brands, colour, or storage..."
            aria-label="Search products"
            className="h-10 w-full bg-transparent text-sm text-myg-black placeholder:text-myg-muted/75 focus:outline-none"
          />
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 sm:justify-end">
        <span className="whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.1em] text-myg-muted tabular-nums">
          {totalCount} {totalCount === 1 ? 'Product' : 'Products'}
        </span>

        <select
          aria-label="Sort products"
          value={sort}
          onChange={(e) => onSortChange(e.target.value as ProductSortOption)}
          className="h-10 border border-myg-border bg-myg-white px-3 font-mono text-[11px] uppercase tracking-[0.08em] text-myg-black focus:border-myg-black focus:outline-none"
        >
          <option value="popularity">Sort: Popularity</option>
          <option value="newest">Sort: Newest</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="featured">Sort: Featured</option>
        </select>
      </div>
    </div>
  );
}
