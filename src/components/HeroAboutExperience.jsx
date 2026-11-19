import { useState, useEffect, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArrowRight } from 'lucide-react';
import LightbeamBackground from './LightbeamBackground';
import HifiAboutSection from './sections/about/HifiAboutSection';
import BridgingTransition from './transitions/BridgingTransition';
import PixelMatrixTransition from './transitions/PixelMatrixTransition';

function GitHubIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

// Easing tokens from Emil Kowalski design system
const EASE_SMOOTH_OUT = [0.22, 1, 0.36, 1];

export default function HeroAboutExperience({
  onExploreClick,
  onBootComplete,
  hasBooted = false,
}) {
  const heroRunwayRef = useRef(null);

  // 1. Initial Hero Boot / Opening Animation States
  const urlParam =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search).get('state')
      : null;
  const isDirectOpen = urlParam === 'open' || urlParam === '3' || hasBooted;
  const isDirectPill = urlParam === 'pill' || urlParam === '1';

  const initialPhase = isDirectOpen ? 'open' : isDirectPill ? 'pill' : 'blank';
  const [phase, setPhase] = useState(initialPhase);
  const [showContent, setShowContent] = useState(isDirectOpen);
  const [replayKey] = useState(0);

  const onBootCompleteRef = useRef(onBootComplete);
  useEffect(() => {
    onBootCompleteRef.current = onBootComplete;
  }, [onBootComplete]);


  // 2. Streamlined Hero boot-up sequence on initial mount
  useEffect(() => {
    if (isDirectOpen) {
      onBootCompleteRef.current?.();
      return;
    }
    if (isDirectPill) return;

    // Phase 0 -> Phase 1: Clean canvas to centered seed capsule (300ms)
    const pillTimer = setTimeout(() => {
      setPhase('pill');
    }, 300);

    // Phase 1 -> Phase 2: Fluid clip-path blooming begins outward (800ms)
    const openTimer = setTimeout(() => {
      setPhase('open');
    }, 800);

    // Phase 2 -> Phase 3: Card settles into docked squircle corners, text unmasks (1850ms)
    const contentTimer = setTimeout(() => {
      setShowContent(true);
    }, 1850);

    // Phase 3 -> Phase 4: Notify parent so Navbar and Contents navigation appear seamlessly (2150ms)
    const bootTimer = setTimeout(() => {
      onBootCompleteRef.current?.();
    }, 2150);

    return () => {
      clearTimeout(pillTimer);
      clearTimeout(openTimer);
      clearTimeout(contentTimer);
      clearTimeout(bootTimer);
    };
  }, [replayKey, isDirectOpen, isDirectPill]);

  // =========================================================================
  // HARDWARE-ACCELERATED MOTION SCROLL RUNWAY
  // =========================================================================
  // HARDWARE-ACCELERATED MOTION SCROLL RUNWAY
  // Synchronized directly with Lenis smooth scroll for tight, instantaneous response
  // =========================================================================
  const { scrollYProgress } = useScroll({
    target: heroRunwayRef,
    offset: ['start start', 'end end'],
  });

  // =========================================================================
  // 120 FPS GPU-ACCELERATED KINETIC SCROLL EXIT (Zero Layout Reflow, Pure Transforms)
  // =========================================================================

  // Stage 1: Headline 3D Perspective Lift & Smooth Dissolution
  const headlineOpacity = useTransform(scrollYProgress, [0.02, 0.20], [1, 0]);
  const headlineY = useTransform(scrollYProgress, [0.02, 0.22], ['0px', '-55px']);
  const headlineScale = useTransform(scrollYProgress, [0.02, 0.22], [1, 1.05]);
  const headlineRotateX = useTransform(scrollYProgress, [0.02, 0.22], [0, 8]);
  const headlineFilter = useTransform(scrollYProgress, [0.02, 0.20], ['blur(0px)', 'blur(8px)']);
  const headlineLetterSpacing = useTransform(scrollYProgress, [0.02, 0.22], ['-0.035em', '0.01em']);

  // Stage 2: Hero Bottom Bar (Subtext & Concentric Dual Action Buttons) Kinetic Sink
  const heroBottomOpacity = useTransform(scrollYProgress, [0, 0.16], [1, 0]);
  const heroBottomY = useTransform(scrollYProgress, [0, 0.16], ['0px', '24px']);
  const heroBottomScale = useTransform(scrollYProgress, [0, 0.16], [1, 0.95]);
  const heroBottomFilter = useTransform(scrollYProgress, [0.02, 0.16], ['blur(0px)', 'blur(6px)']);

  // Stage 3: KINETIC 4-CORNER FRACTURE ANIMATION
  // Instead of fading to an ugly black box, the background splits into 4 corner brackets
  // that glide smoothly into the corners of the viewport, opening up the clean off-white canvas
  const fractureProgress = useTransform(scrollYProgress, [0.18, 0.78], [0, 1]);

  // Translation towards the 4 screen corners:
  const tlX = useTransform(fractureProgress, [0, 1], ['0px', '-26px']);
  const tlY = useTransform(fractureProgress, [0, 1], ['0px', '-26px']);

  const trX = useTransform(fractureProgress, [0, 1], ['0px', '26px']);
  const trY = useTransform(fractureProgress, [0, 1], ['0px', '-26px']);

  const blX = useTransform(fractureProgress, [0, 1], ['0px', '-26px']);
  const blY = useTransform(fractureProgress, [0, 1], ['0px', '26px']);

  const brX = useTransform(fractureProgress, [0, 1], ['0px', '26px']);
  const brY = useTransform(fractureProgress, [0, 1], ['0px', '26px']);

  // Inner separating border radius (concentric curve rounding to 20px squircle as shards separate)
  const innerSepRadius = useTransform(fractureProgress, [0.05, 0.90], ['0px', '20px']);
  const cornerShardScale = useTransform(fractureProgress, [0, 1], [1, 0.92]);
  const centerApertureOpacity = useTransform(fractureProgress, [0.12, 0.65], [0, 1]);
  const cornerGlowOpacity = useTransform(fractureProgress, [0.20, 0.75], [0, 0.85]);

  // Overall hero stage exit: docks at 4 corners and gently dissolves into "Today"
  const heroStageOpacity = useTransform(scrollYProgress, [0.82, 0.98], [1, 0]);

  return (
    <div className="relative w-full bg-canvas">
      {/* ===================================================================
          HERO STAGE RUNWAY
          Comfortable 175vh-190vh runway ensures generous, smooth motion
         =================================================================== */}
      <section
        id="hero-runway"
        ref={heroRunwayRef}
        className="relative w-full h-[175vh] sm:h-[190vh]"
      >
        {/* Sticky Pinned Hero Viewport with Responsive 100dvh on mobile */}
        <div
          className="sticky top-0 h-screen h-[100dvh] w-full overflow-hidden select-none z-10 bg-canvas flex items-center justify-center"
        >
          {/* Card Outer Stage Frame: Concentric Inset (12px desktop / 8px mobile) */}
          <motion.div
            style={{
              opacity: heroStageOpacity,
            }}
            className={`absolute inset-2 sm:inset-2.5 md:inset-3 overflow-hidden pointer-events-none will-change-transform [isolation:isolate] transition-shadow duration-1000 ${
              phase === 'open' ? 'shadow-[0_25px_80px_-15px_rgba(0,0,0,0.5)]' : 'shadow-none'
            }`}
          >
            {/* Animated Visual Canvas with hardware-accelerated aperture opening */}
            <motion.div
              key={replayKey}
              style={{
                willChange: 'transform, clip-path',
              }}
              initial={
                isDirectOpen
                  ? false
                  : {
                      clipPath:
                        'inset(calc(50% - 44px) calc(50% - 95px) calc(50% - 44px) calc(50% - 95px) round 200px)',
                      opacity: 0,
                    }
              }
              animate={
                phase === 'blank'
                  ? {
                      clipPath:
                        'inset(calc(50% - 44px) calc(50% - 95px) calc(50% - 44px) calc(50% - 95px) round 200px)',
                      opacity: 0,
                    }
                  : phase === 'pill'
                    ? {
                        clipPath:
                          'inset(calc(50% - 44px) calc(50% - 95px) calc(50% - 44px) calc(50% - 95px) round 200px)',
                        opacity: 1,
                      }
                    : {
                        clipPath:
                          'inset(calc(0% - 0px) calc(0% - 0px) calc(0% - 0px) calc(0% - 0px) round 20px)',
                        opacity: 1,
                      }
              }
              transition={
                isDirectOpen
                  ? { duration: 0 }
                  : phase === 'pill'
                    ? {
                        opacity: { duration: 0.35, ease: 'easeOut' },
                      }
                    : phase === 'open'
                      ? {
                          clipPath: { duration: 1.4, ease: [0.76, 0, 0.24, 1] },
                        }
                      : { duration: 0 }
              }
              className="relative w-full h-full overflow-hidden rounded-card bg-obsidian [isolation:isolate] pointer-events-auto will-change-transform"
            >
              {/* Outer Card Bezel Border (Concentric 20px docked radius) */}
              <div
                className={`absolute inset-0 pointer-events-none rounded-card border border-white/10 z-30 transition-opacity duration-700 ${
                  phase === 'open' ? 'opacity-100' : 'opacity-0'
                }`}
              />

              {/* BASE / RESTING LIGHTBEAM BACKGROUND (Active during opening and reading) */}
              <div className="absolute inset-0 will-change-transform origin-center overflow-hidden pointer-events-none rounded-[inherit]">
                <LightbeamBackground className="w-full h-full rounded-[inherit]" />
              </div>

              {/* =============================================================
                  KINETIC CORNER FRACTURE SHARDS
                  4 Quadrants separate toward screen corners as user scrolls,
                  revealing the clean off-white canvas through the center
                 ============================================================= */}
              <motion.div
                style={{ opacity: centerApertureOpacity }}
                className="absolute inset-0 pointer-events-none overflow-hidden z-10"
              >
                {/* Central Canvas Unmasking Aperture (Reveals clean #F7F7F5 canvas smoothly) */}
                <div className="absolute inset-0 bg-canvas" />

                {/* Top-Left Corner Shard */}
                <motion.div
                  style={{
                    x: tlX,
                    y: tlY,
                    scale: cornerShardScale,
                    borderBottomRightRadius: innerSepRadius,
                  }}
                  className="absolute top-0 left-0 w-[52%] h-[52%] overflow-hidden rounded-tl-card border-t border-l border-brand/30 shadow-[0_0_20px_rgba(135,63,255,0.2)] bg-obsidian will-change-transform"
                >
                  <LightbeamBackground className="w-[200%] h-[200%]" />
                  <motion.div
                    style={{ opacity: cornerGlowOpacity }}
                    className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(135,63,255,0.4),transparent_70%)]"
                  />
                </motion.div>

                {/* Top-Right Corner Shard */}
                <motion.div
                  style={{
                    x: trX,
                    y: trY,
                    scale: cornerShardScale,
                    borderBottomLeftRadius: innerSepRadius,
                  }}
                  className="absolute top-0 right-0 w-[52%] h-[52%] overflow-hidden rounded-tr-card border-t border-r border-brand/30 shadow-[0_0_20px_rgba(135,63,255,0.2)] bg-obsidian will-change-transform"
                >
                  <div className="absolute -left-full top-0 w-[200%] h-[200%]">
                    <LightbeamBackground className="w-full h-full" />
                  </div>
                  <motion.div
                    style={{ opacity: cornerGlowOpacity }}
                    className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(135,63,255,0.4),transparent_70%)]"
                  />
                </motion.div>

                {/* Bottom-Left Corner Shard */}
                <motion.div
                  style={{
                    x: blX,
                    y: blY,
                    scale: cornerShardScale,
                    borderTopRightRadius: innerSepRadius,
                  }}
                  className="absolute bottom-0 left-0 w-[52%] h-[52%] overflow-hidden rounded-bl-card border-b border-l border-brand/30 shadow-[0_0_20px_rgba(135,63,255,0.2)] bg-obsidian will-change-transform"
                >
                  <div className="absolute left-0 -top-full w-[200%] h-[200%]">
                    <LightbeamBackground className="w-full h-full" />
                  </div>
                  <motion.div
                    style={{ opacity: cornerGlowOpacity }}
                    className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(135,63,255,0.4),transparent_70%)]"
                  />
                </motion.div>

                {/* Bottom-Right Corner Shard */}
                <motion.div
                  style={{
                    x: brX,
                    y: brY,
                    scale: cornerShardScale,
                    borderTopLeftRadius: innerSepRadius,
                  }}
                  className="absolute bottom-0 right-0 w-[52%] h-[52%] overflow-hidden rounded-br-card border-b border-r border-brand/30 shadow-[0_0_20px_rgba(135,63,255,0.2)] bg-obsidian will-change-transform"
                >
                  <div className="absolute -left-full -top-full w-[200%] h-[200%]">
                    <LightbeamBackground className="w-full h-full" />
                  </div>
                  <motion.div
                    style={{ opacity: cornerGlowOpacity }}
                    className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(135,63,255,0.4),transparent_70%)]"
                  />
                </motion.div>
              </motion.div>

              {/* Hero Editorial Content & Kinetic Dissolution Typography */}
              <AnimatePresence>
                {showContent && phase === 'open' && (
                  <motion.div
                    initial={isDirectOpen ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.65, ease: EASE_SMOOTH_OUT }}
                    className="absolute inset-0 z-20 w-full h-full p-6 sm:p-8 md:p-12 lg:p-16 flex flex-col justify-between pointer-events-none [perspective:1200px]"
                  >
                    {/* Main Editorial Headline (3D Perspective Lift & Smooth Dissolution) */}
                    <motion.div
                      style={{
                        opacity: headlineOpacity,
                        y: headlineY,
                        scale: headlineScale,
                        rotateX: headlineRotateX,
                        filter: headlineFilter,
                        transformStyle: 'preserve-3d',
                      }}
                      className="my-auto text-center mx-auto will-change-transform max-w-5xl pt-4 sm:pt-8"
                    >
                      <motion.h1
                        style={{ letterSpacing: headlineLetterSpacing }}
                        className="font-heading font-normal text-4xl sm:text-6xl md:text-7xl lg:text-display-hero leading-[1.04] text-white drop-shadow-md [text-wrap:balance] flex flex-col items-center"
                      >
                        <motion.span
                          initial={isDirectOpen ? false : { y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                          className="inline-block"
                        >
                          One mind for your
                        </motion.span>
                        <motion.span
                          initial={isDirectOpen ? false : { y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                          className="font-normal opacity-90 inline-block mt-0.5 sm:mt-1.5"
                        >
                          digital life.
                        </motion.span>
                      </motion.h1>
                    </motion.div>

                    {/* Bottom Row in Hero: Subtext on Left + Concentric 12px Squircle Buttons on Right */}
                    <motion.div
                      style={{
                        opacity: heroBottomOpacity,
                        y: heroBottomY,
                        scale: heroBottomScale,
                        filter: heroBottomFilter,
                      }}
                      className="w-full flex flex-col md:flex-row items-start md:items-end justify-between gap-4 sm:gap-6 pt-2 pointer-events-auto will-change-transform"
                    >
                      {/* Left: Editorial Subtext */}
                      <div className="max-w-xl">
                        <p className="font-body text-white/90 text-sm sm:text-base leading-relaxed tracking-normal font-normal drop-shadow">
                          Multimodal intelligence datasets and AI-driven local runtime for personal operating systems.
                        </p>
                      </div>

                      {/* Right: Concentric 12px Squircle Interactive Buttons (Outer 20px - Padding 8px = 12px) */}
                      <div className="self-start md:self-auto flex items-center gap-3">
                        <button
                          type="button"
                          onClick={onExploreClick}
                          className="h-11 px-6 rounded-xl bg-brand text-white font-mono text-xs uppercase tracking-wider font-medium flex items-center gap-2.5 shadow-[0_10px_24px_rgba(135,63,255,0.35)] hover:bg-brand-hover active:scale-[0.97] transition-all duration-200 cursor-pointer"
                        >
                          <span>Discover Amethyst</span>
                          <ArrowRight className="w-4 h-4 text-white" />
                        </button>

                        <a
                          href="https://github.com/Wayn-Git/Amethyst"
                          target="_blank"
                          rel="noreferrer"
                          className="h-11 px-5 rounded-xl bg-surface text-white font-mono text-xs uppercase tracking-wider font-medium flex items-center gap-2 hover:bg-surface-hover active:scale-[0.97] border border-white/10 transition-all duration-200 cursor-pointer"
                        >
                          <GitHubIcon className="w-4 h-4 text-white" />
                          <span>GitHub</span>
                        </a>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ===================================================================
          KINETIC BRIDGING TRANSITION (Guillaume Zhu Inspired)
          Smoothly bridges the Hero canvas into the dark About experience:
          "Today" -> "We bridge" -> "the two." (dual pills -> full bloom)
         =================================================================== */}
      <BridgingTransition />

      {/* ===================================================================
          HIFI KINETIC ABOUT EXPERIENCE
          Flows seamlessly from the textured dark gradient into deep obsidian,
          then bridges smoothly into Product Story.
         =================================================================== */}
      <div
        id="about"
        className="relative z-20 w-full bg-black"
      >
        {/* HIFI-Style Kinetic About Section */}
        <HifiAboutSection />

        {/* Transform9-Style Kinetic Pixel Matrix Transition into Features */}
        <PixelMatrixTransition />
      </div>
    </div>
  );
}
