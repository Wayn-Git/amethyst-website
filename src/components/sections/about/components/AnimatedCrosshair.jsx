import React from 'react';
import { motion } from 'framer-motion';

/**
 * AnimatedCrosshair
 * Authentic HIFI geometric reticle cross with smooth stroke draw-in animation
 */
export default function AnimatedCrosshair({
  className = 'w-9 h-9 sm:w-11 sm:h-11 shrink-0',
  color = '#D5F278', // Default Amethyst design system Accent Lime
  active = true,
  strokeWidth = 1.25,
}) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 53 53"
      aria-hidden="true"
    >
      {/* Vertical Hairline Crossbar */}
      <motion.path
        d="M26.3672 0V52.7361"
        stroke={color}
        strokeWidth={strokeWidth}
        initial={{ pathLength: 0, opacity: 0.2 }}
        animate={active ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0.2 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      />
      {/* Horizontal Hairline Crossbar */}
      <motion.path
        d="M52.7344 26.3672L-0.0017485 26.3672"
        stroke={color}
        strokeWidth={strokeWidth}
        initial={{ pathLength: 0, opacity: 0.2 }}
        animate={active ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0.2 }}
        transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}
