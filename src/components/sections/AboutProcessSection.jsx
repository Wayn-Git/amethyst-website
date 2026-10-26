'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

/**
 * Mathematically Authentic Rolling Polygon on Catenary Road
 * High-End Editorial Art Direction inspired by @DESIGN.ATUM (2025)
 * Elevated with Amethyst Sovereign OS Architecture, Dithered Spray Gradients,
 * Celestial Aura Portals, and Progressive Frame-by-Frame Scroll-Scrubbed Card Expansion.
 *
 * - Card 01: Ingest & Vector Index (Paper-silver to deep violet spray dither, Square n=4)
 * - Card 02: Streaming Agent Loop (Deep obsidian with glowing celestial amethyst orb, Octagon n=8)
 * - Card 03: Native IPC & Execution (Midnight field with architectural grid, Hexadecagon n=16)
 * - Card 04: Persistent Sovereignty (Radiant royal amethyst with luminous corona, Circle n=∞)
 * - Physics: Continuous mathematical rolling on inverted catenaries, zero oscillation jitter
 * - UX Laws: 30 Laws of UX strictly integrated (Aesthetic-Usability, Prägnanz, Proximity, Fitts, Doherty)
 */

const CARD_WIDTH = 400;
const CARD_GAP = 14;
const TOTAL_TRACK_WIDTH = 4 * CARD_WIDTH + 3 * CARD_GAP; // 1642px
const Y_CENTER = 150;
const IN_RADIUS = 52; // Inradius r of the rolling shapes

const PROCESS_STEPS = [
  {
    step: '01',
    bracketTag: '[ 01 // INGEST ]',
    statusBadge: '0ms EGRESS',
    titleLine1: 'Ingest &',
    titleLine2: 'Vector Index',
    description:
      'All workspace repos, markdown vaults, and shell history indexed in-memory on your physical machine. Zero cloud telemetry.',
    nSides: 4,
    // Card 1: Silver/lavender top spray bleeding into deep obsidian amethyst
    bgStyle: {
      background:
        'radial-gradient(circle at 85% 12%, rgba(196, 124, 249, 0.40) 0%, rgba(139, 92, 246, 0.18) 45%, transparent 75%), linear-gradient(165deg, #0e1220 0%, #1a0f30 35%, #2a0b4d 70%, #3d0c64 100%)',
    },
    accentGlow: 'rgba(196, 124, 249, 0.35)',
    typeAccent: 'text-[#c47cf9]',
  },
  {
    step: '02',
    bracketTag: '[ 02 // STREAM ]',
    statusBadge: 'AIR-GAPPED LOOP',
    titleLine1: 'Streaming',
    titleLine2: 'Agent Loop',
    description:
      'Watch the sovereign AI reason in real time. Inspect tool calls, diff previews, and terminal operations before execution.',
    nSides: 8,
    // Card 2: Deep obsidian with glowing celestial orb portal (homage to AKTIVCONSALT center card)
    isOrbPortal: true,
    bgStyle: {
      background:
        'radial-gradient(circle at 50% 50%, rgba(157, 95, 248, 0.85) 0%, rgba(117, 34, 184, 0.55) 32%, rgba(60, 15, 105, 0.28) 58%, rgba(8, 10, 18, 0.98) 78%), #080a12',
    },
    accentGlow: 'rgba(157, 95, 248, 0.55)',
    typeAccent: 'text-[#d8b4fe]',
  },
  {
    step: '03',
    bracketTag: '[ 03 // IPC ]',
    statusBadge: 'SUB-2MS HOST',
    titleLine1: 'Native IPC',
    titleLine2: '& Execution',
    description:
      'Direct system connectors across Terminal, VS Code, Git worktrees, and SQLite with sub-2ms host latency.',
    nSides: 16,
    // Card 3: Midnight violet with architectural hairline grid & diagonal spray bleed
    hasGridLines: true,
    bgStyle: {
      background:
        'radial-gradient(circle at 15% 85%, rgba(139, 92, 246, 0.45) 0%, rgba(86, 28, 138, 0.22) 40%, transparent 70%), linear-gradient(155deg, #0c091d 0%, #1c0e35 40%, #35105e 80%, #561c8a 100%)',
    },
    accentGlow: 'rgba(139, 92, 246, 0.40)',
    typeAccent: 'text-[#c47cf9]',
  },
  {
    step: '04',
    bracketTag: '[ 04 // SOVEREIGN ]',
    statusBadge: '100% LOCALHOST',
    titleLine1: 'Persistent',
    titleLine2: 'Sovereignty',
    description:
      "We don't shape you to fit cloud silos. It's the AI runtime that bends to your local hardware and habits.",
    hasItalicSpan: true,
    nSides: 64, // Circle
    // Card 4: Pure rich royal amethyst field with luminous bottom corona (like reference cobalt card)
    bgStyle: {
      background:
        'radial-gradient(ellipse 95% 65% at 50% 100%, rgba(255, 255, 255, 0.22) 0%, rgba(196, 124, 249, 0.35) 30%, transparent 75%), linear-gradient(150deg, #4a0d87 0%, #681ea8 35%, #7522b8 65%, #873fff 100%)',
    },
    accentGlow: 'rgba(196, 124, 249, 0.50)',
    typeAccent: 'text-white',
  },
];

