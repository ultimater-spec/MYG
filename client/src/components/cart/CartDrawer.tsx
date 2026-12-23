import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '@/context/CartContext';
import { useScrollLock } from '@/hooks/useScrollLock';
import { Button } from '@/components/ui/Button';
import { formatPrice } from '@/lib/format';
import { drawerBackdropVariants, drawerPanelVariants } from '@/lib/motion';
import { CartItemRow } from './CartItemRow';

export function CartDrawer() {
  const {
    items,
    isOpen,
    itemCount,
    originalSubtotal,
    subtotal,
    productDiscount,
    promoDiscount,
    totalDiscount,
    finalTotal,
    promoCode,
    promoLabel,
    closeCart,
    updateQuantity,
    removeItem,
    applyPromoCode,
    removePromoCode,
    clearCart,
  } = useCart();

  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{ ok: boolean; message: string } | null>(null);
  const [checkoutNotice, setCheckoutNotice] = useState(false);

  useScrollLock(isOpen);

  const handleApplyPromo = (e: FormEvent) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    setPromoFeedback(res);
    if (res.ok) setPromoInput('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
        >
          <motion.div
            variants={drawerBackdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={closeCart}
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
                <ShoppingBag className="h-4 w-4 text-myg-black" />
                <h2 className="font-display text-base font-bold uppercase tracking-[0.04em]">
                  Your Bag ({itemCount})
                </h2>
              </div>
              <div className="flex items-center gap-2">
                {items.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      clearCart();
                      setPromoFeedback(null);
                      setCheckoutNotice(false);
                    }}
                    className="inline-flex h-9 items-center gap-1 px-2 font-mono text-[10px] uppercase tracking-[0.1em] text-myg-muted transition-colors hover:text-myg-orange"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  onClick={closeCart}
                  aria-label="Close shopping bag"
                  className="inline-flex h-9 w-9 items-center justify-center border border-myg-border transition-colors hover:border-myg-black"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <span className="inline-flex h-12 w-12 items-center justify-center border border-myg-border bg-myg-surface">
                  <ShoppingBag className="h-5 w-5 text-myg-muted" />
                </span>
                <p className="mt-4 font-display text-lg font-bold text-myg-black">
                  Your bag is empty
                </p>
                <p className="mt-1 text-sm text-myg-muted">
                  Explore smartphones, perfumes, watches, accessories, and servicing.
                </p>
                <Link to="/shop" onClick={closeCart} className="mt-6">
                  <Button variant="secondary">Browse Catalogue</Button>
                </Link>
              </div>
            ) : (
              <>
                <div className="flex-1 divide-y divide-myg-border overflow-y-auto px-6">
                  {items.map((item) => (
                    <CartItemRow
                      key={`${item.product.id}-${item.selectedOption ?? 'default'}`}
                      item={item}
                      onUpdateQuantity={(qty) =>
                        updateQuantity(item.product.id, qty, item.selectedOption)
                      }
                      onRemove={() => removeItem(item.product.id, item.selectedOption)}
                      onNavigate={closeCart}
                    />
                  ))}
                </div>

                {/* Totals, Promo Code & Checkout Summary */}
                <div className="border-t border-myg-border bg-myg-surface p-6">
                  {/* Promo Code Input */}
                  {promoCode ? (
                    <div className="mb-4 flex items-center justify-between border border-myg-orange bg-myg-white px-3 py-2">
                      <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-myg-black">
                        <Tag className="h-3.5 w-3.5 text-myg-orange" />
                        <strong>{promoCode}</strong> — {promoLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          removePromoCode();
                          setPromoFeedback(null);
                        }}
                        aria-label="Remove promo code"
                        className="text-myg-muted hover:text-myg-orange"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleApplyPromo} className="mb-4">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value)}
                          placeholder="Promo code (try MYG10)"
                          aria-label="Promo code"
                          className="h-9 flex-1 border border-myg-border bg-myg-white px-3 font-mono text-xs uppercase placeholder:normal-case placeholder:text-myg-muted/75 focus:border-myg-black focus:outline-none"
                        />
                        <button
                          type="submit"
                          className="h-9 border border-myg-black bg-myg-black px-3.5 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-myg-white transition-colors hover:border-myg-orange hover:bg-myg-orange"
                        >
                          Apply
                        </button>
                      </div>
                      {promoFeedback && (
                        <p
                          className={`mt-1.5 text-[11px] ${
                            promoFeedback.ok ? 'text-emerald-700' : 'text-myg-orange'
                          }`}
                        >
                          {promoFeedback.message}
                        </p>
                      )}
                    </form>
                  )}

                  {/* Price Breakdown */}
                  <dl className="space-y-2 text-xs tabular-nums">
                    <div className="flex items-center justify-between text-myg-muted">
                      <dt>Retail Value</dt>
                      <dd>{formatPrice(originalSubtotal)}</dd>
                    </div>
                    <div className="flex items-center justify-between text-myg-black">
                      <dt>Subtotal</dt>
                      <dd className="font-medium">{formatPrice(subtotal)}</dd>
                    </div>
                    {productDiscount > 0 && (
                      <div className="flex items-center justify-between text-myg-orange">
                        <dt>Catalogue Savings</dt>
                        <dd className="font-semibold">-{formatPrice(productDiscount)}</dd>
                      </div>
                    )}
                    {promoDiscount > 0 && (
                      <div className="flex items-center justify-between text-myg-orange">
                        <dt>Promo ({promoCode})</dt>
                        <dd className="font-semibold">-{formatPrice(promoDiscount)}</dd>
                      </div>
                    )}
                    <div className="flex items-center justify-between border-t border-myg-border pt-3">
                      <dt className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-myg-black">
                        Final Total
                      </dt>
                      <dd className="font-display text-2xl font-bold text-myg-black">
                        {formatPrice(finalTotal)}
                      </dd>
                    </div>
                  </dl>

                  {totalDiscount > 0 && (
                    <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.1em] text-emerald-700">
                      You save {formatPrice(totalDiscount)} on this demo order
                    </p>
                  )}

                  {checkoutNotice ? (
                    <div className="mt-4 border border-myg-black bg-myg-white p-3 text-xs text-myg-black">
                      Demo checkout ready — cart persists locally between sessions. Wire to payment API when launching live.
                    </div>
                  ) : (
                    <Button
                      variant="primary"
                      size="lg"
                      fullWidth
                      className="mt-4"
                      onClick={() => setCheckoutNotice(true)}
                    >
                      <span>Proceed to Checkout</span>
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
