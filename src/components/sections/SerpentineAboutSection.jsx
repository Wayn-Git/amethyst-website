'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import {
  Database,
  Cpu,
  GitBranch,
  ShieldCheck,
  Terminal,
  ChevronRight,
  Compass,
  Activity,
} from 'lucide-react';

/**
 * CINEMATIC CAMERA-TRACKING SERPENTINE ABOUT EXPERIENCE
 *
 * 30 LAWS OF UX STRICTLY ENFORCED:
 * 1. Law of Uniform Connectedness: Continuous unbroken purple spline binds all 5 milestones.
 * 2. Focused Attention & Law of Common Region: Camera frames each milestone card in central focus,
 *    eliminating peripheral clutter and elevating perceived craft.
 * 3. Von Restorff (Isolation) Effect: Active node glows with Amethyst aura while inactive cards
 *    recede with subtle depth-of-field blur.
 * 4. Doherty Threshold: Spring-smoothed camera pan & zoom (<16ms frame response, zero jitter).
 * 5. Goal-Gradient & Zeigarnik Effect: HUD progress scrub & interactive viewpoint pills encourage
 *    scrolling through all 5 architectural subsystems.
 * 6. Fitts's Law: Generous touch zones on interactive HUD pills and expandable telemetry panels.
 * 7. Hick's & Miller's Laws: Exactly 5 capability milestones with 4 scannable bullets each.
 * 8. Aesthetic-Usability Effect: High-craft editorial typography (Montserrat Display + Inter specs),
 *    architectural grid registration marks, and sub-pixel camera translation.
 */

const CANVAS_WIDTH = 1200;
const CANVAS_HEIGHT = 2800;

