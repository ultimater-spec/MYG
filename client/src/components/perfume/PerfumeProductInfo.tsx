import { useRef } from 'react';
import { ArrowUpRight, CheckCircle2, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Product } from '@/types/product';
import { getStockStatus } from '@/lib/catalog';
import { calculateSavingsPercent, formatPrice } from '@/lib/format';
import { cn } from '@/lib/cn';
import type { PerfumeVisualConfig } from './perfumeData';

interface PerfumeProductInfoProps {
  products: Product[];
  selectedProduct: Product;
  selectedSize: string;
  visual: PerfumeVisualConfig;
  onSelectProduct: (product: Product) => void;
  onSelectSize: (size: string) => void;
  onAddToCart: (originRect: DOMRect | null) => void;
}

export function PerfumeProductInfo({
  products,
  selectedProduct,
  selectedSize,
  visual,
  onSelectProduct,
  onSelectSize,
  onAddToCart,
}: PerfumeProductInfoProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const stockStatus = getStockStatus(selectedProduct);
  const savings = calculateSavingsPercent(selectedProduct.price, selectedProduct.compareAtPrice);
  const sizes = selectedProduct.options?.[0]?.values ?? ['100 ml'];

  const handleClick = () => {
    if (stockStatus === 'out-of-stock') return;
    const rect = buttonRef.current?.getBoundingClientRect() ?? null;
    onAddToCart(rect);
  };

  return (
    <div className="border-t border-[#C9A96E]/35 bg-[#F6F0E6] py-20 text-[#1A1714] lg:py-28">
      <div className="mx-auto w-full max-w-container px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left: Product Switcher across real MYG Perfumes */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8A6C37]">
              Curated Collection · {products.length} Editions
            </p>
            <h3 className="pf-serif mt-2 text-4xl font-medium leading-[1.05] text-[#1A1714] sm:text-5xl">
              Select Your Signature
            </h3>

            <div className="mt-8 divide-y divide-[#C9A96E]/35 border-y border-[#C9A96E]/35">
              {products.map((item) => {
                const isSelected = item.id === selectedProduct.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    className={cn(
                      'flex w-full items-center justify-between gap-4 px-3 py-4 text-left transition-colors',
                      isSelected
                        ? 'bg-[#1A1714] text-[#F6F0E6]'
                        : 'text-[#1A1714] hover:bg-[#EFE5D2]',
                    )}
                  >
                    <div>
                      <p
                        className={cn(
                          'font-mono text-[10px] uppercase tracking-[0.14em]',
                          isSelected ? 'text-[#E8D5B0]' : 'text-[#8A6C37]',
                        )}
                      >
                        {item.brand}
                      </p>
                      <p className="pf-serif mt-0.5 text-xl font-medium">{item.name}</p>
                    </div>
                    <span className="shrink-0 font-mono text-xs font-medium tabular-nums">
                      {formatPrice(item.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Active Perfume Showcase & Live Purchase Panel */}
          <div className="border border-[#C9A96E]/45 bg-[#FFFDF8] p-7 sm:p-10 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.14em]">
                <span className="text-[#9C7A40]">{selectedProduct.brand}</span>
                <span className="text-[#C9A96E]">·</span>
                <span className="text-[#5C5142]">{visual.concentrationLabel}</span>
              </div>

              <span
                className={cn(
                  'inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em]',
                  stockStatus === 'in-stock' && 'border-emerald-800/25 bg-emerald-50 text-emerald-900',
                  stockStatus === 'low-stock' && 'border-[#C9A96E] bg-[#F6F0E6] text-[#8A6C37]',
                  stockStatus === 'out-of-stock' && 'border-[#1A1714] bg-[#1A1714] text-[#F6F0E6]',
                )}
              >
                <CheckCircle2 className="h-3 w-3" />
                {stockStatus === 'in-stock'
                  ? 'In Stock'
                  : stockStatus === 'low-stock'
                    ? `Only ${selectedProduct.stockCount} Left`
                    : 'Out of Stock'}
              </span>
            </div>

            <h4 className="pf-serif mt-4 text-4xl font-medium leading-[1.06] text-[#1A1714] sm:text-5xl">
              {selectedProduct.name}
            </h4>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#4D4438] sm:text-base">
              {selectedProduct.description}
            </p>

            {/* Real Price from MYG Product Data */}
            <div className="mt-7 flex flex-wrap items-baseline gap-3 border-y border-[#C9A96E]/35 py-5 tabular-nums">
              <span className="pf-serif text-4xl font-semibold text-[#1A1714]">
                {formatPrice(selectedProduct.price)}
              </span>
              {selectedProduct.compareAtPrice && selectedProduct.compareAtPrice > selectedProduct.price && (
                <span className="font-mono text-sm text-[#8A7D6A] line-through">
                  {formatPrice(selectedProduct.compareAtPrice)}
                </span>
              )}
              {savings && (
                <span className="bg-[#1A1714] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#E8D5B0]">
                  Save {savings}%
                </span>
              )}
              {selectedProduct.warranty && (
                <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.12em] text-[#8A6C37]">
                  {selectedProduct.warranty}
                </span>
              )}
            </div>

            {/* Bottle Size Selector */}
            <div className="mt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E5B3B]">
                Select Bottle Size
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => onSelectSize(size)}
                      className={cn(
                        'min-w-[84px] border px-5 py-2.5 font-mono text-xs uppercase tracking-[0.1em] transition-colors',
                        active
                          ? 'border-[#1A1714] bg-[#1A1714] text-[#F6F0E6]'
                          : 'border-[#C9A96E]/60 bg-transparent text-[#1A1714] hover:border-[#1A1714]',
                      )}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                ref={buttonRef}
                type="button"
                disabled={stockStatus === 'out-of-stock'}
                onClick={handleClick}
                className="inline-flex h-13 flex-1 items-center justify-center gap-2.5 bg-[#1A1714] px-8 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#F6F0E6] transition-colors hover:bg-[#9C7A40] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <ShoppingBag className="h-4 w-4 text-[#E8D5B0]" />
                <span>
                  {stockStatus === 'out-of-stock'
                    ? 'Currently Unavailable'
                    : `Add to Bag — ${formatPrice(selectedProduct.price)}`}
                </span>
              </button>

              <Link
                to={`/product/${selectedProduct.slug}`}
                className="inline-flex h-13 items-center justify-center gap-2 border border-[#1A1714] px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#1A1714] transition-colors hover:bg-[#EFE5D2]"
              >
                <span>Details</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

