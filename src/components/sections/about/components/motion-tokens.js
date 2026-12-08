/**
 * Motion tokens matching HIFI's exact animation timing and easing curves
 */
export const EASE_OUT = [0.215, 0.61, 0.355, 1];
export const EASE_DRAW = [0.25, 0.46, 0.45, 0.94];
export const VIEWPORT = { once: true, margin: '-60px' };

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export const svgDraw = (delay = 0) => ({
  hidden: { pathLength: 0 },
  visible: {
    pathLength: 1,
    transition: { duration: 1.2, ease: EASE_DRAW, delay },
  },
});
