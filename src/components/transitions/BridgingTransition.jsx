'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import FilmGrainOverlay from './FilmGrainOverlay';
import AmethystShaderGradient from './AmethystShaderGradient';
import ScrollFloat from '../ui/ScrollFloat';

/**
 * Palette Definitions Aligned With Amethyst Sunrise-to-Twilight Transition
 * Left Pill: Warm Sunrise Coral & Orange (#FF5E3A, #E84E36)
 * Right Pill: Twilight Royal Violet & Indigo (#9B30FF, #873FFF, #4F28D9)
 * Master Fusion Spectrum: Seamless fusion across entire spectrum (Coral -> Magenta -> Violet -> Amethyst -> Indigo)
 */

export const LEFT_PILL_GRADIENT = `
  radial-gradient(ellipse 85% 85% at 20% 30%, rgba(255, 255, 255, 0.32) 0%, rgba(255, 94, 58, 0.3) 40%, transparent 75%),
  linear-gradient(135deg, #FF5E3A 0%, #E84E36 45%, #C1388E 100%)
`;

export const RIGHT_PILL_GRADIENT = `
  radial-gradient(ellipse 85% 85% at 80% 30%, rgba(155, 48, 255, 0.4) 0%, rgba(135, 63, 255, 0.25) 45%, transparent 75%),
  linear-gradient(135deg, #9B30FF 0%, #873FFF 50%, #4F28D9 100%)
`;

export const MASTER_FUSION_GRADIENT = `
  radial-gradient(ellipse 70% 75% at 18% 30%, rgba(255, 120, 70, 0.45) 0%, transparent 65%),
  radial-gradient(ellipse 75% 75% at 82% 70%, rgba(79, 40, 217, 0.55) 0%, transparent 70%),
  radial-gradient(ellipse 65% 65% at 50% 50%, rgba(155, 48, 255, 0.4) 0%, transparent 70%),
  linear-gradient(90deg, #FF5E3A 0%, #FF6B35 16%, #E84E36 30%, #C83C8E 42%, #9B30FF 50%, #873FFF 58%, #5E2FE0 74%, #4F28D9 88%, #381DB3 100%)
`;

/**
 * ScrollRulerTick
 * Bottom-left scroll ruler tick indicator faithfully reproduced from Guillaume Zhu.
 * Adapts color dynamically from dark charcoal on light canvas to crisp white on amethyst/obsidian.
 */
function ScrollRulerTick({ index, progress }) {
  const width = useTransform(progress, (p) => (Math.abs(p - index * 0.22) < 0.14 ? 22 : 12));
  const opacity = useTransform(progress, (p) => (Math.abs(p - index * 0.22) < 0.14 ? 1 : 0.35));
  const backgroundColor = useTransform(progress, (p) =>
    p > 0.60 ? 'rgba(255, 255, 255, 0.85)' : '#181F2F'
  );
  return (
    <motion.div
      style={{ width, opacity, backgroundColor }}
      className="h-[1.5px] rounded-[1px] transition-all duration-200"
    />
  );
}