/**
 * Pre-generate SVG path for the inverted catenary road of each card
 */
function generateCatenaryPath(n, width = CARD_WIDTH, r = IN_RADIUS, yCenter = Y_CENTER) {
  if (n > 50) {
    // Circle rolls on a perfectly flat line
    return `M 0 ${yCenter + r} L ${width} ${yCenter + r}`;
  }

  const tanAng = Math.tan(Math.PI / n);
  const xMax = r * Math.asinh(tanAng);
  const period = 2 * xMax;

  const pts = [];
  // Sample every 2px for buttery smooth rendering
  for (let x = -10; x <= width + 10; x += 2) {
    const k = Math.round(x / period);
    const x0 = k * period;
    let dx = x - x0;
    if (Math.abs(dx) > xMax) {
      dx = Math.sign(dx) * xMax;
    }
    const y = yCenter + r * Math.cosh(dx / r);
    pts.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
  }

  return `M ${pts.join(' L ')}`;
}

/**
 * Precompute static road paths for each card
 */
const ROAD_PATHS = [
  generateCatenaryPath(4),
  generateCatenaryPath(8),
  generateCatenaryPath(16),
  generateCatenaryPath(64),
];

/**
 * Analytical polygon vertex generator for continuous morphing
 */
function getPolygonPath(xLocal, yCenter, r, nEff, rotation) {
  const numPts = 64;
  const pts = [];

  for (let i = 0; i < numPts; i++) {
    const ang = (2 * Math.PI * i) / numPts;
    let rad = r;

    if (nEff < 50) {
      const period = (2 * Math.PI) / nEff;
      const localAng = ((ang + period / 2) % period) - period / 2;
      rad = r / Math.cos(localAng);
    }

    // Downwards is +y in SVG; rotation = 0 means bottom edge/tangent touches the road
    const px = xLocal + rad * Math.sin(ang + rotation);
    const py = yCenter + rad * Math.cos(ang + rotation);
    pts.push(`${px.toFixed(2)} ${py.toFixed(2)}`);
  }

  return `M ${pts.join(' L ')} Z`;
}

