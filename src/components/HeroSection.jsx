import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import SkyGradient from './SkyGradient';

export default function HeroSection({ onExploreClick, onBootComplete }) {
  const urlParam =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search).get('state')
      : null;
  const isDirectOpen = urlParam === 'open' || urlParam === '3';
  const isDirectPill = urlParam === 'pill' || urlParam === '1';

  // Animation Phases:
  // 'blank': Screen is 100% complete clean dark obsidian canvas (Phase 0)
  // 'pill': Seed capsule materializes smoothly in the center (Phase 1)
  // 'open': Fluid clip-path blooms outward into 12px-gap 20px-rounded frame (Phase 2 & 3)
  const initialPhase = isDirectOpen ? 'open' : isDirectPill ? 'pill' : 'blank';
  const [phase, setPhase] = useState(initialPhase);
  const [showContent, setShowContent] = useState(isDirectOpen);
  const [replayKey, setReplayKey] = useState(0);

  // Phased boot-up transition sequence
  useEffect(() => {
    if (isDirectOpen || isDirectPill) {
      onBootComplete?.();
      return;
    }

    // Phase 0 -> Phase 1: Pure dark canvas for 400ms, then seed pill appears
    const pillTimer = setTimeout(() => {
      setPhase('pill');
    }, 400);

    // Phase 1 -> Phase 2: Poised calm breath as capsule, then smooth expansion at 1050ms
    const openTimer = setTimeout(() => {
      setPhase('open');
    }, 1050);

    // Phase 2 -> Phase 3: Reveal text & notify parent as card finishes blooming (~2200ms)
    const contentTimer = setTimeout(() => {
      setShowContent(true);
      onBootComplete?.();
    }, 2200);

    return () => {
      clearTimeout(pillTimer);
      clearTimeout(openTimer);
      clearTimeout(contentTimer);
    };
  }, [replayKey, isDirectOpen, isDirectPill, onBootComplete]);

  return (
    <section
      id="about"
      className="relative w-full h-screen bg-[#07090E] flex items-center justify-center select-none overflow-hidden p-0 m-0"
    >
      {/* Replay Trigger in top-right corner */}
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
        className="absolute top-5 right-5 sm:top-6 sm:right-6 z-40 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-all active:scale-95 cursor-pointer shadow-lg"
      >
        <RotateCcw className="w-4 h-4" />
      </button>

      {/* IntegratedBio-accurate Stage Frame:
          - Desktop: inset 12px, border-radius 20px
          - Mobile: inset 8px, border-radius 20px
          - Framed with subtle border matching dark theme */}
      <div className="absolute inset-2 sm:inset-2.5 md:inset-3 rounded-[20px] overflow-hidden border border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)]">
        {/* Animated Visual Canvas with hardware-accelerated clipPath blooming */}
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
                    // phase === 'open': smoothly blooms clipPath from centered pill (200px round) to 20px docked frame
                    clipPath:
                      'inset(calc(0% + 0px) calc(0% + 0px) calc(0% + 0px) calc(0% + 0px) round 20px)',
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
          className="relative w-full h-full overflow-hidden bg-gradient-to-br from-[#1E1145] via-[#0E131F] to-[#07090E]"
        >
          {/* Live Video / Shader Background */}
          <div className="absolute inset-0 pointer-events-none">
            <SkyGradient speed={phase === 'open' ? 90 : 120} />
          </div>

          {/* Cinematic Vignette & Violet Aura */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#07090E]/80 via-transparent to-[#07090E]/40 pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/25 via-transparent to-transparent pointer-events-none" />
        </motion.div>

        {/* Hero Content: Headline, Subtitle, CTA */}
        <AnimatePresence>
          {showContent && phase === 'open' && (
            <motion.div
              initial={isDirectOpen ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 z-20 w-full h-full p-6 sm:p-8 md:p-12 lg:p-16 flex flex-col justify-end pointer-events-auto pb-10 sm:pb-14"
            >
              {/* MAIN EDITORIAL HEADLINE (Montserrat, 2 lines max) */}
              <div className="max-w-5xl mb-6 sm:mb-8">
                <motion.h1
                  initial={isDirectOpen ? false : { y: 28, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.16,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="font-heading font-normal text-4xl sm:text-6xl md:text-7xl lg:text-[5.2rem] tracking-[-0.035em] text-white leading-[1.04] drop-shadow-md"
                >
                  One mind for your <br />
                  <span className="font-light opacity-95">digital life.</span>
                </motion.h1>
              </div>

              {/* BOTTOM ROW: Subtext on Left + CTA on Right */}
              <div className="w-full flex flex-col md:flex-row items-start md:items-end justify-between gap-6 pt-2">
                {/* Left: Editorial Subtext */}
                <motion.div
                  initial={isDirectOpen ? false : { y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.28,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="max-w-xl"
                >
                  <p className="font-body text-white/90 text-sm sm:text-base leading-relaxed tracking-normal font-normal drop-shadow">
                    One agent over your files, shell, tasks, calendar and notes.
                    Multimodal intelligence datasets and AI-driven local
                    runtime for personal operating systems.
                  </p>
                </motion.div>

                {/* Right: Dark Pill CTA + Lime Circle Arrow Button */}
                <motion.div
                  initial={isDirectOpen ? false : { y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.35,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="self-end md:self-auto flex items-center gap-2.5"
                >
                  <button
                    type="button"
                    onClick={onExploreClick}
                    className="bg-[#18202F] hover:bg-[#121622] text-white text-[11px] sm:text-xs font-mono tracking-widest uppercase px-6 py-3.5 rounded-full shadow-lg border border-white/10 transition-all duration-200 active:scale-[0.97] cursor-pointer"
                  >
                    Discover Amethyst
                  </button>
                  <button
                    type="button"
                    onClick={onExploreClick}
                    aria-label="Explore details"
                    className="w-11 h-11 rounded-full bg-[#D5F278] hover:bg-[#c6e667] text-[#18202F] flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 shadow-md cursor-pointer"
                  >
                    <ArrowUpRight className="w-5 h-5 stroke-[2.4]" />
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
