export const EASE_SMOOTH = [0.22, 1, 0.36, 1];

// Using amount: "some" eliminates IntersectionObserver threshold flapping/flickering on mobile scroll
export const VIEWPORT_IN_OUT = {
  once: false,
  amount: "some",
};

export const fadeSlideUp = (delay = 0, distance = 18) => ({
  initial: { opacity: 0, y: distance },
  whileInView: { opacity: 1, y: 0 },
  viewport: VIEWPORT_IN_OUT,
  transition: { duration: 0.55, delay, ease: EASE_SMOOTH },
});

export const fadeSlideDown = (delay = 0, distance = 16) => ({
  initial: { opacity: 0, y: -distance },
  whileInView: { opacity: 1, y: 0 },
  viewport: VIEWPORT_IN_OUT,
  transition: { duration: 0.52, delay, ease: EASE_SMOOTH },
});

export const fadeSlideLeft = (delay = 0, distance = 20) => ({
  initial: { opacity: 0, x: -distance },
  whileInView: { opacity: 1, x: 0 },
  viewport: VIEWPORT_IN_OUT,
  transition: { duration: 0.55, delay, ease: EASE_SMOOTH },
});

export const fadeSlideRight = (delay = 0, distance = 20) => ({
  initial: { opacity: 0, x: distance },
  whileInView: { opacity: 1, x: 0 },
  viewport: VIEWPORT_IN_OUT,
  transition: { duration: 0.55, delay, ease: EASE_SMOOTH },
});

export const fadeScaleIn = (delay = 0, initialScale = 0.96) => ({
  initial: { opacity: 0, scale: initialScale },
  whileInView: { opacity: 1, scale: 1 },
  viewport: VIEWPORT_IN_OUT,
  transition: { duration: 0.58, delay, ease: EASE_SMOOTH },
});
