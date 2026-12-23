import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { productsData } from '@/data/products';
import { Reveal } from '@/animations/Reveal';
import { StaggerGrid } from '@/animations/StaggerGrid';
import { Container } from '@/components/ui/Container';
import { ProductCard } from '@/components/product/ProductCard';
import { MYG_EASE } from '@/lib/motion';
import { cn } from '@/lib/cn';

type MobileTab = 'all' | 'new' | 'used';

export function Chapter02Mobiles() {
  const [tab, setTab] = useState<MobileTab>('all');

  const newPhones = productsData.filter((p) => p.category === 'new-smartphones');
  const usedPhones = productsData.filter((p) => p.category === 'refurbished-smartphones');

  const visibleNew = tab === 'used' ? [] : newPhones.slice(0, tab === 'new' ? 4 : 2);
  const visibleUsed = tab === 'new' ? [] : usedPhones.slice(0, tab === 'used' ? 4 : 2);

  return (
    <section
      id="mobiles"
      className="relative border-b border-myg-border bg-myg-white py-24 text-myg-black lg:py-32"
    >
      <Container>
        <Reveal>
          <div className="flex flex-col gap-8 border-b border-myg-border pb-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em]">
                <span className="font-semibold text-myg-orange">Chapter 02</span>
                <span className="text-myg-muted">New & Used Mobiles</span>
              </div>
              <h2 className="mt-3 font-display text-display-xl font-bold uppercase leading-[0.96] tracking-[-0.035em]">
                Sealed Flagships.
                <br />
                <span className="text-myg-orange">Certified</span> Icons.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-myg-muted">
                Compare factory-sealed launches beside 62-point certified pre-owned devices
                complete with battery health reports and 12-month MYG warranty.
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              {/* Interactive New / Used Filter Tabs */}
              <div className="inline-flex border border-myg-black bg-myg-surface p-1">
                {(
                  [
                    { id: 'all', label: 'Both' },
                    { id: 'new', label: 'New Sealed' },
                    { id: 'used', label: 'Certified Used' },
                  ] as const
                ).map((opt) => {
                  const active = tab === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setTab(opt.id)}
                      className={cn(
                        'relative px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.1em] transition-colors',
                        active ? 'text-myg-white' : 'text-myg-black hover:text-myg-orange',
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="chapter02-mobile-tab"
                          transition={{ duration: 0.25, ease: MYG_EASE }}
                          className="absolute inset-0 bg-myg-black"
                        />
                      )}
                      <span className="relative z-10">{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              <Link
                to="/shop"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-myg-black transition-colors hover:text-myg-orange"
              >
                <span>Full Catalogue</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: MYG_EASE }}
            className="mt-12 space-y-16"
          >
            {/* Brand-New Showcase */}
            {visibleNew.length > 0 && (
              <div>
                <div className="mb-6 flex items-baseline justify-between">
                  <div className="flex items-center gap-3">
                    <span className="h-2 w-2 bg-myg-black" />
                    <h3 className="font-display text-xl font-bold uppercase tracking-[0.02em]">
                      Brand-New Flagships
                    </h3>
                  </div>
                  <Link
                    to="/category/new-smartphones"
                    className="font-mono text-[10px] uppercase tracking-[0.12em] text-myg-muted hover:text-myg-orange"
                  >
                    View All ({newPhones.length})
                  </Link>
                </div>

                <StaggerGrid
                  className={cn(
                    'grid grid-cols-1 gap-5 sm:grid-cols-2',
                    tab === 'new' ? 'lg:grid-cols-4' : 'lg:grid-cols-2',
                  )}
                >
                  {visibleNew.map((phone) => (
                    <ProductCard key={phone.id} product={phone} />
                  ))}
                </StaggerGrid>
              </div>
            )}

            {/* Certified Used Showcase */}
            {visibleUsed.length > 0 && (
              <div>
                <div className="mb-6 flex items-baseline justify-between border-t border-myg-border pt-12">
                  <div className="flex items-center gap-3">
                    <span className="h-2 w-2 bg-myg-orange" />
                    <h3 className="font-display text-xl font-bold uppercase tracking-[0.02em]">
                      Certified Used & Refurbished
                    </h3>
                    <span className="hidden border border-myg-orange px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-myg-orange sm:inline-block">
                      62-Point Audited
                    </span>
                  </div>
                  <Link
                    to="/category/refurbished-smartphones"
                    className="font-mono text-[10px] uppercase tracking-[0.12em] text-myg-muted hover:text-myg-orange"
                  >
                    View All ({usedPhones.length})
                  </Link>
                </div>

                <StaggerGrid
                  className={cn(
                    'grid grid-cols-1 gap-5 sm:grid-cols-2',
                    tab === 'used' ? 'lg:grid-cols-4' : 'lg:grid-cols-2',
                  )}
                >
                  {visibleUsed.map((phone) => (
                    <ProductCard key={phone.id} product={phone} />
                  ))}
                </StaggerGrid>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </Container>
    </section>
  );
}
