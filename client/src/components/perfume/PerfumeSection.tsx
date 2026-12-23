import { useCallback, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, Check } from 'lucide-react';
import { productsData } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { Reveal } from '@/animations/Reveal';
import { MYG_EASE } from '@/lib/motion';
import { getPerfumeVisual } from './perfumeData';
import { PerfumeStory } from './PerfumeStory';
import { FragranceNotes } from './FragranceNotes';
import { PerfumeProductInfo } from './PerfumeProductInfo';
import './perfume.css';

interface FlyingBottle {
  id: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
}

export function PerfumeSection() {
  const { addItem } = useCart();

  const perfumeProducts = useMemo(
    () => productsData.filter((p) => p.category === 'perfumes'),
    [],
  );

  const [selectedProductId, setSelectedProductId] = useState<string>(
    perfumeProducts[0]?.id ?? '',
  );
  const selectedProduct =
    perfumeProducts.find((p) => p.id === selectedProductId) ?? perfumeProducts[0];

  const defaultSize = selectedProduct?.options?.[0]?.values.slice(-1)[0] ?? '100 ml';
  const [selectedSize, setSelectedSize] = useState<string>(defaultSize);
  const [flyingBottle, setFlyingBottle] = useState<FlyingBottle | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const visual = useMemo(
    () => getPerfumeVisual(selectedProduct?.slug ?? ''),
    [selectedProduct?.slug],
  );

  const handleSelectProduct = useCallback((product: typeof selectedProduct) => {
    if (!product) return;
    setSelectedProductId(product.id);
    setSelectedSize(product.options?.[0]?.values.slice(-1)[0] ?? '100 ml');
  }, []);

  const handleAddToCart = useCallback(
    (originRect: DOMRect | null) => {
      if (!selectedProduct || !selectedProduct.inStock) return;

      // Launch flying mini perfume bottle toward the live cart icon
      const cartEl = document.querySelector<HTMLElement>('[data-cart-target]');
      if (originRect && cartEl && typeof window !== 'undefined') {
        const cartRect = cartEl.getBoundingClientRect();
        const flightId = Date.now();
        setFlyingBottle({
          id: flightId,
          startX: originRect.left + originRect.width / 2,
          startY: originRect.top + originRect.height / 2,
          endX: cartRect.left + cartRect.width / 2,
          endY: cartRect.top + cartRect.height / 2,
        });
        window.setTimeout(() => {
          setFlyingBottle((curr) => (curr?.id === flightId ? null : curr));
        }, 760);
      }

      // Call existing MYG cart system (preserves localStorage, totals, promos & drawer!)
      addItem(selectedProduct, selectedSize, 1);

      setToastMessage(`${selectedProduct.name} (${selectedSize}) added to your bag`);
      window.setTimeout(() => {
        setToastMessage((curr) =>
          curr?.startsWith(selectedProduct.name) ? null : curr,
        );
      }, 2800);
    },
    [selectedProduct, selectedSize, addItem],
  );

  if (!selectedProduct) return null;

  return (
    <section id="perfumes" className="myg-perfume-scope relative bg-[#0F0E0D] text-[#F6F0E6]">
      {/* SECTION 1 — CINEMATIC INTRODUCTION */}
      <div className="relative flex min-h-[68vh] flex-col items-center justify-center overflow-hidden border-t border-[#C9A96E]/25 bg-[#0B0A09] px-5 py-24 text-center sm:px-8 lg:min-h-[82vh]">
        <div aria-hidden="true" className="pf-vignette pointer-events-none absolute inset-0" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#C9A96E]/55 to-transparent"
        />

        <Reveal className="relative z-10 mx-auto max-w-3xl">
          <div className="inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.26em] text-[#C9A96E]">
            <span className="h-[1px] w-8 bg-[#C9A96E]/60" />
            <span>Chapter 03 · MYG Fragrances</span>
            <span className="h-[1px] w-8 bg-[#C9A96E]/60" />
          </div>

          <h2 className="pf-serif mt-6 text-[clamp(3rem,8vw,6.8rem)] font-normal uppercase leading-[0.94] tracking-[0.06em] text-[#F6F0E6]">
            The Art of
            <br />
            <span className="italic text-[#E8D5B0]">Your Presence</span>
          </h2>

          <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-[#B8AE9D] sm:text-lg">
            Discover a fragrance that defines you.
          </p>

          <div className="mt-10 flex flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#C9A96E]">
            <span>Scroll to enter</span>
            <ArrowDown className="h-4 w-4 animate-bounce" />
          </div>
        </Reveal>
      </div>

      {/* SECTIONS 2–4 — PINNED SCROLL-TRIGGERED 3D STORYTELLING */}
      <PerfumeStory
        product={selectedProduct}
        visual={visual}
        selectedSize={selectedSize}
        onAddToCart={handleAddToCart}
      />

      {/* SECTION 5 — THREE ANIMATED FRAGRANCE NOTE BLOCKS */}
      <FragranceNotes visual={visual} productName={selectedProduct.name} />

      {/* SECTION 6 — REAL MYG PRODUCT SHOWCASE & PURCHASE */}
      <PerfumeProductInfo
        products={perfumeProducts}
        selectedProduct={selectedProduct}
        selectedSize={selectedSize}
        visual={visual}
        onSelectProduct={handleSelectProduct}
        onSelectSize={setSelectedSize}
        onAddToCart={handleAddToCart}
      />

      {/* SECTION 7 — FLYING BOTTLE TO CART ANIMATION + SUBTLE TOAST */}
      {typeof document !== 'undefined' &&
        createPortal(
          <>
            <AnimatePresence>
              {flyingBottle && (
                <motion.div
                  key={flyingBottle.id}
                  initial={{
                    x: flyingBottle.startX - 16,
                    y: flyingBottle.startY - 22,
                    scale: 1,
                    opacity: 1,
                  }}
                  animate={{
                    x: flyingBottle.endX - 12,
                    y: flyingBottle.endY - 16,
                    scale: 0.42,
                    opacity: 0.25,
                    rotate: 18,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.72, ease: MYG_EASE }}
                  className="pointer-events-none fixed left-0 top-0 z-[100]"
                  aria-hidden="true"
                >
                  <svg width="32" height="44" viewBox="0 0 32 44" fill="none">
                    <rect x="11" y="2" width="10" height="8" rx="1.5" fill="#1A1714" stroke="#C9A96E" strokeWidth="1" />
                    <rect x="13" y="10" width="6" height="4" fill="#D4B374" />
                    <rect x="4" y="14" width="24" height="27" rx="4" fill="#F6F0E6" stroke="#C9A96E" strokeWidth="1.5" />
                    <rect x="6" y="20" width="20" height="16" rx="2" fill="#C47A1E" opacity="0.88" />
                    <rect x="9" y="22" width="14" height="11" fill="#F6F0E6" stroke="#C9A96E" strokeWidth="0.7" />
                  </svg>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {toastMessage && (
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ duration: 0.25, ease: MYG_EASE }}
                  role="status"
                  className="fixed bottom-6 left-1/2 z-[95] flex -translate-x-1/2 items-center gap-2.5 border border-[#C9A96E] bg-[#141210] px-5 py-3 text-xs font-medium text-[#F6F0E6]"
                >
                  <Check className="h-4 w-4 text-[#C9A96E]" />
                  <span className="whitespace-nowrap">{toastMessage}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </>,
          document.body,
        )}
    </section>
  );
}

