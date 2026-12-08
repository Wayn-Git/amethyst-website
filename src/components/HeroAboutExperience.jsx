import { useState, useEffect, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValue,
  useMotionValueEvent,
  animate,
} from 'motion/react';
import { ArrowRight } from 'lucide-react';
import LightbeamBackground from './LightbeamBackground';
import HifiAboutSection from './sections/about/HifiAboutSection';
import BridgingTransition from './transitions/BridgingTransition';
import PixelMatrixTransition from './transitions/PixelMatrixTransition';

function GitHubIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

const EASE_SMOOTH_OUT = [0.22, 1, 0.36, 1];
const EASE_BLOOM = [0.85, 0, 0.15, 1];

export default function HeroAboutExperience({
  onExploreClick,
  onBootComplete,
  hasBooted = false,
}) {
  const heroRunwayRef = useRef(null);
  const viewportRef = useRef(null);

  const urlParam =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search).get('state')
      : null;
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isDirectOpen =
    urlParam === 'open' || urlParam === '3' || hasBooted || prefersReducedMotion;
  const isDirectPill = !isDirectOpen && (urlParam === 'pill' || urlParam === '1');

  const [isOpenState, setIsOpenState] = useState(isDirectOpen);
  const [showContent, setShowContent] = useState(isDirectOpen);
  const [viewportSize, setViewportSize] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1440,
    h: typeof window !== 'undefined' ? window.innerHeight : 900,
  }));

  const bloomProgress = useMotionValue(isDirectOpen ? 1 : 0);
  const apertureOpacity = useMotionValue(isDirectOpen || isDirectPill ? 1 : 0);

  const onBootCompleteRef = useRef(onBootComplete);
  useEffect(() => {
    onBootCompleteRef.current = onBootComplete;
  }, [onBootComplete]);

  // Measure sticky viewport accurately so clip-path uses pure numeric pixels (zero calc stutter)
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const updateSize = () => {
      const w = el.clientWidth || window.innerWidth;
      const h = el.clientHeight || window.innerHeight;
      setViewportSize((prev) => (prev.w === w && prev.h === h ? prev : { w, h }));
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    window.addEventListener('resize', updateSize);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateSize);
    };
  }, []);

  // Single continuous opening sequence (zero mid-flight clipPath handoff, zero shadow lag)
  useEffect(() => {
    if (isDirectOpen) {
      bloomProgress.set(1);
      apertureOpacity.set(1);
      setIsOpenState(true);
      setShowContent(true);
      onBootCompleteRef.current?.();
      return;
    }
    if (isDirectPill) {
      bloomProgress.set(0);
      apertureOpacity.set(1);
      return;
    }

    let cancelled = false;
    let bloomControls = null;
    let opacityControls = null;
    let contentTimer = null;

    // Phase 0 -> Phase 1: Clean canvas holds briefly, seed capsule fades in smoothly
    const pillTimer = setTimeout(() => {
      if (cancelled) return;
      opacityControls = animate(apertureOpacity, 1, {
        duration: 0.38,
        ease: EASE_SMOOTH_OUT,
      });
    }, 260);

    // Phase 1 -> Phase 2: One uninterrupted exponential bloom from seed capsule to docked frame
    const openTimer = setTimeout(() => {
      if (cancelled) return;
      setIsOpenState(true);

      // Reveal hero typography just as the bloom settles into the frame
      contentTimer = setTimeout(() => {
        if (!cancelled) setShowContent(true);
      }, 920);

      bloomControls = animate(bloomProgress, 1, {
        duration: 1.35,
        ease: EASE_BLOOM,
        onComplete: () => {
          if (!cancelled) {
            onBootCompleteRef.current?.();
          }
        },
      });
    }, 760);

    return () => {
      cancelled = true;
      clearTimeout(pillTimer);
      clearTimeout(openTimer);
      clearTimeout(contentTimer);
      opacityControls?.stop();
      bloomControls?.stop();
    };
  }, [isDirectOpen, isDirectPill, bloomProgress, apertureOpacity]);

  // =========================================================================
  // HARDWARE-ACCELERATED MOTION SCROLL RUNWAY
  // Synchronized directly with Lenis smooth scroll
  // =========================================================================
  const { scrollYProgress } = useScroll({
    target: heroRunwayRef,
    offset: ['start start', 'end end'],
  });

  // Fast-track opening seamlessly if user scrolls before boot completes
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (latest > 0.01 && bloomProgress.get() < 1) {
      bloomProgress.stop();
      apertureOpacity.set(1);
      bloomProgress.set(1);
      setIsOpenState(true);
      setShowContent(true);
      onBootCompleteRef.current?.();
    }
  });

  // =========================================================================
  // UNIFIED GPU CLIP-PATH (Opening Bloom + Scroll Fullscreen Merge)
  // The inner WebGL canvas NEVER resizes or reflows, eliminating 100% of flicker
  // =========================================================================
  const isDesktop = viewportSize.w >= 1024;
  const baseInset = isDesktop ? 12 : 8;

  const unifiedClipPath = useTransform(
    [bloomProgress, scrollYProgress],
    ([bloom, scroll]) => {
      const vw = viewportSize.w;
      const vh = viewportSize.h;
      const seedX = Math.max(0, (vw - 190) / 2);
      const seedY = Math.max(0, (vh - 88) / 2);

      if (bloom < 0.999) {
        const insetX = seedX + (baseInset - seedX) * bloom;
        const insetY = seedY + (baseInset - seedY) * bloom;
        const r = 200 + (20 - 200) * Math.pow(bloom, 0.72);
        return `inset(${insetY.toFixed(2)}px ${insetX.toFixed(2)}px ${insetY.toFixed(2)}px ${insetX.toFixed(2)}px round ${r.toFixed(2)}px)`;
      }

      // Smooth scroll-driven fullscreen merge (0.00 -> 0.36) with optical corner rounding
      const t = Math.min(1, Math.max(0, scroll / 0.36));
      const easeInOut =
        t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const inset = baseInset * (1 - easeInOut);
      // Keep lush rounded corners during most of the merge, softening cleanly to 0px at full bleed
      const radius = 20 * (1 - Math.pow(t, 1.85));

      return `inset(${inset.toFixed(2)}px ${inset.toFixed(2)}px ${inset.toFixed(2)}px ${inset.toFixed(2)}px round ${radius.toFixed(2)}px)`;
    }
  );

  const cardBorderOpacity = useTransform(scrollYProgress, [0.0, 0.08], [1, 0]);

  // Stage 1: Headline Clean Cinematic Lift & Dissolution
  const headlineOpacity = useTransform(scrollYProgress, [0.12, 0.38], [1, 0]);
  const headlineY = useTransform(scrollYProgress, [0.12, 0.40], ['0px', '-32px']);
  const headlineScale = useTransform(scrollYProgress, [0.12, 0.40], [1, 0.98]);

  // Stage 2: Hero Bottom Bar (Subtext & Dual Action Buttons) Clean Cinematic Sink
  const heroBottomOpacity = useTransform(scrollYProgress, [0.08, 0.32], [1, 0]);
  const heroBottomY = useTransform(scrollYProgress, [0.08, 0.35], ['0px', '22px']);
  const heroBottomScale = useTransform(scrollYProgress, [0.08, 0.35], [1, 0.96]);

  return (
    <div className="relative w-full bg-canvas">
      {/* ===================================================================
          HERO STAGE RUNWAY
         =================================================================== */}
      <section
        id="hero-runway"
        ref={heroRunwayRef}
        className="relative w-full h-[145dvh] sm:h-[160dvh]"
      >
        {/* Sticky Pinned Hero Viewport */}
        <div
          ref={viewportRef}
          className="sticky top-0 h-[100dvh] w-full overflow-hidden select-none z-10 bg-canvas flex items-center justify-center"
        >
          {/* Fixed-size Fullscreen Stage clipped via single GPU clip-path (Zero layout reflow, Zero shadow, Zero flicker) */}
          <motion.div
            style={{
              clipPath: unifiedClipPath,
              opacity: apertureOpacity,
              willChange: 'clip-path, opacity',
            }}
            className="absolute inset-0 w-full h-full overflow-hidden bg-obsidian [isolation:isolate] transform-gpu"
          >
            {/* Subtle Inner Frame Bezel (fades away before edge merge) */}
            <motion.div
              style={{ opacity: cardBorderOpacity }}
              aria-hidden="true"
              className={`absolute inset-2 lg:inset-3 pointer-events-none rounded-card border border-white/10 z-30 transition-opacity duration-300 ${
                isOpenState ? 'opacity-100' : 'opacity-0'
              }`}
            />

            {/* Native WebGL Lightbeam Gradient (Scroll-reactive, Zero Iframe Flicker) */}
            <div className="absolute inset-0 w-full h-full pointer-events-none">
              <LightbeamBackground
                scrollProgress={scrollYProgress}
                className="w-full h-full"
              />
            </div>

            {/* Hero Editorial Content & Kinetic Dissolution Typography */}
            <AnimatePresence>
              {showContent && isOpenState && (
                <motion.div
                  initial={isDirectOpen ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.65, ease: EASE_SMOOTH_OUT }}
                  className="absolute inset-0 z-20 w-full h-full p-6 sm:p-10 md:p-14 lg:p-16 flex flex-col justify-between pointer-events-none"
                >
                  {/* Main Editorial Headline */}
                  <motion.div
                    style={{
                      opacity: headlineOpacity,
                      y: headlineY,
                      scale: headlineScale,
                    }}
                    className="my-auto text-center mx-auto will-change-transform max-w-5xl pt-4 sm:pt-8"
                  >
                    <h1 className="font-heading font-normal text-4xl sm:text-6xl md:text-7xl lg:text-display-hero leading-[1.04] tracking-[-0.035em] text-white [text-wrap:balance] flex flex-col items-center">
                      <motion.span
                        initial={isDirectOpen ? false : { y: 18, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.7, delay: 0.08, ease: EASE_SMOOTH_OUT }}
                        className="inline-block"
                      >
                        One mind for your
                      </motion.span>
                      <motion.span
                        initial={isDirectOpen ? false : { y: 18, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.7, delay: 0.16, ease: EASE_SMOOTH_OUT }}
                        className="font-normal opacity-90 inline-block mt-0.5 sm:mt-1.5"
                      >
                        digital life.
                      </motion.span>
                    </h1>
                  </motion.div>

                  {/* Bottom Row in Hero: Subtext on Left + Dual Action Buttons on Right */}
                  <motion.div
                    style={{
                      opacity: heroBottomOpacity,
                      y: heroBottomY,
                      scale: heroBottomScale,
                    }}
                    className="w-full flex flex-col md:flex-row items-start md:items-end justify-between gap-4 sm:gap-6 pt-2 pointer-events-auto will-change-transform"
                  >
                    {/* Left: Editorial Subtext */}
                    <div className="max-w-xl">
                      <p className="font-body text-white/90 text-sm sm:text-base leading-relaxed tracking-normal font-normal">
                        Multimodal intelligence datasets and AI-driven local runtime for personal operating systems.
                      </p>
                    </div>

                    {/* Right: Unified 12px Squircle Interactive Buttons */}
                    <div className="self-start md:self-auto flex items-center gap-3">
                      <button
                        type="button"
                        onClick={onExploreClick}
                        className="h-11 px-6 rounded-xl bg-brand text-white font-mono text-xs uppercase tracking-wider font-medium flex items-center gap-2.5 hover:bg-brand-hover active:scale-[0.97] transition-[background-color,transform] duration-200 cursor-pointer whitespace-nowrap"
                      >
                        <span>Discover Amethyst</span>
                        <ArrowRight className="w-4 h-4 text-white" aria-hidden="true" />
                      </button>

                      <a
                        href="https://github.com/Wayn-Git/Amethyst"
                        target="_blank"
                        rel="noreferrer"
                        className="h-11 px-5 rounded-xl bg-surface text-white font-mono text-xs uppercase tracking-wider font-medium flex items-center gap-2 hover:bg-surface-hover active:scale-[0.97] border border-white/10 transition-[background-color,transform] duration-200 cursor-pointer whitespace-nowrap"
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
        </div>
      </section>

      {/* ===================================================================
          KINETIC BRIDGING TRANSITION
         =================================================================== */}
      <BridgingTransition />

      {/* ===================================================================
          HIFI KINETIC ABOUT EXPERIENCE
         =================================================================== */}
      <div
        id="about"
        className="relative z-20 w-full bg-black"
      >
        <HifiAboutSection />
        <PixelMatrixTransition />
      </div>
    </div>
  );
}
