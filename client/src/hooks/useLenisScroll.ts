import { useCallback, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import {
  gsap,
  ScrollTrigger,
  prefersReducedMotion,
  refreshScrollTriggers,
  registerGsapPlugins,
} from '@/animations/gsap';

export function useLenisScroll(enabled = true) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;
    registerGsapPlugins();

    if (prefersReducedMotion()) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      // Keep native momentum scrolling on iOS Safari & Android Chrome (zero touch-scroll conflicts)
      syncTouch: false,
      wheelMultiplier: 0.95,
    });

    lenisRef.current = lenis;

    // Keep GSAP ScrollTrigger strictly synced with Lenis virtual scroll position
    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Recalculate Lenis & ScrollTrigger bounds after orientation changes (iOS/Android)
    let orientTimer: number | undefined;
    const handleOrientation = () => {
      if (orientTimer) window.clearTimeout(orientTimer);
      orientTimer = window.setTimeout(() => {
        lenis.resize();
        refreshScrollTriggers();
      }, 220);
    };
    window.addEventListener('orientationchange', handleOrientation, { passive: true });

    return () => {
      if (orientTimer) window.clearTimeout(orientTimer);
      window.removeEventListener('orientationchange', handleOrientation);
      gsap.ticker.remove(onTick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.off('scroll', ScrollTrigger.update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [enabled]);

  const scrollToY = useCallback((targetY: number) => {
    const clampedY = Math.max(0, targetY);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(clampedY, { duration: 1.2 });
    } else {
      window.scrollTo({
        top: clampedY,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      });
    }
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: 0, duration: 1.2 });
    } else {
      el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
  }, []);

  return { scrollToSection, scrollToY };
}
