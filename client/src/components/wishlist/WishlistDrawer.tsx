import { AnimatePresence, motion } from 'framer-motion';
import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useWishlist } from '@/context/WishlistContext';
import { useCart } from '@/context/CartContext';
import { useScrollLock } from '@/hooks/useScrollLock';
import { formatPrice } from '@/lib/format';
import { drawerBackdropVariants, drawerPanelVariants } from '@/lib/motion';
import { Button } from '@/components/ui/Button';

export function WishlistDrawer() {
  const { items, isOpen, count, closeWishlist, removeFromWishlist } = useWishlist();
  const { addItem } = useCart();
  useScrollLock(isOpen);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50"
          role="dialog"
          aria-modal="true"
          aria-label="Saved wishlist"
        >
          <motion.div
            variants={drawerBackdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={closeWishlist}
            className="absolute inset-0 bg-myg-black/50"
          />

          <motion.aside
            variants={drawerPanelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-myg-white"
          >
            <div className="flex h-[72px] items-center justify-between border-b border-myg-border px-6">
              <div className="flex items-center gap-2.5">
                <Heart className="h-4 w-4 text-myg-orange" />
                <h2 className="font-display text-base font-bold uppercase tracking-[0.04em]">
                  Wishlist ({count})
                </h2>
              </div>
              <button
                type="button"
                onClick={closeWishlist}
                aria-label="Close wishlist"
                className="inline-flex h-9 w-9 items-center justify-center border border-myg-border transition-colors hover:border-myg-black"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <span className="inline-flex h-12 w-12 items-center justify-center border border-myg-border bg-myg-surface">
                  <Heart className="h-5 w-5 text-myg-muted" />
                </span>
                <p className="mt-4 font-display text-lg font-bold text-myg-black">
                  Nothing saved yet
                </p>
                <p className="mt-1 text-sm text-myg-muted">
                  Tap the heart icon on any item to compare or revisit later.
                </p>
                <Link to="/shop" onClick={closeWishlist} className="mt-6">
                  <Button variant="secondary">Explore Catalogue</Button>
                </Link>
              </div>
            ) : (
              <div className="flex-1 divide-y divide-myg-border overflow-y-auto px-6">
                {items.map((product) => (
                  <div key={product.id} className="flex gap-4 py-4">
                    <Link
                      to={`/product/${product.slug}`}
                      onClick={closeWishlist}
                      className="h-20 w-20 shrink-0 overflow-hidden border border-myg-border bg-myg-surface"
                    >
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-myg-muted">
                            {product.brand}
                          </p>
                          <Link
                            to={`/product/${product.slug}`}
                            onClick={closeWishlist}
                            className="font-display text-sm font-bold leading-snug text-myg-black hover:text-myg-orange"
                          >
                            {product.name}
                          </Link>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromWishlist(product.id)}
                          aria-label={`Remove ${product.name} from wishlist`}
                          className="text-myg-muted hover:text-myg-orange"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-bold text-myg-black tabular-nums">
                          {formatPrice(product.price)}
                        </span>
                        <button
                          type="button"
                          disabled={!product.inStock}
                          onClick={() => {
                            addItem(product);
                            removeFromWishlist(product.id);
                            closeWishlist();
                          }}
                          className="inline-flex h-8 items-center gap-1.5 border border-myg-black bg-myg-black px-3 font-mono text-[10px] uppercase tracking-[0.1em] text-myg-white transition-colors hover:border-myg-orange hover:bg-myg-orange disabled:border-myg-border disabled:bg-myg-surface disabled:text-myg-muted"
                        >
                          <ShoppingBag className="h-3 w-3" />
                          {product.inStock ? 'Move to Bag' : 'Out of Stock'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

