import type { Transition, Variants } from 'framer-motion';

export const MYG_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const MYG_TRANSITION: Transition = {
  duration: 0.45,
  ease: MYG_EASE,
};

export const MYG_FAST_TRANSITION: Transition = {
  duration: 0.24,
  ease: MYG_EASE,
};

export const GSAP_DEFAULT_EASE = 'power3.out';

export const pageTransitionVariants: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: MYG_EASE },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.22, ease: MYG_EASE },
  },
};

export const drawerBackdropVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

export const drawerPanelVariants: Variants = {
  hidden: { x: '100%' },
  visible: {
    x: 0,
    transition: { duration: 0.38, ease: MYG_EASE },
  },
  exit: {
    x: '100%',
    transition: { duration: 0.26, ease: MYG_EASE },
  },
};