export default function BridgingTransition({ bridgeText = 'We bridge' }) {
  const containerRef = useRef(null);

  // 1-to-1 Hardware-Accelerated Scroll Progress (Direct synchronization with Lenis, zero momentum lag)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // ===========================================================================
  // PHASE 2: DUAL PILLS SLIDE IN & MERGE COLORS (0.44 -> 0.70)
  // Left moves from -55vw to 0vw; Right moves from 55vw to 0vw
  // As they meet, the master continuous fusion gradient cross-fades in,
  // permanently eliminating any split seam and blending colors into Amethyst purple.
  // ===========================================================================
  const leftPillX = useTransform(scrollYProgress, [0.44, 0.64], ['-55vw', '0vw']);
  const rightPillX = useTransform(scrollYProgress, [0.44, 0.64], ['55vw', '0vw']);
  const innerRadius = useTransform(scrollYProgress, [0.58, 0.64], ['28px', '0px']);

  // Master fusion gradient smoothly takes over right as cards touch (0.58 -> 0.66)
  const fusionGradientOpacity = useTransform(scrollYProgress, [0.58, 0.66], [0, 1]);
  // Sliding cards softly fade out as the unified spectrum takes over (0.62 -> 0.70)
  const slidingCardsOpacity = useTransform(scrollYProgress, [0.62, 0.70], [1, 0]);

  // ===========================================================================
  // PHASE 3: "the two." GRAVITATIONAL DROP & HOLD (0.60 -> 0.74)
  // Drops centered inside the merged pill with crisp white typography
  // Dissolves gracefully into obsidian night at exit (0.86 -> 0.95)
  // ===========================================================================
  const twoWrapperOpacity = useTransform(
    scrollYProgress,
    [0.60, 0.68, 0.86, 0.95],
    [0, 1, 1, 0]
  );
  const twoY = useTransform(scrollYProgress, [0.60, 0.68], ['55px', '0px']);
  const twoScale = useTransform(scrollYProgress, [0.60, 0.68], [0.92, 1.0]);

  // ===========================================================================
  // PHASE 4: FULL SCREEN PROGRESSIVE EXPANSION (0.68 -> 0.90)
  // Expands smoothly and continuously from centered pill to 100% full screen
  // Zero dead zones, zero sudden explosions: directly tracks scroll distance 1:1
  // ===========================================================================
  const clipInsetY = useTransform(scrollYProgress, [0.68, 0.90], [34, 0]);
  const clipRadius = useTransform(scrollYProgress, [0.68, 0.90], [28, 0]);

  const clipPathStyle = useTransform(
    [clipInsetY, clipRadius],
    ([y, r]) => `inset(${y}% 0% ${y}% 0% round ${r}px)`
  );

  // Solid white dissolves into luminous glowing stroke outline during expansion
  const solidTextOpacity = useTransform(scrollYProgress, [0.70, 0.78], [1, 0]);
  const strokeTextOpacity = useTransform(scrollYProgress, [0.72, 0.80], [0, 1]);

  // ===========================================================================
  // PHASE 5: OBSIDIAN TWILIGHT HANDOFF (0.86 -> 1.00)
  // Text floats gently upward and dissolves into darkness; obsidian overlay deepens
  // ===========================================================================
  const textExitY = useTransform(scrollYProgress, [0.86, 0.95], ['0px', '-65px']);
  const obsidianOpacity = useTransform(scrollYProgress, [0.86, 0.98], [0, 1]);

  return (
    <section
      ref={containerRef}
      id="bridging-runway"
      className="relative w-full h-[420vh] sm:h-[450vh] bg-[#F7F7F5] select-none"
    >
      {/* Sticky Pinned Viewport Stage with 3D Perspective */}
      <div
        className="sticky top-0 h-screen h-[100dvh] w-full overflow-hidden flex items-center justify-center bg-[#F7F7F5]"
        style={{ perspective: '1200px' }}
      >
        {/* ===================================================================
            LAYER 1: "Today"
            Kinetic character float entrance & exit powered by ScrollFloat
           =================================================================== */}
        <div className="absolute z-10 flex items-center justify-center pointer-events-none will-change-transform">
          <ScrollFloat
            as="h2"
            direction="up"
            initialVisible={false}
            enterRange={[0.00, 0.12]}
            exitRange={[0.22, 0.34]}
            scrollProgress={scrollYProgress}
            stagger={0.026}
            distance={110}
            stretch={1}
            className="font-heading font-medium text-5xl sm:text-7xl md:text-8xl lg:text-[6.5rem] tracking-[0.05em] text-[#181F2F] leading-none whitespace-nowrap"
          >
            Today
          </ScrollFloat>
        </div>

        {/* ===================================================================
            LAYER 2: "We bridge"
            Heavy character float & architectural poise powered by ScrollFloat
           =================================================================== */}
        <div className="absolute z-10 flex items-center justify-center pointer-events-none will-change-transform">
          <ScrollFloat
            as="h2"
            direction="up"
            enterRange={[0.28, 0.40]}
            exitRange={[0.48, 0.60]}
            scrollProgress={scrollYProgress}
            stagger={0.024}
            distance={110}
            stretch={1}
            className="font-heading font-medium text-5xl sm:text-7xl md:text-8xl lg:text-[6.5rem] tracking-[0.05em] text-[#181F2F] leading-none whitespace-nowrap"
          >
            {bridgeText}
          </ScrollFloat>
        </div>

        {/* ===================================================================
            LAYER 3: HARDWARE-ACCELERATED PROGRESSIVE EXPANSION STAGE
            Smoothly blooms from horizontal capsule ribbon into full screen.
            Interpolates continuously via Framer Motion useTransform (no jumps).
           =================================================================== */}
        <motion.div
          style={{
            clipPath: clipPathStyle,
          }}
          className="absolute inset-0 w-full h-full overflow-hidden flex items-center justify-center will-change-transform pointer-events-none"
        >
          {/* SLIDING PILLS CONTAINER (Active during slide-in, smoothly dissolves upon collision) */}
          <motion.div
            style={{ opacity: slidingCardsOpacity }}
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            {/* LEFT SLIDING CARD (Sunrise Warm Orange/Coral) */}
            <motion.div
              style={{
                x: leftPillX,
                borderTopRightRadius: innerRadius,
                borderBottomRightRadius: innerRadius,
                maskImage: 'linear-gradient(to right, black calc(100% - 140px), transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to right, black calc(100% - 140px), transparent 100%)',
              }}
              className="absolute top-0 bottom-0 left-0 w-[calc(50vw+100px)] h-full overflow-hidden will-change-transform"
            >
              <div
                className="absolute inset-0 w-full h-full"
                style={{ background: LEFT_PILL_GRADIENT }}
              />
              <FilmGrainOverlay opacity={0.32} />
              <div className="absolute inset-x-0 top-0 h-[1px] bg-white/30 pointer-events-none" />
            </motion.div>

            {/* RIGHT SLIDING CARD (Twilight Electric Amethyst & Indigo) */}
            <motion.div
              style={{
                x: rightPillX,
                borderTopLeftRadius: innerRadius,
                borderBottomLeftRadius: innerRadius,
                maskImage: 'linear-gradient(to left, black calc(100% - 140px), transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to left, black calc(100% - 140px), transparent 100%)',
              }}
              className="absolute top-0 bottom-0 right-0 w-[calc(50vw+100px)] h-full overflow-hidden will-change-transform"
            >
              <div
                className="absolute inset-0 w-full h-full"
                style={{ background: RIGHT_PILL_GRADIENT }}
              />
              <FilmGrainOverlay opacity={0.32} />
              <div className="absolute inset-x-0 top-0 h-[1px] bg-white/30 pointer-events-none" />
            </motion.div>
          </motion.div>

          {/* UNIFIED MASTER FUSION GRADIENT (Seamlessly activates on contact: ZERO SEAM LINE)
              Continuous spectrum merges sunrise coral through violet to amethyst purple. */}
          <motion.div
            style={{ opacity: fusionGradientOpacity }}
            className="absolute inset-0 w-full h-full pointer-events-none will-change-transform"
          >
            <div
              className="absolute inset-0 w-full h-full"
              style={{ background: MASTER_FUSION_GRADIENT }}
            />
            <AmethystShaderGradient
              color1="#ff5005"
              color2="#c83c8e"
              color3="#873fff"
              positionX={-0.6}
            />
            <FilmGrainOverlay opacity={0.34} />
            <div className="absolute inset-x-0 top-0 h-[1.5px] bg-white/30 pointer-events-none" />
          </motion.div>

          {/* =================================================================
              CENTER TEXT LAYER 3: "the two."
              Cinematic typography: Solid white dissolves into radiant glowing outline
             ================================================================= */}
          <motion.div
            style={{
              opacity: twoWrapperOpacity,
              y: twoY,
              scale: twoScale,
            }}
            className="relative z-30 flex items-center justify-center will-change-transform pointer-events-none"
          >
            <motion.div
              style={{
                y: textExitY,
              }}
              className="relative flex items-center justify-center"
            >
              {/* Solid White Fill Text */}
              <motion.span
                style={{ opacity: solidTextOpacity }}
                className="absolute font-heading font-medium text-5xl sm:text-7xl md:text-8xl lg:text-[6.5rem] tracking-[-0.035em] text-white drop-shadow-[0_4px_24px_rgba(255,255,255,0.4)] whitespace-nowrap"
              >
                the two.
              </motion.span>

              {/* Radiant Hollow Stroke Outline Text */}
              <motion.span
                style={{
                  opacity: strokeTextOpacity,
                }}
                className="font-heading font-medium text-5xl sm:text-7xl md:text-8xl lg:text-[6.5rem] tracking-[-0.035em] text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.95)] [text-shadow:0_0_32px_rgba(135,63,255,0.6)] whitespace-nowrap"
              >
                the two.
              </motion.span>
            </motion.div>
          </motion.div>

          {/* =================================================================
              FINAL OBSIDIAN TRANSITION LAYER
              Smoothly darkens gradient into deep obsidian #000000 at bottom
             ================================================================= */}
          <motion.div
            style={{ opacity: obsidianOpacity }}
            className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-[#000000]/70 to-[#000000]"
          />
        </motion.div>

        {/* ===================================================================
            LAYER 4: SUBTLE BOTTOM-LEFT SCROLL RULER (Guillaume Zhu Micro-Detail)
           =================================================================== */}
        <div className="absolute bottom-10 left-10 sm:bottom-14 sm:left-14 z-20 flex flex-col gap-1.5 pointer-events-none">
          {[0, 1, 2, 3, 4].map((i) => (
            <ScrollRulerTick key={i} index={i} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}
