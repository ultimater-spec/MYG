import { lazy, Suspense, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { categoriesData } from '@/data/categories';
import { gsap } from '@/animations/gsap';
import { useGsapContext } from '@/hooks/useGsapContext';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { SceneErrorBoundary } from '@/components/three/SceneErrorBoundary';
import { MYG_EASE } from '@/lib/motion';

const LazyHeroPhoneScene = lazy(() => import('@/components/three/HeroPhoneScene'));

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const wordmarkOuterRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const isTouchMobile = useMediaQuery('(max-width: 767px) and (pointer: coarse)');
  const reducedMotion = useReducedMotion();

  const shouldRender3D = !isTouchMobile && !reducedMotion;

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLElement>) => {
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

  const handleExploreScroll = () => {
    document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' });
  };

  useGsapContext(heroRef, () => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // Separate entrance (opacity/scale on inner span) from scroll scrub (yPercent on outer wrapper)
    tl.fromTo(
      '[data-hero-wordmark-inner]',
      { opacity: 0, scale: 1.05 },
      { opacity: 1, scale: 1, duration: 0.95, clearProps: 'transform,opacity' },
      0,
    )
      .fromTo(
        '[data-hero-reveal]',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          stagger: 0.08,
          clearProps: 'transform,opacity',
        },
        0.08,
      )
      .fromTo(
        '[data-hero-visual]',
        { opacity: 0, y: 28, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.85,
          clearProps: 'transform,opacity',
        },
        0.16,
      );

    // Scroll-scrubbed parallax on outer wordmark wrapper (zero conflict with entrance)
    if (wordmarkOuterRef.current) {
      gsap.to(wordmarkOuterRef.current, {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5,
          invalidateOnRefresh: true,
        },
      });
    }
  });

  const staticHeroImage = (
    <img
      src="/images/showcase-new-phone-dark.jpg"
      alt="MYG Flagship Smartphone"
      className="h-full w-full object-contain p-6 sm:p-8"
    />
  );

  return (
    <section
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="editorial-grid-dark relative flex min-h-[calc(100svh-108px)] flex-col justify-between overflow-x-clip border-b border-myg-border-dark bg-myg-black text-myg-white"
    >
      {/* Subtle architectural orange edge strip on the right frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[3px] bg-myg-orange lg:block"
      />

      {/* Oversized cinematic background MYG typography (outer = scroll scrub, inner = entrance) */}
      <div
        ref={wordmarkOuterRef}
        aria-hidden="true"
        data-hero-wordmark
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center will-change-transform"
      >
        <span
          data-hero-wordmark-inner
          className="inline-block font-display text-[clamp(7rem,26vw,26rem)] font-bold leading-none tracking-[-0.07em] text-myg-white/[0.045]"
        >
          MYG
        </span>
      </div>

      {/* Main Content Grid */}
      <Container className="relative z-10 flex flex-1 items-center py-10 lg:py-12">
        <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Headline */}
          <div className="order-2 flex flex-col lg:order-1 lg:col-span-6">
            <div
              data-hero-reveal
              className="inline-flex w-fit items-center gap-2.5 border border-myg-white/15 px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-myg-white/85"
            >
              <span className="h-2 w-2 bg-myg-orange" aria-hidden="true" />
              <span>MYG Flagship · Edition 2026</span>
            </div>

            <h1
              data-hero-reveal
              className="mt-6 font-display text-display-2xl font-bold uppercase leading-[0.92] tracking-[-0.04em] text-myg-white"
            >
              Upgrade
              <br />
              Your{' '}
              <span className="relative inline-block text-myg-orange">World.</span>
            </h1>

            <p
              data-hero-reveal
              className="mt-6 max-w-md text-lg font-normal leading-relaxed text-myg-muted-dark md:text-xl"
            >
              Everything you love. All in one place.
            </p>

            <p
              data-hero-reveal
              className="mt-2 max-w-md font-mono text-[11px] uppercase tracking-[0.12em] text-myg-white/50"
            >
              Smartphones · Refurbished · Perfumes · Watches · Accessories · Repair Lab
            </p>

            <div data-hero-reveal className="mt-9 flex flex-wrap items-center gap-3.5">
              <motion.div
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.18, ease: MYG_EASE }}
              >
                <Link to="/shop">
                  <Button variant="primary" size="lg" className="min-w-[168px]">
                    <span>Shop Now</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </motion.div>

              <motion.div
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.18, ease: MYG_EASE }}
              >
                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleExploreScroll}
                  className="min-w-[152px] border-myg-white/30 text-myg-white hover:border-myg-white hover:bg-myg-white hover:text-myg-black"
                >
                  <span>Explore</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </motion.div>
            </div>
          </div>

          {/* Right Realistic 3D Floating Smartphone (static studio shot on narrow touch phones) */}
          <div
            data-hero-visual
            className="order-1 relative flex h-[340px] w-full items-center justify-center sm:h-[460px] lg:order-2 lg:col-span-6 lg:h-[600px]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 border border-myg-white/[0.08] sm:inset-6"
            >
              <span className="absolute -left-[1px] -top-[1px] h-4 w-4 border-l-2 border-t-2 border-myg-orange" />
              <span className="absolute -right-[1px] -top-[1px] h-4 w-4 border-r-2 border-t-2 border-myg-white/40" />
              <span className="absolute -bottom-[1px] -left-[1px] h-4 w-4 border-b-2 border-l-2 border-myg-white/40" />
              <span className="absolute -bottom-[1px] -right-[1px] h-4 w-4 border-b-2 border-r-2 border-myg-orange" />
            </div>

            {shouldRender3D && (
              <div className="pointer-events-none absolute right-10 top-10 hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-myg-white/50 sm:flex">
                <span className="h-1.5 w-1.5 bg-myg-orange" />
                Interactive 3D · Move Cursor
              </div>
            )}

            {shouldRender3D ? (
              <SceneErrorBoundary fallback={staticHeroImage}>
                <Suspense fallback={staticHeroImage}>
                  <LazyHeroPhoneScene pointerRef={pointerRef} />
                </Suspense>
              </SceneErrorBoundary>
            ) : (
              staticHeroImage
            )}

            <div className="pointer-events-none absolute bottom-8 left-8 hidden font-mono text-[10px] uppercase tracking-[0.14em] text-myg-white/45 sm:block sm:bottom-9 sm:left-10">
              Apex Series // Titanium Frame
            </div>
          </div>
        </div>
      </Container>

      {/* Bottom Cinematic Index Strip + Smooth Scroll Indicator */}
      <div className="relative z-10 border-t border-myg-border-dark bg-myg-black/95">
        <Container className="flex flex-col items-stretch justify-between gap-3 py-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-5 overflow-x-auto no-scrollbar">
            {categoriesData.map((cat) => (
              <Link
                key={cat.id}
                to={cat.href}
                className="group flex shrink-0 items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-myg-white/60 transition-colors hover:text-myg-white"
              >
                <span className="text-myg-orange">{cat.index}</span>
                <span>{cat.shortName}</span>
              </Link>
            ))}
          </div>

          <button
            type="button"
            onClick={handleExploreScroll}
            className="hidden shrink-0 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-myg-white/75 transition-colors hover:text-myg-orange sm:inline-flex"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={reducedMotion ? undefined : { y: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="h-3.5 w-3.5 text-myg-orange" />
            </motion.span>
          </button>
        </Container>
      </div>
    </section>
  );
}
