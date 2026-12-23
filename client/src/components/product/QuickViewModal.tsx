import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Heart, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useQuickView } from '@/context/QuickViewContext';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useScrollLock } from '@/hooks/useScrollLock';
import { getStockStatus } from '@/lib/catalog';
import { drawerBackdropVariants, MYG_EASE } from '@/lib/motion';
import { cn } from '@/lib/cn';
import { Button } from '@/components/ui/Button';
import { ConditionBadge } from './ConditionBadge';
import { ProductPrice } from './ProductPrice';
import { RatingStars } from './RatingStars';
import { UsedDeviceSpecsCard } from './UsedDeviceSpecsCard';

export function QuickViewModal() {
  const { product, closeQuickView } = useQuickView();
  const { addItem } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const [selectedOption, setSelectedOption] = useState<string | undefined>();
  const [activeImage, setActiveImage] = useState<string>('');
  const [quantity, setQuantity] = useState(1);

  useScrollLock(Boolean(product));

  useEffect(() => {
    if (!product) return;
    setSelectedOption(product.options?.[0]?.values[0]);
    setActiveImage(product.gallery?.[0] ?? product.imageUrl);
    setQuantity(1);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeQuickView();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, closeQuickView]);

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view: ${product.name}`}
        >
          <motion.div
            variants={drawerBackdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={closeQuickView}
            className="absolute inset-0 bg-myg-black/65"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.28, ease: MYG_EASE }}
            className="relative z-10 grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto border border-myg-black bg-myg-white md:grid-cols-12"
          >
            <button
              type="button"
              onClick={closeQuickView}
              aria-label="Close quick view"
              className="absolute right-3 top-3 z-20 inline-flex h-9 w-9 items-center justify-center border border-myg-border bg-myg-white text-myg-black transition-colors hover:border-myg-black"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Left Image Gallery */}
            <div className="flex flex-col border-b border-myg-border bg-myg-surface md:col-span-6 md:border-b-0 md:border-r">
              <div className="aspect-square w-full overflow-hidden">
                <img
                  src={activeImage || product.imageUrl}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </div>
              {product.gallery && product.gallery.length > 1 && (
                <div className="flex gap-2 border-t border-myg-border bg-myg-white p-3">
                  {product.gallery.map((imgUrl, idx) => (
                    <button
                      key={`${imgUrl}-${idx}`}
                      type="button"
                      onClick={() => setActiveImage(imgUrl)}
                      className={cn(
                        'h-14 w-14 overflow-hidden border transition-colors',
                        activeImage === imgUrl ? 'border-myg-orange' : 'border-myg-border hover:border-myg-black',
                      )}
                    >
                      <img src={imgUrl} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Product Summary */}
            <div className="flex flex-col justify-between p-6 md:col-span-6 md:p-7">
              <div>
                <div className="flex flex-wrap items-center gap-2 pr-10">
                  <ConditionBadge condition={product.condition} grade={product.refurbishedGrade} />
                  {product.isDemoData && (
                    <span className="border border-myg-border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-myg-muted">
                      Demo Data
                    </span>
                  )}
                </div>

                <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-myg-muted">
                  {product.brand} · {product.sku}
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold leading-snug text-myg-black">
                  {product.name}
                </h2>

                {product.rating !== undefined && (
                  <RatingStars
                    rating={product.rating}
                    reviewCount={product.reviewCount}
                    className="mt-2"
                  />
                )}

                <div className="mt-4">
                  <ProductPrice price={product.price} compareAtPrice={product.compareAtPrice} size="lg" />
                </div>

                <p className="mt-3 text-sm leading-relaxed text-myg-muted">{product.description}</p>

                {product.usedDetails && (
                  <div className="mt-5">
                    <UsedDeviceSpecsCard details={product.usedDetails} compact />
                  </div>
                )}

                {product.options?.map((opt) => (
                  <div key={opt.label} className="mt-5">
                    <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-myg-black">
                      {opt.label}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {opt.values.map((val) => {
                        const active = (selectedOption ?? opt.values[0]) === val;
                        return (
                          <button
                            key={val}
                            type="button"
                            onClick={() => setSelectedOption(val)}
                            className={cn(
                              'border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors',
                              active
                                ? 'border-myg-black bg-myg-black text-myg-white'
                                : 'border-myg-border bg-myg-white text-myg-black hover:border-myg-black',
                            )}
                          >
                            {val}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-3 border-t border-myg-border pt-5">
                <div className="flex items-center gap-2.5">
                  <div className="inline-flex h-11 items-center border border-myg-border">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="inline-flex h-full w-9 items-center justify-center hover:bg-myg-surface"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-9 text-center font-mono text-xs tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      aria-label="Increase quantity"
                      className="inline-flex h-full w-9 items-center justify-center hover:bg-myg-surface"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <Button
                    variant="primary"
                    size="md"
                    fullWidth
                    disabled={getStockStatus(product) === 'out-of-stock'}
                    onClick={() => {
                      addItem(product, selectedOption, quantity);
                      closeQuickView();
                    }}
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>
                      {getStockStatus(product) === 'out-of-stock' ? 'Out of Stock' : 'Add to Bag'}
                    </span>
                  </Button>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(product)}
                    aria-label="Toggle wishlist"
                    className={cn(
                      'inline-flex h-11 w-11 shrink-0 items-center justify-center border transition-colors',
                      isWishlisted(product.id)
                        ? 'border-myg-orange bg-myg-orange text-myg-white'
                        : 'border-myg-border text-myg-black hover:border-myg-black',
                    )}
                  >
                    <Heart className={cn('h-4 w-4', isWishlisted(product.id) && 'fill-current')} />
                  </button>
                </div>

                <Link
                  to={`/product/${product.slug}`}
                  onClick={closeQuickView}
                  className="inline-flex w-full items-center justify-center gap-2 border border-myg-border py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-myg-black transition-colors hover:border-myg-black"
                >
                  <span>View Full Details</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

