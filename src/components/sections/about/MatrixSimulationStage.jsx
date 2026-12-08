import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedCrosshair from './components/AnimatedCrosshair';
import { EASE_OUT, VIEWPORT } from './components/motion-tokens';

function BorderDivider({ variant }) {
  const isBottom = variant === 'bottom';
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute w-full"
      style={{
        height: '0.02em',
        backgroundColor: '#d9d9d9',
        ...(isBottom ? { bottom: 0, left: 0, top: 'auto' } : { top: 0, left: 0 }),
        transformOrigin: isBottom ? '100% 50%' : '0% 50%',
      }}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT}
      transition={{ duration: 1.2, ease: EASE_OUT }}
    />
  );
}

const MILESTONES = [
  {
    year: '2026',
    thesis: 'Software stops renting intelligence by the token. Sovereign agents execute on personal metal.',
  },
  {
    year: '2030',
    thesis: 'Deterministic local indexing of every thought, document, and interaction across your entire lifetime.',
  },
  {
    year: '2035',
    thesis: 'Operating systems that do not wait for prompts. Active background orchestration across your personal world.',
  },
  {
    year: '2040',
    thesis: "Intelligence won't feel like an external system anymore — it will feel like cognition.",
  },
];

/**
 * MatrixSimulationStage
 * Section 4 with looping unicode matrix video, animated crosshairs,
 * clean typography thesis, and minimal 2026-2040 timeline scrubber.
 */
export default function MatrixSimulationStage() {
  const [activeIdx, setActiveIdx] = useState(3); // Default to '2040' matching HIFI

  const activeMilestone = MILESTONES[activeIdx];

  return (
    <section
      id="matrix-simulation"
      className="relative overflow-hidden bg-black text-white select-none"
      style={{ padding: '4em 2.15em' }}
    >
      {/* Background Looping Unicode Matrix Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="pointer-events-none absolute"
        src="/assets/unicode-matrix.mp4"
        style={{
          inset: '4.63em 0 0',
          width: '100%',
          maxWidth: '87.94em',
          height: '48.75em',
          objectFit: 'cover',
          left: '50%',
          transform: 'translateX(-50%)',
        }}
      />

      {/* Stage Container */}
      <div
        className="relative mx-auto flex flex-col items-center justify-between"
        style={{
          width: '100%',
          maxWidth: '82.25em',
          minHeight: '52em',
          padding: '4em 2em 3em',
        }}
      >
        {/* Top-Left Corner Reticle */}
        <div className="pointer-events-none absolute top-4 left-4 opacity-50">
          <AnimatedCrosshair delay={0.3} className="w-[2em]" />
        </div>

        {/* Bottom-Right Corner Reticle */}
        <div className="pointer-events-none absolute right-4 bottom-4 opacity-50">
          <AnimatedCrosshair delay={0.4} className="w-[2em]" />
        </div>

        {/* Center: Dynamic Interactive Cognitive Thesis Statement Block */}
        <div className="relative my-auto py-12 sm:py-20 flex flex-col items-center text-center max-w-4xl lg:max-w-5xl z-10 px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMilestone.year}
              initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -14, filter: 'blur(6px)' }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              className="flex flex-col items-center"
            >
              {/* Thesis Statement: Editorial 2-Line Cadence in Montserrat */}
              <h3 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-display-sm text-white leading-[1.18] sm:leading-[1.15] font-medium tracking-tight max-w-4xl">
                {activeMilestone.thesis}
              </h3>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Interactive Milestone Switcher Bar (Strictly 12px squircle rounded-control per AGENTS.md) */}
        <div className="relative z-20 w-full flex flex-col items-center">
          <div
            role="tablist"
            aria-label="Cognitive Era Milestones"
            className="relative flex items-center gap-1 sm:gap-1.5 p-1.5 rounded-card bg-obsidian/90 border border-white/10 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.7),inset_0_1px_0_0_rgba(255,255,255,0.06)]"
          >
            {MILESTONES.map((m, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={m.year}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`relative group inline-flex items-center justify-center px-5 sm:px-6 py-2 sm:py-2.5 rounded-control text-xs sm:text-sm font-mono tracking-wider transition-all duration-200 cursor-pointer select-none active:scale-[0.98] ${
                    isSelected
                      ? 'text-obsidian font-semibold'
                      : 'text-white/60 hover:text-white hover:bg-white/[0.05]'
                  }`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="activeMilestoneIndicator"
                      className="absolute inset-0 rounded-control bg-white shadow-[0_2px_12px_rgba(0,0,0,0.4)]"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{m.year}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Top & Bottom Hairline Scale Dividers */}
        <BorderDivider variant="top" />
        <BorderDivider variant="bottom" />
      </div>
    </section>
  );
}