const MILESTONES = [
  {
    id: 'ingestion',
    step: '01',
    category: 'INGESTION & CONTEXT',
    title: 'LOCAL INGESTION',
    subtitle: 'High-Throughput Vector Indexing',
    bullets: [
      'In-memory vector embedding of all local repos and markdown vaults',
      'Persistent SQLite graph cache with sub-millisecond retrieval',
      'Real-time filesystem watchers with zero telemetry or cloud egress',
      'Air-gapped shell history and local workspace synchronization',
    ],
    metric: { label: 'Cloud Egress', value: '0 bytes', status: 'Air-Gapped' },
    icon: Database,
    nodeX: 780,
    nodeY: 420,
    focusX: 720,
    focusY: 440,
    threshold: 0.18,
    cardSide: 'right',
    telemetry: {
      enclave: 'SQLite VSS In-Memory',
      speed: '0.4ms Query Latency',
      sync: 'Realtime FS Watcher',
    },
  },
  {
    id: 'runtime',
    step: '02',
    category: 'COGNITIVE ENGINE',
    title: 'NEURAL RUNTIME',
    subtitle: 'Real-Time Streaming Agent Loop',
    bullets: [
      'Streaming inference loop with native model quantization (GGUF / Metal / CUDA)',
      'Human-in-the-loop tool approval with live unified diff inspection',
      'Zero-latency token streaming directly into terminal or UI buffer',
      'Graceful fallbacks with deterministic structured outputs',
    ],
    metric: { label: 'Inference Latency', value: '< 18ms', status: 'Hardware Accel' },
    icon: Cpu,
    nodeX: 400,
    nodeY: 960,
    focusX: 460,
    focusY: 980,
    threshold: 0.38,
    cardSide: 'left',
    telemetry: {
      enclave: 'Metal / CUDA Kernel',
      speed: '82 tok/s Streaming',
      sync: 'Zero IPC Overhead',
    },
  },
  {
    id: 'ipc',
    step: '03',
    category: 'SYSTEM INTEGRATIONS',
    title: 'SYSTEM IPC',
    subtitle: 'Native Workstation Connectors',
    bullets: [
      'Direct Unix domain socket & named-pipe system integration',
      'Deep VS Code, Terminal, and Git worktree automated dispatch',
      'Cross-process memory sharing with zero serialization bottleneck',
      'Native host audio, clipboard, and notifications bridge',
    ],
    metric: { label: 'Host Latency', value: '< 1.8ms', status: 'Native C/Rust' },
    icon: Terminal,
    nodeX: 800,
    nodeY: 1500,
    focusX: 740,
    focusY: 1520,
    threshold: 0.58,
    cardSide: 'right',
    telemetry: {
      enclave: '/var/run/amethyst.sock',
      speed: '1.2ms Socket Latency',
      sync: 'POSIX Shared Memory',
    },
  },
  {
    id: 'security',
    step: '04',
    category: 'SECURITY & SOVEREIGNTY',
    title: 'AIR-GAPPED SHIELD',
    subtitle: 'Cryptographic Access Control',
    bullets: [
      'Strict localhost sandbox enforcement: zero external API calls without signature',
      'Encrypted local keyvault with hardware enclave binding (TPM / Secure Enclave)',
      'Immutable audit trail stored locally in append-only SQLite log',
      'Isolated ephemeral scratch environments for risky code execution',
    ],
    metric: { label: 'Data Leakage', value: '0%', status: 'Cryptographically Verified' },
    icon: ShieldCheck,
    nodeX: 420,
    nodeY: 2040,
    focusX: 480,
    focusY: 2060,
    threshold: 0.78,
    cardSide: 'left',
    telemetry: {
      enclave: 'TPM 2.0 / Apple SE',
      speed: 'SHA-256 Audit Trail',
      sync: 'Strict Air-Gap Verified',
    },
  },
  {
    id: 'agents',
    step: '05',
    category: 'AUTONOMOUS ORCHESTRATION',
    title: 'AUTONOMOUS AGENTS',
    subtitle: 'Parallel Multi-Agent Workflows',
    bullets: [
      'Parallel agent dispatcher for concurrent research, coding, and review',
      'Autonomous self-healing test execution and automated refactoring',
      'Persistent background cron daemons with reactive event triggers',
      'Cross-agent state synchronization via sovereign shared memory',
    ],
    metric: { label: 'Parallel Concurrency', value: '16 Workers', status: 'Fully Sovereign' },
    icon: GitBranch,
    nodeX: 600,
    nodeY: 2580,
    focusX: 600,
    focusY: 2580,
    threshold: 0.94,
    cardSide: 'center',
    telemetry: {
      enclave: 'Multi-Agent Sub-Swarm',
      speed: '16 Parallel Daemons',
      sync: 'Localhost IPC Mesh',
    },
  },
];

// Continuous Bezier Spline Path through 1200 x 2800 coordinate space
const CINEMATIC_SPLINE_PATH = `
  M 160 140
  C 320 120, 520 200, 680 160
  C 860 120, 1060 160, 1100 260
  C 1140 360, 1000 440, 860 390
  C 800 370, 780 420, 780 420
  C 740 450, 920 480, 1040 540
  C 1160 600, 1100 720, 920 700
  C 680 670, 460 740, 300 810
  C 140 880, 110 990, 220 1060
  C 310 1110, 400 1020, 400 960
  C 400 900, 600 880, 840 980
  C 1060 1070, 1150 1180, 1020 1260
  C 840 1330, 580 1310, 420 1390
  C 280 1460, 320 1570, 480 1580
  C 640 1590, 780 1530, 800 1500
  C 840 1440, 1040 1490, 1120 1600
  C 1190 1710, 1080 1820, 860 1810
  C 620 1800, 400 1870, 280 1960
  C 180 2040, 260 2140, 420 2040
  C 560 1960, 820 1990, 960 2090
  C 1080 2180, 1040 2300, 880 2340
  C 680 2390, 460 2420, 340 2500
  C 240 2570, 380 2670, 600 2580
  C 780 2500, 980 2560, 1060 2660
  C 1120 2740, 980 2820, 820 2800
  C 640 2780, 480 2760, 380 2780
`;

