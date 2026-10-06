import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import SkyGradient from './SkyGradient';

export default function HeroSection({ onExploreClick }) {
  const urlParam = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('state') : null;
  const isDirectOpen = urlParam === 'open' || urlParam === '3';
  const isDirectPill = urlParam === 'pill' || urlParam === '1';

  // Animation Phases:
  // 'blank': Screen is 100% complete clean white canvas (Phase 0)
  // 'pill': Seed capsule materializes smoothly in the center (Phase 1)
  // 'open': Fluid clip-path blooms outward into 12px-gap 20px-rounded frame (Phase 2 & 3)
  const initialPhase = isDirectOpen ? 'open' : isDirectPill ? 'pill' : 'blank';
  const [phase, setPhase] = useState(initialPhase);
  const [showContent, setShowContent] = useState(isDirectOpen);
  const [replayKey, setReplayKey] = useState(0);

  // Phased boot-up transition sequence
  useEffect(() => {
    if (isDirectOpen || isDirectPill) return;

    // Phase 0 -> Phase 1: Pure white screen for 400ms, then seed pill appears
    const pillTimer = setTimeout(() => {
      setPhase('pill');
    }, 400);

    // Phase 1 -> Phase 2: Poised calm breath as capsule, then smooth expansion at 1050ms
    const openTimer = setTimeout(() => {
      setPhase('open');
    }, 1050);

    // Phase 2 -> Phase 3: Reveal text & navigation as card approaches docking (~2200ms)
    const contentTimer = setTimeout(() => {
      setShowContent(true);
    }, 2200);

    return () => {
      clearTimeout(pillTimer);
      clearTimeout(openTimer);
      clearTimeout(contentTimer);
    };
  }, [replayKey, isDirectOpen, isDirectPill]);

  return (
    <section className="relative w-full h-screen bg-[#F7F7F5] flex items-center justify-center select-none overflow-hidden p-0 m-0">
      {/* Subtle Replay Trigger in top-right corner */}
      <button
        type="button"
        onClick={() => {
          if (urlParam) {
            window.history.replaceState({}, '', window.location.pathname);
          }
          setPhase('blank');
          setShowContent(false);
          setReplayKey((k) => k + 1);
        }}
        title="Replay boot up animation"
        className="absolute top-4 right-4 z-40 w-7 h-7 rounded-full bg-black/10 hover:bg-black/25 backdrop-blur-md border border-black/10 text-[#181F2F]/70 hover:text-[#181F2F] flex items-center justify-center transition-all active:scale-95 cursor-pointer shadow-sm"
      >
        <RotateCcw className="w-3.5 h-3.5" />
      </button>

      {/* IntegratedBio-accurate Stage Frame:
          - Desktop: inset 12px, border-radius 20px
          - Mobile: inset 8px, border-radius 20px
          - Transparent background and overflow: hidden so only the 12px canvas gap shows */}
      <div className="absolute inset-2 sm:inset-2.5 md:inset-3 rounded-[20px] overflow-hidden">
        
        {/* Animated Visual Canvas with hardware-accelerated clipPath blooming */}
        <motion.div
          key={replayKey}
          initial={
            isDirectOpen
              ? false
              : {
                  clipPath: 'inset(calc(50% - 44px) calc(50% - 95px) calc(50% - 44px) calc(50% - 95px) round 200px)',
                  opacity: 0,
                }
          }
          animate={
            phase === 'blank'
              ? {
                  clipPath: 'inset(calc(50% - 44px) calc(50% - 95px) calc(50% - 44px) calc(50% - 95px) round 200px)',
                  opacity: 0,
                }
              : phase === 'pill'
                ? {
                    clipPath: 'inset(calc(50% - 44px) calc(50% - 95px) calc(50% - 44px) calc(50% - 95px) round 200px)',
                    opacity: 1,
                  }
                : {
                    // phase === 'open': smoothly blooms clipPath from centered pill (200px round) to 20px docked frame
                    clipPath: 'inset(calc(0% + 0px) calc(0% + 0px) calc(0% + 0px) calc(0% + 0px) round 20px)',
                    opacity: 1,
                  }
          }
          transition={
            isDirectOpen
              ? { duration: 0 }
              : phase === 'pill'
                ? {
                    opacity: { duration: 0.45, ease: 'easeOut' },
                  }
                : phase === 'open'
                  ? {
                      clipPath: { duration: 2.0, ease: [0.85, 0, 0.15, 1] },
                    }
                  : { duration: 0 }
          }
          className="relative w-full h-full overflow-hidden"
        >
            {/* Live WebGL Shader Background (stable 100% canvas, zero buffer reallocation jank) */}
            <div className="absolute inset-0 pointer-events-none">
              <SkyGradient speed={phase === 'open' ? 90 : 120} />
            </div>

            {/* Cinematic Vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/25 pointer-events-none" />
          </motion.div>

        {/* Hero Content: Top Nav, Headline, Subtitle, CTA */}
        <AnimatePresence>
          {showContent && phase === 'open' && (
            <motion.div
              initial={isDirectOpen ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 z-20 w-full h-full p-6 sm:p-8 md:p-12 lg:p-14 flex flex-col justify-between pointer-events-auto"
            >
              {/* 1. TOP NAVIGATION BAR */}
              <motion.header
                initial={isDirectOpen ? false : { y: -16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="w-full flex items-center justify-between"
              >
                {/* Brand & Logo */}
                <div className="flex items-center gap-3">
                  <img src="/logo.svg" alt="Amethyst Logo" className="w-7 h-7 sm:w-8 sm:h-8 object-contain filter drop-shadow" />
                  <span className="font-heading font-medium text-lg sm:text-xl tracking-tight text-white drop-shadow-sm">
                    Amethyst
                  </span>
                </div>

                {/* Nav Capsule: Light pill with dark buttons matching reference */}
                <nav className="flex items-center gap-1 sm:gap-2 bg-[#ECEEEA] text-[#181F2F] rounded-full p-1 sm:p-1.5 shadow-md">
                  <a
                    href="#overview"
                    className="px-3 sm:px-4 py-1 text-[11px] sm:text-xs font-mono tracking-wider uppercase text-[#181F2F]/80 hover:text-[#181F2F] transition-colors"
                  >
                    Company
                  </a>
                  <a
                    href="#architecture"
                    className="hidden sm:inline-block px-3 sm:px-4 py-1 text-[11px] sm:text-xs font-mono tracking-wider uppercase text-[#181F2F]/80 hover:text-[#181F2F] transition-colors"
                  >
                    Newsroom
                  </a>
                  <a
                    href="#overview"
                    className="px-4 sm:px-5 py-1.5 text-[11px] sm:text-xs font-mono tracking-wider uppercase bg-[#18202F] text-white hover:bg-[#0E131F] rounded-full shadow-sm transition-all active:scale-[0.97]"
                  >
                    Work With Us
                  </a>
                </nav>
              </motion.header>

              {/* 2. MAIN EDITORIAL HEADLINE (Montserrat, 2 lines max) */}
              <div className="my-auto py-6 md:py-10 max-w-5xl">
                <motion.h1
                  initial={isDirectOpen ? false : { y: 28, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="font-heading font-normal text-4xl sm:text-6xl md:text-7xl lg:text-[5.2rem] tracking-[-0.035em] text-white leading-[1.04] drop-shadow-md"
                >
                  Engineering the future <br />
                  <span className="font-light opacity-95">of personal intelligence.</span>
                </motion.h1>
              </div>

              {/* 3. BOTTOM ROW: Subtext on Left + CTA on Right */}
              <div className="w-full flex flex-col md:flex-row items-start md:items-end justify-between gap-6 pt-2">
                {/* Left: Editorial Subtext */}
                <motion.div
                  initial={isDirectOpen ? false : { y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="max-w-md"
                >
                  <p className="font-body text-white/90 text-sm sm:text-[15px] leading-relaxed tracking-normal font-normal drop-shadow">
                    Multimodal intelligence datasets and AI-driven local runtime for personal operating systems.
                  </p>
                </motion.div>

                {/* Right: Dark Pill CTA + Lime Circle Arrow Button */}
                <motion.div
                  initial={isDirectOpen ? false : { y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="self-end md:self-auto flex items-center gap-2"
                >
                  <button
                    type="button"
                    onClick={onExploreClick}
                    className="bg-[#18202F] hover:bg-[#121622] text-white text-[11px] sm:text-xs font-mono tracking-widest uppercase px-6 py-3 rounded-full shadow-lg transition-all duration-200 active:scale-[0.97] cursor-pointer"
                  >
                    Discover Amethyst
                  </button>
                  <button
                    type="button"
                    onClick={onExploreClick}
                    aria-label="Explore details"
                    className="w-10 h-10 rounded-full bg-[#D5F278] hover:bg-[#c6e667] text-[#18202F] flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 shadow-md cursor-pointer"
                  >
                    <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.4]" />
                  </button>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
