import React from 'react';
import { motion } from 'framer-motion';
import { svgDraw, VIEWPORT } from './motion-tokens';

/**
 * AnimatedCrosshair
 * Exact HIFI reticle cross with synchronized stroke-draw animation
 */
export default function AnimatedCrosshair({
  className = 'w-9 h-9 sm:w-11 sm:h-11 shrink-0',
  color = '#D5F278', // Accent Lime token
  delay = 0,
}) {
  return (
    <motion.svg
      className={className}
      viewBox="0 0 53 53"
      fill="none"
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      aria-hidden="true"
    >
      <motion.path
        d="M26.3672 0V52.7361"
        stroke={color}
        strokeWidth="1.25"
        variants={svgDraw(delay)}
      />
      <motion.path
        d="M52.7344 26.3672L-0.0017485 26.3672"
        stroke={color}
        strokeWidth="1.25"
        variants={svgDraw(delay + 0.1)}
      />
    </motion.svg>
  );
}
