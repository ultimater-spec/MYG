import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import {
  gsap,
  prefersReducedMotion,
  refreshScrollTriggers,
  registerGsapPlugins,
} from '@/animations/gsap';
import { useIsomorphicLayoutEffect } from '@/hooks/useGsapContext';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { Reveal } from '@/animations/Reveal';
import { MYG_EASE } from '@/lib/motion';
import { cn } from '@/lib/cn';
import { productShowcaseChapters, type ShowcaseChapter } from './showcaseConfig';

const LazyShowcaseStageScene = lazy(() => import('./ShowcaseStageScene'));

interface ShowcaseJourneyProps {
  onActiveChapterChange: (id: ShowcaseChapter['id']) => void;
  onRegisterScrollRange?: (start: number, end: number) => void;
  onJumpToNext: () => void;
}

export function ShowcaseJourney({
  onActiveChapterChange,
  onRegisterScrollRange,
  onJumpToNext,
}: ShowcaseJourneyProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(0);
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const touchOriginRef = useRef<{ x: number; y: number } | null>(null);
  const barRef = useRef<HTMLDivElement>(null);

  const [activeIdx, setActiveIdx] = useState(0);
  const activeIdxRef = useRef(0);

  const isMobile = useMediaQuery('(max-width: 767px)');
  const reducedMotion = useReducedMotion();
  // Deliver the exact same continuous sticky 3D showcase across phones, tablets, and desktops.
  // Only fall back to sequential static sections when the user requests reduced motion.
  const enableStickyStage = !reducedMotion;

  const activeChapter = productShowcaseChapters[activeIdx] ?? productShowcaseChapters[0];
  const isLightBg = activeChapter.theme === 'light';

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return; // Handled via dedicated touch listeners below
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerRef.current.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
  }, []);

  const handlePointerLeave = useCallback(() => {
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
  }, []);

  const handleTouchStart = useCallback((e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchOriginRef.current = { x: touch.clientX, y: touch.clientY };
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    const origin = touchOriginRef.current;
    if (!touch || !origin) return;
    const dx = touch.clientX - origin.x;
    const dy = touch.clientY - origin.y;
    // Drive 3D inspect tilt smoothly from horizontal drag without blocking vertical scroll
    const width = Math.max(window.innerWidth, 320);
    pointerRef.current.x = Math.max(-1, Math.min(1, (dx / (width * 0.42))));
    pointerRef.current.y = Math.max(-0.5, Math.min(0.5, (dy / 420)));
  }, []);

  const handleTouchEnd = useCallback(() => {
    touchOriginRef.current = null;
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
  }, []);

  useEffect(() => {
    if (!enableStickyStage) return;
    let resizeTimer: number | undefined;
    const handleViewportChange = () => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        refreshScrollTriggers();
      }, 180);
    };
    window.addEventListener('orientationchange', handleViewportChange, { passive: true });
    window.addEventListener('resize', handleViewportChange, { passive: true });
    return () => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      window.removeEventListener('orientationchange', handleViewportChange);
      window.removeEventListener('resize', handleViewportChange);
    };
  }, [enableStickyStage]);

  const onActiveChapterChangeRef = useRef(onActiveChapterChange);
  const onRegisterScrollRangeRef = useRef(onRegisterScrollRange);
  onActiveChapterChangeRef.current = onActiveChapterChange;
  onRegisterScrollRangeRef.current = onRegisterScrollRange;

  useIsomorphicLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    const stage = stageRef.current;
    if (!wrapper || !stage || !enableStickyStage) return;

    registerGsapPlugins();
    if (prefersReducedMotion()) return;

    const applyProgress = (p: number) => {
      progressRef.current = p;

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${Math.max(0.02, p)})`;
      }

      let nextIdx = 0;
      if (p >= 0.74) nextIdx = 3;
      else if (p >= 0.49) nextIdx = 2;
      else if (p >= 0.24) nextIdx = 1;

      if (nextIdx !== activeIdxRef.current) {
        activeIdxRef.current = nextIdx;
        setActiveIdx(nextIdx);
        onActiveChapterChangeRef.current(productShowcaseChapters[nextIdx].id);
      }
    };

    const ctx = gsap.context(() => {
      // Use CSS position: sticky instead of GSAP pin: true so React owns every DOM node
      // (eliminates pin-spacer reparenting & removeChild crashes under StrictMode/AnimatePresence).
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.28,
          invalidateOnRefresh: true,
          onRefresh: (self) => {
            onRegisterScrollRangeRef.current?.(self.start, self.end);
            applyProgress(self.progress);
          },
          onUpdate: (self) => {
            applyProgress(self.progress);
          },
        },
      });

      // Seamless background color choreography across all 4 chapters:
      // Mobiles (#121110) -> Watches (#F6F1E7) -> Perfumes (#11100E) -> Accessories (#EAE9E4)
      tl.to(stage, { backgroundColor: '#F6F1E7', color: '#121110', duration: 0.14, ease: 'none' }, 0.2)
        .to(stage, { backgroundColor: '#11100E', color: '#F6F1E7', duration: 0.14, ease: 'none' }, 0.46)
        .to(stage, { backgroundColor: '#EAE9E4', color: '#121110', duration: 0.14, ease: 'none' }, 0.72)
        .to({}, { duration: 0.14 });

      if (tl.scrollTrigger) {
        onRegisterScrollRangeRef.current?.(tl.scrollTrigger.start, tl.scrollTrigger.end);
        applyProgress(tl.scrollTrigger.progress);
      }
    }, wrapperRef);

    return () => {
      ctx.revert();
    };
  }, [enableStickyStage]);

  // Accessible fallback strictly for users with prefers-reduced-motion enabled
  if (!enableStickyStage) {
    return (
      <div>
        {productShowcaseChapters.map((chapter) => {
          const light = chapter.theme === 'light';
          return (
            <section
              key={chapter.id}
              id={chapter.id}
              style={{ backgroundColor: chapter.bgHex }}
              className={cn(
                'relative border-b px-5 py-24 sm:px-8',
                light
                  ? 'border-[#121110]/10 text-[#121110]'
                  : 'border-[#C9A96E]/20 text-[#F6F1E7]',
              )}
            >
              <div className="mx-auto max-w-xl">
                <Reveal>
                  <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em]">
                    <span className="font-semibold text-[#C9A96E]">{chapter.index}</span>
                    <span className="opacity-65">{chapter.eyebrow}</span>
                  </div>

                  <h2
                    className="mt-4 text-5xl font-medium leading-[0.98] tracking-[-0.01em] sm:text-6xl"
                    style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
                  >
                    {chapter.title}{' '}
                    <span className={cn('italic', light ? 'text-[#8A6C37]' : 'text-[#E8D5B0]')}>
                      {chapter.accentWord}
                    </span>
                  </h2>

                  <div
                    className={cn(
                      'mt-8 aspect-[4/3] overflow-hidden border',
                      light ? 'border-[#121110]/12 bg-[#FFFFFF]' : 'border-[#C9A96E]/25 bg-[#0C0B0A]',
                    )}
                  >
                    <img
                      src={chapter.fallbackImage}
                      alt={`MYG ${chapter.label}`}
                      loading={chapter.index === '01' ? 'eager' : 'lazy'}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <p className="mt-6 text-base leading-relaxed opacity-80">{chapter.summary}</p>

                  <dl
                    className={cn(
                      'mt-8 grid grid-cols-1 gap-px border sm:grid-cols-3',
                      light ? 'border-[#121110]/12 bg-[#121110]/12' : 'border-[#C9A96E]/20 bg-[#C9A96E]/20',
                    )}
                  >
                    {chapter.details.map((d) => (
                      <div
                        key={d.label}
                        style={{ backgroundColor: chapter.bgHex }}
                        className="p-4"
                      >
                        <dt className="font-mono text-[9px] uppercase tracking-[0.14em] opacity-60">
                          {d.label}
                        </dt>
                        <dd className="mt-1 font-display text-xs font-semibold">{d.value}</dd>
                      </div>
                    ))}
                  </dl>
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>
    );
  }

  return (
    <div
      ref={wrapperRef}
      id="mobiles"
      className="relative w-full"
      style={{ height: isMobile ? '360svh' : '440vh' }}
    >
      {/* Anchor markers for smooth navigation fallback */}
      <div id="watches" className="pointer-events-none sr-only" aria-hidden="true" />
      <div id="perfumes" className="pointer-events-none sr-only" aria-hidden="true" />
      <div id="accessories" className="pointer-events-none sr-only" aria-hidden="true" />

      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        style={{ height: '100svh', touchAction: 'pan-y' }}
        className="sticky top-0 flex w-full items-center overflow-hidden bg-[#121110] pt-[72px] pb-[52px] text-[#F6F1E7] lg:pb-[56px]"
      >
        {/* Subtle Champagne Architectural Hairline Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40 transition-opacity duration-500"
          style={{
            backgroundImage: isLightBg
              ? 'linear-gradient(to right, rgba(18,17,16,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(18,17,16,0.04) 1px, transparent 1px)'
              : 'linear-gradient(to right, rgba(201,169,110,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(201,169,110,0.06) 1px, transparent 1px)',
            backgroundSize: isMobile ? '56px 56px' : '84px 84px',
          }}
        />

        {/* Giant Subtle Background Chapter Label */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none overflow-hidden text-center font-medium uppercase leading-none tracking-[0.12em]"
          style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontSize: 'clamp(3.2rem, 16vw, 18rem)',
            color: isLightBg ? 'rgba(18,17,16,0.035)' : 'rgba(201,169,110,0.055)',
          }}
        >
          {activeChapter.label}
        </div>

        {/* Main Responsive Editorial & 3D Transition Stage */}
        <div className="relative z-10 mx-auto grid h-full w-full max-w-container grid-cols-1 grid-rows-[auto_1fr] items-center gap-2 px-5 pt-4 sm:px-8 sm:pt-6 lg:grid-cols-12 lg:grid-rows-1 lg:gap-10 lg:px-12 lg:pt-0">
          {/* Typography Column (centered top on mobile/tablet, left column on desktop) */}
          <div className="flex flex-col justify-center text-center lg:col-span-5 lg:text-left">
            <motion.div
              key={activeChapter.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.34, ease: MYG_EASE }}
            >
              <div className="flex items-center justify-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] lg:justify-start lg:text-[11px]">
                <span className="font-semibold text-[#C9A96E]">{activeChapter.index}</span>
                <span className={isLightBg ? 'text-[#5C5447]' : 'text-[#E8D5B0]/70'}>
                  {activeChapter.eyebrow}
                </span>
              </div>

              <h1
                className="mt-2 font-medium leading-[0.95] tracking-[-0.015em] sm:mt-3 lg:mt-5"
                style={{
                  fontFamily: '"Cormorant Garamond", Georgia, serif',
                  fontSize: 'clamp(2.35rem, 6vw, 5.75rem)',
                }}
              >
                {activeChapter.title}{' '}
                <br className="hidden lg:inline" />
                <span
                  className={cn(
                    'italic',
                    isLightBg ? 'text-[#8A6C37]' : 'text-[#E8D5B0]',
                  )}
                >
                  {activeChapter.accentWord}
                </span>
              </h1>

              <p
                className={cn(
                  'mx-auto mt-2.5 max-w-md text-xs leading-relaxed sm:mt-3 sm:text-sm lg:mx-0 lg:mt-6 lg:text-base',
                  isLightBg ? 'text-[#4A443B]' : 'text-[#C8C0B2]',
                )}
              >
                {activeChapter.summary}
              </p>

              <dl
                className={cn(
                  'mt-10 hidden divide-y border-y lg:block',
                  isLightBg
                    ? 'divide-[#121110]/12 border-[#121110]/12'
                    : 'divide-[#C9A96E]/20 border-[#C9A96E]/20',
                )}
              >
                {activeChapter.details.map((detail) => (
                  <div
                    key={detail.label}
                    className="flex items-center justify-between py-3.5 text-xs"
                  >
                    <dt
                      className={cn(
                        'font-mono uppercase tracking-[0.14em]',
                        isLightBg ? 'text-[#6E6557]' : 'text-[#C9A96E]/80',
                      )}
                    >
                      {detail.label}
                    </dt>
                    <dd className="font-display font-semibold">{detail.value}</dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          </div>

          {/* Continuous 3D Morphing Canvas */}
          <div className="relative flex h-full min-h-[260px] w-full items-center justify-center sm:min-h-[340px] lg:col-span-7 lg:h-[78vh]">
            <div
              aria-hidden="true"
              className={cn(
                'pointer-events-none absolute inset-2 border transition-colors duration-500 sm:inset-5 lg:inset-8',
                isLightBg ? 'border-[#121110]/10' : 'border-[#C9A96E]/18',
              )}
            >
              <span className="absolute -left-[1px] -top-[1px] h-4 w-4 border-l-2 border-t-2 border-[#C9A96E] lg:h-5 lg:w-5" />
              <span className="absolute -bottom-[1px] -right-[1px] h-4 w-4 border-b-2 border-r-2 border-[#C9A96E] lg:h-5 lg:w-5" />
            </div>

            <Suspense
              fallback={
                <img
                  src={activeChapter.fallbackImage}
                  alt={`MYG ${activeChapter.label}`}
                  className="h-full w-full object-contain p-6 lg:p-10"
                />
              }
            >
              <LazyShowcaseStageScene
                progressRef={progressRef}
                pointerRef={pointerRef}
                fallbackImage={activeChapter.fallbackImage}
                isLightBg={isLightBg}
                isMobile={isMobile}
              />
            </Suspense>
          </div>
        </div>

        {/* Bottom Minimal Scroll Progress Rail */}
        <div
          className={cn(
            'absolute inset-x-0 bottom-0 z-20 border-t transition-colors duration-500',
            isLightBg ? 'border-[#121110]/10' : 'border-[#C9A96E]/18',
          )}
        >
          <div className="mx-auto flex w-full max-w-container items-center justify-between gap-4 px-5 py-3.5 sm:px-8 lg:gap-6 lg:px-12 lg:py-4">
            {/* Compact mobile indicator */}
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] lg:hidden">
              <span className={cn('font-semibold', isLightBg ? 'text-[#8A6C37]' : 'text-[#E8D5B0]')}>
                {activeChapter.index} / 04
              </span>
              <span className="opacity-70">{activeChapter.label}</span>
            </div>

            {/* Full desktop chapter rail */}
            <div className="hidden items-center gap-6 font-mono text-[10px] uppercase tracking-[0.16em] lg:flex">
              {productShowcaseChapters.map((c, idx) => (
                <span
                  key={c.id}
                  className={cn(
                    'transition-colors',
                    idx === activeIdx
                      ? isLightBg
                        ? 'font-semibold text-[#8A6C37]'
                        : 'font-semibold text-[#E8D5B0]'
                      : 'opacity-40',
                  )}
                >
                  {c.index} {c.label}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-3 sm:gap-4">
              <div
                className={cn(
                  'h-[2px] w-20 overflow-hidden sm:w-28 lg:w-40',
                  isLightBg ? 'bg-[#121110]/12' : 'bg-[#F6F1E7]/15',
                )}
              >
                <div
                  ref={barRef}
                  className="h-full w-full origin-left bg-[#C9A96E]"
                  style={{ transform: 'scaleX(0.05)' }}
                />
              </div>
              <button
                type="button"
                onClick={onJumpToNext}
                className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] opacity-75 transition-opacity hover:opacity-100 lg:gap-1.5"
              >
                <span>About</span>
                <ArrowDown className="h-3.5 w-3.5 text-[#C9A96E]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

