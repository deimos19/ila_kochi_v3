export const EASE_SMOOTH = [0.22, 1, 0.36, 1];

export const VIEWPORT_IN_OUT = {
  once: false,
  amount: 0.14,
};

export const fadeSlideUp = (delay = 0, distance = 26) => ({
  initial: { opacity: 0, y: distance },
  whileInView: { opacity: 1, y: 0 },
  viewport: VIEWPORT_IN_OUT,
  transition: { duration: 0.62, delay, ease: EASE_SMOOTH },
});

export const fadeSlideDown = (delay = 0, distance = 22) => ({
  initial: { opacity: 0, y: -distance },
  whileInView: { opacity: 1, y: 0 },
  viewport: VIEWPORT_IN_OUT,
  transition: { duration: 0.6, delay, ease: EASE_SMOOTH },
});

export const fadeSlideLeft = (delay = 0, distance = 28) => ({
  initial: { opacity: 0, x: -distance },
  whileInView: { opacity: 1, x: 0 },
  viewport: VIEWPORT_IN_OUT,
  transition: { duration: 0.62, delay, ease: EASE_SMOOTH },
});

export const fadeSlideRight = (delay = 0, distance = 28) => ({
  initial: { opacity: 0, x: distance },
  whileInView: { opacity: 1, x: 0 },
  viewport: VIEWPORT_IN_OUT,
  transition: { duration: 0.62, delay, ease: EASE_SMOOTH },
});

export const fadeScaleIn = (delay = 0, initialScale = 0.94) => ({
  initial: { opacity: 0, scale: initialScale },
  whileInView: { opacity: 1, scale: 1 },
  viewport: VIEWPORT_IN_OUT,
  transition: { duration: 0.65, delay, ease: EASE_SMOOTH },
});
