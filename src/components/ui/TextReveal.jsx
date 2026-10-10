import React from 'react';
import { motion } from 'motion/react';
import { useLanded } from '../SectionTransition';
import { PACE, ENTER_EASE } from '../../lib/reveal';

export function TextReveal({ text, as = 'h2', delay = 0, className = '', id }) {
  const Tag = motion[as] || motion.h2;
  const landed = useLanded(); // false only while the page is still being carried in
  const words = text ? text.split(/\s+/).filter(Boolean) : [];

  return (
    <Tag id={id} className={`inline-block ${className}`} aria-label={text}>
      {words.map((word, index) => {
        const wordDelay =
          (delay + index * Math.min(0.08, 0.6 / Math.max(words.length, 1))) * PACE;
        return (
          <span key={index} className="inline-block overflow-hidden align-top mr-[0.22em] pb-1">
            <motion.span
              className="inline-block"
              initial={{ y: '108%', opacity: 0, filter: 'blur(12px)' }}
              // undefined = stay hidden; the reveal starts the moment the card lands
              animate={landed ? { y: '0%', opacity: 1, filter: 'blur(0px)' } : undefined}
              transition={{ duration: 1.15 * PACE, delay: wordDelay, ease: ENTER_EASE }}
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
