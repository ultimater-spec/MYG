import { useEffect, useLayoutEffect, type RefObject } from 'react';
import { gsap, registerGsapPlugins, prefersReducedMotion } from '@/animations/gsap';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export function useGsapContext(
  scopeRef: RefObject<HTMLElement | null>,
  callback: (ctx: gsap.Context) => void,
  deps: unknown[] = [],
): void {
  useIsomorphicLayoutEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    registerGsapPlugins();

    if (prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context((self) => {
      callback(self);
    }, scope);

    return () => {
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export { useIsomorphicLayoutEffect };
