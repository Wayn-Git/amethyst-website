'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import FilmGrainOverlay from './FilmGrainOverlay';
import AmethystShaderGradient from './AmethystShaderGradient';

/**
 * ScrollRulerTick
 * Bottom-left scroll ruler tick indicator faithfully reproduced from Guillaume Zhu.
 * Adapts color dynamically from dark charcoal on light canvas to crisp white on amethyst/obsidian.
 */
export function ScrollRulerTick({ index, progress }) {
  const width = useTransform(progress, (p) => (Math.abs(p - index) < 0.6 ? 22 : 12));
  const opacity = useTransform(progress, (p) => (Math.abs(p - index) < 0.6 ? 1 : 0.35));
  const backgroundColor = useTransform(progress, (p) =>
    p > 2.4 ? 'rgba(255, 255, 255, 0.85)' : '#181F2F'
  );
  return (
    <motion.div
      style={{ width, opacity, backgroundColor }}
      className="h-[1.5px] rounded-[1px] transition-all duration-150"
    />
  );
}

/**
 * Palette Definitions Aligned With Amethyst Sunrise-to-Twilight Transition
 * Left Pill: Warm Sunrise Coral (#E84E36, #FF5E3A) -> Twilight Violet (#9B30FF)
 * Right Pill: Twilight Violet (#9B30FF) -> Electric Amethyst (#873FFF) -> Deep Indigo (#4F28D9)
 * Master: Seamless fusion across entire spectrum into Obsidian (#07090E / #000000)
 */

export const LEFT_PILL_GRADIENT = `
  radial-gradient(ellipse 80% 80% at 20% 25%, rgba(255, 255, 255, 0.28) 0%, rgba(255, 94, 58, 0.2) 40%, transparent 75%),
  linear-gradient(135deg, #E84E36 0%, #FF5E3A 40%, #9B30FF 100%)
`;

export const RIGHT_PILL_GRADIENT = `
  radial-gradient(ellipse 80% 80% at 80% 25%, rgba(155, 48, 255, 0.35) 0%, rgba(135, 63, 255, 0.2) 45%, transparent 75%),
  linear-gradient(135deg, #9B30FF 0%, #873FFF 50%, #4F28D9 100%)
`;

export const MASTER_AMETHYST_GRADIENT = `
  radial-gradient(ellipse 75% 70% at 15% 25%, rgba(255, 120, 80, 0.4) 0%, transparent 65%),
  radial-gradient(ellipse 80% 70% at 85% 65%, rgba(79, 40, 217, 0.5) 0%, transparent 75%),
  radial-gradient(ellipse 60% 60% at 50% 50%, rgba(155, 48, 255, 0.3) 0%, transparent 70%),
  linear-gradient(160deg, #E84E36 0%, #FF5E3A 20%, #9B30FF 55%, #873FFF 80%, #07090E 100%)
`;