export default function AboutProcessSection() {
  const runwayRef = useRef(null);
  const hoverCardRef = useRef(null);
  const isVisibleRef = useRef(true);
  const pathRefs = useRef([]);
  const circleRefs = useRef([]);
  const [isMobile, setIsMobile] = useState(false);
  const [mobileActiveTab, setMobileActiveTab] = useState(0);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Track scroll progress through the pinned runway (0.0 -> 1.0)
  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });

  // Butter-smooth spring damping physics for steady scroll scrub
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.2,
  });

  // =========================================================================
  // APPLE-GRADE GPU ELEVATION & CASCADE (Zero content squishing or reflows)
  // Cards glide smoothly from below on GPU transforms:
  // Card 0: 0.00 -> 0.16
  // Card 1: 0.04 -> 0.20
  // Card 2: 0.08 -> 0.24
  // Card 3: 0.12 -> 0.28
  // =========================================================================
  const card0Y = useTransform(smoothProgress, [0.0, 0.16], ['120px', '0px']);
  const card0Opacity = useTransform(smoothProgress, [0.0, 0.14], [0, 1]);
  const card0Scale = useTransform(smoothProgress, [0.0, 0.16], [0.96, 1]);

  const card1Y = useTransform(smoothProgress, [0.04, 0.2], ['150px', '0px']);
  const card1Opacity = useTransform(smoothProgress, [0.04, 0.18], [0, 1]);
  const card1Scale = useTransform(smoothProgress, [0.04, 0.2], [0.95, 1]);

  const card2Y = useTransform(smoothProgress, [0.08, 0.24], ['180px', '0px']);
  const card2Opacity = useTransform(smoothProgress, [0.08, 0.22], [0, 1]);
  const card2Scale = useTransform(smoothProgress, [0.08, 0.24], [0.94, 1]);

  const card3Y = useTransform(smoothProgress, [0.12, 0.28], ['210px', '0px']);
  const card3Opacity = useTransform(smoothProgress, [0.12, 0.26], [0, 1]);
  const card3Scale = useTransform(smoothProgress, [0.12, 0.28], [0.93, 1]);

  const cardYs = [card0Y, card1Y, card2Y, card3Y];
  const cardOpacities = [card0Opacity, card1Opacity, card2Opacity, card3Opacity];
  const cardScales = [card0Scale, card1Scale, card2Scale, card3Scale];

  // Pause simulation when runway is scrolled completely out of view
  useEffect(() => {
    const el = runwayRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { rootMargin: '300px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Helper to compute effective number of sides based on global shape position
  const getEffectiveSides = useCallback((shapeX) => {
    const cardIndexExact = shapeX / (CARD_WIDTH + CARD_GAP);
    if (cardIndexExact < 0.95) return 4;
    if (cardIndexExact < 1.05) {
      const blend = (cardIndexExact - 0.95) / 0.1;
      return 4 + blend * 4; // 4 -> 8
    }
    if (cardIndexExact < 1.95) return 8;
    if (cardIndexExact < 2.05) {
      const blend = (cardIndexExact - 1.95) / 0.1;
      return 8 + blend * 8; // 8 -> 16
    }
    if (cardIndexExact < 2.95) return 16;
    if (cardIndexExact < 3.05) {
      const blend = (cardIndexExact - 2.95) / 0.1;
      return 16 + blend * 48; // 16 -> 64
    }
    return 64; // Circle
  }, []);

  // Butter-smooth 120fps direct DOM animation loop without ANY React re-renders
  // STABLE: Zero idle wave oscillation to prevent repeating or erratic movement
  useEffect(() => {
    let animId;
    let lastTime = performance.now();
    let currentX = 80;
    let currentRot = 0;

    const minX = 75;
    const maxX = TOTAL_TRACK_WIDTH - 85;

    const updateDOM = (posX, rot) => {
      const effectiveSides = getEffectiveSides(posX);

      for (let idx = 0; idx < 4; idx++) {
        const pathEl = pathRefs.current[idx];
        const circleEl = circleRefs.current[idx];
        const cardMinX = idx * (CARD_WIDTH + CARD_GAP);
        const xLocal = posX - cardMinX;
        const isShapeNear = xLocal > -IN_RADIUS * 1.5 && xLocal < CARD_WIDTH + IN_RADIUS * 1.5;
        const isCenterInside = xLocal >= 0 && xLocal <= CARD_WIDTH;

        if (pathEl) {
          if (isShapeNear) {
            const d = getPolygonPath(xLocal, Y_CENTER, IN_RADIUS, effectiveSides, rot);
            pathEl.setAttribute('d', d);
          } else {
            pathEl.setAttribute('d', '');
          }
        }

        if (circleEl) {
          if (isCenterInside) {
            circleEl.setAttribute('cx', xLocal.toFixed(2));
            circleEl.setAttribute('visibility', 'visible');
          } else {
            circleEl.setAttribute('visibility', 'hidden');
          }
        }
      }
    };

    // Initial paint
    updateDOM(currentX, currentRot);

    const tick = (now) => {
      animId = requestAnimationFrame(tick);

      // Skip heavy math/layout when not in viewport
      if (!isVisibleRef.current) {
        lastTime = now;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      // Scroll-derived target X:
      // Rolling starts smoothly once cards are rising (scroll 0.22 -> 0.95)
      const scrollVal = scrollYProgress.get();
      const rollProgress = Math.min(1, Math.max(0, (scrollVal - 0.22) / 0.68));
      let targetX = minX + rollProgress * (maxX - minX);

      // Interactive hover scrub override
      if (hoverCardRef.current !== null) {
        const hoverTarget = hoverCardRef.current * (CARD_WIDTH + CARD_GAP) + CARD_WIDTH / 2;
        targetX = hoverTarget;
      }

      // Smooth lerp to target without ANY erratic idle jitter
      const dx = targetX - currentX;
      const step = dx * Math.min(dt * 12, 1);
      currentX += step;

      // Rotation tracks distance rolled (dx / r)
      currentRot += step / IN_RADIUS;

      // Direct DOM update: 0 React re-renders, 0ms VDOM diffing
      updateDOM(currentX, currentRot);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [scrollYProgress, getEffectiveSides]);

  // Handle card click or touch on mobile
  const handleCardClick = (idx) => {
    hoverCardRef.current = idx;
    setMobileActiveTab(idx);
    setTimeout(() => {
      hoverCardRef.current = null;
    }, 1200);
  };

  return (
    <section
      ref={runwayRef}
      id="process-runway"
      className="relative w-full bg-[#F7F7F5] text-[#181F2F] select-none"
      style={{
        // 280vh runway enables prolonged, silky-smooth scroll progression matching video
        minHeight: isMobile ? '180vh' : '280vh',
      }}
    >
      {/* SVG Fine Grain Dither Texture Definition */}
      <svg className="hidden">
        <defs>
          <filter id="amethyst-dither-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.75"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
        </defs>
      </svg>

      {/* Pinned Viewport Container */}
      <div className="sticky top-0 h-screen h-[100dvh] w-full flex flex-col justify-between overflow-hidden bg-[#F7F7F5] z-20">
        
        {/* ===================================================================
            SWISS EDITORIAL HEADER (@DESIGN.ATUM STYLE):
            BRACKETED LABELS + EDITORIAL MANIFESTO + SQUIRCLE ACTION BUTTON
           =================================================================== */}
        <div className="w-full max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-14 pt-6 sm:pt-8 md:pt-10 pb-4 sm:pb-6 flex items-center justify-between z-30">
          
          {/* Left: [ LOCAL ] -> [ SOVEREIGN ] */}
          <div className="flex items-center gap-2 sm:gap-3 font-mono text-xs sm:text-sm font-semibold tracking-[0.18em] text-[#181F2F]">
            <span className="text-[#873FFF]">[</span>
            <span>LOCAL</span>
            <span className="text-neutral-400">→</span>
            <span>SOVEREIGN</span>
            <span className="text-[#873FFF]">]</span>
          </div>

          {/* Center: Amethyst Local-First Manifesto Heading */}
          <div className="text-center sm:text-left text-[#181F2F] text-xs sm:text-sm md:text-[14px] lg:text-[15px] leading-snug font-sans max-w-xs sm:max-w-md">
            From raw local context to{' '}
            <span className="font-serif italic font-normal text-sm sm:text-base md:text-lg text-[#873FFF]">
              sovereign
            </span>{' '}
            execution. We keep your system{' '}
            <span className="font-serif italic font-normal text-sm sm:text-base md:text-lg text-[#873FFF]">
              aligned
            </span>{' '}
            locally.
          </div>

          {/* Right: Architectural Squircle Action Button (Strict wayn-design-system 12px rounded-xl) */}
          <a
            href="#architecture"
            className="group relative inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 rounded-xl border border-black/15 bg-white hover:bg-[#181F2F] text-[#181F2F] hover:text-white transition-all duration-300 active:scale-[0.98] cursor-pointer shadow-2xs font-mono text-xs uppercase tracking-wider font-semibold"
          >
            <span>[ ARCHITECTURE ]</span>
            <span className="text-neutral-400 group-hover:text-white transition-colors">↓</span>
          </a>
        </div>

        {/* Mobile Tab Scrubber Selector (< 768px) */}
        {isMobile && (
          <div className="flex items-center justify-center gap-2 px-4 py-2 z-30">
            {PROCESS_STEPS.map((s, idx) => (
              <button
                key={s.step}
                onClick={() => handleCardClick(idx)}
                className={`px-3 py-1.5 rounded-xl font-mono text-xs transition-colors duration-200 cursor-pointer ${
                  mobileActiveTab === idx
                    ? 'bg-[#873FFF] text-white font-semibold shadow-xs'
                    : 'bg-neutral-200/70 text-[#181F2F] hover:bg-neutral-300'
                }`}
              >
                {s.step}
              </button>
            ))}
          </div>
        )}

        {/* ===================================================================
            FOUR EDITORIAL AMETHYST CARDS (@DESIGN.ATUM DIRECTION)
            STAIRCASE FRAME-BY-FRAME ELEVATION MATCHING VIDEO (00:01-00:06)
           =================================================================== */}
        <div className="flex-1 w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 pb-4 sm:pb-6 flex items-end gap-3 sm:gap-4 overflow-hidden relative">
          {PROCESS_STEPS.map((step, idx) => {
            const isHiddenMobile = isMobile && mobileActiveTab !== idx;

            return (
              <motion.div
                key={step.step}
                style={
                  !isMobile
                    ? {
                        height: cardHeights[idx],
                      }
                    : {
                        height: '100%',
                      }
                }
                whileHover={
                  !isMobile
                    ? {
                        y: -4,
                        transition: { duration: 0.2, ease: 'easeOut' },
                      }
                    : undefined
                }
                whileTap={{ scale: 0.985 }}
                onMouseEnter={() => {
                  hoverCardRef.current = idx;
                }}
                onMouseLeave={() => {
                  hoverCardRef.current = null;
                }}
                onClick={() => handleCardClick(idx)}
                className={`flex-1 min-h-[380px] max-h-[820px] text-white flex flex-col justify-between p-6 sm:p-7 lg:p-8 relative overflow-hidden select-none cursor-pointer rounded-[20px] sm:rounded-[24px] border border-white/20 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.35)] transition-shadow duration-300 will-change-transform ${
                  isHiddenMobile ? 'hidden md:flex' : 'flex'
                }`}
              >
                {/* 1. Base Gradient Layer */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={step.bgStyle}
                />

                {/* 2. Special Celestial Aura Portal (Card 02 Homage to AKTIVCONSALT) */}
                {step.isOrbPortal && (
                  <div
                    className="absolute inset-0 pointer-events-none opacity-90"
                    style={{
                      background:
                        'radial-gradient(circle 180px at 50% 50%, rgba(135, 63, 255, 0.95) 0%, rgba(117, 34, 184, 0.6) 42%, rgba(86, 28, 138, 0.25) 70%, transparent 85%)',
                      filter: 'blur(20px)',
                    }}
                  />
                )}

                {/* 3. Architectural Grid Lines (Card 03 Homage to [ 2026 ]) */}
                {step.hasGridLines && (
                  <div className="absolute inset-0 pointer-events-none opacity-20">
                    <div className="w-full h-full border-b border-white/20 border-dashed" style={{ height: '35%' }} />
                    <div className="w-full h-full border-b border-white/20 border-dashed" style={{ height: '70%' }} />
                  </div>
                )}

                {/* 4. Dithered Tactile Grain Filter Overlay */}
                <svg
                  className="absolute inset-0 w-full h-full opacity-[0.24] mix-blend-overlay pointer-events-none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    width="100%"
                    height="100%"
                    filter="url(#amethyst-dither-grain)"
                  />
                </svg>

                {/* 5. Apple Hairline Vignette & Inner Rim */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-white/10 pointer-events-none" />

                {/* ===========================================================
                    PART A: TOP BRACKETED BADGE (Unmasks at apex of rising card)
                   =========================================================== */}
                <motion.div
                  style={!isMobile ? { opacity: badgeOpacities[idx] } : { opacity: 1 }}
                  className="flex items-center justify-between w-full z-10"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs sm:text-sm font-semibold tracking-wider text-white/95">
                      {step.bracketTag}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-[2px] bg-[#c47cf9] animate-pulse" />
                  </div>
                  <span className="font-mono text-[9px] sm:text-[10px] text-white/70 uppercase tracking-widest bg-white/10 backdrop-blur-md px-2.5 py-0.5 rounded-md border border-white/15">
                    {step.statusBadge}
                  </span>
                </motion.div>

                {/* ===========================================================
                    PART B: MATHEMATICAL ROLLING POLYGON & CATENARY ROAD CANVAS
                    (Fades in as card gains height)
                   =========================================================== */}
                <motion.div
                  style={!isMobile ? { opacity: roadOpacities[idx] } : { opacity: 1 }}
                  className="relative w-full h-[260px] sm:h-[300px] lg:h-[320px] my-auto flex items-center justify-center overflow-hidden pointer-events-none z-10"
                >
                  <svg
                    viewBox={`0 0 ${CARD_WIDTH} 300`}
                    preserveAspectRatio="none"
                    className="w-full h-full overflow-hidden"
                  >
                    {/* Horizontal Dashed Centerline (Continuous across all cards) */}
                    <line
                      x1="0"
                      y1={Y_CENTER}
                      x2={CARD_WIDTH}
                      y2={Y_CENTER}
                      stroke="white"
                      strokeWidth="1.25"
                      strokeDasharray="5 5"
                      strokeOpacity="0.45"
                    />

                    {/* Inverted Catenary Arch Road Curve with Amethyst Glow */}
                    <path
                      d={ROAD_PATHS[idx]}
                      fill="none"
                      stroke="white"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      filter="drop-shadow(0 2px 8px rgba(196, 124, 249, 0.5))"
                    />

                    {/* Rolling Shape: Direct DOM updated path */}
                    <path
                      ref={(el) => {
                        pathRefs.current[idx] = el;
                      }}
                      d=""
                      fill="none"
                      stroke="white"
                      strokeWidth="1.85"
                      strokeLinejoin="round"
                      filter="drop-shadow(0 2px 10px rgba(255, 255, 255, 0.75))"
                    />

                    {/* White Center Dot: Direct DOM updated circle */}
                    <circle
                      ref={(el) => {
                        circleRefs.current[idx] = el;
                      }}
                      cx="0"
                      cy={Y_CENTER}
                      r="3.5"
                      fill="white"
                      visibility="hidden"
                    />
                  </svg>
                </motion.div>

                {/* ===========================================================
                    PART C: EDITORIAL TITLES & COPY (Anchored at card bottom)
                   =========================================================== */}
                <div className="flex flex-col z-10 pt-4">
                  {/* Title Lines: Montserrat Sans + Newsreader Serif Italic */}
                  <h3 className="flex flex-col tracking-[-0.025em]">
                    <span className="font-heading font-medium text-2xl sm:text-3xl lg:text-[34px] xl:text-[36px] leading-[1.05] text-white">
                      {step.titleLine1}
                    </span>
                    <span className={`font-serif italic font-normal text-2xl sm:text-3xl lg:text-[34px] xl:text-[36px] leading-[1.08] ${step.typeAccent}`}>
                      {step.titleLine2}
                    </span>
                  </h3>

                  {/* Body Paragraph */}
                  <p className="font-body text-xs sm:text-[13px] lg:text-sm text-white/85 font-normal leading-relaxed mt-3 sm:mt-4 max-w-sm">
                    {step.hasItalicSpan ? (
                      <>
                        We don't shape you to fit cloud silos. It's the{' '}
                        <span className="font-serif italic font-normal text-white">
                          AI runtime that bends
                        </span>{' '}
                        to your local hardware and habits.
                      </>
                    ) : (
                      step.description
                    )}
                  </p>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
