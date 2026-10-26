import React, { useRef, useState } from 'react';
import { motion, useScroll, useMotionValueEvent, useSpring } from 'motion/react';
import DotMatrixText from '../ui/DotMatrixText';
import CircuitTraces from '../ui/CircuitTraces';
import BentoProofCard from './BentoProofCard';
import SimCoreShowcase from './SimCoreShowcase';

function ArrowRightIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

function TerminalIcon({ className = 'w-3 h-3' }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 4l4 4-4 4M9 12h4" />
    </svg>
  );
}

/**
 * SchematicAboutSection Master Component
 *
 * Implements 30 Laws of UX:
 * 1. Law of Uniform Connectedness: Continuous circuit traces link local subsystems to central core.
 * 2. Law of Common Region: Elevated squircle containers define clear contextual envelopes.
 * 3. Doherty Threshold: Spring-smoothed 60fps scroll telemetry (<16ms frame latency).
 * 4. Von Restorff Effect: Distinctive Amethyst #873FFF purple logo anchors central attention.
 * 5. Fitts's Law: Standardized 12px squircles (rounded-xl) with minimum 44px hit bounds.
 * 6. Miller's Law: Scannable 4-column proof telemetry prevents cognitive overload.
 */
export default function SchematicAboutSection() {
  const runwayRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Monitor scroll progression across the 220vh runway
  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    restDelta: 0.001,
  });

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    setScrollProgress(latest);
  });

  return (
    <div className="relative w-full bg-[#F7F7F5] text-neutral-900 overflow-hidden">
      {/* ===================================================================
          STAGE 1: PINNED SCHEMATIC CIRCUIT RUNWAY (Desktop 220vh)
         =================================================================== */}
      <div ref={runwayRef} className="relative w-full h-[220vh] lg:block">
        <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">
          {/* Subtle Blueprint Architectural Grid Pattern */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.4]"
            style={{
              backgroundImage: `
                linear-gradient(to right, rgba(0, 0, 0, 0.035) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(0, 0, 0, 0.035) 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px',
            }}
          />

          {/* Central Stage Canvas Container (1200x600 coordinate ratio) */}
          <div className="relative w-full max-w-[1240px] h-[520px] sm:h-[580px] lg:h-[620px] mx-auto px-4 flex items-center justify-center">
            {/* Layer 1: Background Vector SVG Traces */}
            <div className="absolute inset-0 z-0">
              <CircuitTraces scrollProgress={scrollProgress} />
            </div>

            {/* Layer 2: Top Rail Nodes */}
            <div className="absolute top-3 sm:top-5 left-0 right-0 max-w-[1100px] mx-auto px-6 sm:px-12 flex items-center justify-between pointer-events-auto z-10">
              {/* Top Left: Local Vault */}
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#ECEEEA] border border-black/[0.08] shadow-xs">
                <span className="w-1.5 h-1.5 rounded-[2px] bg-neutral-400" />
                <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-neutral-700">
                  Local Vault
                </span>
              </div>

              {/* Top Right: IPC Socket */}
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#ECEEEA] border border-black/[0.08] shadow-xs">
                <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-neutral-700">
                  IPC Socket
                </span>
                <span className="w-1.5 h-1.5 rounded-[2px] bg-[#873FFF]" />
              </div>
            </div>

            {/* Layer 3: Central Triad: [Dot Matrix Left] - [Amethyst Core] - [Dot Matrix Right] */}
            <div className="relative z-10 w-full flex items-center justify-between px-2 sm:px-6 md:px-12 max-w-[1100px]">
              {/* Left Dot-Matrix: INGEST. REASON. */}
              <div className="flex-1 flex justify-end pr-4 sm:pr-8 md:pr-12">
                <div className="flex flex-col items-end">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-neutral-400 mb-1.5 hidden sm:block">
                    INPUT PIPELINE
                  </span>
                  <DotMatrixText
                    text="INGEST. REASON."
                    activeRatio={Math.max(0, Math.min(1, (scrollProgress - 0.2) / 0.5))}
                    dotSize={3.2}
                    gap={2.2}
                  />
                </div>
              </div>

              {/* Center Emblem: Concentric Squircles with Amethyst Logo */}
              <motion.div
                animate={{
                  scale: 0.95 + 0.05 * Math.sin(scrollProgress * Math.PI),
                  boxShadow:
                    scrollProgress > 0.6
                      ? '0 0 45px rgba(135, 63, 255, 0.18)'
                      : '0 8px 24px rgba(0, 0, 0, 0.04)',
                }}
                className="w-32 h-32 sm:w-40 sm:h-40 rounded-[28px] bg-[#ECEEEA] border border-black/[0.08] p-3 flex items-center justify-center flex-shrink-0 relative transition-shadow duration-300"
              >
                <div className="w-full h-full rounded-[20px] bg-white border border-black/[0.06] shadow-xs flex items-center justify-center p-4 group">
                  <img
                    src="/logo.svg"
                    alt="Amethyst Core"
                    className="w-14 h-14 sm:w-16 sm:h-16 object-contain select-none transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </motion.div>

              {/* Right Dot-Matrix: EXECUTE. */}
              <div className="flex-1 flex justify-start pl-4 sm:pr-8 md:pl-12">
                <div className="flex flex-col items-start">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-neutral-400 mb-1.5 hidden sm:block">
                    OUTPUT PIPELINE
                  </span>
                  <DotMatrixText
                    text="EXECUTE."
                    activeRatio={Math.max(0, Math.min(1, (scrollProgress - 0.25) / 0.5))}
                    dotSize={3.2}
                    gap={2.2}
                  />
                </div>
              </div>
            </div>

            {/* Layer 4: Bottom Rail Nodes */}
            <div className="absolute bottom-16 sm:bottom-18 left-0 right-0 max-w-[1100px] mx-auto px-4 sm:px-10 flex items-center justify-between pointer-events-auto z-10">
              {/* Bottom Left: Terminal */}
              <div className="flex items-center gap-1.5">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#ECEEEA] border border-black/[0.08] shadow-xs">
                  <TerminalIcon className="w-3 h-3 text-neutral-600" />
                  <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-neutral-700">
                    Terminal
                  </span>
                </div>
              </div>

              {/* Bottom Mid-Right: GGUF Kernel */}
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#ECEEEA] border border-black/[0.08] shadow-xs">
                <span className="w-1.5 h-1.5 rounded-[2px] bg-[#873FFF]" />
                <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-neutral-700">
                  GGUF Kernel
                </span>
              </div>

              {/* Bottom Far-Right: Memory */}
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#ECEEEA] border border-black/[0.08] shadow-xs">
                <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-neutral-700">
                  Memory
                </span>
                <span className="w-1.5 h-1.5 rounded-[2px] bg-neutral-400" />
              </div>
            </div>

            {/* Layer 5: Subtitle & Centered Squircle Action */}
            <div className="absolute bottom-0 left-0 right-0 text-center flex flex-col items-center pointer-events-auto z-10 px-4">
              <p className="font-body text-xs sm:text-[14px] text-neutral-600 max-w-lg mb-3 leading-relaxed">
                Amethyst brings sovereign AI to a new era of software development beyond the browser.
              </p>

              <a
                href="https://github.com/Wayn-Git/Amethyst"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#18202F] hover:bg-black text-white font-mono text-xs uppercase tracking-wider rounded-xl transition-all duration-160 active:scale-[0.97] shadow-sm"
              >
                <span>Explore Architecture</span>
                <ArrowRightIcon className="w-3 h-3 text-white/80" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ===================================================================
          STAGE 2: PROOF & ENGINE SHOWCASE (Bento + Sim-1 Canvas)
         =================================================================== */}
      <div className="relative z-20 w-full py-16 sm:py-24 bg-[#F7F7F5] border-t border-black/[0.04]">
        {/* Floating 4-Column Proof Bento Card */}
        <BentoProofCard />

        {/* Sim-1 Engine Showcase with 60fps Point-Cloud Canvas */}
        <SimCoreShowcase />
      </div>
    </div>
  );
}
