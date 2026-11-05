'use client';

import React, { useEffect, useRef, useMemo } from 'react';
import { motion, useTransform } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function naturalEnter(t) {
  // Organic deceleration: fluid upward lift that cushions smoothly onto the baseline
  return 1 - Math.pow(1 - t, 2.8);
}

function naturalExit(t) {
  // Organic upward acceleration: floats smoothly up into space
  return Math.pow(t, 2.2);
}

/**
 * ScrollFloat
 * React Bits compatible scroll-driven character animation component.
 * Supports dual engines:
 * 1. Scroll-scrubbed Motion runway mode (when scrollProgress is passed) for 120fps pinned stages.
 * 2. GSAP ScrollTrigger mode (default) for natural page flow elements.
 */
export default function ScrollFloat({
  children,
  text,
  effect = 'heave',
  _splitBy = 'chars',
  direction = 'up',
  order = 'start',
  fromColor = 'currentColor',
  animationDuration = 1.2,
  ease = 'power4.out',
  scrollStart = 'top 85%',
  scrollEnd = 'bottom 45%',
  stagger = 0.024,
  distance = 130,
  stretch = 2.3,
  smoothing = 0,
  scrollProgress = null,
  enterRange = null,
  exitRange = null,
  initialVisible = false,
  as: Component = 'span',
  className = '',
  containerClassName = '',
  textClassName = '',
  charClassName = '',
}) {
  const content = text || (typeof children === 'string' ? children : '');

  // Split into words to maintain natural kerning and prevent mid-word wrapping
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

  // =========================================================================
  // ENGINE A: MOTION RUNWAY MODE (When scrollProgress is provided)
  // 120fps hardware-accelerated per-character transforms mapped to scrollProgress
  // =========================================================================
  if (scrollProgress) {
    return (
      <Component
        className={`inline-flex flex-wrap items-baseline justify-center select-none [perspective:1200px] ${containerClassName} ${className}`}
      >
        <span className={`inline-flex flex-wrap items-baseline ${textClassName}`}>
          {wordTokens.map((chars, wIdx) => (
            <span
              key={`word-${wIdx}`}
              className="inline-flex flex-nowrap items-baseline whitespace-nowrap mr-[0.45em] sm:mr-[0.60em] last:mr-0"
            >
              {chars.map(({ char, index }) => (
                <ScrollFloatMotionChar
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
      </Component>
    );
  }

  // =========================================================================
  // ENGINE B: GSAP SCROLLTRIGGER MODE (Standard flow elements)
  // =========================================================================
  return (
    <ScrollFloatGsap
      words={words}
      effect={effect}
      direction={direction}
      order={order}
      fromColor={fromColor}
      animationDuration={animationDuration}
      ease={ease}
      scrollStart={scrollStart}
      scrollEnd={scrollEnd}
      stagger={stagger}
      distance={distance}
      stretch={stretch}
      smoothing={smoothing}
      Component={Component}
      className={className}
      containerClassName={containerClassName}
      textClassName={textClassName}
      charClassName={charClassName}
    />
  );
}

/**
 * ScrollFloatMotionChar
 * Single character rendered with Framer Motion transforms mapped to runway scrollProgress.
 * Features organic upward translation, subtle 3D perspective tilt, and fluid blur clearing.
 */
function ScrollFloatMotionChar({
  char,
  index,
  direction = 'up',
  stagger = 0.024,
  distance = 110,
  _stretch = 1,
  scrollProgress,
  enterRange,
  exitRange,
  initialVisible = false,
  className = '',
}) {
  const dirSign = direction === 'up' ? 1 : -1;

  // Kinetic Y translation: free, unconstrained travel through space
  const y = useTransform(scrollProgress, (p) => {
    // 1. Initial Visible State
    if (initialVisible && (!exitRange || p < exitRange[0])) {
      return '0px';
    }

    // 2. Entering Phase: Rises cleanly from below into center
    if (enterRange) {
      const [start, end] = enterRange;
      const charStart = start + index * stagger;
      const charDuration = Math.max(0.08, (end - start) * 0.7);
      const charEnd = charStart + charDuration;

      if (p <= charStart) {
        return `${dirSign * distance}px`;
      }
      if (p < charEnd) {
        const u = Math.min(1, Math.max(0, (p - charStart) / (charEnd - charStart)));
        const eased = naturalEnter(u);
        return `${dirSign * distance * (1 - eased)}px`;
      }
    }

    // 3. Resting poised in view
    if (!exitRange || p < exitRange[0]) {
      return '0px';
    }

    // 4. Exiting Phase: Continues floating upward freely into space
    const [exStart, exEnd] = exitRange;
    const exCharStart = exStart + index * (stagger * 0.6);
    const exCharDuration = Math.max(0.07, (exEnd - exStart) * 0.7);
    const exCharEnd = exCharStart + exCharDuration;

    if (p <= exCharStart) return '0px';
    if (p < exCharEnd) {
      const u = Math.min(1, Math.max(0, (p - exCharStart) / (exCharEnd - exCharStart)));
      const eased = naturalExit(u);
      return `${-dirSign * distance * eased}px`;
    }

    return `${-dirSign * distance}px`;
  });

  // Gentle 3D perspective tilt
  const rotateX = useTransform(scrollProgress, (p) => {
    if (initialVisible && (!exitRange || p < exitRange[0])) {
      return 0;
    }

    if (enterRange && (!exitRange || p < exitRange[0])) {
      const [start, end] = enterRange;
      const charStart = start + index * stagger;
      const charDuration = Math.max(0.08, (end - start) * 0.7);
      const charEnd = charStart + charDuration;

      if (p <= charStart) return 14;
      if (p < charEnd) {
        const u = Math.min(1, Math.max(0, (p - charStart) / (charEnd - charStart)));
        return 14 * (1 - naturalEnter(u));
      }
    }

    if (exitRange && p >= exitRange[0]) {
      const [exStart, exEnd] = exitRange;
      const exCharStart = exStart + index * (stagger * 0.6);
      const exCharDuration = Math.max(0.07, (exEnd - exStart) * 0.7);
      const exCharEnd = exCharStart + exCharDuration;

      if (p > exCharStart && p < exCharEnd) {
        const u = Math.min(1, Math.max(0, (p - exCharStart) / (exCharEnd - exCharStart)));
        return -12 * u;
      }
    }

    return 0;
  });

  // Soft atmospheric blur clearing
  const filter = useTransform(scrollProgress, (p) => {
    if (initialVisible && (!exitRange || p < exitRange[0])) {
      return 'blur(0px)';
    }

    if (enterRange && (!exitRange || p < exitRange[0])) {
      const [start, end] = enterRange;
      const charStart = start + index * stagger;
      const charDuration = Math.max(0.08, (end - start) * 0.7);
      const charEnd = charStart + charDuration;

      if (p <= charStart) return 'blur(8px)';
      if (p < charEnd) {
        const u = Math.min(1, Math.max(0, (p - charStart) / (charEnd - charStart)));
        const b = 8 * (1 - naturalEnter(u));
        return `blur(${b.toFixed(1)}px)`;
      }
    }

    if (exitRange && p >= exitRange[0]) {
      const [exStart, exEnd] = exitRange;
      const exCharStart = exStart + index * (stagger * 0.6);
      const exCharDuration = Math.max(0.07, (exEnd - exStart) * 0.7);
      const exCharEnd = exCharStart + exCharDuration;

      if (p > exCharStart && p < exCharEnd) {
        const u = Math.min(1, Math.max(0, (p - exCharStart) / (exCharEnd - exCharStart)));
        return `blur(${(8 * u).toFixed(1)}px)`;
      }
    }

    return 'blur(0px)';
  });

  // Opacity transformation
  const opacity = useTransform(scrollProgress, (p) => {
    if (initialVisible && (!exitRange || p < exitRange[0])) {
      return 1;
    }

    if (enterRange && (!exitRange || p < exitRange[0])) {
      const [start, end] = enterRange;
      const charStart = start + index * stagger;
      const charDuration = Math.max(0.08, (end - start) * 0.7);
      const charEnd = charStart + charDuration;

      if (p <= charStart) return 0;
      if (p < charEnd) {
        const u = Math.min(1, Math.max(0, (p - charStart) / (charEnd - charStart)));
        return Math.min(1, Math.max(0, u * 2.2));
      }
    }

    if (!exitRange || p < exitRange[0]) {
      return 1;
    }

    const [exStart, exEnd] = exitRange;
    const exCharStart = exStart + index * (stagger * 0.6);
    const exCharDuration = Math.max(0.07, (exEnd - exStart) * 0.7);
    const exCharEnd = exCharStart + exCharDuration;

    if (p <= exCharStart) return 1;
    if (p < exCharEnd) {
      const u = Math.min(1, Math.max(0, (p - exCharStart) / (exCharEnd - exCharStart)));
      return Math.max(0, 1 - Math.pow(u, 1.4));
    }

    return 0;
  });

  return (
    <motion.span
      style={{
        y,
        opacity,
        rotateX,
        filter,
        transformOrigin: '50% 50%',
      }}
      className={`scroll-float-char inline-block will-change-transform transform-gpu mx-[0.035em] sm:mx-[0.05em] ${className}`}
    >
      {char}
    </motion.span>
  );
}

/**
 * ScrollFloatGsap
 * Standard GSAP ScrollTrigger implementation for natural flow elements.
 */
function ScrollFloatGsap({
  words,
  effect,
  direction,
  order,
  fromColor,
  animationDuration,
  ease,
  scrollStart,
  scrollEnd,
  stagger,
  distance,
  stretch,
  smoothing,
  Component,
  className,
  containerClassName,
  textClassName,
  charClassName,
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const charElements = el.querySelectorAll('.scroll-float-char');
    if (!charElements.length) return;

    const dirSign = direction === 'up' ? 1 : -1;
    const targets = Array.from(charElements);
    if (order === 'end') targets.reverse();
    else if (order === 'random') targets.sort(() => Math.random() - 0.5);

    const isHeave = effect === 'heave';

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        {
          willChange: 'transform, opacity, filter',
          opacity: 0,
          y: dirSign * distance,
          scaleY: stretch,
          scaleX: isHeave ? 0.82 : 1,
          rotateX: isHeave ? 26 : 0,
          filter: isHeave ? 'blur(12px)' : 'none',
          color: fromColor !== 'currentColor' ? fromColor : undefined,
          transformOrigin: direction === 'up' ? '50% 100%' : '50% 0%',
        },
        {
          opacity: 1,
          y: 0,
          scaleY: 1,
          scaleX: 1,
          rotateX: 0,
          filter: 'blur(0px)',
          color: 'inherit',
          duration: animationDuration,
          ease: ease,
          stagger: stagger,
          scrollTrigger: {
            trigger: el,
            start: scrollStart,
            end: scrollEnd,
            scrub: smoothing > 0 ? smoothing : false,
            toggleActions: smoothing > 0 ? undefined : 'play none none reverse',
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [
    effect,
    direction,
    order,
    fromColor,
    animationDuration,
    ease,
    scrollStart,
    scrollEnd,
    stagger,
    distance,
    stretch,
    smoothing,
  ]);

  return (
    <Component
      ref={containerRef}
      className={`inline-block overflow-hidden [perspective:1200px] ${containerClassName} ${className}`}
    >
      <span className={`inline-flex flex-wrap items-baseline ${textClassName}`}>
        {words.map((word, wIdx) => (
          <span
            key={`word-${wIdx}`}
            className="inline-flex flex-nowrap items-baseline whitespace-nowrap mr-[0.45em] sm:mr-[0.60em] last:mr-0"
          >
            {word.split('').map((char, cIdx) => (
              <span
                key={`char-${wIdx}-${cIdx}`}
                className={`scroll-float-char inline-block will-change-transform transform-gpu mx-[0.04em] sm:mx-[0.06em] ${charClassName}`}
                style={{ transformStyle: 'preserve-3d' }}
              >
                {char}
              </span>
            ))}
          </span>
        ))}
      </span>
    </Component>
  );
}
