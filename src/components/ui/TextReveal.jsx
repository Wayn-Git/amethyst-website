import React from 'react';
import { motion } from 'motion/react';

/**
 * TextReveal Component (Arc UI standard):
 * Above-the-fold hero headlines reveal on mount:
 * Each word rises out of its own clip while sharpening from soft blur.
 */
export function TextReveal({
  text,
  as = 'h2',
  delay = 0,
  className = '',
  id,
}) {
  const Tag = motion[as] || motion.h2;
  const words = text ? text.split(/\s+/).filter(Boolean) : [];
  const totalWords = words.length;

  return (
    <Tag id={id} className={`inline-block ${className}`} aria-label={text}>
      {words.map((word, index) => {
        const wordDelay = delay + index * Math.min(0.08, 0.6 / Math.max(totalWords, 1));
        return (
          <span key={`${word}-${index}`} className="inline-block overflow-hidden align-top mr-[0.22em] pb-1">
            <motion.span
              className="inline-block"
              initial={{ y: '108%', opacity: 0, filter: 'blur(12px)' }}
              animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
              transition={{
                duration: 1.15,
                delay: wordDelay,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}

export default TextReveal;
