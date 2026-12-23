import { ArrowRight, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { productsData } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { Reveal } from '@/animations/Reveal';
import { StaggerGrid } from '@/animations/StaggerGrid';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProductPrice } from '@/components/product/ProductPrice';

export function WatchesShowcaseSection() {
  const { addItem } = useCart();
  const watches = productsData.filter((p) => p.category === 'watches');

  return (
    <section className="border-b border-myg-border bg-myg-white py-20 lg:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            index="05"
            eyebrow="Horology"
            title="Precision Watches."
            description="Minimalist chronographs and automatic movements crafted in brushed 316L steel with sapphire AR crystal."
            action={
              <Link to="/category/watches">
                <Button variant="outline" size="md">
                  <span>View Timepieces</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            }
          />
        </Reveal>

        <StaggerGrid className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {watches.map((watch) => (
            <article
              key={watch.id}
              data-stagger-item
              className="group grid grid-cols-1 overflow-hidden border border-myg-border bg-myg-white transition-colors hover:border-myg-black sm:grid-cols-12"
            >
              <Link
                to={`/product/${watch.slug}`}
                className="relative block aspect-square overflow-hidden bg-myg-surface sm:col-span-6 sm:aspect-auto"
              >
                <img
                  src={watch.imageUrl}
                  alt={watch.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                />
                {watch.badge && (
                  <span className="absolute left-3 top-3 bg-myg-black px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-myg-white">
                    {watch.badge}
                  </span>
                )}
              </Link>

              <div className="flex flex-col justify-between p-6 sm:col-span-6 sm:p-7">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-myg-orange">
                    {watch.brand}
                  </p>
                  <Link to={`/product/${watch.slug}`}>
                    <h3 className="mt-1.5 font-display text-2xl font-bold leading-snug text-myg-black group-hover:text-myg-orange">
                      {watch.name}
                    </h3>
                  </Link>
                  <p className="mt-2.5 text-sm leading-relaxed text-myg-muted">
                    {watch.shortDescription}
                  </p>

                  <dl className="mt-6 divide-y divide-myg-border border-y border-myg-border text-xs">
                    {watch.specs.slice(0, 3).map((spec) => (
                      <div key={spec.label} className="flex items-center justify-between py-2.5">
                        <dt className="font-mono uppercase tracking-[0.08em] text-myg-muted">
                          {spec.label}
                        </dt>
                        <dd className="font-medium text-myg-black">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 pt-2">
                  <ProductPrice price={watch.price} compareAtPrice={watch.compareAtPrice} />
                  <button
                    type="button"
                    onClick={() => addItem(watch)}
                    className="inline-flex h-10 shrink-0 items-center gap-1.5 border border-myg-black bg-myg-black px-4 font-mono text-[10px] uppercase tracking-[0.12em] text-myg-white transition-colors hover:border-myg-orange hover:bg-myg-orange"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add
                  </button>
                </div>
              </div>
            </article>
          ))}
        </StaggerGrid>
      </Container>
    </section>
  );
}

