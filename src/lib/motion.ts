import type { Transition, Variants } from "framer-motion";

/** Premium ease-out curve — matches ReplyFrog-style smooth reveals */
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export const viewport = {
  once: true,
  margin: "-80px" as const,
  amount: 0.2 as const,
};

export const viewportTight = {
  once: true,
  margin: "-40px" as const,
  amount: 0.15 as const,
};

export const transition = {
  smooth: { duration: 0.6, ease: EASE_OUT } satisfies Transition,
  smoothFast: { duration: 0.45, ease: EASE_OUT } satisfies Transition,
  spring: { type: "spring", stiffness: 110, damping: 18, mass: 0.8 } satisfies Transition,
  springSnappy: { type: "spring", stiffness: 420, damping: 28 } satisfies Transition,
  springSoft: { type: "spring", stiffness: 80, damping: 16, mass: 1 } satisfies Transition,
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export const fadeUpScale: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1 },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -32 },
  visible: { opacity: 1, x: 0 },
};

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 32 },
  visible: { opacity: 1, x: 0 },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1 },
};

export function staggerContainer(
  staggerChildren = 0.1,
  delayChildren = 0.08
): Variants {
  return {
    hidden: {},
    visible: {
      transition: { staggerChildren, delayChildren },
    },
  };
}

export function withDelay(delay: number): Transition {
  return { ...transition.smooth, delay };
}
