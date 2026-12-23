import { lazy, Suspense, useCallback, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { productsData } from '@/data/products';
import { ScrollTrigger } from '@/animations/gsap';
import { useGsapContext } from '@/hooks/useGsapContext';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { Reveal } from '@/animations/Reveal';
import { StaggerGrid } from '@/animations/StaggerGrid';
import { Container } from '@/components/ui/Container';
import { SceneErrorBoundary } from '@/components/three/SceneErrorBoundary';
import { ProductCard } from '@/components/product/ProductCard';

const LazyWatchScene = lazy(() => import('@/components/three/WatchScene'));

export function Chapter04Watches() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const dialProgressRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const scrollProgressRef = useRef<number>(0);

  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const isTouchMobile = useMediaQuery('(max-width: 767px) and (pointer: coarse)');
  const reducedMotion = useReducedMotion();

  const shouldRender3D = !isTouchMobile && !reducedMotion;
  const watches = productsData.filter((p) => p.category === 'watches');

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerRef.current.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
  }, []);

  const handlePointerLeave = useCallback(() => {
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
  }, []);

  useGsapContext(
    sectionRef,
    () => {
      if (isDesktop && stageRef.current) {
        ScrollTrigger.create({
          trigger: stageRef.current,
          start: 'top top',
          end: '+=75%',
          pin: true,
          scrub: 0.35,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            scrollProgressRef.current = self.progress;
            if (dialProgressRef.current) {
              dialProgressRef.current.style.transform = `scaleX(${self.progress})`;
            }
          },
        });
      }
    },
    [isDesktop],
  );

  const staticWatchImage = (
    <img
      src="/images/cat-watches.jpg"
      alt="MYG Minimalist Chronograph Watch"
      className="h-full w-full object-contain p-8"
    />
  );

  return (
    <section
      id="watches"
      ref={sectionRef}
      className="border-b border-myg-border bg-myg-white text-myg-black"
    >
      {/* Pinned 3D Watch Stage */}
      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="editorial-grid relative flex min-h-[82vh] items-center overflow-x-clip border-b border-myg-border py-20 lg:min-h-screen lg:py-24"
      >
        <Container className="w-full">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em]">
                  <span className="font-semibold text-myg-orange">Chapter 04</span>
                  <span className="text-myg-muted">Precision Watches</span>
                </div>
                <h2 className="mt-3 font-display text-display-xl font-bold uppercase leading-[0.94] tracking-[-0.035em]">
                  Engineered
                  <br />
                  in <span className="text-myg-orange">Steel.</span>
                </h2>
                <p className="mt-5 max-w-md text-base leading-relaxed text-myg-muted">
                  Brushed 316L steel, sapphire AR crystal, and the unmistakable sweep of
                  MYG signal orange. Scroll to inspect the case geometry in 3D.
                </p>

                <dl className="mt-8 grid grid-cols-2 gap-px border border-myg-border bg-myg-border">
                  {[
                    { k: 'Case', v: '40 mm 316L Steel' },
                    { k: 'Crystal', v: 'Sapphire AR' },
                    { k: 'Resistance', v: '10 ATM / 100 m' },
                    { k: 'Movement', v: 'Chrono / Auto' },
                  ].map((item) => (
                    <div key={item.k} className="bg-myg-white p-4">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-myg-muted">
                        {item.k}
                      </dt>
                      <dd className="mt-1 font-display text-sm font-bold text-myg-black">
                        {item.v}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 flex items-center gap-4">
                  <div className="relative h-[2px] flex-1 bg-myg-border">
                    <div
                      ref={dialProgressRef}
                      className="h-full w-full origin-left bg-myg-orange"
                      style={{ transform: 'scaleX(0.1)' }}
                    />
                  </div>
                  <Link
                    to="/category/watches"
                    className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-myg-black hover:text-myg-orange"
                  >
                    <span>Collection</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="relative flex h-[360px] w-full items-center justify-center border border-myg-border bg-myg-surface sm:h-[460px] lg:col-span-7 lg:h-[560px]">
              {shouldRender3D && (
                <span className="pointer-events-none absolute right-5 top-5 z-10 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-myg-muted">
                  <span className="h-1.5 w-1.5 bg-myg-orange" />
                  3D Live Chronograph
                </span>
              )}

              {shouldRender3D ? (
                <SceneErrorBoundary fallback={staticWatchImage}>
                  <Suspense fallback={staticWatchImage}>
                    <LazyWatchScene
                      scrollProgressRef={scrollProgressRef}
                      pointerRef={pointerRef}
                    />
                  </Suspense>
                </SceneErrorBoundary>
              ) : (
                staticWatchImage
              )}
            </div>
          </div>
        </Container>
      </div>

      {/* Interactive Watch Collection Grid */}
      <Container className="py-20 lg:py-24">
        <div className="mb-8 flex items-end justify-between">
          <h3 className="font-display text-2xl font-bold uppercase tracking-[-0.02em]">
            Shop Timepieces
          </h3>
          <Link
            to="/category/watches"
            className="font-mono text-[11px] uppercase tracking-[0.12em] text-myg-orange hover:underline"
          >
            View All Watches
          </Link>
        </div>
        <StaggerGrid className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {watches.map((watch) => (
            <ProductCard key={watch.id} product={watch} />
          ))}
        </StaggerGrid>
      </Container>
    </section>
  );
}
