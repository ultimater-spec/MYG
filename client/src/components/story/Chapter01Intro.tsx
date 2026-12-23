import { lazy, Suspense, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { gsap, ScrollTrigger } from '@/animations/gsap';
import { useGsapContext } from '@/hooks/useGsapContext';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { MygLogo } from '@/components/brand/MygLogo';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { SceneErrorBoundary } from '@/components/three/SceneErrorBoundary';
import { MYG_EASE } from '@/lib/motion';

const LazyHeroPhoneScene = lazy(() => import('@/components/three/HeroPhoneScene'));

interface Chapter01IntroProps {
  onExplore: () => void;
}

export function Chapter01Intro({ onExplore }: Chapter01IntroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinStageRef = useRef<HTMLDivElement>(null);
  const wordmarkOuterRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const scrollProgressRef = useRef<number>(0);

  const isDesktop = useMediaQuery('(min-width: 1024px)');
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

  useGsapContext(
    sectionRef,
    () => {
      // Coordinated entrance timeline
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo(
        '[data-c1-logo]',
        { opacity: 0, y: -14 },
        { opacity: 1, y: 0, duration: 0.65, clearProps: 'transform,opacity' },
        0,
      )
        .fromTo(
          '[data-c1-wordmark-inner]',
          { opacity: 0, scale: 1.06 },
          { opacity: 1, scale: 1, duration: 0.9, clearProps: 'transform,opacity' },
          0.05,
        )
        .fromTo(
          '[data-c1-reveal]',
          { opacity: 0, y: 26 },
          { opacity: 1, y: 0, duration: 0.72, stagger: 0.08, clearProps: 'transform,opacity' },
          0.12,
        )
        .fromTo(
          '[data-c1-visual]',
          { opacity: 0, scale: 0.94, y: 24 },
          { opacity: 1, scale: 1, y: 0, duration: 0.85, clearProps: 'transform,opacity' },
          0.18,
        );

      // Pinned scroll-controlled 3D smartphone rotation on desktop only (smooth mobile scroll)
      if (isDesktop && pinStageRef.current) {
        ScrollTrigger.create({
          trigger: pinStageRef.current,
          start: 'top top',
          end: '+=85%',
          pin: true,
          scrub: 0.35,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            scrollProgressRef.current = self.progress;
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${self.progress})`;
            }
          },
        });
      }

      if (wordmarkOuterRef.current) {
        gsap.to(wordmarkOuterRef.current, {
          yPercent: 22,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        });
      }
    },
    [isDesktop],
  );

  const staticHeroImage = (
    <img
      src="/images/showcase-new-phone-dark.jpg"
      alt="MYG Flagship Smartphone"
      className="h-full w-full object-contain p-6"
    />
  );

  return (
    <section
      id="intro"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative bg-myg-black text-myg-white"
    >
      <div
        ref={pinStageRef}
        className="editorial-grid-dark relative flex min-h-screen flex-col justify-between overflow-x-clip pt-[68px]"
      >
        {/* Subtle right orange studio rim line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[3px] bg-myg-orange lg:block"
        />

        {/* Giant background MYG wordmark (outer = scroll parallax, inner = entrance) */}
        <div
          ref={wordmarkOuterRef}
          aria-hidden="true"
          data-hero-wordmark
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center will-change-transform"
        >
          <span
            data-c1-wordmark-inner
            className="inline-block font-display text-[clamp(7rem,27vw,27rem)] font-bold leading-none tracking-[-0.07em] text-myg-white/[0.045]"
          >
            MYG
          </span>
        </div>

        {/* Main Hero Stage */}
        <Container className="relative z-10 flex flex-1 items-center py-10 lg:py-8">
          <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="order-2 flex flex-col lg:order-1 lg:col-span-6">
              <div data-c1-logo className="mb-6 flex items-center gap-4">
                <MygLogo tone="light" size="lg" />
                <span className="h-[1px] w-12 bg-myg-orange" aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-myg-white/60">
                  Chapter 01 / 07
                </span>
              </div>

              <h1
                data-c1-reveal
                className="font-display text-display-2xl font-bold uppercase leading-[0.92] tracking-[-0.04em] text-myg-white"
              >
                Upgrade
                <br />
                Your <span className="text-myg-orange">World.</span>
              </h1>

              <p
                data-c1-reveal
                className="mt-6 max-w-md text-lg leading-relaxed text-myg-muted-dark md:text-xl"
              >
                One continuous flagship experience across smartphones, fragrances,
                horology, essentials, and precision repair.
              </p>

              <div data-c1-reveal className="mt-8 flex flex-wrap items-center gap-3.5">
                <motion.div
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.18, ease: MYG_EASE }}
                >
                  <Button variant="primary" size="lg" onClick={onExplore}>
                    <span>Begin Journey</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </motion.div>
              </div>
            </div>

            {/* Right: Scroll-controlled 3D Smartphone */}
            <div
              data-c1-visual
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
                <div className="pointer-events-none absolute right-8 top-8 hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-myg-white/55 sm:flex sm:right-10 sm:top-9">
                  <span className="h-1.5 w-1.5 bg-myg-orange" />
                  Scroll to Rotate 3D
                </div>
              )}

              {shouldRender3D ? (
                <SceneErrorBoundary fallback={staticHeroImage}>
                  <Suspense fallback={staticHeroImage}>
                    <LazyHeroPhoneScene
                      pointerRef={pointerRef}
                      scrollProgressRef={scrollProgressRef}
                    />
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

        {/* Bottom Chapter Progress Bar */}
        <div className="relative z-10 border-t border-myg-border-dark bg-myg-black">
          <Container className="flex items-center justify-between gap-4 py-3.5">
            <div className="flex flex-1 items-center gap-4">
              <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-myg-orange">
                01 // Intro
              </span>
              <div className="relative h-[2px] max-w-xs flex-1 overflow-hidden bg-myg-white/15">
                <div
                  ref={progressBarRef}
                  className="h-full w-full origin-left bg-myg-orange"
                  style={{ transform: 'scaleX(0.08)' }}
                />
              </div>
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.14em] text-myg-white/50 md:inline">
                Next: New & Used Mobiles
              </span>
            </div>

            <button
              type="button"
              onClick={onExplore}
              className="inline-flex shrink-0 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-myg-white/80 transition-colors hover:text-myg-orange"
            >
              <span>Scroll</span>
              <motion.span
                animate={reducedMotion ? undefined : { y: [0, 4, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ArrowDown className="h-3.5 w-3.5 text-myg-orange" />
              </motion.span>
            </button>
          </Container>
        </div>
      </div>
    </section>
  );
}
