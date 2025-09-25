import { Variants, useScroll, useTransform, MotionValue } from 'framer-motion';
import { useRef } from 'react';

/**
 * Staggered container for revealing children sequentially
 */
export const staggerContainer = (stagger: number = 0.08, delayChildren: number = 0.1): Variants => ({
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: stagger,
      delayChildren,
      when: 'beforeChildren'
    }
  }
});

/**
 * Soft fade in
 */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  }
};

/**
 * Fade and slide up
 */
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  }
};

/**
 * Slide from bottom (more pronounced)
 */
export const slideUp: Variants = {
  hidden: { opacity: 0, y: 48 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1] }
  }
};

/**
 * Subtle hover lift with sheen
 */
export const hoverLift: Variants = {
  initial: { y: 0, scale: 1 },
  hover: {
    y: -4,
    scale: 1.01,
    transition: { duration: 0.25, ease: [0.4, 0, 0.2, 1] }
  },
  tap: {
    y: 0,
    scale: 0.99,
    transition: { duration: 0.15, ease: [0.4, 0, 1, 1] }
  }
};

/**
 * Use element-tied scroll parallax
 * Returns a ref and a MotionValue y you can bind to style={{ y }}
 */
export function useScrollParallax(distance: number = 60): { ref: React.RefObject<HTMLElement>; y: MotionValue<number> } {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  return { ref, y };
}

/**
 * Entrance reveal for hero taglines (slightly slower for cinematic feel)
 */
export const taglineReveal: Variants = {
  hidden: { opacity: 0, y: 18, filter: 'blur(4px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] }
  }
};

/**
 * Background glow/spotlight fade
 */
export const bgGlowReveal: Variants = {
  hidden: { opacity: 0, scale: 0.98 },
  show: {
    opacity: 0.7,
    scale: 1,
    transition: { duration: 1.4, ease: [0.22, 1, 0.36, 1] }
  }
};