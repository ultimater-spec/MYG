import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Heart, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Product } from '@/types/product';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useQuickView } from '@/context/QuickViewContext';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { getStockStatus } from '@/lib/catalog';
import { calculateSavingsPercent } from '@/lib/format';
import { cn } from '@/lib/cn';
import { ConditionBadge } from './ConditionBadge';
import { ProductPrice } from './ProductPrice';
import { RatingStars } from './RatingStars';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { openQuickView } = useQuickView();
  const canHover = useMediaQuery('(hover: hover) and (pointer: fine)');
  const reducedMotion = useReducedMotion();
  const enableTilt = canHover && !reducedMotion;
  const cardRef = useRef<HTMLElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const wishlisted = isWishlisted(product.id);
  const stockStatus = getStockStatus(product);
  const discountPct = calculateSavingsPercent(product.price, product.compareAtPrice);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!enableTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rotateX: -py * 5.5, rotateY: px * 5.5 });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.article
      ref={cardRef}
      data-stagger-item
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={enableTilt ? { rotateX: tilt.rotateX, rotateY: tilt.rotateY } : undefined}
      transition={{ type: 'spring', stiffness: 260, damping: 24, mass: 0.6 }}
      style={enableTilt ? { transformPerspective: 1000, transformStyle: 'preserve-3d' } : undefined}
      className="group relative flex h-full flex-col border border-myg-border bg-myg-white transition-colors duration-200 hover:border-myg-black"
    >
      {/* Image Stage */}
      <div className="relative aspect-square overflow-hidden bg-myg-surface">
        <Link to={`/product/${product.slug}`} className="block h-full w-full">
          <img
            src={product.imageUrl}
            alt={product.name}
            loading="lazy"
            className={cn(
              'h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105',
              stockStatus === 'out-of-stock' && 'opacity-65 grayscale-[30%]',
            )}
          />
        </Link>

        {/* Top-left Status & Condition Badges */}
        <div className="pointer-events-none absolute left-3 top-3 flex max-w-[75%] flex-wrap items-center gap-1.5">
          <ConditionBadge condition={product.condition} grade={product.refurbishedGrade} />
          {discountPct && (
            <span className="bg-myg-orange px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-myg-white">
              -{discountPct}%
            </span>
          )}
        </div>

        {/* Top-right Quick Actions: Wishlist + Quick View */}
        <div className="absolute right-3 top-3 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => toggleWishlist(product)}
            aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            aria-pressed={wishlisted}
            className={cn(
              'inline-flex h-8 w-8 items-center justify-center border transition-colors',
              wishlisted
                ? 'border-myg-orange bg-myg-orange text-myg-white'
                : 'border-myg-black/15 bg-myg-white text-myg-black hover:border-myg-black',
            )}
          >
            <Heart className={cn('h-3.5 w-3.5', wishlisted && 'fill-current')} />
          </button>

          <button
            type="button"
            onClick={() => openQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            className="inline-flex h-8 w-8 items-center justify-center border border-myg-black/15 bg-myg-white text-myg-black transition-colors hover:border-myg-black hover:bg-myg-black hover:text-myg-white"
          >
            <Eye className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Bottom Availability Bar */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
          <span
            className={cn(
              'inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.1em]',
              stockStatus === 'in-stock' && 'border-myg-border bg-myg-white/95 text-myg-black',
              stockStatus === 'low-stock' && 'border-myg-orange bg-myg-white text-myg-orange',
              stockStatus === 'out-of-stock' && 'border-myg-black bg-myg-black text-myg-white',
            )}
          >
            <span
              className={cn(
                'h-1.5 w-1.5',
                stockStatus === 'in-stock' && 'bg-emerald-600',
                stockStatus === 'low-stock' && 'bg-myg-orange',
                stockStatus === 'out-of-stock' && 'bg-myg-white/60',
              )}
            />
            {stockStatus === 'in-stock'
              ? 'In Stock'
              : stockStatus === 'low-stock'
                ? `Only ${product.stockCount} Left`
                : 'Out of Stock'}
          </span>
        </div>
      </div>

      {/* Product Copy & Actions */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-myg-muted">
              {product.brand}
            </p>
            {product.rating !== undefined && (
              <RatingStars
                rating={product.rating}
                reviewCount={product.reviewCount}
                size="xs"
              />
            )}
          </div>

          <Link to={`/product/${product.slug}`} className="mt-1.5 block">
            <h3 className="font-display text-lg font-bold leading-snug text-myg-black transition-colors group-hover:text-myg-orange">
              {product.name}
            </h3>
          </Link>

          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-myg-muted">
            {product.shortDescription}
          </p>

          {/* Compact Certified Used Mobile Specs Strip */}
          {product.usedDetails && (
            <div className="mt-3 grid grid-cols-2 gap-1 border-t border-myg-border pt-3 font-mono text-[10px] uppercase tracking-[0.06em] text-myg-black/85">
              <span className="truncate bg-myg-surface px-2 py-1">
                BAT: <strong className="text-myg-orange">{product.usedDetails.batteryHealth.split(' ')[0]}</strong>
              </span>
              <span className="truncate bg-myg-surface px-2 py-1">
                {product.usedDetails.storage} / {product.usedDetails.ram}
              </span>
              <span className="col-span-2 truncate bg-myg-surface px-2 py-1 text-myg-muted">
                {product.usedDetails.color} · {product.warranty ?? '12-Mo Warranty'}
              </span>
            </div>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between gap-2 border-t border-myg-border pt-4">
          <ProductPrice price={product.price} compareAtPrice={product.compareAtPrice} size="sm" />

          <button
            type="button"
            disabled={stockStatus === 'out-of-stock'}
            onClick={() => addItem(product)}
            aria-label={`Add ${product.name} to bag`}
            className="inline-flex h-9 shrink-0 items-center gap-1.5 border border-myg-black bg-myg-black px-3 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-myg-white transition-colors hover:border-myg-orange hover:bg-myg-orange disabled:cursor-not-allowed disabled:border-myg-border disabled:bg-myg-surface disabled:text-myg-muted"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{stockStatus === 'out-of-stock' ? 'Sold' : 'Add'}</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}
