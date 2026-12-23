import { lazy, Suspense, useCallback, useRef, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import type { Product } from '@/types/product';
import { gsap, prefersReducedMotion, registerGsapPlugins } from '@/animations/gsap';
import { useIsomorphicLayoutEffect } from '@/hooks/useGsapContext';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { formatPrice } from '@/lib/format';
import { StaticPerfumeFallback } from './StaticPerfumeFallback';
import type { PerfumeVisualConfig } from './perfumeData';

const LazyPerfumeScene = lazy(() => import('./PerfumeScene'));

interface PerfumeStoryProps {
  product: Product;
  visual: PerfumeVisualConfig;
  selectedSize: string;
  onAddToCart: (originRect: DOMRect | null) => void;
}

const SCENE_LABELS = [
  'Scene 01 · Arrival',
  'Scene 02 · 180° Form',
  'Scene 03 · Crystal Macro',
  'Scene 04 · Olfactory Notes',
  'Scene 05 · Warm Champagne',
  'Scene 06 · Signature Poise',
  'Scene 07 · Acquisition',
];

export function PerfumeStory({
  product,
  visual,
  selectedSize,
  onAddToCart,
}: PerfumeStoryProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const storyProgressRef = useRef<number>(0);
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const purchaseBtnRef = useRef<HTMLButtonElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const sceneTextRef = useRef<HTMLSpanElement>(null);

  const noteTopRef = useRef<HTMLDivElement>(null);
  const noteHeartRef = useRef<HTMLDivElement>(null);
  const noteBaseRef = useRef<HTMLDivElement>(null);
  const heroTitleRef = useRef<HTMLDivElement>(null);
  const purchasePanelRef = useRef<HTMLDivElement>(null);

  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const reducedMotion = useReducedMotion();
  const [isLightStage, setIsLightStage] = useState(false);

  const enablePin = isDesktop && !reducedMotion;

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

  useIsomorphicLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    const stage = stageRef.current;
    if (!wrapper || !stage || !enablePin) return;

    registerGsapPlugins();
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Initial states for scrubbed scenes
      gsap.set([noteTopRef.current, noteHeartRef.current, noteBaseRef.current], {
        opacity: 0,
        y: 26,
      });
      gsap.set(purchasePanelRef.current, { opacity: 0, y: 24 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.55,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            storyProgressRef.current = p;

            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${Math.max(0.02, p)})`;
            }

            const idx = Math.min(SCENE_LABELS.length - 1, Math.floor(p * SCENE_LABELS.length));
            if (sceneTextRef.current) {
              sceneTextRef.current.textContent = SCENE_LABELS[idx];
            }

            setIsLightStage(p >= 0.64);
          },
        },
      });

      // Scene 1 -> 2: gentle exit of intro eyebrow
      tl.to(heroTitleRef.current, { opacity: 0.15, y: -18, duration: 0.22 }, 0.12);

      // Scene 4 (0.42–0.65): fragrance notes emerge around bottle
      tl.to(noteTopRef.current, { opacity: 1, y: 0, duration: 0.12 }, 0.42)
        .to(noteHeartRef.current, { opacity: 1, y: 0, duration: 0.12 }, 0.48)
        .to(noteBaseRef.current, { opacity: 1, y: 0, duration: 0.12 }, 0.54);

      // Scene 5 (0.62–0.78): background smoothly transitions from charcoal (#0F0E0D) -> warm champagne (#EFE5D2)
      tl.to(
        stage,
        {
          backgroundColor: '#EFE5D2',
          color: '#1A1714',
          duration: 0.18,
          ease: 'none',
        },
        0.62,
      );

      // Fade notes away cleanly during Scene 6 return
      tl.to(
        [noteTopRef.current, noteHeartRef.current, noteBaseRef.current],
        { opacity: 0, y: -16, duration: 0.1 },
        0.74,
      );

      // Scene 7 (0.82–1.0): Product info & purchase button reveal cleanly
      tl.to(purchasePanelRef.current, { opacity: 1, y: 0, duration: 0.14 }, 0.82);
    }, wrapperRef);

    return () => {
      ctx.revert();
    };
  }, [enablePin]);

  if (!enablePin) {
    // Clean, non-pinned mobile & reduced-motion layout (never traps scroll!)
    return (
      <div className="bg-[#0F0E0D] py-16 text-[#F6F0E6]">
        <div className="mx-auto flex w-full max-w-container flex-col items-center px-5 text-center sm:px-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C9A96E]">
            Signature Flacon · Interactive 3D
          </p>
          <div className="mt-6 h-[320px] w-full max-w-sm sm:h-[380px]">
            <Suspense fallback={<StaticPerfumeFallback productName={product.name} />}>
              <LazyPerfumeScene
                productName={product.name}
                brandName={product.brand}
                concentrationLabel={visual.concentrationLabel}
                liquidColor={visual.liquidColor}
                liquidAttenuation={visual.liquidAttenuation}
                capStyle={visual.capStyle}
                particleCount={36}
                cameraZ={7.1}
                scale={0.88}
                autoRotate={!reducedMotion}
              />
            </Suspense>
          </div>
          <p className="pf-serif mt-4 text-3xl text-[#F6F0E6]">{product.name}</p>
          <p className="mt-2 font-mono text-xs text-[#E8D5B0] tabular-nums">
            {formatPrice(product.price)} · {selectedSize}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div ref={wrapperRef} className="relative w-full" style={{ height: '380vh' }}>
      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden bg-[#0F0E0D] text-[#F6F0E6]"
      >
        {/* Subtle Champagne Vignette */}
        <div aria-hidden="true" className="pf-vignette pointer-events-none absolute inset-0" />

        {/* Top Scene Progress Hairline */}
        <div className="pointer-events-none absolute inset-x-0 top-[76px] z-20 mx-auto flex w-full max-w-container items-center justify-between px-12">
          <span
            ref={sceneTextRef}
            className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C9A96E]"
          >
            {SCENE_LABELS[0]}
          </span>
          <div className="h-[1px] w-48 overflow-hidden bg-[#C9A96E]/25">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left bg-[#C9A96E]"
              style={{ transform: 'scaleX(0.05)' }}
            />
          </div>
        </div>

        {/* Center Background Framing Title (Scene 1) */}
        <div
          ref={heroTitleRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 z-0 -translate-y-1/2 select-none text-center"
        >
          <p className="pf-serif text-[clamp(4.5rem,13vw,12rem)] font-normal leading-none tracking-[0.12em] text-[#C9A96E]/[0.09]">
            MYG
          </p>
        </div>

        {/* Central 3D Perfume Bottle Stage */}
        <div className="relative z-10 h-[78vh] w-full max-w-2xl">
          <Suspense fallback={<StaticPerfumeFallback productName={product.name} />}>
            <LazyPerfumeScene
              productName={product.name}
              brandName={product.brand}
              concentrationLabel={visual.concentrationLabel}
              liquidColor={visual.liquidColor}
              liquidAttenuation={visual.liquidAttenuation}
              capStyle={visual.capStyle}
              pointerRef={pointerRef}
              storyProgressRef={storyProgressRef}
              isLightStage={isLightStage}
              particleCount={76}
              cameraZ={7.25}
              scale={0.94}
              autoRotate
            />
          </Suspense>
        </div>

        {/* Scene 4 Floating Fragrance Notes around the Bottle */}
        <div
          ref={noteTopRef}
          className="pointer-events-none absolute left-12 top-[28%] z-20 max-w-xs border-l border-[#C9A96E] pl-5"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C9A96E]">
            {visual.notes[0].tier}
          </p>
          <p className="pf-serif mt-1 text-2xl">{visual.notes[0].headline}</p>
          <p className="mt-1 text-xs opacity-75">{visual.notes[0].description}</p>
        </div>

        <div
          ref={noteHeartRef}
          className="pointer-events-none absolute right-12 top-[44%] z-20 max-w-xs border-r border-[#C9A96E] pr-5 text-right"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C9A96E]">
            {visual.notes[1].tier}
          </p>
          <p className="pf-serif mt-1 text-2xl">{visual.notes[1].headline}</p>
          <p className="mt-1 text-xs opacity-75">{visual.notes[1].description}</p>
        </div>

        <div
          ref={noteBaseRef}
          className="pointer-events-none absolute bottom-[18%] left-12 z-20 max-w-xs border-l border-[#C9A96E] pl-5"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C9A96E]">
            {visual.notes[2].tier}
          </p>
          <p className="pf-serif mt-1 text-2xl">{visual.notes[2].headline}</p>
          <p className="mt-1 text-xs opacity-75">{visual.notes[2].description}</p>
        </div>

        {/* Scene 7 Reveal: Product Info & Direct Add-to-Cart */}
        <div
          ref={purchasePanelRef}
          className="absolute bottom-12 right-12 z-30 max-w-sm border border-[#C9A96E]/60 bg-[#F6F0E6]/95 p-6 text-[#1A1714]"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9C7A40]">
            {product.brand} · {selectedSize}
          </p>
          <p className="pf-serif mt-1 text-3xl font-medium leading-tight">{product.name}</p>
          <div className="mt-4 flex items-center justify-between gap-4 border-t border-[#C9A96E]/35 pt-4">
            <span className="pf-serif text-3xl font-semibold tabular-nums">
              {formatPrice(product.price)}
            </span>
            <button
              ref={purchaseBtnRef}
              type="button"
              onClick={() => onAddToCart(purchaseBtnRef.current?.getBoundingClientRect() ?? null)}
              className="inline-flex h-10 items-center gap-2 bg-[#1A1714] px-5 font-display text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F6F0E6] transition-colors hover:bg-[#9C7A40]"
            >
              <ShoppingBag className="h-3.5 w-3.5 text-[#E8D5B0]" />
              <span>Add to Cart</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
