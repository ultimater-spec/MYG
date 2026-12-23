import { useEffect, useState } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { exclusiveDealsData } from '@/data/homepage';
import { productsData } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { Reveal } from '@/animations/Reveal';
import { StaggerGrid } from '@/animations/StaggerGrid';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { formatPrice } from '@/lib/format';

function useCountdown(initialSeconds: number) {
  const [remaining, setRemaining] = useState(initialSeconds);

  useEffect(() => {
    const id = window.setInterval(() => {
      setRemaining((prev) => (prev > 0 ? prev - 1 : initialSeconds));
    }, 1000);
    return () => window.clearInterval(id);
  }, [initialSeconds]);

  const hours = String(Math.floor(remaining / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((remaining % 3600) / 60)).padStart(2, '0');
  const seconds = String(remaining % 60).padStart(2, '0');

  return { hours, minutes, seconds };
}

export function ExclusiveDealsSection() {
  const { addItem } = useCart();
  const { hours, minutes, seconds } = useCountdown(14 * 3600 + 28 * 60 + 45);

  return (
    <section className="border-b border-myg-border-dark bg-myg-black py-20 text-myg-white lg:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            dark
            index="08"
            eyebrow="Limited Allocation"
            title="Exclusive Deals."
            description="Curated flagship bundles and certified A+ drops updated weekly while stock remains."
            action={
              <div className="flex items-center gap-3 border border-myg-border-dark bg-myg-charcoal px-4 py-2.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-myg-muted-dark">
                  Ends In
                </span>
                <span className="font-mono text-sm font-semibold text-myg-orange tabular-nums">
                  {hours}:{minutes}:{seconds}
                </span>
              </div>
            }
          />
        </Reveal>

        <StaggerGrid className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {exclusiveDealsData.map((deal) => {
            const product = productsData.find((p) => p.slug === deal.productSlug);
            return (
              <article
                key={deal.id}
                data-stagger-item
                className="group flex flex-col overflow-hidden border border-myg-border-dark bg-[#161616] transition-colors hover:border-myg-orange"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-myg-black">
                  <img
                    src={deal.imageUrl}
                    alt={deal.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 bg-myg-orange px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-myg-white">
                    {deal.savingsLabel}
                  </span>
                  <span className="absolute bottom-3 right-3 border border-myg-white/20 bg-myg-black/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-myg-white tabular-nums">
                    {deal.stockLeft} Left
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-myg-orange">
                      {deal.tag}
                    </p>
                    <Link to={`/product/${deal.productSlug}`}>
                      <h3 className="mt-2 font-display text-xl font-bold text-myg-white group-hover:text-myg-orange">
                        {deal.title}
                      </h3>
                    </Link>
                    <p className="mt-2 text-xs leading-relaxed text-myg-muted-dark">
                      {deal.subtitle}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-myg-border-dark pt-5">
                    <div className="flex items-baseline gap-2 tabular-nums">
                      <span className="font-display text-2xl font-bold text-myg-white">
                        {formatPrice(deal.price)}
                      </span>
                      <span className="font-mono text-xs text-myg-muted-dark line-through">
                        {formatPrice(deal.originalPrice)}
                      </span>
                    </div>

                    {product ? (
                      <Button variant="primary" size="sm" onClick={() => addItem(product)}>
                        <Plus className="h-3.5 w-3.5" />
                        <span>Claim</span>
                      </Button>
                    ) : (
                      <Link to={`/product/${deal.productSlug}`}>
                        <Button variant="primary" size="sm">
                          <span>View</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Button>
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </StaggerGrid>
      </Container>
    </section>
  );
}

