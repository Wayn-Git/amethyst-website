import React from 'react';
import { motion } from 'framer-motion';
import { VIEWPORT } from './motion-tokens';

/**
 * TypeText
 * Exact character-by-character typing reveal from HIFI
 */
export default function TypeText({
  text = '',
  className = '',
  delay = 0,
  speed = 0.03,
}) {
  const characters = Array.from(text);

  return (
    <motion.span
      className={className}
      aria-label={text}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
    >
      {characters.map((char, index) => (
        <motion.span
          key={`${text}-${index}`}
          aria-hidden="true"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                delay: delay + index * speed,
                duration: 0.05,
              },
            },
          }}
          className="inline-block"
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </motion.span>
  );
}
