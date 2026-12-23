import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let registered = false;
let refreshFrame: number | null = null;
let loadListenerAttached = false;

export function registerGsapPlugins(): void {
  if (registered || typeof window === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({
    ease: 'power3.out',
    duration: 0.72,
  });
  // Prevents ScrollTrigger recalculation jitter when mobile browser toolbars show/hide
  ScrollTrigger.config({
    ignoreMobileResize: true,
  });
  registered = true;

  if (!loadListenerAttached) {
    loadListenerAttached = true;
    window.addEventListener(
      'load',
      () => {
        refreshScrollTriggers();
      },
      { passive: true },
    );
  }
}

/**
 * Coalesces multiple ScrollTrigger.refresh() requests into a single animation frame.
 */
export function refreshScrollTriggers(): void {
  if (typeof window === 'undefined') return;
  if (refreshFrame !== null) {
    window.cancelAnimationFrame(refreshFrame);
  }
  refreshFrame = window.requestAnimationFrame(() => {
    refreshFrame = null;
    ScrollTrigger.refresh();
  });
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

registerGsapPlugins();

export { gsap, ScrollTrigger };
