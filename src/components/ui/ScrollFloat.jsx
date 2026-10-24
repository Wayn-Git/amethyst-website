'use client';

import React, { useMemo } from 'react';
import { motion, useTransform } from 'motion/react';

/**
 * Weighted cinematic deceleration easing formula.
 * Starts with organic momentum and glides smoothly into a cushioned stop.
 */
function easeCinematicDecel(t) {
  return 1 - Math.pow(1 - t, 3.6);
}

function easeSmoothstep(t) {
  return t * t * (3 - 2 * t);
}

/**
 * ScrollFloat
 * Cinematic text animation component inspired by React Bits ScrollFloat & Guillaume Zhu.
 * Splits text into words and individual characters with weighted kinetic float,
 * staggered scroll scrubbing, subtle volume stretch, and upright architectural poise.
 */
export default function ScrollFloat({
  children,
  text,
  direction = 'up',
  stagger = 0.018,
  distance = 120,
  stretch = 1.4,
  scrollProgress,
  enterRange = null,
  exitRange = null,
  initialVisible = false,
  className = '',
  charClassName = '',
}) {
  const content = text || (typeof children === 'string' ? children : '');

  // Split into words to maintain natural typographical kerning and spacing
  const words = useMemo(() => {
    return content.split(' ').filter(Boolean);
  }, [content]);

  // Pre-calculate cumulative character index across words for seamless stagger
  const wordTokens = useMemo(() => {
    let charCounter = 0;
    return words.map((word) => {
      const chars = word.split('').map((char) => ({
        char,
        index: charCounter++,
      }));
      return chars;
    });
  }, [words]);

  return (
    <span
      className={`inline-flex flex-nowrap whitespace-nowrap items-baseline justify-center select-none ${className}`}
    >
      {wordTokens.map((chars, wIdx) => (
        <span
          key={`word-${wIdx}`}
          className="inline-flex flex-nowrap items-baseline whitespace-nowrap mr-[0.28em] last:mr-0"
        >
          {chars.map(({ char, index }) => (
            <ScrollFloatItem
              key={`char-${wIdx}-${index}`}
              char={char}
              index={index}
              direction={direction}
              stagger={stagger}
              distance={distance}
              stretch={stretch}
              scrollProgress={scrollProgress}
              enterRange={enterRange}
              exitRange={exitRange}
              initialVisible={initialVisible}
              className={charClassName}
            />
          ))}
        </span>
      ))}
    </span>
  );
}

function ScrollFloatItem({
  char,
  index,
  direction = 'up',
  stagger = 0.018,
  distance = 120,
  stretch = 1.4,
  scrollProgress,
  enterRange,
  exitRange,
  initialVisible = false,
  className = '',
}) {
  const dirSign = direction === 'up' ? 1 : -1;

  // Kinetic Y translation driven smoothly by scroll
  const y = useTransform(scrollProgress, (p) => {
    // 1. Initial Visible State (e.g. "Today" before scroll begins)
    if (initialVisible && (!exitRange || p < exitRange[0])) {
      return 0;
    }

    // 2. Entering Phase (e.g. "I bridge" ascending with weighted stagger)
    if (enterRange) {
      const [start, end] = enterRange;
      const charStart = start + index * stagger;
      const charDuration = Math.max(0.08, (end - start) * 0.65);
      const charEnd = charStart + charDuration;

      if (p <= charStart) {
        return dirSign * distance;
      }
      if (p < charEnd) {
        const u = Math.min(1, Math.max(0, (p - charStart) / (charEnd - charStart)));
        const eased = easeCinematicDecel(u);
        return dirSign * distance * (1 - eased);
      }
    }

    // 3. Resting in view
    if (!exitRange || p < exitRange[0]) {
      return 0;
    }

    // 4. Exiting Phase (Gliding upward out of view)
    const [exStart, exEnd] = exitRange;
    const exCharStart = exStart + index * (stagger * 0.7);
    const exCharDuration = Math.max(0.07, (exEnd - exStart) * 0.65);
    const exCharEnd = exCharStart + exCharDuration;

    if (p <= exCharStart) return 0;
    if (p < exCharEnd) {
      const u = Math.min(1, Math.max(0, (p - exCharStart) / (exCharEnd - exCharStart)));
      const eased = easeSmoothstep(u);
      return -dirSign * distance * eased;
    }

    return -dirSign * distance;
  });

  // Opacity transformation
  const opacity = useTransform(scrollProgress, (p) => {
    if (initialVisible && (!exitRange || p < exitRange[0])) {
      return 1;
    }

    // Entering
    if (enterRange) {
      const [start, end] = enterRange;
      const charStart = start + index * stagger;
      const charDuration = Math.max(0.08, (end - start) * 0.65);
      const charEnd = charStart + charDuration;

      if (p <= charStart) return 0;
      if (p < charEnd) {
        const u = Math.min(1, Math.max(0, (p - charStart) / (charEnd - charStart)));
        return Math.min(1, Math.max(0, u * 2.6));
      }
    }

    // Resting
    if (!exitRange || p < exitRange[0]) {
      return 1;
    }

    // Exiting
    const [exStart, exEnd] = exitRange;
    const exCharStart = exStart + index * (stagger * 0.7);
    const exCharDuration = Math.max(0.07, (exEnd - exStart) * 0.65);
    const exCharEnd = exCharStart + exCharDuration;

    if (p <= exCharStart) return 1;
    if (p < exCharEnd) {
      const u = Math.min(1, Math.max(0, (p - exCharStart) / (exCharEnd - exCharStart)));
      return Math.max(0, 1 - Math.pow(u, 1.6));
    }

    return 0;
  });

  // Subtle vertical volume stretch during travel for physical inertia
  const scaleY = useTransform(scrollProgress, (p) => {
    if (stretch <= 1) return 1;
    if (initialVisible && (!exitRange || p < exitRange[0])) {
      return 1;
    }

    // Entering stretch
    if (enterRange && (!exitRange || p < exitRange[0])) {
      const [start, end] = enterRange;
      const charStart = start + index * stagger;
      const charDuration = Math.max(0.08, (end - start) * 0.65);
      const charEnd = charStart + charDuration;

      if (p > charStart && p < charEnd) {
        const u = Math.min(1, Math.max(0, (p - charStart) / (charEnd - charStart)));
        const stretchAmount = (stretch - 1.0) * 0.05;
        return 1.0 + stretchAmount * Math.sin(Math.PI * u);
      }
    }

    // Exiting stretch
    if (exitRange && p >= exitRange[0]) {
      const [exStart, exEnd] = exitRange;
      const exCharStart = exStart + index * (stagger * 0.7);
      const exCharDuration = Math.max(0.07, (exEnd - exStart) * 0.65);
      const exCharEnd = exCharStart + exCharDuration;

      if (p > exCharStart && p < exCharEnd) {
        const u = Math.min(1, Math.max(0, (p - exCharStart) / (exCharEnd - exCharStart)));
        const stretchAmount = (stretch - 1.0) * 0.05;
        return 1.0 + stretchAmount * Math.sin(Math.PI * u);
      }
    }

    return 1;
  });

  return (
    <motion.span
      style={{
        y,
        opacity,
        scaleY,
        transformOrigin: '50% 70%',
      }}
      className={`inline-block will-change-transform ${className}`}
    >
      {char}
    </motion.span>
  );
}
