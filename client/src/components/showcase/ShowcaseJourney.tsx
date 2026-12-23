import { lazy, Suspense, useCallback, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { gsap, prefersReducedMotion, registerGsapPlugins } from '@/animations/gsap';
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
  const barRef = useRef<HTMLDivElement>(null);

  const [activeIdx, setActiveIdx] = useState(0);
  const activeIdxRef = useRef(0);

  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const reducedMotion = useReducedMotion();
  const enablePinnedStage = isDesktop && !reducedMotion;

  const activeChapter = productShowcaseChapters[activeIdx] ?? productShowcaseChapters[0];
  const isLightBg = activeChapter.theme === 'light';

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

  const onActiveChapterChangeRef = useRef(onActiveChapterChange);
  const onRegisterScrollRangeRef = useRef(onRegisterScrollRange);
  onActiveChapterChangeRef.current = onActiveChapterChange;
  onRegisterScrollRangeRef.current = onRegisterScrollRange;

  useIsomorphicLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    const stage = stageRef.current;
    if (!wrapper || !stage || !enablePinnedStage) return;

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
  }, [enablePinnedStage]);

  // Mobile & reduced-motion experience: clean sequential luxury editorial chapters (zero scroll trapping!)
  if (!enablePinnedStage) {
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
    <div ref={wrapperRef} id="mobiles" className="relative w-full" style={{ height: '440vh' }}>
      {/* Anchor markers for smooth navigation fallback */}
      <div id="watches" className="pointer-events-none sr-only" aria-hidden="true" />
      <div id="perfumes" className="pointer-events-none sr-only" aria-hidden="true" />
      <div id="accessories" className="pointer-events-none sr-only" aria-hidden="true" />

      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="sticky top-0 flex h-screen w-full items-center overflow-hidden bg-[#121110] pt-[72px] text-[#F6F1E7]"
      >
        {/* Subtle Champagne Architectural Hairline Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40 transition-opacity duration-500"
          style={{
            backgroundImage: isLightBg
              ? 'linear-gradient(to right, rgba(18,17,16,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(18,17,16,0.04) 1px, transparent 1px)'
              : 'linear-gradient(to right, rgba(201,169,110,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(201,169,110,0.06) 1px, transparent 1px)',
            backgroundSize: '84px 84px',
          }}
        />

        {/* Giant Subtle Background Chapter Label */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center font-medium uppercase leading-none tracking-[0.14em]"
          style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontSize: 'clamp(6rem, 18vw, 18rem)',
            color: isLightBg ? 'rgba(18,17,16,0.035)' : 'rgba(201,169,110,0.055)',
          }}
        >
          {activeChapter.label}
        </div>

        {/* Main Split Editorial & 3D Transition Stage */}
        <div className="relative z-10 mx-auto grid h-full w-full max-w-container grid-cols-12 items-center gap-10 px-12">
          {/* Left Typography Column */}
          <div className="col-span-5 flex flex-col justify-center">
            <motion.div
              key={activeChapter.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.34, ease: MYG_EASE }}
            >
                <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
                  <span className="font-semibold text-[#C9A96E]">{activeChapter.index}</span>
                  <span className={isLightBg ? 'text-[#5C5447]' : 'text-[#E8D5B0]/70'}>
                    {activeChapter.eyebrow}
                  </span>
                </div>

                <h1
                  className="mt-5 font-medium leading-[0.95] tracking-[-0.015em]"
                  style={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                    fontSize: 'clamp(3.25rem, 6vw, 5.75rem)',
                  }}
                >
                  {activeChapter.title}
                  <br />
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
                    'mt-6 max-w-md text-base leading-relaxed',
                    isLightBg ? 'text-[#4A443B]' : 'text-[#C8C0B2]',
                  )}
                >
                  {activeChapter.summary}
                </p>

                <dl
                  className={cn(
                    'mt-10 divide-y border-y',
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

          {/* Right Continuous 3D Morphing Canvas */}
          <div className="relative col-span-7 flex h-[78vh] items-center justify-center">
            <div
              aria-hidden="true"
              className={cn(
                'pointer-events-none absolute inset-8 border transition-colors duration-500',
                isLightBg ? 'border-[#121110]/10' : 'border-[#C9A96E]/18',
              )}
            >
              <span className="absolute -left-[1px] -top-[1px] h-5 w-5 border-l-2 border-t-2 border-[#C9A96E]" />
              <span className="absolute -bottom-[1px] -right-[1px] h-5 w-5 border-b-2 border-r-2 border-[#C9A96E]" />
            </div>

            <Suspense
              fallback={
                <img
                  src={activeChapter.fallbackImage}
                  alt={`MYG ${activeChapter.label}`}
                  className="h-full w-full object-contain p-10"
                />
              }
            >
              <LazyShowcaseStageScene
                progressRef={progressRef}
                pointerRef={pointerRef}
                fallbackImage={activeChapter.fallbackImage}
                isLightBg={isLightBg}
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
          <div className="mx-auto flex w-full max-w-container items-center justify-between gap-6 px-12 py-4">
            <div className="flex items-center gap-6 font-mono text-[10px] uppercase tracking-[0.16em]">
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

            <div className="flex items-center gap-4">
              <div
                className={cn(
                  'h-[2px] w-40 overflow-hidden',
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
                className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] opacity-75 transition-opacity hover:opacity-100"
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

