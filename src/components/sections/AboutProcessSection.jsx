'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import { motion, useScroll } from 'framer-motion';

/**
 * Mathematically Authentic Rolling Polygon on Catenary Road
 * Re-engineered exactly from Neutomni Process Section video:
 * 
 * - Step 01: Square (n=4) rolling on deep inverted catenaries
 * - Step 02: Octagon (n=8) rolling on shallower inverted catenaries
 * - Step 03: Hexadecagon (n=16) rolling on subtle ripples
 * - Step 04: Circle (n=∞) rolling on a flat horizontal road
 * - Invariant: Center of every regular polygon remains at horizontal centerline (y = y_center)
 * - Color Palette: Pure Crimson Red (#C71429), Crisp White (#FFFFFF)
 * - Typography: Montserrat (Display Heading), Newsreader (Editorial Serif Italic), JetBrains Mono
 */

const CARD_WIDTH = 400;
const CARD_GAP = 14;
const TOTAL_TRACK_WIDTH = 4 * CARD_WIDTH + 3 * CARD_GAP; // 1642px
const Y_CENTER = 150;
const IN_RADIUS = 52; // Inradius r of the rolling shapes
const ROAD_PEAK_Y = Y_CENTER + IN_RADIUS; // 202px

const PROCESS_STEPS = [
  {
    step: '01',
    titleLine1: 'Discovery',
    titleLine2: '& Strategy',
    description:
      "We map the angles before we smooth them out. Where you are, where you're going, what's standing in between.",
    nSides: 4,
  },
  {
    step: '02',
    titleLine1: 'Design',
    titleLine2: 'Iterations',
    description:
      'Brand, visual systems, web design — crafted into something credible and built to last. No templates.',
    nSides: 8,
  },
  {
    step: '03',
    titleLine1: 'Webflow',
    titleLine2: 'Build',
    description:
      "We build with the precision of designer and the speed of dev who've done it a hundred times.",
    nSides: 16,
  },
  {
    step: '04',
    titleLine1: 'Post-launch',
    titleLine2: 'Support',
    description:
      "We don't shape you to fit our process. It's the process that bends to make you comfortable to collaborate",
    hasItalicSpan: true,
    nSides: 64, // Circle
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

      // Scroll-derived target X
      const scrollVal = scrollYProgress.get();
      let targetX = minX + scrollVal * (maxX - minX);

      // Interactive hover scrub override
      if (hoverCardRef.current !== null) {
        const hoverTarget = hoverCardRef.current * (CARD_WIDTH + CARD_GAP) + CARD_WIDTH / 2;
        targetX = hoverTarget;
      } else {
        // Idle subtle oscillation physics when scroll is paused
        const idleWave = Math.sin(now * 0.0018) * 16;
        targetX += idleWave;
      }

      // Smooth lerp to target
      const dx = targetX - currentX;
      const step = dx * Math.min(dt * 10, 1);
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
      className="relative w-full bg-white text-[#181F2F] select-none"
      style={{
        // Generous 260vh runway enables prolonged, silky-smooth scroll exploration
        minHeight: isMobile ? '180vh' : '260vh',
      }}
    >
      {/* Pinned Viewport Container */}
      <div className="sticky top-0 h-screen h-[100dvh] w-full flex flex-col justify-between overflow-hidden bg-white z-20">
        
        {/* ===================================================================
            HEADER: A -> B + EDITORIAL ITALIC HEADING + BADGE BUTTON
           =================================================================== */}
        <div className="w-full max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-14 pt-6 sm:pt-8 md:pt-10 pb-4 sm:pb-6 flex items-center justify-between z-30">
          {/* Left: A -> B */}
          <div className="flex items-center gap-6 sm:gap-8 font-mono text-xs sm:text-sm md:text-[15px] font-semibold tracking-[0.25em] text-[#C71429]">
            <span>A</span>
            <span className="text-base sm:text-lg">→</span>
            <span>B</span>
          </div>

          {/* Center: "The road can get bumpy. We keep you rolling regardless." */}
          <div className="text-center sm:text-left text-[#C71429] text-xs sm:text-sm md:text-[15px] lg:text-base leading-snug font-sans max-w-xs sm:max-w-md">
            The road can get{' '}
            <span className="font-serif italic font-normal text-sm sm:text-base md:text-lg">
              bumpy
            </span>
            . We<br className="hidden sm:inline" /> keep you{' '}
            <span className="font-serif italic font-normal text-sm sm:text-base md:text-lg">
              rolling
            </span>{' '}
            regardless.
          </div>

          {/* Right: Oval Pill Button "Our Process" */}
          <a
            href="#process"
            className="group relative inline-flex items-center justify-center px-5 sm:px-7 py-2 sm:py-2.5 rounded-full border border-[#C71429] text-[#C71429] hover:bg-[#C71429] hover:text-white transition-all duration-300 active:scale-[0.98] cursor-pointer"
          >
            <span className="font-serif italic font-normal text-xs sm:text-sm md:text-[15px] tracking-wide">
              Our Process
            </span>
          </a>
        </div>

        {/* Mobile Tab Scrubber Selector (< 768px) */}
        {isMobile && (
          <div className="flex items-center justify-center gap-2 px-4 py-2 z-30">
            {PROCESS_STEPS.map((s, idx) => (
              <button
                key={s.step}
                onClick={() => handleCardClick(idx)}
                className={`px-3 py-1.5 rounded-md font-mono text-xs transition-colors duration-200 ${
                  mobileActiveTab === idx
                    ? 'bg-[#C71429] text-white font-semibold'
                    : 'bg-neutral-100 text-[#C71429] hover:bg-neutral-200'
                }`}
              >
                {s.step}
              </button>
            ))}
          </div>
        )}

        {/* ===================================================================
            FOUR CRIMSON CARDS GRID (100% IDENTICAL TO NEUTOMNI VIDEO)
           =================================================================== */}
        <div className="flex-1 w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 pb-4 sm:pb-6 flex items-stretch gap-3 sm:gap-4 overflow-hidden relative">
          {PROCESS_STEPS.map((step, idx) => {
            // On mobile, hide other cards or highlight active
            const isHiddenMobile = isMobile && mobileActiveTab !== idx;

            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.75,
                  delay: isMobile ? 0 : idx * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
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
                className={`flex-1 h-full min-h-[460px] max-h-[820px] bg-[#C71429] text-white flex flex-col justify-between p-6 sm:p-7 lg:p-8 relative overflow-hidden select-none cursor-pointer rounded-[20px] sm:rounded-[24px] border border-white/[0.08] shadow-md hover:shadow-2xl transition-shadow duration-300 ${
                  isHiddenMobile ? 'hidden md:flex' : 'flex'
                }`}
              >
                {/* Subtle velvety gradient depth */}
                <div className="absolute inset-0 bg-gradient-to-b from-white/[0.06] via-transparent to-black/[0.12] pointer-events-none" />

                {/* 1. Top Step Number Badge */}
                <div className="flex items-center justify-between w-full z-10">
                  <span className="font-mono text-xs sm:text-sm lg:text-[15px] font-semibold tracking-widest text-white/95">
                    {step.step}
                  </span>
                </div>

                {/* 2. Middle: Mathematical Rolling Polygon & Catenary Road Canvas */}
                <div className="relative w-full h-[300px] sm:h-[320px] lg:h-[340px] my-auto flex items-center justify-center overflow-hidden pointer-events-none">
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
                      strokeOpacity="0.55"
                    />

                    {/* Inverted Catenary Arch Road Curve */}
                    <path
                      d={ROAD_PATHS[idx]}
                      fill="none"
                      stroke="white"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* Rolling Shape: Direct DOM updated path */}
                    <path
                      ref={(el) => {
                        pathRefs.current[idx] = el;
                      }}
                      d=""
                      fill="none"
                      stroke="white"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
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
                </div>

                {/* 3. Bottom: Editorial Titles & Copy */}
                <div className="flex flex-col z-10 pt-4">
                  {/* Title Lines: Montserrat Sans + Newsreader Serif Italic */}
                  <h3 className="flex flex-col tracking-[-0.025em]">
                    <span className="font-heading font-medium text-2xl sm:text-3xl lg:text-[34px] xl:text-[36px] leading-[1.05] text-white">
                      {step.titleLine1}
                    </span>
                    <span className="font-serif italic font-normal text-2xl sm:text-3xl lg:text-[34px] xl:text-[36px] leading-[1.08] text-white">
                      {step.titleLine2}
                    </span>
                  </h3>

                  {/* Body Paragraph */}
                  <p className="font-body text-xs sm:text-[13px] lg:text-sm text-white/90 font-normal leading-relaxed mt-3 sm:mt-4 max-w-sm">
                    {step.hasItalicSpan ? (
                      <>
                        We don't shape you to fit our process. It's the{' '}
                        <span className="font-serif italic font-normal text-white">
                          process that bends
                        </span>{' '}
                        to make you comfortable to collaborate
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
