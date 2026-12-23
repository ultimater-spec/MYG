import { useState } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { productsData } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { Reveal } from '@/animations/Reveal';
import { StaggerGrid } from '@/animations/StaggerGrid';
import { ParallaxFrame } from '@/animations/ParallaxFrame';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { formatPrice } from '@/lib/format';
import { cn } from '@/lib/cn';

export function PerfumeCollectionSection() {
  const { addItem } = useCart();
  const perfumes = productsData.filter((p) => p.category === 'perfumes');
  const [sizeSelection, setSizeSelection] = useState<Record<string, string>>({});

  return (
    <section className="border-b border-myg-border-dark bg-myg-black py-20 text-myg-white lg:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            dark
            index="04"
            eyebrow="Fine Fragrances"
            title="The Perfume Edit."
            description="Batch-verified niche and designer eaux de parfum selected for composure, depth, and lasting presence."
            action={
              <Link to="/category/perfumes">
                <Button
                  variant="outline"
                  className="border-myg-white/30 text-myg-white hover:border-myg-white hover:bg-myg-white hover:text-myg-black"
                >
                  <span>Explore Scents</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            }
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Dark Basalt Plinth Photography */}
          <div className="relative overflow-hidden border border-myg-border-dark bg-[#0C0C0C] lg:col-span-6">
            <ParallaxFrame offsetY={38} className="aspect-[4/3] h-full w-full">
              <img
                src="/images/showcase-perfume-dark.jpg"
                alt="MYG luxury perfume collection"
                loading="lazy"
                className="h-full w-full scale-110 object-cover"
              />
            </ParallaxFrame>
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between border border-myg-white/15 bg-myg-black/85 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.12em]">
              <span className="text-myg-white">Batch-Verified Authentic</span>
              <span className="text-myg-orange">Eau de Parfum</span>
            </div>
          </div>

          {/* Fragrance Lineup */}
          <StaggerGrid className="flex flex-col justify-between gap-5 lg:col-span-6">
            {perfumes.map((scent) => {
              const selectedSize = sizeSelection[scent.id] ?? scent.options?.[0]?.values[1] ?? '100 ml';
              return (
                <article
                  key={scent.id}
                  data-stagger-item
                  className="flex flex-col justify-between border border-myg-border-dark bg-myg-charcoal/50 p-6 transition-colors hover:border-myg-orange/60 sm:p-7"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-myg-orange">
                          {scent.brand}
                        </p>
                        <Link to={`/product/${scent.slug}`}>
                          <h3 className="mt-1.5 font-display text-2xl font-bold text-myg-white hover:text-myg-orange">
                            {scent.name}
                          </h3>
                        </Link>
                      </div>
                      <span className="font-display text-2xl font-bold text-myg-white tabular-nums">
                        {formatPrice(scent.price)}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-myg-muted-dark">
                      {scent.description}
                    </p>

                    <div className="mt-5 grid grid-cols-2 gap-3 border-t border-myg-border-dark pt-4 text-xs sm:grid-cols-3">
                      {scent.specs.slice(0, 3).map((spec) => (
                        <div key={spec.label}>
                          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-myg-muted-dark">
                            {spec.label}
                          </p>
                          <p className="mt-0.5 font-medium text-myg-white">{spec.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                    {scent.options?.[0] && (
                      <div className="flex gap-2">
                        {scent.options[0].values.map((size) => (
                          <button
                            key={size}
                            type="button"
                            onClick={() =>
                              setSizeSelection((prev) => ({ ...prev, [scent.id]: size }))
                            }
                            className={cn(
                              'border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors',
                              selectedSize === size
                                ? 'border-myg-orange bg-myg-orange text-myg-white'
                                : 'border-myg-border-dark text-myg-white/75 hover:border-myg-white',
                            )}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    )}

                    <Button
                      variant="inverse"
                      size="sm"
                      onClick={() => addItem(scent, selectedSize)}
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Add to Bag</span>
                    </Button>
                  </div>
                </article>
              );
            })}
          </StaggerGrid>
        </div>
      </Container>
    </section>
  );
}

