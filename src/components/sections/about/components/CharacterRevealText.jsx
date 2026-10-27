import React from 'react';
import { motion, useTransform } from 'framer-motion';

function MotionChar({ char, progress, range }) {
  const opacity = useTransform(progress, range, [0.08, 1]);
  const y = useTransform(progress, range, [6, 0]);

  return (
    <motion.span
      style={{ opacity, y }}
      aria-hidden="true"
      className="inline-block will-change-[opacity,transform]"
    >
      {char === ' ' ? '\u00A0' : char}
    </motion.span>
  );
}

/**
 * CharacterRevealText
 * Renders text with character-by-character opacity reveal tied to scroll progress
 * or triggered smoothly while in view.
 */
export default function CharacterRevealText({
  text = '',
  progress = null,
  range = [0, 1],
  className = '',
  as: Component = 'span',
}) {
  const characters = Array.from(text);
  const total = characters.length;

  if (progress) {
    const [start, end] = range;
    const step = (end - start) / Math.max(total, 1);

    return (
      <Component className={className} aria-label={text}>
        {characters.map((char, i) => {
          const charStart = start + i * step;
          const charEnd = Math.min(start + (i + 1) * step + step * 0.5, end);
          return (
            <MotionChar
              key={`${char}-${i}`}
              char={char}
              progress={progress}
              range={[charStart, charEnd]}
            />
          );
        })}
      </Component>
    );
  }

  // Fallback in-view variant
  return (
    <Component className={className} aria-label={text}>
      <motion.span
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ staggerChildren: 0.025 }}
        className="inline"
      >
        {characters.map((char, i) => (
          <motion.span
            key={`${char}-${i}`}
            variants={{
              hidden: { opacity: 0.1, y: 6 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
            }}
            aria-hidden="true"
            className="inline-block"
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        ))}
      </motion.span>
    </Component>
  );
}
