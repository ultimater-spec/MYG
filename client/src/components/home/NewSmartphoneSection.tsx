import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { productsData } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { Reveal } from '@/animations/Reveal';
import { ParallaxFrame } from '@/animations/ParallaxFrame';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { formatPrice } from '@/lib/format';
import { cn } from '@/lib/cn';
import { MYG_EASE } from '@/lib/motion';

export function NewSmartphoneSection() {
  const { addItem } = useCart();
  const newPhones = productsData.filter((p) => p.category === 'new-smartphones');
  const [selectedId, setSelectedId] = useState(newPhones[0]?.id ?? '');
  const activePhone = newPhones.find((p) => p.id === selectedId) ?? newPhones[0];

  if (!activePhone) return null;

  return (
    <section className="editorial-grid-dark border-b border-myg-border-dark bg-myg-black py-20 text-myg-white lg:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            dark
            index="02"
            eyebrow="Brand-New Smartphones"
            title="Flagship Precision."
            description="Factory-sealed global unlocked launches with official manufacturer warranty and rapid insured delivery."
            action={
              <Link to="/category/new-smartphones">
                <Button
                  variant="outline"
                  className="border-myg-white/30 text-myg-white hover:border-myg-white hover:bg-myg-white hover:text-myg-black"
                >
                  <span>Shop New Phones</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            }
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Large Dark Studio Photography with Parallax */}
          <div className="relative overflow-hidden border border-myg-border-dark bg-[#0C0C0C] lg:col-span-7">
            <ParallaxFrame offsetY={44} className="aspect-[4/3] w-full">
              <img
                src="/images/showcase-new-phone-dark.jpg"
                alt={activePhone.name}
                loading="lazy"
                className="h-full w-full scale-110 object-cover"
              />
            </ParallaxFrame>
            <div className="absolute left-5 top-5 inline-flex items-center gap-2 border border-myg-white/20 bg-myg-black/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-myg-white">
              <span className="h-1.5 w-1.5 bg-myg-orange" />
              Factory Sealed · Global 5G
            </div>
          </div>

          {/* Interactive Flagship Selector */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <div className="flex border-b border-myg-border-dark">
                {newPhones.map((phone) => {
                  const isActive = phone.id === activePhone.id;
                  return (
                    <button
                      key={phone.id}
                      type="button"
                      onClick={() => setSelectedId(phone.id)}
                      className={cn(
                        'relative flex-1 px-2 pb-4 text-left font-mono text-[11px] uppercase tracking-[0.1em] transition-colors',
                        isActive ? 'text-myg-white' : 'text-myg-muted-dark hover:text-myg-white',
                      )}
                    >
                      {phone.name.split(' ').slice(0, 2).join(' ')}
                      {isActive && (
                        <motion.span
                          layoutId="new-phone-tab-indicator"
                          className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-myg-orange"
                          transition={{ duration: 0.28, ease: MYG_EASE }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activePhone.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: MYG_EASE }}
                  className="mt-8"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-myg-orange">
                    {activePhone.brand} · {activePhone.sku}
                  </p>
                  <h3 className="mt-2 font-display text-display-md font-bold text-myg-white">
                    {activePhone.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-myg-muted-dark md:text-base">
                    {activePhone.description}
                  </p>

                  <dl className="mt-7 divide-y divide-myg-border-dark border-y border-myg-border-dark">
                    {activePhone.specs.map((spec) => (
                      <div key={spec.label} className="flex items-center justify-between py-3 text-xs">
                        <dt className="font-mono uppercase tracking-[0.1em] text-myg-muted-dark">
                          {spec.label}
                        </dt>
                        <dd className="font-medium text-myg-white">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-8 flex flex-col gap-4 border-t border-myg-border-dark pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-myg-muted-dark">
                  Official Price
                </p>
                <div className="mt-0.5 flex items-baseline gap-2.5 tabular-nums">
                  <span className="font-display text-3xl font-bold text-myg-white">
                    {formatPrice(activePhone.price)}
                  </span>
                  {activePhone.compareAtPrice && (
                    <span className="font-mono text-xs text-myg-muted-dark line-through">
                      {formatPrice(activePhone.compareAtPrice)}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => addItem(activePhone)}
                >
                  <Plus className="h-4 w-4" />
                  <span>Add to Bag</span>
                </Button>
                <Link
                  to={`/product/${activePhone.slug}`}
                  className="inline-flex h-11 items-center border border-myg-white/25 px-4 font-mono text-[11px] uppercase tracking-[0.1em] text-myg-white transition-colors hover:border-myg-white"
                >
                  Specs
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

