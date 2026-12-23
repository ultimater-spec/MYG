import { Star, X } from 'lucide-react';
import { categoriesData } from '@/data/categories';
import type { CategorySlug } from '@/types/category';
import { formatPrice } from '@/lib/format';
import { cn } from '@/lib/cn';

export interface CatalogFilterPanelProps {
  showCategoryFilter: boolean;
  selectedCategory?: CategorySlug;
  onCategoryChange?: (slug?: CategorySlug) => void;
  availableBrands: { brand: string; count: number }[];
  selectedBrands: string[];
  onToggleBrand: (brand: string) => void;
  priceBounds: { min: number; max: number };
  maxPrice: number;
  onMaxPriceChange: (price: number) => void;
  availability: 'all' | 'in-stock';
  onAvailabilityChange: (value: 'all' | 'in-stock') => void;
  minRating: number;
  onMinRatingChange: (value: number) => void;
  hasActiveFilters: boolean;
  onClearAll: () => void;
}

const shoppableCategories = categoriesData.filter((c) => c.slug !== 'repair-services');

export function CatalogFilterPanel({
  showCategoryFilter,
  selectedCategory,
  onCategoryChange,
  availableBrands,
  selectedBrands,
  onToggleBrand,
  priceBounds,
  maxPrice,
  onMaxPriceChange,
  availability,
  onAvailabilityChange,
  minRating,
  onMinRatingChange,
  hasActiveFilters,
  onClearAll,
}: CatalogFilterPanelProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-myg-border pb-3">
        <h2 className="font-display text-sm font-bold uppercase tracking-[0.06em] text-myg-black">
          Refine Results
        </h2>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearAll}
            className="inline-flex items-center gap-1 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-myg-orange hover:underline"
          >
            <X className="h-3 w-3" />
            Clear All
          </button>
        )}
      </div>

      {/* Category Filter */}
      {showCategoryFilter && onCategoryChange && (
        <fieldset className="border-b border-myg-border pb-5">
          <legend className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-myg-muted">
            Category
          </legend>
          <div className="space-y-1.5">
            <button
              type="button"
              onClick={() => onCategoryChange(undefined)}
              className={cn(
                'flex w-full items-center justify-between px-2.5 py-1.5 text-left text-xs transition-colors',
                !selectedCategory
                  ? 'bg-myg-black font-semibold text-myg-white'
                  : 'text-myg-black hover:bg-myg-surface',
              )}
            >
              <span>All Categories</span>
            </button>
            {shoppableCategories.map((cat) => {
              const active = selectedCategory === cat.slug;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onCategoryChange(cat.slug)}
                  className={cn(
                    'flex w-full items-center justify-between px-2.5 py-1.5 text-left text-xs transition-colors',
                    active
                      ? 'bg-myg-orange font-semibold text-myg-white'
                      : 'text-myg-black hover:bg-myg-surface',
                  )}
                >
                  <span>{cat.shortName}</span>
                  <span className="font-mono text-[10px] opacity-70">{cat.index}</span>
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      {/* Brand Multi-Select */}
      <fieldset className="border-b border-myg-border pb-5">
        <legend className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-myg-muted">
          Brand
        </legend>
        <div className="space-y-2">
          {availableBrands.map(({ brand, count }) => {
            const checked = selectedBrands.includes(brand);
            return (
              <label
                key={brand}
                className="flex cursor-pointer items-center justify-between gap-2 text-xs text-myg-black"
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleBrand(brand)}
                    className="h-3.5 w-3.5 accent-[#FF6A00]"
                  />
                  <span className={checked ? 'font-semibold' : undefined}>{brand}</span>
                </span>
                <span className="font-mono text-[10px] text-myg-muted tabular-nums">{count}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Price Range */}
      <fieldset className="border-b border-myg-border pb-5">
        <div className="mb-3 flex items-center justify-between">
          <legend className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-myg-muted">
            Max Price
          </legend>
          <span className="font-mono text-xs font-semibold text-myg-black tabular-nums">
            {formatPrice(maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min={priceBounds.min}
          max={priceBounds.max}
          step={10}
          value={maxPrice}
          onChange={(e) => onMaxPriceChange(Number(e.target.value))}
          aria-label="Maximum price filter"
          className="h-1.5 w-full cursor-pointer appearance-none bg-myg-border accent-[#FF6A00]"
        />
        <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-myg-muted tabular-nums">
          <span>{formatPrice(priceBounds.min)}</span>
          <span>{formatPrice(priceBounds.max)}</span>
        </div>
      </fieldset>

      {/* Availability */}
      <fieldset className="border-b border-myg-border pb-5">
        <legend className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-myg-muted">
          Availability
        </legend>
        <div className="grid grid-cols-2 gap-1.5">
          {(
            [
              { value: 'all', label: 'Show All' },
              { value: 'in-stock', label: 'In Stock' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onAvailabilityChange(opt.value)}
              className={cn(
                'border px-2.5 py-2 font-mono text-[10px] uppercase tracking-[0.08em] transition-colors',
                availability === opt.value
                  ? 'border-myg-black bg-myg-black text-myg-white'
                  : 'border-myg-border bg-myg-white text-myg-black hover:border-myg-black',
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </fieldset>

      {/* Customer Rating */}
      <fieldset>
        <legend className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-myg-muted">
          Customer Rating
        </legend>
        <div className="space-y-1.5">
          {[
            { value: 0, label: 'All Ratings' },
            { value: 4.5, label: '4.5 & Up' },
            { value: 4.0, label: '4.0 & Up' },
          ].map((opt) => {
            const active = minRating === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onMinRatingChange(opt.value)}
                className={cn(
                  'flex w-full items-center justify-between border px-3 py-2 text-xs transition-colors',
                  active
                    ? 'border-myg-orange bg-myg-orange-soft font-semibold text-myg-black'
                    : 'border-myg-border bg-myg-white text-myg-black hover:border-myg-black',
                )}
              >
                <span className="inline-flex items-center gap-1.5">
                  {opt.value > 0 && <Star className="h-3.5 w-3.5 fill-myg-orange text-myg-orange" />}
                  {opt.label}
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>
    </div>
  );
}

