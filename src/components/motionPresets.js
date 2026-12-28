/**
 * High-impact scroll-driven motion primitives for The Matrix Club (Tatva '27)
 * Schedule & Timeline page. All animations automatically honor
 * `<MotionConfig reducedMotion="user">`.
 */

export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];
export const EASE_SMOOTH = [0.22, 1, 0.36, 1];

export const SPRING_BEAM = {
  stiffness: 180,
  damping: 26,
  mass: 0.45,
};

export const SPRING_TACTILE = {
  type: 'spring',
  stiffness: 380,
  damping: 28,
  mass: 0.65,
};

export const SPRING_CARD_REVEAL = {
  type: 'spring',
  stiffness: 220,
  damping: 24,
  mass: 0.85,
};

export const VIEWPORT_MILESTONE = {
  once: true,
  amount: 0.18,
};

export const VIEWPORT_ACTIVE = {
  amount: 'some',
  margin: '-34% 0px -34% 0px',
};

export const chapterBannerVariants = {
  hidden: { opacity: 0, scale: 0.86, y: 26 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.65, ease: EASE_OUT_EXPO },
  },
};

export const heroRevealVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: EASE_OUT_EXPO, delay },
  }),
};
