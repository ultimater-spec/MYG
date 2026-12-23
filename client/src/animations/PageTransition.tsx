import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { refreshScrollTriggers } from './gsap';
import { pageTransitionVariants } from '@/lib/motion';

interface PageTransitionProps {
  children: ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  return (
    <motion.div
      variants={pageTransitionVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      onAnimationComplete={() => {
        refreshScrollTriggers();
      }}
      className="flex-1"
    >
      {children}
    </motion.div>
  );
}
