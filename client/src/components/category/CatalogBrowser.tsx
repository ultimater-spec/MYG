import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Info, X } from 'lucide-react';
import { productsData } from '@/data/products';
import {
  filterAndSortProducts,
  getAvailableBrands,
  getPriceBounds,
} from '@/lib/catalog';
import { formatPrice } from '@/lib/format';
import { drawerBackdropVariants, drawerPanelVariants } from '@/lib/motion';
import { useScrollLock } from '@/hooks/useScrollLock';
import type { CategorySlug } from '@/types/category';
import type { ProductSortOption } from '@/types/product';
import { ProductGrid } from '@/components/product/ProductGrid';
import { CategoryFilterBar } from './CategoryFilterBar';
import { CatalogFilterPanel } from './CatalogFilterPanel';

interface CatalogBrowserProps {
  lockedCategory?: CategorySlug;
  emptyMessage?: string;
}

export function CatalogBrowser({ lockedCategory, emptyMessage }: CatalogBrowserProps) {
  const baseCatalog = useMemo(() => {
    const shoppable = productsData.filter((p) => p.category !== 'repair-services');
    if (lockedCategory) {
      return productsData.filter((p) => p.category === lockedCategory);
    }
    return shoppable;
  }, [lockedCategory]);

  const priceBounds = useMemo(() => getPriceBounds(baseCatalog), [baseCatalog]);
  const availableBrands = useMemo(() => getAvailableBrands(baseCatalog), [baseCatalog]);

  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | undefined>(undefined);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(priceBounds.max);
  const [availability, setAvailability] = useState<'all' | 'in-stock'>('all');
  const [minRating, setMinRating] = useState<number>(0);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<ProductSortOption>('popularity');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useScrollLock(mobileFiltersOpen);

  useEffect(() => {
    setSelectedBrands([]);
    setSelectedCategory(undefined);
    setMaxPrice(priceBounds.max);
    setAvailability('all');
    setMinRating(0);
    setSearch('');
  }, [lockedCategory, priceBounds.max]);

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand],
    );
  };

  const clearAll = () => {
    setSelectedCategory(undefined);
    setSelectedBrands([]);
    setMaxPrice(priceBounds.max);
    setAvailability('all');
    setMinRating(0);
    setSearch('');
  };

  const activeFilterCount =
    (selectedCategory ? 1 : 0) +
    selectedBrands.length +
    (maxPrice < priceBounds.max ? 1 : 0) +
    (availability === 'in-stock' ? 1 : 0) +
    (minRating > 0 ? 1 : 0);

  const hasActiveFilters = activeFilterCount > 0 || search.trim().length > 0;

  const filteredProducts = useMemo(() => {
    return filterAndSortProducts(baseCatalog, {
      category: lockedCategory ?? selectedCategory,
      brands: selectedBrands,
      maxPrice,
      availability,
      minRating,
      search,
      sort,
    });
  }, [
    baseCatalog,
    lockedCategory,
    selectedCategory,
    selectedBrands,
    maxPrice,
    availability,
    minRating,
    search,
    sort,
  ]);

  const panelProps = {
    showCategoryFilter: !lockedCategory,
    selectedCategory,
    onCategoryChange: setSelectedCategory,
    availableBrands,
    selectedBrands,
    onToggleBrand: toggleBrand,
    priceBounds,
    maxPrice,
    onMaxPriceChange: setMaxPrice,
    availability,
    onAvailabilityChange: setAvailability,
    minRating,
    onMinRatingChange: setMinRating,
    hasActiveFilters,
    onClearAll: clearAll,
  };

  return (
    <div>
      {/* Subtle Demo Inventory Notice */}
      <div className="mb-6 flex items-center gap-2.5 border border-myg-border bg-myg-surface px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-myg-muted">
        <Info className="h-3.5 w-3.5 shrink-0 text-myg-orange" />
        <span>
          Demo Inventory — Sample MYG catalogue data displayed for preview. Promo code:{' '}
          <strong className="text-myg-black">MYG10</strong>
        </span>
      </div>

      <CategoryFilterBar
        totalCount={filteredProducts.length}
        search={search}
        sort={sort}
        onSearchChange={setSearch}
        onSortChange={setSort}
        onOpenMobileFilters={() => setMobileFiltersOpen(true)}
        activeFilterCount={activeFilterCount}
      />

      {/* Active Filter Chips */}
      {hasActiveFilters && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {selectedCategory && (
            <button
              type="button"
              onClick={() => setSelectedCategory(undefined)}
              className="inline-flex items-center gap-1.5 border border-myg-black bg-myg-black px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-myg-white"
            >
              <span>{selectedCategory.replace(/-/g, ' ')}</span>
              <X className="h-3 w-3" />
            </button>
          )}
          {selectedBrands.map((brand) => (
            <button
              key={brand}
              type="button"
              onClick={() => toggleBrand(brand)}
              className="inline-flex items-center gap-1.5 border border-myg-border bg-myg-surface px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-myg-black hover:border-myg-black"
            >
              <span>{brand}</span>
              <X className="h-3 w-3" />
            </button>
          ))}
          {maxPrice < priceBounds.max && (
            <button
              type="button"
              onClick={() => setMaxPrice(priceBounds.max)}
              className="inline-flex items-center gap-1.5 border border-myg-border bg-myg-surface px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-myg-black hover:border-myg-black"
            >
              <span>Up to {formatPrice(maxPrice)}</span>
              <X className="h-3 w-3" />
            </button>
          )}
          {availability === 'in-stock' && (
            <button
              type="button"
              onClick={() => setAvailability('all')}
              className="inline-flex items-center gap-1.5 border border-myg-border bg-myg-surface px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-myg-black hover:border-myg-black"
            >
              <span>In Stock Only</span>
              <X className="h-3 w-3" />
            </button>
          )}
          {minRating > 0 && (
            <button
              type="button"
              onClick={() => setMinRating(0)}
              className="inline-flex items-center gap-1.5 border border-myg-border bg-myg-surface px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-myg-black hover:border-myg-black"
            >
              <span>{minRating}+ Stars</span>
              <X className="h-3 w-3" />
            </button>
          )}
          <button
            type="button"
            onClick={clearAll}
            className="ml-1 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-myg-orange hover:underline"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Main Layout: Sidebar + Responsive 3-Col Grid */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-[132px] border border-myg-border bg-myg-white p-5">
            <CatalogFilterPanel {...panelProps} />
          </div>
        </aside>

        <div className="lg:col-span-9">
          <ProductGrid
            products={filteredProducts}
            columns={3}
            emptyMessage={emptyMessage ?? 'No products match your selected filters.'}
          />
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <div
            className="fixed inset-0 z-50 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Filter products"
          >
            <motion.div
              variants={drawerBackdropVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={() => setMobileFiltersOpen(false)}
              className="absolute inset-0 bg-myg-black/50"
            />
            <motion.div
              variants={drawerPanelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-myg-white"
            >
              <div className="flex h-[68px] items-center justify-between border-b border-myg-border px-5">
                <span className="font-display text-sm font-bold uppercase tracking-[0.06em]">
                  Filters ({filteredProducts.length})
                </span>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                  className="inline-flex h-9 w-9 items-center justify-center border border-myg-border"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-5">
                <CatalogFilterPanel {...panelProps} />
              </div>
              <div className="border-t border-myg-border p-4">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="h-11 w-full bg-myg-black font-display text-xs font-semibold uppercase tracking-[0.08em] text-myg-white"
                >
                  Show {filteredProducts.length} Results
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