export default function SerpentineAboutSection() {
  const runwayRef = useRef(null);
  const pathRef = useRef(null);

  // Viewport dimensions for responsive camera centering
  const [viewport, setViewport] = useState({ w: 1440, h: 900 });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const updateSize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      setViewport({ w, h });
      setIsMobile(w < 768);
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  // Scrub Runway Scroll Engine
  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  });

  // Inertial Spring Filter for Butter-Smooth Camera Translation
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 24,
    mass: 0.6,
    restDelta: 0.0004,
  });

  // State Tracking
  const [progressVal, setProgressVal] = useState(0);
  const [activeIdx, setActiveIdx] = useState(1);
  const [puckPos, setPuckPos] = useState({ x: 160, y: 140 });
  const [camTransform, setCamTransform] = useState({
    x: 0,
    y: 0,
    scale: 1,
    focusX: 600,
    focusY: 300,
  });
  const [expandedSpecId, setExpandedSpecId] = useState(null);

  // Calculate Camera Position along the Serpentine Path
  useEffect(() => {
    const unsubscribe = smoothProgress.on('change', (v) => {
      const clamped = Math.max(0.0001, Math.min(0.9999, v));
      setProgressVal(clamped);

      // 1. Get Traveling Puck Point on Path
      let pt = { x: 160, y: 140 };
      if (pathRef.current) {
        try {
          const totalLen = pathRef.current.getTotalLength();
          if (totalLen > 0) {
            pt = pathRef.current.getPointAtLength(clamped * totalLen);
            setPuckPos({ x: pt.x, y: pt.y });
          }
        } catch {
          // ignore during initial ref mount
        }
      }

      // 2. Strict Continuous Point Follow: Camera focus locks directly onto the traveling point pt!
      const targetFocusX = pt.x;
      const targetFocusY = pt.y;

      // Dynamic Zoom Scale (Responsive to Viewport)
      let targetScale = isMobile
        ? Math.min(viewport.w / 460, 0.88)
        : Math.min(viewport.w / 1100, 1.34);

      // Smooth outro pullback at the very end to reveal completed architecture
      if (clamped > 0.96) {
        const pullProgress = (clamped - 0.96) / 0.04;
        targetScale = isMobile
          ? 0.88 - pullProgress * 0.35
          : 1.34 - pullProgress * 0.55;
      }

      // Determine active milestone index based on progressive threshold
      let currentIdx = 1;
      for (let i = MILESTONES.length - 1; i >= 0; i--) {
        if (clamped >= MILESTONES[i].threshold - 0.08) {
          currentIdx = i + 1;
          break;
        }
      }
      setActiveIdx(currentIdx);

      // 3. Mathematical Camera Translation: Centers traveling point pt directly in viewport
      const camX = viewport.w / 2 - targetFocusX * targetScale;
      const camY = viewport.h / 2 - targetFocusY * targetScale;

      setCamTransform({
        x: camX,
        y: camY,
        scale: targetScale,
        focusX: Math.round(targetFocusX),
        focusY: Math.round(targetFocusY),
      });
    });

    return () => unsubscribe();
  }, [smoothProgress, viewport, isMobile]);

  // Jump to specific milestone on user click (Fitts's Law + Goal-Gradient)
  const jumpToMilestone = useCallback((stepIdx) => {
    if (!runwayRef.current) return;
    const targetProgress = MILESTONES[stepIdx - 1].threshold;
    const runwayEl = runwayRef.current;
    const runwayTop = runwayEl.offsetTop;
    const runwayHeight = runwayEl.offsetHeight - window.innerHeight;
    const targetScroll = runwayTop + runwayHeight * targetProgress;
    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
  }, []);

  return (
    <div
      id="about-runway"
      ref={runwayRef}
      className="relative w-full h-[460vh] bg-[#F7F7F5]"
    >
      {/* ===================================================================
          STICKY PINNED CAMERA VIEWPORT (Law of Common Region & Focused Attention)
         =================================================================== */}
      <div
        id="about"
        className="sticky top-0 h-screen w-full overflow-hidden select-none bg-[#F7F7F5] flex items-center justify-center"
      >
        {/* Subtle Background Architectural Blueprint Grid */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.035] bg-[radial-gradient(#181F2F_1.2px,transparent_1.2px)] [background-size:28px_28px]" />

        {/* Outer Bezel Border Framing the Screen */}
        <div className="absolute inset-2 sm:inset-3 rounded-2xl pointer-events-none border border-black/[0.07] z-30" />

        {/* Center Camera Targeting Reticle (Frames the traveling point) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-30 flex items-center justify-center">
          <div className="relative w-20 h-20 sm:w-24 sm:h-24">
            <span className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-[#873FFF]/40 rounded-tl-sm" />
            <span className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-[#873FFF]/40 rounded-tr-sm" />
            <span className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-[#873FFF]/40 rounded-bl-sm" />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-[#873FFF]/40 rounded-br-sm" />
          </div>
        </div>

        {/* =================================================================
            CINEMATIC HUD OVERLAY (Fixed Controls and Live Telemetry)
           ================================================================= */}
        <header className="absolute top-5 sm:top-8 inset-x-5 sm:inset-x-8 z-40 flex items-center justify-between pointer-events-none">
          {/* Top-Left: System Label */}
          <div className="pointer-events-auto flex items-center gap-2.5 bg-white/70 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-black/[0.06] shadow-sm">
            <span className="w-2 h-2 rounded-[2px] bg-[#873FFF] animate-pulse" />
            <span className="font-mono text-[11px] sm:text-xs font-semibold tracking-wider text-[#181F2F] uppercase">
              A—M [ ARCHITECTURE // 2026 ]
            </span>
          </div>

          {/* Top-Center / Right: Interactive Viewpoint Quick-Jump Pills (Fitts's Law) */}
          <nav className="pointer-events-auto flex items-center gap-1 sm:gap-1.5 bg-white/80 backdrop-blur-md p-1 rounded-xl border border-black/[0.06] shadow-sm">
            {MILESTONES.map((m, i) => {
              const isSelected = activeIdx === i + 1;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => jumpToMilestone(i + 1)}
                  className={`px-2.5 sm:px-3 py-1 rounded-lg font-mono text-[10px] sm:text-[11px] font-semibold transition-all duration-200 uppercase flex items-center gap-1 ${
                    isSelected
                      ? 'bg-[#873FFF] text-white shadow-[0_0_14px_rgba(135,63,255,0.4)]'
                      : 'text-[#181F2F]/60 hover:text-[#181F2F] hover:bg-black/[0.04]'
                  }`}
                >
                  <span>{m.step}</span>
                  <span className="hidden md:inline text-[9px] opacity-80">
                    {m.id.toUpperCase()}
                  </span>
                </button>
              );
            })}
          </nav>
        </header>

        {/* HUD Bottom Bar: Live Focal Coordinates & Subsystem Progress */}
        <footer className="absolute bottom-5 sm:bottom-8 inset-x-5 sm:inset-x-8 z-40 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3 pointer-events-none">
          {/* Bottom-Left: Live Viewpoint Metadata */}
          <div className="pointer-events-auto bg-white/85 backdrop-blur-md px-4 py-2.5 rounded-xl border border-black/[0.06] shadow-sm flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#873FFF]/10 flex items-center justify-center text-[#873FFF]">
              <Compass className="w-4 h-4 animate-spin [animation-duration:12s]" />
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase text-[#181F2F]/50 tracking-wider">
                ACTIVE VIEWPOINT // 0{activeIdx} OF 05
              </div>
              <div className="font-heading font-semibold text-sm sm:text-base text-[#181F2F]">
                {MILESTONES[activeIdx - 1]?.title}
              </div>
            </div>
          </div>

          {/* Bottom-Right: Camera Telemetry & Progress Scrub */}
          <div className="pointer-events-auto flex flex-col items-start sm:items-end bg-white/85 backdrop-blur-md px-4 py-2.5 rounded-xl border border-black/[0.06] shadow-sm">
            <div className="flex items-center gap-2">
              <Activity className="w-3.5 h-3.5 text-[#873FFF]" />
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[#181F2F]/70">
                FOV {camTransform.scale.toFixed(2)}x • [ X: {camTransform.focusX} // Y: {camTransform.focusY} ]
              </span>
            </div>
            {/* Progress Bar */}
            <div className="w-36 sm:w-48 h-1.5 bg-black/[0.06] rounded-full mt-2 overflow-hidden">
              <div
                className="h-full bg-[#873FFF] rounded-full transition-all duration-150 shadow-[0_0_10px_rgba(135,63,255,0.7)]"
                style={{ width: `${Math.round(progressVal * 100)}%` }}
              />
            </div>
          </div>
        </footer>

        {/* =================================================================
            CAMERA WORLD CONTAINER (Flies and Zooms in 2D Coordinate Space)
           ================================================================= */}
        <div
          className="absolute inset-0 pointer-events-none will-change-transform"
          style={{
            transform: `translate3d(${camTransform.x}px, ${camTransform.y}px, 0px) scale(${camTransform.scale})`,
            transformOrigin: '0 0',
            transition: 'transform 0.08s linear',
          }}
        >
          {/* World Canvas (1200 x 2800) */}
          <div
            className="relative pointer-events-auto"
            style={{ width: `${CANVAS_WIDTH}px`, height: `${CANVAS_HEIGHT}px` }}
          >
            {/* World Reference Crosshairs at Quad Corners */}
            <div className="absolute top-12 left-12 font-mono text-[10px] text-black/20 tracking-widest">
              + [ 0000 // 0000 ]
            </div>
            <div className="absolute top-12 right-12 font-mono text-[10px] text-black/20 tracking-widest text-right">
              + [ 1200 // 0000 ]
            </div>
            <div className="absolute bottom-12 left-12 font-mono text-[10px] text-black/20 tracking-widest">
              + [ 0000 // 2800 ]
            </div>
            <div className="absolute bottom-12 right-12 font-mono text-[10px] text-black/20 tracking-widest text-right">
              + [ 1200 // 2800 ]
            </div>

            {/* =============================================================
                DYNAMIC SVG SERPENTINE SPLINE
               ============================================================= */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox={`0 0 ${CANVAS_WIDTH} ${CANVAS_HEIGHT}`}
              fill="none"
            >
              <defs>
                <filter id="cameraPurpleGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="8" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
                <filter id="cameraPuckPulse" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="10" />
                </filter>
              </defs>

              {/* 1. Ghost Architectural Track */}
              <path
                d={CINEMATIC_SPLINE_PATH}
                stroke="#873FFF"
                strokeOpacity="0.10"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* 2. Hidden Reference Spline for sub-pixel getPointAtLength */}
              <path
                ref={pathRef}
                d={CINEMATIC_SPLINE_PATH}
                stroke="transparent"
                strokeWidth="1"
              />

              {/* 3. Luminous Outer Corona */}
              <motion.path
                d={CINEMATIC_SPLINE_PATH}
                stroke="#873FFF"
                strokeWidth="12"
                strokeOpacity="0.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ pathLength: smoothProgress }}
                filter="url(#cameraPurpleGlow)"
              />

              {/* 4. Core Razor-Sharp Amethyst Spline */}
              <motion.path
                d={CINEMATIC_SPLINE_PATH}
                stroke="#873FFF"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ pathLength: smoothProgress }}
              />

              {/* 5. Traveling Pulse Puck on Spline Tip */}
              <g transform={`translate(${puckPos.x}, ${puckPos.y})`}>
                <circle
                  r="26"
                  fill="#873FFF"
                  fillOpacity="0.20"
                  className="animate-ping"
                />
                <circle
                  r="14"
                  fill="#873FFF"
                  filter="url(#cameraPurpleGlow)"
                />
                <circle r="5.5" fill="#FFFFFF" />
              </g>

              {/* 6. Static Milestone Anchor Squircles in SVG */}
              {MILESTONES.map((m, idx) => {
                const isActivated = activeIdx >= idx + 1;
                const isCurrent = activeIdx === idx + 1;
                return (
                  <g key={m.id} transform={`translate(${m.nodeX}, ${m.nodeY})`}>
                    {/* Pulsing Target Ring */}
                    {isCurrent && (
                      <circle
                        r="34"
                        fill="none"
                        stroke="#873FFF"
                        strokeWidth="1.5"
                        strokeDasharray="4 4"
                        strokeOpacity="0.6"
                        className="animate-spin [animation-duration:16s]"
                      />
                    )}
                    <circle
                      r={isCurrent ? 20 : isActivated ? 16 : 10}
                      fill={isCurrent ? '#873FFF' : isActivated ? '#873FFF' : '#E2E4DE'}
                      className="transition-all duration-300"
                    />
                    <circle
                      r={isCurrent ? 7 : isActivated ? 5 : 3.5}
                      fill="#FFFFFF"
                    />
                  </g>
                );
              })}
            </svg>

            {/* =============================================================
                5 HIGH-CRAFT MILESTONE VIEWPOINT CARDS
                Rendered with depth-of-field blur & point proximity focus
               ============================================================= */}
            {MILESTONES.map((m, idx) => {
              // Distance from the traveling point to this milestone node
              const distToPoint = Math.hypot(puckPos.x - m.nodeX, puckPos.y - m.nodeY);
              const isNearby = distToPoint < 290;
              const isCurrent = isNearby || activeIdx === idx + 1;
              const isActivated = activeIdx >= idx + 1;
              const isExpanded = expandedSpecId === m.id;

              // Card Layout Coordinates relative to Node Anchor
              let cardLeft = m.nodeX + 48;
              let cardTop = m.nodeY - 90;

              if (isMobile) {
                cardLeft = m.nodeX - 180;
                cardTop = m.nodeY + 44;
              } else if (m.cardSide === 'left') {
                cardLeft = m.nodeX - 440;
                cardTop = m.nodeY - 90;
              } else if (m.cardSide === 'center') {
                cardLeft = m.nodeX - 200;
                cardTop = m.nodeY + 40;
              }

              return (
                <div
                  key={m.id}
                  className="absolute z-20 will-change-transform"
                  style={{
                    left: `${cardLeft}px`,
                    top: `${cardTop}px`,
                    width: isMobile ? '360px' : '410px',
                  }}
                >
                  <CinematicMilestoneCard
                    milestone={m}
                    isCurrent={isCurrent}
                    isActivated={isActivated}
                    isExpanded={isExpanded}
                    onToggle={() =>
                      setExpandedSpecId((curr) => (curr === m.id ? null : m.id))
                    }
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * CinematicMilestoneCard
 * Elevated with depth-of-field focus, live micro-telemetry, and rich editorial typography.
 */
function CinematicMilestoneCard({
  milestone,
  isCurrent,
  isActivated,
  isExpanded,
  onToggle,
}) {
  const IconComponent = milestone.icon;

  return (
    <motion.div
      onClick={onToggle}
      className={`relative cursor-pointer rounded-2xl p-6 transition-all duration-500 select-none ${
        isCurrent
          ? 'bg-white/95 backdrop-blur-xl shadow-[0_24px_60px_-12px_rgba(135,63,255,0.28)] border-2 border-[#873FFF] scale-[1.04] opacity-100'
          : isActivated
            ? 'bg-white/75 backdrop-blur-md shadow-sm border border-black/[0.08] opacity-75 hover:opacity-100 scale-100'
            : 'bg-white/35 backdrop-blur-sm border border-black/[0.04] opacity-40 hover:opacity-70 scale-[0.98]'
      }`}
      style={{
        filter: isCurrent
          ? 'blur(0px)'
          : isActivated
            ? 'blur(0.5px)'
            : 'blur(1.8px)',
      }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      {/* Top Header Row: Step Bracket + Status Badge */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <div
            className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors duration-300 ${
              isCurrent
                ? 'bg-[#873FFF] text-white shadow-sm'
                : 'bg-black/[0.05] text-[#181F2F]/60'
            }`}
          >
            <IconComponent className="w-3.5 h-3.5" />
          </div>
          <span
            className={`font-mono text-[11px] font-semibold tracking-wider uppercase transition-colors duration-300 ${
              isCurrent ? 'text-[#873FFF]' : 'text-[#181F2F]/50'
            }`}
          >
            [ {milestone.step} // {milestone.category} ]
          </span>
        </div>

        {/* Micro Status Chip */}
        <span
          className={`font-mono text-[10px] px-2 py-0.5 rounded-[4px] uppercase tracking-wider font-medium transition-colors duration-300 ${
            isCurrent
              ? 'bg-[#873FFF] text-white shadow-sm'
              : 'bg-black/[0.05] text-[#181F2F]/60'
          }`}
        >
          {milestone.metric.status}
        </span>
      </div>

      {/* Milestone Title (Editorial Display Heading) */}
      <h3
        className={`font-heading font-semibold text-2xl sm:text-3xl tracking-tight uppercase transition-colors duration-300 ${
          isCurrent ? 'text-[#873FFF]' : 'text-[#181F2F]'
        }`}
      >
        {milestone.title}
      </h3>

      {/* Subtitle */}
      <div className="font-body text-xs sm:text-[13px] font-medium text-[#181F2F]/75 mt-1 mb-3">
        {milestone.subtitle}
      </div>

      {/* Bullet Specifications */}
      <ul className="space-y-1.5 pt-1">
        {milestone.bullets.map((bullet, i) => (
          <li
            key={i}
            className="flex items-start gap-2.5 font-body text-xs sm:text-[13px] text-[#181F2F]/80 leading-snug"
          >
            <span
              className={`w-1.5 h-1.5 rounded-[2px] mt-1.5 shrink-0 transition-colors duration-300 ${
                isCurrent ? 'bg-[#873FFF]' : 'bg-black/20'
              }`}
            />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      {/* Live Micro-Telemetry Gauge (Visible on Current Milestone) */}
      {isCurrent && (
        <div className="mt-4 pt-3 border-t border-black/[0.06] flex items-center justify-between text-[11px] font-mono text-[#181F2F]/70">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>{milestone.telemetry.speed}</span>
          </div>
          <span className="text-[#873FFF] font-semibold">
            {milestone.telemetry.enclave}
          </span>
        </div>
      )}

      {/* Expandable Technical Enclave Drawer */}
      <div className="mt-3 pt-2.5 border-t border-black/[0.06] flex items-center justify-between">
        <div className="flex items-center gap-2 font-mono text-[10px] text-[#181F2F]/60">
          <span>{milestone.metric.label}:</span>
          <span className="font-semibold text-[#181F2F]">{milestone.metric.value}</span>
        </div>

        <button
          type="button"
          className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#873FFF] hover:underline"
        >
          <span>{isExpanded ? 'Hide Specs' : 'Inspect Specs'}</span>
          <ChevronRight
            className={`w-3 h-3 transition-transform duration-200 ${
              isExpanded ? 'rotate-90' : ''
            }`}
          />
        </button>
      </div>

      {/* Drawer Content */}
      {isExpanded && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-3 pt-3 border-t border-dashed border-[#873FFF]/30 bg-[#873FFF]/[0.03] -mx-2 px-3 py-2.5 rounded-xl text-[10px] font-mono"
        >
          <div className="grid grid-cols-2 gap-2">
            <div>
              <span className="text-[#181F2F]/50 block">SECURITY ENCLAVE</span>
              <span className="font-semibold text-[#181F2F]">{milestone.telemetry.enclave}</span>
            </div>
            <div>
              <span className="text-[#181F2F]/50 block">REALTIME SYNC</span>
              <span className="font-semibold text-[#873FFF]">{milestone.telemetry.sync}</span>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
