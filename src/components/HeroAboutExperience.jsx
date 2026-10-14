import { useState, useEffect, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
} from 'motion/react';
import SkyGradient from './SkyGradient';
import AtmosphericHorizon from './transitions/AtmosphericHorizon';
import AboutIntroSection from './sections/AboutIntroSection';
import OrganicButton from './ui/OrganicButton';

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
  const [replayKey, setReplayKey] = useState(0);

  const onBootCompleteRef = useRef(onBootComplete);
  useEffect(() => {
    onBootCompleteRef.current = onBootComplete;
  }, [onBootComplete]);

  // Responsive desktop detection
  const [isDesktop, setIsDesktop] = useState(() => {
    if (typeof window !== 'undefined') return window.innerWidth >= 1024;
    return true;
  });

  useEffect(() => {
    const checkDesktop = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    checkDesktop();
    window.addEventListener('resize', checkDesktop);
    return () => window.removeEventListener('resize', checkDesktop);
  }, []);

  // 2. Phased Hero boot-up sequence on initial mount
  useEffect(() => {
    if (isDirectOpen) {
      onBootCompleteRef.current?.();
      return;
    }
    if (isDirectPill) return;

    // Phase 0 -> Phase 1: Blank off-white canvas to centered seed capsule (300ms)
    const pillTimer = setTimeout(() => {
      setPhase('pill');
    }, 300);

    // Phase 1 -> Phase 2: Poised breath, then fluid clip-path blooming begins outward (850ms)
    const openTimer = setTimeout(() => {
      setPhase('open');
    }, 850);

    // Phase 2 -> Phase 3: Card expansion completes across 2.0s (850ms + 2000ms = 2850ms)
    // and settles into docked squircle corners. Now trigger the headline text unmasking:
    const contentTimer = setTimeout(() => {
      setShowContent(true);
    }, 2850);

    // Phase 3 -> Phase 4: Only after the card has docked and the headline text reveal animation
    // has gracefully unmasked (duration 1.0s - 1.2s), notify parent so the Navbar and Contents appear.
    const bootTimer = setTimeout(() => {
      onBootCompleteRef.current?.();
    }, 3900);

    return () => {
      clearTimeout(pillTimer);
      clearTimeout(openTimer);
      clearTimeout(contentTimer);
      clearTimeout(bootTimer);
    };
  }, [replayKey, isDirectOpen, isDirectPill]);

  // =========================================================================
  // HARDWARE-ACCELERATED MOTION SCROLL RUNWAY (motion.dev + Spring Physics)
  // Target hero runway to drive kinetic dissolution as about section overlaps
  // =========================================================================
  const { scrollYProgress } = useScroll({
    target: heroRunwayRef,
    offset: ['start start', 'end end'],
  });

  // Butter-smooth spring damping physics across 60/120Hz refresh rates
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 20,
    mass: 0.15,
    restDelta: 0.0001,
  });

  // Stage 1: Hero Subtext & CTA Fade Out rapidly as scroll begins (0.0 -> 0.18)
  const heroBottomOpacity = useTransform(smoothProgress, [0, 0.18], [1, 0]);
  const heroBottomY = useTransform(smoothProgress, [0, 0.18], ['0px', '28px']);

  // Stage 2: Hero Headline Kinetic 3D Dissolution (0.06 -> 0.52)
  // Line 1 drifts upper-left with expanding tracking and GPU blur
  const line1X = useTransform(smoothProgress, [0.06, 0.52], ['0px', '-90px']);
  const line1Y = useTransform(smoothProgress, [0.06, 0.52], ['0px', '-110px']);
  const line1Spacing = useTransform(smoothProgress, [0.06, 0.52], ['-0.035em', '0.16em']);
  const line1Blur = useTransform(smoothProgress, [0.06, 0.52], ['blur(0px)', 'blur(24px)']);
  const line1Opacity = useTransform(smoothProgress, [0.06, 0.48], [1, 0]);

  // Line 2 drifts lower-right with expanding tracking and GPU blur
  const line2X = useTransform(smoothProgress, [0.06, 0.52], ['0px', '90px']);
  const line2Y = useTransform(smoothProgress, [0.06, 0.52], ['0px', '-70px']);
  const line2Spacing = useTransform(smoothProgress, [0.06, 0.52], ['-0.035em', '0.18em']);
  const line2Blur = useTransform(smoothProgress, [0.06, 0.52], ['blur(0px)', 'blur(24px)']);
  const line2Opacity = useTransform(smoothProgress, [0.06, 0.48], [1, 0]);

  // Stage 3: Stage Cosmos Background Dim and 3D falloff
  const stageBgOpacity = useTransform(smoothProgress, [0.12, 0.65], [1, 0.15]);
  const stageScale = useTransform(smoothProgress, [0.12, 0.65], [1, 0.96]);

  return (
    <div className="relative w-full bg-[#F7F7F5]">
      {/* ===================================================================
          HERO STAGE RUNWAY
          Extended 260vh-280vh runway ensures generous, cinematic daylight transition
         =================================================================== */}
      <section
        id="hero-runway"
        ref={heroRunwayRef}
        className="relative w-full h-[260vh] sm:h-[280vh]"
      >
        {/* Sticky Pinned Hero Viewport with Responsive 100dvh on mobile */}
        <div className="sticky top-0 h-screen h-[100dvh] w-full overflow-hidden select-none z-10 bg-[#F7F7F5]">
          <div className="absolute inset-2 sm:inset-2.5 md:inset-3 rounded-[16px] sm:rounded-[20px] overflow-hidden pointer-events-none">
            {/* Animated Visual Canvas with hardware-accelerated clipPath opening */}
            <motion.div
              key={replayKey}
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
                        opacity: { duration: 0.5, ease: 'easeOut' },
                      }
                    : phase === 'open'
                      ? {
                          clipPath: { duration: 2.0, ease: [0.76, 0, 0.24, 1] },
                        }
                      : { duration: 0 }
              }
              className="relative w-full h-full overflow-hidden bg-[#07090E] pointer-events-auto shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)]"
            >
              {/* Outer Card Bezel Border (fades in gracefully as card blooms) */}
              <div
                className={`absolute inset-0 pointer-events-none rounded-none sm:rounded-[20px] border border-white/10 transition-opacity duration-1000 z-30 ${
                  phase === 'open' ? 'opacity-100' : 'opacity-0'
                }`}
              />

              {/* Dark Cosmic Sky WebGL Shader Layer */}
              <motion.div
                style={{ opacity: stageBgOpacity, scale: stageScale }}
                className="absolute inset-0 pointer-events-none will-change-transform origin-center"
              >
                <SkyGradient speed={phase === 'open' ? 90 : 120} />
                {/* Cinematic Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/35 pointer-events-none" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/30 via-transparent to-transparent pointer-events-none" />
              </motion.div>

              {/* Hero Editorial Content & Kinetic Dissolution Typography */}
              <AnimatePresence>
                {showContent && phase === 'open' && (
                  <motion.div
                    initial={isDirectOpen ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.85, ease: EASE_SMOOTH_OUT }}
                    className="absolute inset-0 z-20 w-full h-full p-6 sm:p-8 md:p-12 lg:p-16 flex flex-col justify-between pointer-events-auto"
                  >
                    {/* Main Editorial Headline with Slow Restrained Clip-Blur Reveal (text-reveal.md) */}
                    <div className="my-auto text-center mx-auto will-change-transform max-w-5xl pt-4 sm:pt-8">
                      <h1 className="font-heading font-normal text-4xl sm:text-6xl md:text-7xl lg:text-[5.2rem] leading-[1.04] text-white drop-shadow-md tracking-[-0.035em] flex flex-col items-center">
                        <span className="overflow-hidden inline-block pb-1">
                          <motion.span
                            initial={isDirectOpen ? false : { y: '115%', opacity: 0, filter: 'blur(16px)' }}
                            animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
                            transition={{ duration: 1.4, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                            style={{
                              x: line1X,
                              y: line1Y,
                              letterSpacing: line1Spacing,
                              filter: line1Blur,
                              opacity: line1Opacity,
                            }}
                            className="inline-block will-change-transform"
                          >
                            One mind for your
                          </motion.span>
                        </span>
                        <span className="overflow-hidden inline-block pb-1 mt-0.5 sm:mt-1.5">
                          <motion.span
                            initial={isDirectOpen ? false : { y: '115%', opacity: 0, filter: 'blur(16px)' }}
                            animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
                            transition={{ duration: 1.4, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                            style={{
                              x: line2X,
                              y: line2Y,
                              letterSpacing: line2Spacing,
                              filter: line2Blur,
                              opacity: line2Opacity,
                            }}
                            className="font-light opacity-95 inline-block will-change-transform"
                          >
                            digital life.
                          </motion.span>
                        </span>
                      </h1>
                    </div>

                    {/* Bottom Row in Hero: Subtext on Left + Cult UI OrganicButton on Right */}
                    <motion.div
                      style={{
                        opacity: heroBottomOpacity,
                        y: heroBottomY,
                      }}
                      className="w-full flex flex-col md:flex-row items-start md:items-end justify-between gap-4 sm:gap-6 pt-2 pointer-events-auto will-change-transform"
                    >
                      {/* Left: Editorial Subtext */}
                      <div className="max-w-md">
                        <p className="font-body text-white/90 text-xs sm:text-[15px] leading-relaxed tracking-normal font-normal drop-shadow">
                          Multimodal intelligence datasets and AI-driven local runtime for personal operating systems.
                        </p>
                      </div>

                      {/* Right: Cult UI OrganicButton themed to Amethyst */}
                      <div className="self-start md:self-auto flex items-center">
                        <OrganicButton
                          href="https://github.com/Wayn-Git/Amethyst"
                          label="Explore on GitHub"
                          variantColor="amethyst"
                          size={isDesktop ? 'md' : 'sm'}
                          icon={
                            <GitHubIcon className="w-4 h-4 text-white group-hover/organic:rotate-12 transition-transform duration-200" />
                          }
                        />
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          RISING ABOUT EXPERIENCE (Direct UnitedCarriers Architecture)
          Positioned with synchronized negative margin to sweep seamlessly
          over the pinned hero, guided by the astronomical Atmospheric Horizon.
         =================================================================== */}
      <div
        id="about"
        className="relative z-20 w-full"
        style={{
          marginTop: isDesktop ? '-160vh' : '-120vh',
        }}
      >
        {/* Leading Atmospheric Horizon Sunrise Arch */}
        <AtmosphericHorizon />

        {/* Full-Space 2-Column About Intro Section */}
        <AboutIntroSection />
      </div>
    </div>
  );
}