export default function BridgingTransition({ bridgeText = 'I bridge' }) {
  const containerRef = useRef(null);

  // Track scroll runway progress (0.0 -> 1.0)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // ===========================================================================
  // 1. CINEMATIC KINETIC TYPOGRAPHY ("Today")
  // ===========================================================================
  const todayOpacity = useTransform(scrollYProgress, [0.00, 0.14, 0.20], [1, 0.85, 0]);
  const todayY = useTransform(scrollYProgress, [0.00, 0.20], ['0px', '-45px']);
  const todayScale = useTransform(scrollYProgress, [0.00, 0.20], [1.0, 1.05]);

  // ===========================================================================
  // 2. CINEMATIC KINETIC TYPOGRAPHY ("I bridge")
  // ===========================================================================
  const bridgeOpacity = useTransform(scrollYProgress, [0.15, 0.24, 0.38, 0.48], [0, 1, 1, 0]);
  const bridgeY = useTransform(scrollYProgress, [0.15, 0.24, 0.38, 0.48], ['45px', '0px', '0px', '-45px']);
  const bridgeScale = useTransform(scrollYProgress, [0.15, 0.24, 0.38, 0.48], [0.94, 1.0, 1.0, 1.05]);

  // ===========================================================================
  // 3. DUAL SLIDING CARDS INWARD MOTION (0.18 -> 0.52)
  // Left moves from -52vw to 0vw; Right moves from 52vw to 0vw
  // ===========================================================================
  const leftPillX = useTransform(scrollYProgress, [0.18, 0.52], ['-52vw', '0vw']);
  const rightPillX = useTransform(scrollYProgress, [0.18, 0.52], ['52vw', '0vw']);

  // Corner notch radius softening at contact point (explicit 'px' units required for CSS border-radius)
  const innerRadius = useTransform(scrollYProgress, [0.46, 0.54], ['28px', '0px']);

  // Unified seamless master gradient fades in upon contact, permanently eliminating any line
  const unifiedGradientOpacity = useTransform(scrollYProgress, [0.50, 0.55], [0, 1]);

  // ===========================================================================
  // 4. FULL SCREEN EDGE-TO-EDGE EXPANSION (0.56 -> 0.82)
  // Expands from centered bar (36% top/bottom insets) to 0% (100% full screen)
  // Corner radius drops from 28px squircle down to 0px
  // ===========================================================================
  const clipInsetY = useTransform(scrollYProgress, [0.56, 0.82], [36, 0]);
  const outerRadius = useTransform(scrollYProgress, [0.56, 0.82], [28, 0]);

  const clipPathStyle = useTransform(
    [clipInsetY, outerRadius],
    ([inset, radius]) => `inset(${inset}% 0% ${inset}% 0% round ${radius}px)`
  );

  // ===========================================================================
  // 5. CINEMATIC TYPOGRAPHY ("the two.")
  // Crystallizes into center of merged card, then dissolves to outline stroke
  // ===========================================================================
  const twoOpacity = useTransform(scrollYProgress, [0.48, 0.56], [0, 1]);
  const twoY = useTransform(scrollYProgress, [0.48, 0.56], ['30px', '0px']);
  const twoScale = useTransform(scrollYProgress, [0.48, 0.56], [0.94, 1.0]);

  // Dissolve to stroke outline
  const solidTextOpacity = useTransform(scrollYProgress, [0.76, 0.86], [1, 0]);
  const strokeTextOpacity = useTransform(scrollYProgress, [0.76, 0.86, 0.92, 0.98], [0, 1, 1, 0]);

  // ===========================================================================
  // 6. SMOOTH OBSIDIAN TRANSITION INTO #about (0.86 -> 1.00)
  // Deepens master canvas into obsidian black with graceful upward camera glide
  // ===========================================================================
  const obsidianHandoffOpacity = useTransform(scrollYProgress, [0.86, 0.98], [0, 1]);
  const textExitY = useTransform(scrollYProgress, [0.88, 0.98], ['0px', '-45px']);

  // Ruler tick progress indicator (0 to 4)
  const tickProgress = useTransform(scrollYProgress, [0, 1], [0, 4]);

  return (
    <section
      ref={containerRef}
      id="bridging-runway"
      className="relative w-full h-[360vh] sm:h-[390vh] bg-[#F7F7F5] select-none"
    >
      {/* Sticky Pinned Viewport Stage */}
      <div className="sticky top-0 h-screen h-[100dvh] w-full overflow-hidden flex items-center justify-center bg-[#F7F7F5]">
        
        {/* ===================================================================
            LAYER 1: "Today"
            Cinematic kinetic typography
           =================================================================== */}
        <motion.div
          style={{ opacity: todayOpacity, y: todayY, scale: todayScale }}
          className="absolute z-10 flex items-center justify-center pointer-events-none will-change-transform"
        >
          <span className="font-heading font-medium text-5xl sm:text-7xl md:text-8xl lg:text-[6.5rem] tracking-[-0.035em] text-[#181F2F] leading-none whitespace-nowrap">
            Today
          </span>
        </motion.div>

        {/* ===================================================================
            LAYER 2: "I bridge"
            Cinematic kinetic typography rising in the center aperture gap
           =================================================================== */}
        <motion.div
          style={{ opacity: bridgeOpacity, y: bridgeY, scale: bridgeScale }}
          className="absolute z-10 flex items-center justify-center pointer-events-none will-change-transform"
        >
          <span className="font-heading font-medium text-5xl sm:text-7xl md:text-8xl lg:text-[6.5rem] tracking-[-0.035em] text-[#181F2F] leading-none whitespace-nowrap">
            {bridgeText}
          </span>
        </motion.div>

        {/* ===================================================================
            LAYER 3: HARDWARE-ACCELERATED FULL-SCREEN EXPANSION STAGE
            Uses clip-path to transition from centered pill to 100% full screen
           =================================================================== */}
        <motion.div
          style={{ clipPath: clipPathStyle }}
          className="absolute inset-0 w-full h-full overflow-hidden flex items-center justify-center will-change-transform pointer-events-none"
        >
          {/* LEFT SLIDING CARD: Rounded inner corners facing "I bridge" */}
          <motion.div
            style={{
              x: leftPillX,
              borderTopRightRadius: innerRadius,
              borderBottomRightRadius: innerRadius,
              WebkitMaskImage: '-webkit-radial-gradient(white, black)',
            }}
            className="absolute top-0 bottom-0 left-0 w-[calc(50vw+2px)] h-full overflow-hidden will-change-transform"
          >
            <motion.div
              style={{
                borderTopRightRadius: innerRadius,
                borderBottomRightRadius: innerRadius,
              }}
              className="absolute inset-0 w-full h-full overflow-hidden"
            >
              <div
                className="absolute inset-0 w-full h-full"
                style={{ background: LEFT_PILL_GRADIENT }}
              />
              <AmethystShaderGradient
                color1="#ff5005"
                color2="#dbba95"
                color3="#d0bce1"
                positionX={-1.4}
              />
              <FilmGrainOverlay opacity={0.34} />
              <div className="absolute inset-x-0 top-0 h-[1px] bg-white/30 pointer-events-none" />
            </motion.div>
          </motion.div>

          {/* RIGHT SLIDING CARD: Rounded inner corners facing "I bridge" */}
          <motion.div
            style={{
              x: rightPillX,
              borderTopLeftRadius: innerRadius,
              borderBottomLeftRadius: innerRadius,
              WebkitMaskImage: '-webkit-radial-gradient(white, black)',
            }}
            className="absolute top-0 bottom-0 right-0 w-[calc(50vw+2px)] h-full overflow-hidden will-change-transform"
          >
            <motion.div
              style={{
                borderTopLeftRadius: innerRadius,
                borderBottomLeftRadius: innerRadius,
              }}
              className="absolute inset-0 w-full h-full overflow-hidden"
            >
              <div
                className="absolute inset-0 w-full h-full"
                style={{ background: RIGHT_PILL_GRADIENT }}
              />
              <AmethystShaderGradient
                color1="#c47cf9"
                color2="#873fff"
                color3="#4f28d9"
                positionX={1.4}
              />
              <FilmGrainOverlay opacity={0.34} />
              <div className="absolute inset-x-0 top-0 h-[1px] bg-white/30 pointer-events-none" />
            </motion.div>
          </motion.div>

          {/* UNIFIED MASTER GRADIENT CANVAS (Seamlessly activates on contact: ZERO LINE) */}
          <motion.div
            style={{ opacity: unifiedGradientOpacity }}
            className="absolute inset-0 w-full h-full pointer-events-none will-change-transform"
          >
            <div
              className="absolute inset-0 w-full h-full"
              style={{ background: MASTER_AMETHYST_GRADIENT }}
            />
            <AmethystShaderGradient
              color1="#ff5005"
              color2="#dbba95"
              color3="#873fff"
              positionX={-0.6}
            />
            <FilmGrainOverlay opacity={0.34} />
            <div className="absolute inset-x-0 top-0 h-[1.5px] bg-white/30 pointer-events-none" />
          </motion.div>

          {/* =================================================================
              CENTER TEXT LAYER 3: "the two."
              Cinematic typography: Solid white dissolves into glowing stroke outline
             ================================================================= */}
          <motion.div
            style={{ opacity: twoOpacity, y: twoY, scale: twoScale }}
            className="relative z-30 flex items-center justify-center will-change-transform pointer-events-none"
          >
            <motion.div
              style={{ y: textExitY }}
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
                style={{ opacity: strokeTextOpacity }}
                className="font-heading font-medium text-5xl sm:text-7xl md:text-8xl lg:text-[6.5rem] tracking-[-0.035em] text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.95)] [text-shadow:0_0_30px_rgba(255,255,255,0.35)] whitespace-nowrap"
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
            style={{ opacity: obsidianHandoffOpacity }}
            className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-[#000000]/70 to-[#000000]"
          />
        </motion.div>

        {/* ===================================================================
            LAYER 4: SUBTLE BOTTOM-LEFT SCROLL RULER (Guillaume Zhu Micro-Detail)
           =================================================================== */}
        <div className="absolute bottom-10 left-10 sm:bottom-14 sm:left-14 z-20 flex flex-col gap-1.5 pointer-events-none">
          {[0, 1, 2, 3, 4].map((i) => (
            <ScrollRulerTick key={i} index={i} progress={tickProgress} />
          ))}
        </div>

      </div>
    </section>
  );
}
