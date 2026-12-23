import { useRef } from 'react';
import { ArrowUpRight, Eye, Heart, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { productsData } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useQuickView } from '@/context/QuickViewContext';
import { gsap } from '@/animations/gsap';
import { useGsapContext } from '@/hooks/useGsapContext';
import { Reveal } from '@/animations/Reveal';
import { StaggerGrid } from '@/animations/StaggerGrid';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { formatPrice } from '@/lib/format';
import { cn } from '@/lib/cn';

export function Chapter05Accessories() {
  const sectionRef = useRef<HTMLElement>(null);
  const { addItem } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { openQuickView } = useQuickView();

  const accessories = productsData.filter((p) => p.category === 'accessories');

  useGsapContext(sectionRef, () => {
    const layers = sectionRef.current?.querySelectorAll<HTMLElement>('[data-float-layer]');
    layers?.forEach((layer, idx) => {
      const distance = idx % 2 === 0 ? -36 : 36;
      gsap.fromTo(
        layer,
        { y: -distance / 2 },
        {
          y: distance / 2,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.55,
            invalidateOnRefresh: true,
          },
        },
      );
    });
  });

  return (
    <section
      id="accessories"
      ref={sectionRef}
      className="editorial-grid-dark relative overflow-x-clip border-b border-myg-border-dark bg-myg-black py-24 text-myg-white lg:py-32"
    >
      <Container>
        <div className="flex flex-col gap-6 border-b border-myg-border-dark pb-10 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em]">
              <span className="font-semibold text-myg-orange">Chapter 05</span>
              <span className="text-myg-muted-dark">Mobile Accessories</span>
            </div>
            <h2 className="mt-3 font-display text-display-xl font-bold uppercase leading-[0.95] tracking-[-0.035em]">
              Floating <span className="text-myg-orange">Essentials.</span>
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-myg-muted-dark">
              GaN rapid power, Qi2 magnetic packs, adaptive ANC audio, and aramid armor
              built to move effortlessly with your daily carry.
            </p>
          </Reveal>

          <Link
            to="/category/accessories"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-myg-white hover:text-myg-orange"
          >
            <span>All Accessories</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Floating Depth Showcase */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div
            data-float-layer
            className="relative overflow-hidden border border-myg-border-dark bg-[#0E0E0E] lg:col-span-7 will-change-transform"
          >
            <img
              src="/images/showcase-accessories-dark.jpg"
              alt="MYG matte slate mobile accessories flat-lay"
              loading="lazy"
              className="aspect-[4/3] h-full w-full object-cover"
            />
            <span className="absolute left-4 top-4 border border-myg-white/15 bg-myg-black/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-myg-orange">
              Matte Graphite Series
            </span>
          </div>

          <div
            data-float-layer
            className="flex flex-col justify-between gap-4 lg:col-span-5 will-change-transform"
          >
            <div className="overflow-hidden border border-myg-border-dark bg-myg-surface">
              <img
                src="/images/cat-accessories.jpg"
                alt="MYG wireless earbuds and magnetic charger"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <div className="grid grid-cols-2 gap-px border border-myg-border-dark bg-myg-border-dark">
              {[
                { val: '140W', label: 'GaN PD 3.1' },
                { val: 'Qi2', label: 'Magnetic Array' },
                { val: '44 dB', label: 'Adaptive ANC' },
                { val: '1500D', label: 'Aramid Armor' },
              ].map((spec) => (
                <div key={spec.label} className="bg-myg-black p-4">
                  <p className="font-display text-2xl font-bold text-myg-orange">{spec.val}</p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-myg-muted-dark">
                    {spec.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Staggered Interactive Accessories Cards */}
        <StaggerGrid className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {accessories.map((item) => {
            const saved = isWishlisted(item.id);
            return (
              <article
                key={item.id}
                data-stagger-item
                className="group flex flex-col justify-between border border-myg-border-dark bg-[#161616] p-5 transition-colors hover:border-myg-orange"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-myg-muted-dark">
                      {item.brand}
                    </span>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => toggleWishlist(item)}
                        aria-label={`Wishlist ${item.name}`}
                        className={cn(
                          'inline-flex h-7 w-7 items-center justify-center border transition-colors',
                          saved
                            ? 'border-myg-orange bg-myg-orange text-myg-white'
                            : 'border-myg-border-dark text-myg-white/70 hover:border-myg-white',
                        )}
                      >
                        <Heart className={cn('h-3.5 w-3.5', saved && 'fill-current')} />
                      </button>
                      <button
                        type="button"
                        onClick={() => openQuickView(item)}
                        aria-label={`Quick view ${item.name}`}
                        className="inline-flex h-7 w-7 items-center justify-center border border-myg-border-dark text-myg-white/70 hover:border-myg-white hover:text-myg-white"
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <Link to={`/product/${item.slug}`} className="mt-3 block overflow-hidden bg-myg-black aspect-[4/3]">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                    />
                  </Link>

                  <Link to={`/product/${item.slug}`}>
                    <h3 className="mt-4 font-display text-lg font-bold text-myg-white group-hover:text-myg-orange">
                      {item.name}
                    </h3>
                  </Link>
                  <p className="mt-1 line-clamp-2 text-xs text-myg-muted-dark">
                    {item.shortDescription}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-myg-border-dark pt-4">
                  <div className="flex items-baseline gap-2 tabular-nums">
                    <span className="font-display text-lg font-bold text-myg-white">
                      {formatPrice(item.price)}
                    </span>
                    {item.compareAtPrice && (
                      <span className="font-mono text-[10px] text-myg-muted-dark line-through">
                        {formatPrice(item.compareAtPrice)}
                      </span>
                    )}
                  </div>
                  <Button variant="primary" size="sm" onClick={() => addItem(item)}>
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add</span>
                  </Button>
                </div>
              </article>
            );
          })}
        </StaggerGrid>
      </Container>
    </section>
  );
}
