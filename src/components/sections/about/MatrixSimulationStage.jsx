import React, { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedCrosshair from './components/AnimatedCrosshair';
import TypeText from './components/TypeText';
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
    title: 'Phase 01 · Local Substrate',
    badge: 'By 2026',
    thesis: 'Software stops renting intelligence by the token. Sovereign agents execute on personal metal.',
    telemetry: 'LATENCY: 0.2ms · ZERO CLOUD EGRESS · LOCAL SILICON',
  },
  {
    year: '2030',
    title: 'Phase 02 · Symbiotic Memory',
    badge: 'By 2030',
    thesis: 'Deterministic local indexing of every thought, document, and interaction across your entire lifetime.',
    telemetry: 'NODES: 2,400,000 · VECTOR DEPTH: 1536 · ACCURACY: 99.8%',
  },
  {
    year: '2035',
    title: 'Phase 03 · Autonomous Agency',
    badge: 'By 2035',
    thesis: 'Operating systems that do not wait for prompts. Active background orchestration across your personal world.',
    telemetry: 'ACTIVE WORKERS: 16 · PROMPT OVERHEAD: 0 · ZERO TELEMETRY',
  },
  {
    year: '2040',
    title: 'Phase 04 · Cognitive Fusion',
    badge: 'By 2040',
    thesis: "Intelligence won't feel like an external system anymore — it will feel like cognition.",
    telemetry: 'SYSTEM: CONVERGED · PERCEPTION: CONTINUOUS · METAL: UNIFIED',
  },
];

/**
 * MatrixSimulationStage
 * Replicates HIFI Section 4 with looping unicode matrix video,
 * animated crosshairs, border scale lines, and interactive 2026-2040 timeline scrubber.
 */
export default function MatrixSimulationStage() {
  const [activeIdx, setActiveIdx] = useState(3); // Default to '2040' matching HIFI
  const [mousePos, setMousePos] = useState({ x: -500, y: -500 });
  const [isHovered, setIsHovered] = useState(false);
  const stageRef = useRef(null);

  const activeMilestone = MILESTONES[activeIdx];

  const handleMouseMove = useCallback((e) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }, []);

  return (
    <section
      ref={stageRef}
      id="matrix-simulation"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative overflow-hidden bg-black text-white cursor-crosshair select-none"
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

      {/* Interactive Cursor Flashlight Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(circle 340px at ${mousePos.x}px ${mousePos.y}px, rgba(135, 63, 255, 0.16), rgba(213, 242, 120, 0.05) 45%, transparent 70%)`,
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
        {/* Top Header Row: Dynamic Milestone Badge on Left + Subtitle on Right */}
        <div className="w-full flex items-center justify-between z-10">
          {/* Top-Left Dynamic Year Badge in Accent Lime (#D5F278) */}
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-[2px] bg-[#D5F278] shadow-[0_0_10px_rgba(213,242,120,0.6)]" />
            <p className="font-heading text-2xl sm:text-3xl text-[#D5F278] font-normal tracking-tight">
              <TypeText
                key={activeMilestone.badge}
                text={activeMilestone.badge}
                delay={0.1}
              />
            </p>
          </div>

          {/* Top-Right Phase Monospace Tag */}
          <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/[0.06] border border-white/10 text-white/80 font-mono text-[11px] uppercase tracking-wider backdrop-blur-xs">
            <span>{activeMilestone.title}</span>
          </div>
        </div>

        {/* Top-Left Corner Reticle */}
        <div className="pointer-events-none absolute top-4 left-4 opacity-60">
          <AnimatedCrosshair delay={0.3} className="w-[2em]" />
        </div>

        {/* Bottom-Right Corner Reticle */}
        <div className="pointer-events-none absolute right-4 bottom-4 opacity-60">
          <AnimatedCrosshair delay={0.4} className="w-[2em]" />
        </div>

        {/* Center: Dynamic Interactive Cognitive Thesis Statement */}
        <div className="relative my-auto py-12 flex flex-col items-center text-center max-w-[42rem] z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMilestone.year}
              initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="flex flex-col items-center gap-4"
            >
              <p className="font-heading text-2xl sm:text-3xl md:text-4xl text-white/90 leading-[1.28] font-normal tracking-tight">
                {activeMilestone.thesis}
              </p>

              {/* Dynamic Telemetry Metric Line */}
              <p className="font-mono text-xs sm:text-[13px] text-[#D5F278]/80 uppercase tracking-widest mt-2">
                {activeMilestone.telemetry}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Interactive Milestone Switcher Bar (Strictly 12px squircle rounded-xl per AGENTS.md) */}
        <div className="relative z-20 w-full flex flex-col items-center gap-4">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 p-1.5 rounded-2xl bg-black/60 border border-white/15 backdrop-blur-md shadow-[0_16px_40px_rgba(0,0,0,0.6)]">
            {MILESTONES.map((m, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={m.year}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-mono text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-[#D5F278] text-[#0E131F] font-semibold shadow-[0_0_20px_rgba(213,242,120,0.35)] scale-[1.02]'
                      : 'bg-white/[0.06] text-white/70 hover:bg-white/[0.12] hover:text-white border border-white/10 active:scale-[0.97]'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-[1px] transition-colors ${
                      isSelected ? 'bg-[#0E131F]' : 'bg-white/40'
                    }`}
                  />
                  <span>{m.year}</span>
                </button>
              );
            })}
          </div>

          <p className="font-mono text-[10px] sm:text-[11px] text-white/50 tracking-wider uppercase">
            Click milestone to scrub cognitive era • Interactive matrix simulation
          </p>
        </div>

        {/* Top & Bottom Hairline Scale Dividers */}
        <BorderDivider variant="top" />
        <BorderDivider variant="bottom" />
      </div>
    </section>
  );
}
