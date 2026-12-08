'use client';

import React, { useEffect, useRef, useMemo } from 'react';
import { motion, useTransform } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function easeOutExpo(t) {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

function easeInQuad(t) {
  return t * t;
}

/**
 * ScrollFloat
 * Scroll-driven character animation component.
 * Supports:
 * 1. Scroll-scrubbed Motion runway mode (when scrollProgress is passed).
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
  stagger = 0.018,
  distance = 110,
  stretch = 1.12,
  smoothing = 0,
  scrollProgress = null,
  enterRange = null,
  exitRange = null,
  range = null,
  continuous = false,
  initialVisible = false,
  as: Component = 'span',
  className = '',
  containerClassName = '',
  textClassName = '',
  charClassName = '',
}) {
  const content = text || (typeof children === 'string' ? children : '');

  const words = useMemo(() => {
    return content.split(' ').filter(Boolean);
  }, [content]);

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

  if (scrollProgress) {
    return (
      <Component
        className={`inline-flex flex-wrap items-baseline justify-center select-none [perspective:1200px] ${containerClassName} ${className}`}
      >
        <span className={`inline-flex flex-wrap items-baseline ${textClassName}`}>
          {wordTokens.map((chars, wIdx) => (
            <span
              key={`word-${wIdx}`}
              className="inline-flex flex-nowrap items-baseline whitespace-nowrap mr-[0.42em] sm:mr-[0.55em] last:mr-0"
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
                  range={range}
                  continuous={continuous}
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
 * Fluid character heave + gentle mid-air drift + soft optical blur.
 */
function ScrollFloatMotionChar({
  char,
  index,
  direction = 'up',
  stagger = 0.018,
  distance = 110,
  stretch = 1.12,
  scrollProgress,
  enterRange,
  exitRange,
  range,
  continuous = false,
  initialVisible = false,
  className = '',
}) {
  const dirSign = direction === 'up' ? 1 : -1;
  const isContinuous = continuous || Boolean(range);

  const getPhase = (p) => {
    if (isContinuous) {
      const [start, end] = range || [enterRange?.[0] ?? 0, exitRange?.[1] ?? 1];
      const charStart = start + index * stagger;
      const charDur = Math.max(0.14, (end - start) * 0.78);
      const t = Math.min(1, Math.max(0, (p - charStart) / charDur));
      return { mode: 'continuous', t };
    }

    const [enStart, enEnd] = enterRange || [0, 0.15];
    const enSpan = enEnd - enStart;
    const enCharStart = enStart + index * stagger;
    const enCharEnd = enCharStart + enSpan * 0.72;

    const [exStart, exEnd] = exitRange || [0.85, 1.0];
    const exSpan = exEnd - exStart;
    const exCharStart = exStart + index * (stagger * 0.75);
    const exCharEnd = exCharStart + exSpan * 0.72;

    if (initialVisible && p < exCharStart) {
      return { mode: 'poise', t: 0.5 };
    }
    if (p <= enCharStart) return { mode: 'before', t: 0 };
    if (p < enCharEnd) {
      return { mode: 'enter', t: (p - enCharStart) / (enCharEnd - enCharStart) };
    }
    if (p <= exCharStart) {
      const poiseT = exCharStart > enCharEnd ? (p - enCharEnd) / (exCharStart - enCharEnd) : 0.5;
      return { mode: 'poise', t: poiseT };
    }
    if (p < exCharEnd) {
      return { mode: 'exit', t: (p - exCharStart) / (exCharEnd - exCharStart) };
    }
    return { mode: 'after', t: 1 };
  };

  // Continuous gentle drift even during poise so text feels alive and liquid
  const driftSpan = 10;

  const y = useTransform(scrollProgress, (p) => {
    const phase = getPhase(p);
    if (phase.mode === 'continuous') {
      const eased = phase.t - 0.11 * Math.sin(2 * Math.PI * phase.t);
      return `${(dirSign * distance * (1 - 2 * eased)).toFixed(2)}px`;
    }
    if (phase.mode === 'before') return `${dirSign * distance}px`;
    if (phase.mode === 'enter') {
      const e = easeOutExpo(phase.t);
      return `${(dirSign * (distance * (1 - e) + driftSpan * e)).toFixed(2)}px`;
    }
    if (phase.mode === 'poise') {
      return `${(dirSign * driftSpan * (1 - 2 * phase.t)).toFixed(2)}px`;
    }
    if (phase.mode === 'exit') {
      const e = easeInQuad(phase.t);
      return `${(-dirSign * (driftSpan + (distance - driftSpan) * e)).toFixed(2)}px`;
    }
    return `${-dirSign * distance}px`;
  });

  const scaleY = useTransform(scrollProgress, (p) => {
    const phase = getPhase(p);
    if (phase.mode === 'continuous') {
      return 1 + (stretch - 1) * Math.pow(Math.cos(Math.PI * phase.t), 2);
    }
    if (phase.mode === 'before') return stretch;
    if (phase.mode === 'enter') return stretch - (stretch - 1) * easeOutExpo(phase.t);
    if (phase.mode === 'exit') return 1 + (stretch - 1) * 0.5 * easeInQuad(phase.t);
    return 1;
  });

  const rotateX = useTransform(scrollProgress, (p) => {
    const phase = getPhase(p);
    if (phase.mode === 'continuous') return 12 * Math.cos(Math.PI * phase.t);
    if (phase.mode === 'before') return 16;
    if (phase.mode === 'enter') return 16 * (1 - easeOutExpo(phase.t));
    if (phase.mode === 'poise') return 0;
    if (phase.mode === 'exit') return -12 * easeInQuad(phase.t);
    return -12;
  });

  const filter = useTransform(scrollProgress, (p) => {
    const phase = getPhase(p);
    if (phase.mode === 'continuous') {
      const b = 6 * Math.pow(Math.cos(Math.PI * phase.t), 2);
      return b < 0.2 ? 'blur(0px)' : `blur(${b.toFixed(1)}px)`;
    }
    if (phase.mode === 'before') return 'blur(8px)';
    if (phase.mode === 'enter') {
      const b = 8 * (1 - easeOutExpo(phase.t));
      return b < 0.2 ? 'blur(0px)' : `blur(${b.toFixed(1)}px)`;
    }
    if (phase.mode === 'poise') return 'blur(0px)';
    if (phase.mode === 'exit') {
      const b = 8 * easeInQuad(phase.t);
      return b < 0.2 ? 'blur(0px)' : `blur(${b.toFixed(1)}px)`;
    }
    return 'blur(8px)';
  });

  const opacity = useTransform(scrollProgress, (p) => {
    const phase = getPhase(p);
    if (phase.mode === 'continuous') return Math.pow(Math.sin(Math.PI * phase.t), 0.72);
    if (phase.mode === 'before') return 0;
    if (phase.mode === 'enter') return Math.min(1, phase.t * 1.85);
    if (phase.mode === 'poise') return 1;
    if (phase.mode === 'exit') return Math.max(0, 1 - Math.pow(phase.t, 1.35));
    return 0;
  });

  return (
    <motion.span
      style={{
        y,
        scaleY,
        opacity,
        rotateX,
        filter,
        transformOrigin: '50% 50%',
      }}
      className={`scroll-float-char inline-block will-change-transform transform-gpu mx-[0.025em] sm:mx-[0.035em] ${className}`}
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
          willChange: 'transform, opacity',
          opacity: 0,
          y: dirSign * distance,
          scaleY: stretch,
          scaleX: isHeave ? 0.88 : 1,
          rotateX: isHeave ? 20 : 0,
          color: fromColor !== 'currentColor' ? fromColor : undefined,
          transformOrigin: direction === 'up' ? '50% 100%' : '50% 0%',
        },
        {
          opacity: 1,
          y: 0,
          scaleY: 1,
          scaleX: 1,
          rotateX: 0,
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
