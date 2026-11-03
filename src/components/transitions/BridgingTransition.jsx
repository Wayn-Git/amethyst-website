'use client';

import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import FilmGrainOverlay from './FilmGrainOverlay';
import AmethystShaderGradient from './AmethystShaderGradient';

gsap.registerPlugin(ScrollTrigger);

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

export default function BridgingTransition({ bridgeText = 'We bridge' }) {
  const containerRef = useRef(null);
  const stickyRef = useRef(null);
  const todayRef = useRef(null);
  const bridgeRef = useRef(null);
  const expandBoxRef = useRef(null);
  const leftPillRef = useRef(null);
  const rightPillRef = useRef(null);
  const unifiedGradientRef = useRef(null);
  const twoWrapperRef = useRef(null);
  const twoSolidRef = useRef(null);
  const twoStrokeRef = useRef(null);
  const obsidianRef = useRef(null);
  const [activeTick, setActiveTick] = useState(0);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // Create master scrub timeline with 1.4s inertial physics
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.4, // Physical momentum lag
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const tick = Math.min(4, Math.floor(self.progress * 5));
            setActiveTick(tick);
          },
        },
      });

      // 1. Initial setup states
      gsap.set(todayRef.current, {
        opacity: 1,
        y: 0,
        scale: 1,
        rotateX: 0,
        filter: 'blur(0px)',
        letterSpacing: '-0.035em',
        transformPerspective: 1200,
      });

      gsap.set(bridgeRef.current, {
        opacity: 0,
        y: 110,
        scale: 0.88,
        rotateX: 16,
        filter: 'blur(16px)',
        letterSpacing: '0.02em',
        transformPerspective: 1200,
      });

      gsap.set(leftPillRef.current, {
        xPercent: -105,
        borderTopRightRadius: '28px',
        borderBottomRightRadius: '28px',
      });

      gsap.set(rightPillRef.current, {
        xPercent: 105,
        borderTopLeftRadius: '28px',
        borderBottomLeftRadius: '28px',
      });

      gsap.set(expandBoxRef.current, {
        clipPath: 'inset(36% 0% 36% 0% round 28px)',
      });

      gsap.set(unifiedGradientRef.current, { opacity: 0 });

      gsap.set(twoWrapperRef.current, {
        opacity: 0,
        y: 90,
        scale: 0.88,
        rotateX: 16,
        filter: 'blur(18px)',
        letterSpacing: '0.02em',
        transformPerspective: 1200,
      });

      gsap.set(twoSolidRef.current, { opacity: 1 });
      gsap.set(twoStrokeRef.current, { opacity: 0 });
      gsap.set(obsidianRef.current, { opacity: 0 });

      // 2. TIMELINE MASTER SEQUENCE (Total timeline duration: 10s normalized)

      // PHASE 1: "Today" heavy upward lift (0.0 -> 1.8)
      tl.to(
        todayRef.current,
        {
          y: -100,
          opacity: 0,
          scale: 1.06,
          rotateX: -10,
          filter: 'blur(12px)',
          letterSpacing: '-0.02em',
          ease: 'power2.in',
          duration: 1.8,
        },
        0
      );

      // PHASE 2: "We bridge" heavy entrance & hold (1.0 -> 4.4)
      tl.to(
        bridgeRef.current,
        {
          y: 0,
          opacity: 1,
          scale: 1.0,
          rotateX: 0,
          filter: 'blur(0px)',
          letterSpacing: '-0.035em',
          ease: 'power4.out',
          duration: 1.6,
        },
        1.0
      );

      // "We bridge" heavy exit as cards meet (3.4 -> 4.8)
      tl.to(
        bridgeRef.current,
        {
          y: -90,
          opacity: 0,
          scale: 1.05,
          rotateX: -10,
          filter: 'blur(12px)',
          ease: 'power2.in',
          duration: 1.4,
        },
        3.4
      );

      // PHASE 3: Dual pill cards slide inward with immense weight (1.8 -> 5.2)
      tl.to(
        leftPillRef.current,
        {
          xPercent: 0,
          ease: 'power3.inOut',
          duration: 3.4,
        },
        1.8
      );

      tl.to(
        rightPillRef.current,
        {
          xPercent: 0,
          ease: 'power3.inOut',
          duration: 3.4,
        },
        1.8
      );

      // Merge point: soften inner corners and reveal unified gradient (4.8 -> 5.4)
      tl.to(
        [leftPillRef.current, rightPillRef.current],
        {
          borderTopRightRadius: '0px',
          borderBottomRightRadius: '0px',
          borderTopLeftRadius: '0px',
          borderBottomLeftRadius: '0px',
          ease: 'power2.out',
          duration: 0.6,
        },
        4.8
      );

      tl.to(
        unifiedGradientRef.current,
        {
          opacity: 1,
          ease: 'power2.inOut',
          duration: 0.6,
        },
        4.8
      );

      // PHASE 4: Full screen edge-to-edge blooming expansion (5.4 -> 8.2)
      tl.to(
        expandBoxRef.current,
        {
          clipPath: 'inset(0% 0% 0% 0% round 0px)',
          ease: 'power3.inOut',
          duration: 2.8,
        },
        5.4
      );

      // PHASE 5: "the two." drops in with magnetic gravitational impact (4.8 -> 6.4)
      tl.to(
        twoWrapperRef.current,
        {
          y: 0,
          opacity: 1,
          scale: 1.0,
          rotateX: 0,
          filter: 'blur(0px)',
          letterSpacing: '-0.035em',
          ease: 'power4.out',
          duration: 1.6,
        },
        4.8
      );

      // Solid text dissolves to glowing stroke outline (7.2 -> 8.4)
      tl.to(
        twoSolidRef.current,
        {
          opacity: 0,
          ease: 'power2.inOut',
          duration: 1.2,
        },
        7.2
      );

      tl.to(
        twoStrokeRef.current,
        {
          opacity: 1,
          ease: 'power2.inOut',
          duration: 1.2,
        },
        7.2
      );

      // Camera upward glide & fade out (8.4 -> 9.8)
      tl.to(
        twoWrapperRef.current,
        {
          y: -70,
          opacity: 0,
          scale: 1.04,
          filter: 'blur(10px)',
          ease: 'power2.in',
          duration: 1.4,
        },
        8.4
      );

      // PHASE 6: Obsidian deep black gradient handoff (8.4 -> 10.0)
      tl.to(
        obsidianRef.current,
        {
          opacity: 1,
          ease: 'power2.inOut',
          duration: 1.6,
        },
        8.4
      );
    }, containerRef);

    return () => ctx.revert();
  }, [bridgeText]);

  return (
    <section
      ref={containerRef}
      id="bridging-runway"
      className="relative w-full h-[380vh] sm:h-[400vh] bg-[#F7F7F5] select-none"
    >
      {/* Sticky Pinned Viewport Stage with 3D Perspective */}
      <div
        ref={stickyRef}
        className="sticky top-0 h-screen h-[100dvh] w-full overflow-hidden flex items-center justify-center bg-[#F7F7F5]"
        style={{ perspective: '1200px' }}
      >
        {/* ===================================================================
            LAYER 1: "Today"
            Heavy cinematic typography with 3D physical tilt and blur dissipation
           =================================================================== */}
        <div
          ref={todayRef}
          className="absolute z-10 flex items-center justify-center pointer-events-none will-change-transform"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <span className="font-heading font-medium text-5xl sm:text-7xl md:text-8xl lg:text-[6.5rem] tracking-[-0.035em] text-[#181F2F] leading-none whitespace-nowrap">
            Today
          </span>
        </div>

        {/* ===================================================================
            LAYER 2: "We bridge"
            Heavy typography rising from beneath with mass and momentum
           =================================================================== */}
        <div
          ref={bridgeRef}
          className="absolute z-10 flex items-center justify-center pointer-events-none will-change-transform"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <span className="font-heading font-medium text-5xl sm:text-7xl md:text-8xl lg:text-[6.5rem] tracking-[-0.035em] text-[#181F2F] leading-none whitespace-nowrap">
            {bridgeText}
          </span>
        </div>

        {/* ===================================================================
            LAYER 3: HARDWARE-ACCELERATED FULL-SCREEN EXPANSION STAGE
            Uses clip-path to transition from centered pill to 100% full screen
           =================================================================== */}
        <div
          ref={expandBoxRef}
          className="absolute inset-0 w-full h-full overflow-hidden flex items-center justify-center will-change-transform pointer-events-none"
        >
          {/* LEFT SLIDING CARD */}
          <div
            ref={leftPillRef}
            className="absolute top-0 bottom-0 left-0 w-[calc(50vw+2px)] h-full overflow-hidden will-change-transform"
            style={{
              WebkitMaskImage: '-webkit-radial-gradient(white, black)',
            }}
          >
            <div className="absolute inset-0 w-full h-full overflow-hidden">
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
            </div>
          </div>

          {/* RIGHT SLIDING CARD */}
          <div
            ref={rightPillRef}
            className="absolute top-0 bottom-0 right-0 w-[calc(50vw+2px)] h-full overflow-hidden will-change-transform"
            style={{
              WebkitMaskImage: '-webkit-radial-gradient(white, black)',
            }}
          >
            <div className="absolute inset-0 w-full h-full overflow-hidden">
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
            </div>
          </div>

          {/* UNIFIED MASTER GRADIENT CANVAS */}
          <div
            ref={unifiedGradientRef}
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
          </div>

          {/* =================================================================
              CENTER TEXT LAYER 3: "the two."
              Cinematic typography: Solid white dissolves into glowing stroke outline
             ================================================================= */}
          <div
            ref={twoWrapperRef}
            className="relative z-30 flex items-center justify-center will-change-transform pointer-events-none"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="relative flex items-center justify-center">
              {/* Solid White Fill Text */}
              <span
                ref={twoSolidRef}
                className="absolute font-heading font-medium text-5xl sm:text-7xl md:text-8xl lg:text-[6.5rem] tracking-[-0.035em] text-white drop-shadow-[0_4px_24px_rgba(255,255,255,0.4)] whitespace-nowrap"
              >
                the two.
              </span>

              {/* Radiant Hollow Stroke Outline Text */}
              <span
                ref={twoStrokeRef}
                className="font-heading font-medium text-5xl sm:text-7xl md:text-8xl lg:text-[6.5rem] tracking-[-0.035em] text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.95)] [text-shadow:0_0_32px_rgba(135,63,255,0.6)] whitespace-nowrap"
              >
                the two.
              </span>
            </div>
          </div>

          {/* =================================================================
              FINAL OBSIDIAN TRANSITION LAYER
              Smoothly darkens gradient into deep obsidian #000000 at bottom
             ================================================================= */}
          <div
            ref={obsidianRef}
            className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-[#000000]/70 to-[#000000]"
          />
        </div>

        {/* ===================================================================
            LAYER 4: SUBTLE BOTTOM-LEFT SCROLL RULER (Guillaume Zhu Micro-Detail)
           =================================================================== */}
        <div className="absolute bottom-10 left-10 sm:bottom-14 sm:left-14 z-20 flex flex-col gap-1.5 pointer-events-none">
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-[1.5px] rounded-[1px] transition-all duration-300"
              style={{
                width: activeTick === i ? '22px' : '12px',
                opacity: activeTick === i ? 1 : 0.35,
                backgroundColor:
                  activeTick >= 3
                    ? 'rgba(255, 255, 255, 0.85)'
                    : '#181F2F',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
