import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { useLanded } from '../SectionTransition';
import { PACE, ENTER_EASE } from '../../lib/reveal';

/**
 * TextReveal with idempotency latch (`hasPlayedRef`).
 * Prevents double-animation bug by locking revealed state permanently
 * once landed or scrolled into view.
 */
export function TextReveal({ text, as = 'h2', delay = 0, className = '', id }) {
  const Tag = motion[as] || motion.h2;
  const landed = useLanded();
  const hasPlayedRef = useRef(false);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    if (landed && !hasPlayedRef.current) {
      hasPlayedRef.current = true;
      setIsRevealed(true);
    }
  }, [landed]);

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
              animate={isRevealed || landed ? { y: '0%', opacity: 1, filter: 'blur(0px)' } : undefined}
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

/**
 * CinematicTextReveal
 * Dedicated single-fire intersection observer heading reveal with
 * CSS transform & overlay wipe physics as specified in Fix C.
 */
export function CinematicTextReveal({
  text,
  as: Tag = 'h2',
  className = '',
  staggerMs = 55,
  delayMs = 120,
}) {
  const containerRef = useRef(null);
  const hasPlayedRef = useRef(false); // Prevents the 2x replay bug
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || hasPlayedRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasPlayedRef.current) {
          hasPlayedRef.current = true; // Latch permanently
          setTriggered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const words = text ? text.split(' ') : [];

  return (
    <Tag ref={containerRef} className={className} aria-label={text}>
      {words.map((word, idx) => {
        const wordDelay = delayMs + idx * staggerMs;
        return (
          <span key={idx} className="text-reveal-word mr-[0.28em]">
            <span
              className="inline-block"
              style={{
                transform: triggered ? 'translate3d(0, 0%, 0)' : 'translate3d(0, 108%, 0)',
                opacity: triggered ? 1 : 0,
                transition: `transform 1.05s cubic-bezier(0.19, 1, 0.22, 1) ${wordDelay}ms, opacity 0.85s cubic-bezier(0.22, 1, 0.36, 1) ${wordDelay}ms`,
              }}
            >
              {word}
            </span>
            <span
              className="text-reveal-overlay bg-[#873FFF]/15"
              style={{
                transform: triggered ? 'scaleY(0)' : 'scaleY(1)',
                transition: `transform 0.95s cubic-bezier(0.19, 1, 0.22, 1) ${wordDelay + 90}ms`,
              }}
            />
          </span>
        );
      })}
    </Tag>
  );
}

export default TextReveal;
