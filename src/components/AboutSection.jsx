'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
} from 'motion/react';
import {
  ShieldCheck,
  Cpu,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Zap,
  Cloud,
  Plus,
  Terminal,
  Globe,
  Database,
  Search,
  User,
  GitBranch,
  FolderCode,
  FileText,
  CheckCircle2,
  Lock,
  Command,
  Volume2,
} from 'lucide-react';
import OrganicButton from './ui/OrganicButton';

// Internal Tab Specifications for Amethyst Local-First AI OS
const ABOUT_TABS = [
  {
    id: 'workspace',
    tabLabel: 'Agent Workspace',
    tabSublabel: 'Autonomous Local Ops',
    heading: 'One Mind For Your Workspace',
    description:
      'Run sovereign AI agents directly against your local filesystem, terminal, and codebases. Zero telemetry, zero cloud egress, and zero tokens sent to third parties without your explicit authorization.',
    cta: 'Explore Agent Workspace',
    href: 'https://github.com/Wayn-Git/Amethyst',
    metrics: [
      { label: 'Cloud Egress', value: '0 bytes' },
      { label: 'Host Latency', value: '< 2ms' },
      { label: 'Telemetry', value: '100% Air-Gapped' },
    ],
  },
  {
    id: 'integrations',
    tabLabel: 'Integrations',
    tabSublabel: 'Files, Shell & Git',
    heading: 'Seamless Native Integrations',
    description:
      'Connect your entire workstation into a unified intelligence ecosystem. Direct native integrations across Terminal, VS Code, Git repositories, SQLite memory, and system audio.',
    cta: 'Connect Your Ecosystem',
    href: 'https://github.com/Wayn-Git/Amethyst',
    metrics: [
      { label: 'Connectors', value: 'Native IPC' },
      { label: 'Relays', value: 'Zero Cloud' },
      { label: 'Sandboxing', value: 'Host Isolated' },
    ],
  },
  {
    id: 'models',
    tabLabel: 'Model Mesh',
    tabSublabel: 'Ollama, Groq & BYOK',
    heading: 'Universal Model Runtimes',
    description:
      'Hot-swap local weights and frontier endpoints instantly. Run Ollama, LM Studio, Groq LPU, and custom vLLM instances side-by-side with automatic failover and zero subscription lock-in.',
    cta: 'Explore Model Mesh',
    href: 'https://github.com/Wayn-Git/Amethyst',
    metrics: [
      { label: 'Local Models', value: '100% Free' },
      { label: 'Groq Speed', value: '~500 tok/s' },
      { label: 'Lock-in', value: '$0 / Month' },
    ],
  },
  {
    id: 'memory',
    tabLabel: 'Private Memory',
    tabSublabel: '100% Local SQLite',
    heading: 'Persistent Sovereign Memory',
    description:
      'Your personal knowledge base, notes, and episodic memory indexed with vector search locally on your host. Amethyst remembers your project patterns, preferences, and conversations over time.',
    cta: 'Discover Private Memory',
    href: 'https://github.com/Wayn-Git/Amethyst',
    metrics: [
      { label: 'Storage', value: 'SQLite Local' },
      { label: 'Vector Index', value: 'In-Memory' },
      { label: 'Retention', value: 'Permanent' },
    ],
  },
];

// Apple Glass Component: Textured Background Mesh
function TexturedAmethystBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
      {/* 1. Deep Obsidian Base with Amethyst Gradient Stops (#c47cf9 -> #8b5cf6 -> #561c8a) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 95% 85% at 85% 15%, rgba(196, 124, 249, 0.42) 0%, rgba(139, 92, 246, 0.28) 32%, rgba(117, 34, 184, 0.22) 58%, rgba(14, 19, 31, 0.95) 100%), linear-gradient(145deg, #18112e 0%, #1c1033 35%, #0e1220 70%, #080a12 100%)',
        }}
      />

      {/* 2. Secondary Luminous Apex Light Pool */}
      <div
        className="absolute -top-16 -right-16 w-80 h-80 rounded-full opacity-60 blur-3xl pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(196, 124, 249, 0.55) 0%, rgba(135, 63, 255, 0.3) 50%, transparent 80%)',
        }}
      />

      {/* 3. Deep Base Violet Counter-Glow */}
      <div
        className="absolute -bottom-20 -left-20 w-88 h-88 rounded-full opacity-50 blur-3xl pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(86, 28, 138, 0.55) 0%, rgba(117, 34, 184, 0.25) 50%, transparent 80%)',
        }}
      />

      {/* 4. Center Specular Halo */}
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(255, 255, 255, 0.15) 0%, transparent 65%)',
        }}
      />

      {/* 5. Authentic Physical Grain / SVG Noise Texture Layer */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.22] mix-blend-overlay pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="amethyst-stage-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#amethyst-stage-noise)" />
      </svg>

      {/* 6. Apple Hairline Inner Rim Border */}
      <div className="absolute inset-0 rounded-[20px] border border-white/20 pointer-events-none shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)]" />
    </div>
  );
}

// =========================================================================
// STAGE 1: AGENT WORKSPACE (Apple Glass Terminal & Sovereign Fulfillment)
// =========================================================================
function AgentWorkspaceStage({ progress = 1, isMobile = false }) {
  // Staged part reveals tied smoothly to progress
  const clampP = (min, max) => {
    if (progress <= min) return 0;
    if (progress >= max) return 1;
    return (progress - min) / (max - min);
  };

  const p1 = clampP(0.0, 0.25); // Chassis & window controls
  const p2 = clampP(0.15, 0.45); // User prompt bubble
  const p3 = clampP(0.35, 0.65); // Workflow step
  const p4 = clampP(0.55, 0.9); // Verified fulfillment card

  return (
    <div
      style={{
        opacity: Math.max(0.2, p1),
        transform: `translateY(${(1 - p1) * 16}px) scale(${0.97 + p1 * 0.03})`,
      }}
      className={`w-full transition-transform duration-300 ease-out select-none ${
        isMobile ? 'max-w-[340px]' : 'max-w-[440px]'
      }`}
    >
      {/* Apple Glass Main Chassis */}
      <div className="relative rounded-[20px] bg-white/[0.10] backdrop-blur-2xl border border-white/[0.22] shadow-[0_24px_60px_-12px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.3)] p-4 sm:p-5 flex flex-col gap-3 text-white overflow-hidden">
        
        {/* Top macOS Micro Chrome & Isolation Badge */}
        <div className="flex items-center justify-between pb-2 border-b border-white/[0.12]">
          {/* macOS Window Squircle Dots (Zero circular pills, 12px squircle philosophy) */}
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-[2px] bg-white/25 hover:bg-white/40 transition-colors" />
            <span className="w-2.5 h-2.5 rounded-[2px] bg-white/25 hover:bg-white/40 transition-colors" />
            <span className="w-2.5 h-2.5 rounded-[2px] bg-white/25 hover:bg-white/40 transition-colors" />
          </div>

          {/* Engine Title Capsule */}
          <div className="bg-white/10 backdrop-blur-md px-2.5 py-0.5 rounded-xl border border-white/15 flex items-center gap-1.5 shadow-xs">
            <Terminal className="w-3 h-3 text-[#c47cf9]" />
            <span className="text-[10px] sm:text-[11px] font-mono tracking-wider text-white/95 uppercase font-medium">
              Amethyst Agent · v1.4
            </span>
          </div>

          {/* Air-Gapped Micro Status */}
          <div className="flex items-center gap-1.5 bg-emerald-500/15 border border-emerald-400/30 px-2 py-0.5 rounded-md">
            <span className="w-1.5 h-1.5 rounded-[2px] bg-emerald-400 animate-pulse" />
            <span className="text-[9px] font-mono text-emerald-300 font-medium">
              ISOLATED
            </span>
          </div>
        </div>

        {/* Part 2: User Instruction & Workspace Scope */}
        <div
          style={{
            opacity: p2,
            transform: `translateY(${(1 - p2) * 12}px)`,
          }}
          className="bg-white/[0.08] backdrop-blur-md rounded-xl p-3 border border-white/15 shadow-sm transition-all duration-300"
        >
          <div className="flex items-start gap-2.5">
            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-xl bg-gradient-to-br from-[#c47cf9] via-[#8b5cf6] to-[#561c8a] text-white flex items-center justify-center text-[10px] font-bold shrink-0 shadow-xs border border-white/30">
              W
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="font-heading font-medium text-xs sm:text-[13px] text-white tracking-tight">
                  Wayne
                </span>
                <span className="font-mono text-[9px] text-white/50">
                  ~/workspace/core
                </span>
              </div>
              <p className="font-body text-[11px] sm:text-xs text-white/85 mt-1 leading-snug">
                Synthesize today's repository commits, run type checks, and generate air-gapped release notes.
              </p>
            </div>
          </div>
        </div>

        {/* Part 3: Autonomous Execution Step Tag */}
        <div
          style={{
            opacity: p3,
            transform: `translateY(${(1 - p3) * 8}px) scale(${0.96 + p3 * 0.04})`,
          }}
          className="flex justify-end transition-all duration-300"
        >
          <span className="inline-flex items-center gap-1.5 text-[9px] sm:text-[10px] font-mono bg-white/10 backdrop-blur-md text-[#c47cf9] px-2.5 py-1 rounded-md border border-white/15 shadow-xs">
            <Command className="w-3 h-3 text-[#c47cf9]" />
            <span>&lt;&gt; git log | oxlint | llama-3.3</span>
          </span>
        </div>

        {/* Part 4: Verified Fulfillment Bubble */}
        <div
          style={{
            opacity: p4,
            transform: `translateY(${(1 - p4) * 12}px)`,
          }}
          className="bg-gradient-to-b from-white/[0.14] via-emerald-500/[0.06] to-white/[0.08] backdrop-blur-xl rounded-xl p-3 sm:p-3.5 border border-emerald-400/35 shadow-[0_12px_30px_-6px_rgba(16,185,129,0.18)] transition-all duration-300"
        >
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-300 font-heading">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Execution Verified · 0ms Egress</span>
            </div>
            <span className="text-[9px] font-mono text-white/50 bg-white/10 px-1.5 py-0.5 rounded-[2px]">
              184ms
            </span>
          </div>
          <p className="font-body text-[11px] sm:text-xs text-white/90 leading-snug">
            All 3 packages checked. 14 commits indexed. Saved to <span className="font-mono text-emerald-200">./docs/release.md</span> with zero external network packets.
          </p>
          <div className="mt-2.5 flex items-center justify-between pt-2 border-t border-white/10 text-[10px] font-mono text-white/70">
            <span>Local RAM: 1.2 GB</span>
            <span className="text-emerald-300 font-medium">100% In-Memory</span>
          </div>
        </div>

      </div>
    </div>
  );
}

// =========================================================================
// STAGE 2: INTEGRATIONS (Apple Control Center 6-Tile Grid)
// =========================================================================
function IntegrationsStage({ progress = 1, isMobile = false }) {
  const clampP = (min, max) => {
    if (progress <= min) return 0;
    if (progress >= max) return 1;
    return (progress - min) / (max - min);
  };

  const connectors = [
    {
      name: 'Terminal & Shell',
      detail: 'zsh / bash IPC',
      icon: Terminal,
      color: 'bg-purple-500/20 text-[#c47cf9] border-purple-400/30',
      active: '0ms socket',
    },
    {
      name: 'Filesystem',
      detail: 'Local vault & repos',
      icon: FolderCode,
      color: 'bg-blue-500/20 text-blue-300 border-blue-400/30',
      active: 'Direct I/O',
    },
    {
      name: 'VS Code & IDE',
      detail: 'Agent protocol',
      icon: Command,
      color: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30',
      active: 'Connected',
    },
    {
      name: 'Git Repositories',
      detail: 'Worktree diffs',
      icon: GitBranch,
      color: 'bg-orange-500/20 text-orange-300 border-orange-400/30',
      active: '4 repos',
    },
    {
      name: 'SQLite Memory',
      detail: 'Vector embeddings',
      icon: Database,
      color: 'bg-violet-500/20 text-violet-300 border-violet-400/30',
      active: 'In-Memory',
    },
    {
      name: 'Audio & Whisper',
      detail: 'Local transcription',
      icon: Volume2,
      color: 'bg-pink-500/20 text-pink-300 border-pink-400/30',
      active: 'Metal Accel',
    },
  ];

  const pChassis = clampP(0.0, 0.25);
  const pBottom = clampP(0.7, 0.95);

  return (
    <div
      style={{
        opacity: Math.max(0.2, pChassis),
        transform: `translateY(${(1 - pChassis) * 16}px) scale(${0.97 + pChassis * 0.03})`,
      }}
      className={`w-full flex flex-col items-center gap-3 transition-transform duration-300 ease-out select-none ${
        isMobile ? 'max-w-[340px]' : 'max-w-[440px]'
      }`}
    >
      {/* 6-Grid Connectors Container */}
      <div className={`grid grid-cols-2 ${isMobile ? 'gap-2' : 'gap-2.5'} w-full`}>
        {connectors.map((item, idx) => {
          const Icon = item.icon;
          const pItem = clampP(0.1 + idx * 0.1, 0.35 + idx * 0.1);
          return (
            <div
              key={item.name}
              style={{
                opacity: pItem,
                transform: `translateY(${(1 - pItem) * 12}px)`,
              }}
              className="bg-white/[0.10] backdrop-blur-2xl rounded-xl p-2.5 sm:p-3 border border-white/[0.20] shadow-[0_12px_30px_-6px_rgba(0,0,0,0.35)] flex items-center gap-2.5 hover:bg-white/[0.14] transition-all group"
            >
              <div
                className={`w-7 h-7 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center shrink-0 border ${item.color}`}
              >
                <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-heading font-medium text-[11px] sm:text-xs text-white truncate">
                  {item.name}
                </div>
                <div className="font-body text-[9px] sm:text-[10px] text-white/60 truncate">
                  {item.detail}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Apple-style Control Dock at Bottom */}
      <div
        style={{
          opacity: pBottom,
          transform: `translateY(${(1 - pBottom) * 10}px)`,
        }}
        className="w-full bg-white/[0.10] backdrop-blur-2xl rounded-xl px-4 py-2 border border-white/[0.18] shadow-md flex items-center justify-between font-mono text-[10px] sm:text-[11px] text-white/90"
      >
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-[2px] bg-emerald-400 animate-pulse" />
          <span className="font-semibold text-white">6 Native Connectors</span>
        </div>
        <span className="text-white/30">|</span>
        <span className="text-emerald-300 font-medium">Zero Cloud Relays</span>
      </div>
    </div>
  );
}

// =========================================================================
// STAGE 3: MODEL MESH (Apple Frontier Model Mesh Catalog)
// =========================================================================
function ModelsStage({ progress = 1, isMobile = false }) {
  const clampP = (min, max) => {
    if (progress <= min) return 0;
    if (progress >= max) return 1;
    return (progress - min) / (max - min);
  };

  const providers = [
    {
      name: 'Ollama Local',
      tag: 'Llama 3.3 70B · 100% Offline',
      icon: Terminal,
      color: 'bg-purple-500/20 text-[#c47cf9] border-purple-400/30',
    },
    {
      name: 'LM Studio',
      tag: 'Qwen 2.5 Coder · Metal/CUDA',
      icon: Cpu,
      color: 'bg-blue-500/20 text-blue-300 border-blue-400/30',
    },
    {
      name: 'Groq LPU',
      tag: '~500 tok/s · Ultra-Fast',
      icon: Zap,
      color: 'bg-orange-500/20 text-orange-300 border-orange-400/30',
    },
    {
      name: 'OpenCode Zen',
      tag: 'Extended context · Free Tier',
      icon: Globe,
      color: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30',
    },
    {
      name: 'Cloudflare Edge',
      tag: 'Workers AI · Auto-Failover',
      icon: Cloud,
      color: 'bg-amber-500/20 text-amber-300 border-amber-400/30',
    },
    {
      name: 'Custom Endpoint',
      tag: 'BYOK / vLLM / Localhost',
      icon: Plus,
      color: 'border border-dashed border-white/30 bg-white/5 text-white/70',
      isCustom: true,
    },
  ];

  const pChassis = clampP(0.0, 0.25);
  const pBottom = clampP(0.7, 0.95);

  return (
    <div
      style={{
        opacity: Math.max(0.2, pChassis),
        transform: `translateY(${(1 - pChassis) * 16}px) scale(${0.97 + pChassis * 0.03})`,
      }}
      className={`w-full flex flex-col gap-2.5 transition-transform duration-300 ease-out select-none ${
        isMobile ? 'max-w-[340px]' : 'max-w-[440px]'
      }`}
    >
      <div className="bg-white/[0.10] backdrop-blur-2xl rounded-[20px] p-3.5 sm:p-4 border border-white/[0.22] shadow-[0_24px_60px_-12px_rgba(0,0,0,0.45)] flex flex-col gap-2.5">
        
        {/* Header Strip */}
        <div className="flex items-center justify-between pb-2 border-b border-white/[0.12]">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#c47cf9]" />
            <span className="font-heading font-medium text-xs sm:text-[13px] text-white">
              Universal Model Mesh
            </span>
          </div>
          <span className="text-[9px] sm:text-[10px] font-mono bg-purple-500/20 text-[#c47cf9] border border-purple-400/30 px-2 py-0.5 rounded-full flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-[2px] bg-[#c47cf9] animate-pulse" />
            <span>Zero Lock-In</span>
          </span>
        </div>

        {/* 6 Grid Model Catalog */}
        <div className={`grid grid-cols-2 ${isMobile ? 'gap-1.5' : 'gap-2'} w-full`}>
          {providers.map((item, idx) => {
            const Icon = item.icon;
            const pItem = clampP(0.1 + idx * 0.1, 0.35 + idx * 0.1);
            return (
              <div
                key={item.name}
                style={{
                  opacity: pItem,
                  transform: `translateY(${(1 - pItem) * 10}px)`,
                }}
                className={`rounded-xl p-2 sm:p-2.5 border flex items-center gap-2 transition-all ${
                  item.isCustom
                    ? 'border-dashed border-white/25 bg-white/5'
                    : 'bg-white/[0.08] backdrop-blur-md border-white/15'
                }`}
              >
                <div
                  className={`w-6 h-6 sm:w-7 sm:h-7 rounded-lg flex items-center justify-center shrink-0 border ${item.color}`}
                >
                  <Icon className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-heading font-medium text-[10px] sm:text-[11px] text-white truncate">
                    {item.name}
                  </div>
                  <div className="font-body text-[8.5px] sm:text-[9.5px] text-white/60 truncate">
                    {item.tag}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Footer Info */}
        <div
          style={{
            opacity: pBottom,
            transform: `translateY(${(1 - pBottom) * 8}px)`,
          }}
          className="bg-white/5 rounded-xl px-3 py-1.5 border border-white/10 flex items-center justify-between font-mono text-[9px] sm:text-[10px] text-white/80"
        >
          <span className="text-emerald-300 font-medium">Automatic Fallover</span>
          <span className="text-white/40">·</span>
          <span>Zero Subscription Tolls</span>
        </div>

      </div>
    </div>
  );
}

// =========================================================================
// STAGE 4: PRIVATE MEMORY (Apple Sovereign Vector Vault)
// =========================================================================
function MemoryStage({ progress = 1, isMobile = false }) {
  const clampP = (min, max) => {
    if (progress <= min) return 0;
    if (progress >= max) return 1;
    return (progress - min) / (max - min);
  };

  const pChassis = clampP(0.0, 0.25);
  const pSearch = clampP(0.15, 0.45);
  const pBottom = clampP(0.7, 0.95);

  const memoryItems = [
    {
      title: 'Developer Configs & Preferences',
      meta: 'Shell keymaps, editor settings, project rules · #config',
      icon: User,
      color: 'bg-purple-500/20 text-[#c47cf9] border-purple-400/30',
    },
    {
      title: 'Indexed Workspace Markdown',
      meta: 'Obsidian notes, architectural ADRs & snippets · #vault',
      icon: FileText,
      color: 'bg-blue-500/20 text-blue-300 border-blue-400/30',
    },
    {
      title: 'Episodic Conversation Recall',
      meta: 'Synthesizes past context and user decisions · #episodic',
      icon: Database,
      color: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30',
    },
  ];

  return (
    <div
      style={{
        opacity: Math.max(0.2, pChassis),
        transform: `translateY(${(1 - pChassis) * 16}px) scale(${0.97 + pChassis * 0.03})`,
      }}
      className={`w-full flex flex-col gap-2.5 transition-transform duration-300 ease-out select-none ${
        isMobile ? 'max-w-[340px]' : 'max-w-[440px]'
      }`}
    >
      <div className="bg-white/[0.10] backdrop-blur-2xl rounded-[20px] p-3.5 sm:p-4 border border-white/[0.22] shadow-[0_24px_60px_-12px_rgba(0,0,0,0.45)] flex flex-col gap-2.5">
        
        {/* Header with Encryption Status */}
        <div className="flex items-center justify-between pb-2 border-b border-white/[0.12]">
          <div className="flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-[#c47cf9]" />
            <span className="font-heading font-medium text-xs sm:text-[13px] text-white">
              Private Memory & Local Vault
            </span>
          </div>
          <span className="text-[9px] sm:text-[10px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-2 py-0.5 rounded-full flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-[2px] bg-emerald-400 animate-pulse" />
            <span>Air-Gapped</span>
          </span>
        </div>

        {/* Semantic Search Mockup */}
        <div
          style={{
            opacity: pSearch,
            transform: `translateY(${(1 - pSearch) * 10}px)`,
          }}
          className="flex items-center gap-2 bg-white/[0.08] backdrop-blur-md rounded-xl px-2.5 py-1.5 border border-white/15"
        >
          <Search className="w-3.5 h-3.5 text-white/50 shrink-0" />
          <span className="font-body text-[10.5px] sm:text-[11px] text-white/80 truncate">
            "Find worktree commands & yesterday's UI design notes..."
          </span>
        </div>

        {/* 3 Memory Layers */}
        <div className="flex flex-col gap-1.5 w-full">
          {memoryItems.map((item, idx) => {
            const Icon = item.icon;
            const pItem = clampP(0.25 + idx * 0.15, 0.55 + idx * 0.15);
            return (
              <div
                key={item.title}
                style={{
                  opacity: pItem,
                  transform: `translateY(${(1 - pItem) * 8}px)`,
                }}
                className="bg-white/[0.08] backdrop-blur-md rounded-xl p-2 sm:p-2.5 border border-white/15 flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <div
                    className={`w-6 h-6 sm:w-7 sm:h-7 rounded-lg flex items-center justify-center shrink-0 border ${item.color}`}
                  >
                    <Icon className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-heading font-medium text-[10.5px] sm:text-[11px] text-white truncate">
                      {item.title}
                    </div>
                    <div className="font-body text-[8.5px] sm:text-[9.5px] text-white/60 truncate">
                      {item.meta}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Hardware Enclave Note */}
        <div
          style={{
            opacity: pBottom,
            transform: `translateY(${(1 - pBottom) * 8}px)`,
          }}
          className="grid grid-cols-2 gap-1.5 pt-1.5 border-t border-white/10 text-left"
        >
          <div className="bg-white/5 rounded-lg p-1.5 border border-white/10">
            <span className="text-[8px] font-mono text-white/50 block">VECTOR DB</span>
            <span className="text-[10px] font-semibold text-emerald-300 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" />
              <span>SQLite In-Memory</span>
            </span>
          </div>
          <div className="bg-white/5 rounded-lg p-1.5 border border-white/10">
            <span className="text-[8px] font-mono text-white/50 block">EGRESS</span>
            <span className="text-[10px] font-semibold text-white">
              0KB Network Packets
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}

// =========================================================================
// MAIN EXPORT: ABOUT SECTION COMPONENT
// =========================================================================
export default function AboutSection() {
  const containerRef = useRef(null);
  const [activeTab, setActiveTab] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);
  const [stageProgress, setStageProgress] = useState(1);
  const isClickingTab = useRef(false);

  // Responsive desktop detection
  useEffect(() => {
    const checkDesktop = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    checkDesktop();
    window.addEventListener('resize', checkDesktop);
    return () => window.removeEventListener('resize', checkDesktop);
  }, []);

  // Motion scroll progress across the pinned runway
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Silky spring physics for smooth scroll scrub without micro-stutters
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.4,
  });

  // Synchronize scroll progress to active tab and internal sub-part unmasking
  useEffect(() => {
    if (!isDesktop) return;

    const unsubscribe = smoothProgress.on('change', (latest) => {
      // Map global progress 0 -> 1 into 4 tabs
      const stepIndex = Math.min(3, Math.max(0, Math.floor(latest * 4)));
      if (!isClickingTab.current && stepIndex !== activeTab) {
        setActiveTab(stepIndex);
      }

      // Calculate localized sub-progress within the active slice (0.0 -> 1.0)
      const sliceStart = stepIndex * 0.25;
      const localProg = Math.min(1, Math.max(0, (latest - sliceStart) / 0.25));
      setStageProgress(localProg);
    });

    return () => unsubscribe();
  }, [isDesktop, smoothProgress, activeTab]);

  // Tab click handler with smooth target scroll
  const handleTabClick = useCallback(
    (index) => {
      setActiveTab(index);
      setStageProgress(1);

      if (!isDesktop || !containerRef.current) return;

      isClickingTab.current = true;
      const containerTop = containerRef.current.offsetTop;
      const containerHeight = containerRef.current.offsetHeight;
      const targetScroll =
        containerTop + (index / 4) * (containerHeight - window.innerHeight) + 40;

      window.scrollTo({
        top: targetScroll,
        behavior: 'smooth',
      });

      setTimeout(() => {
        isClickingTab.current = false;
      }, 700);
    },
    [isDesktop]
  );

  // Touch Swipe for Mobile
  const handleDragEnd = (_, info) => {
    const threshold = 40;
    if (info.offset.x < -threshold) {
      setActiveTab((prev) => Math.min(ABOUT_TABS.length - 1, prev + 1));
    } else if (info.offset.x > threshold) {
      setActiveTab((prev) => Math.max(0, prev - 1));
    }
  };

  return (
    <section
      ref={containerRef}
      id="about-experience"
      className={`relative w-full bg-[#F7F7F5] select-none ${
        isDesktop ? 'h-[280vh]' : 'py-6'
      }`}
    >
      {/* ========================================================
          DESKTOP VIEWPORT PINNED RUNWAY (>= 1024px)
         ======================================================== */}
      {isDesktop ? (
        <div className="sticky top-3 h-[calc(100vh-24px)] w-full px-2 sm:px-2.5 md:px-3 flex items-center justify-center">
          <div className="w-full h-full grid grid-cols-12 gap-3.5 max-w-[1680px] mx-auto">
            
            {/* ========================================================
                LEFT BENTO CARD: TABS & EDITORIAL NARRATIVE
               ======================================================== */}
            <div className="col-span-6 bg-white rounded-[20px] border border-black/[0.08] shadow-[0_12px_36px_-10px_rgba(0,0,0,0.06)] p-8 md:p-10 flex flex-col justify-between overflow-hidden">
              <div>
                {/* 4 Tabs Bar at Top */}
                <div className="grid grid-cols-4 gap-2 border-b border-black/[0.06] pb-3">
                  {ABOUT_TABS.map((tab, idx) => {
                    const isActive = activeTab === idx;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => handleTabClick(idx)}
                        className="group relative text-left py-2 px-1 focus:outline-none cursor-pointer transition-colors"
                      >
                        <div className="flex flex-col">
                          <span
                            className={`font-heading text-xs sm:text-sm tracking-tight transition-colors ${
                              isActive
                                ? 'font-semibold text-[#181F2F]'
                                : 'font-normal text-neutral-400 group-hover:text-neutral-700'
                            }`}
                          >
                            {tab.tabLabel}
                          </span>
                          <span className="font-body text-[10px] sm:text-[11px] text-neutral-400 font-normal truncate mt-0.5">
                            {tab.tabSublabel}
                          </span>
                        </div>

                        {/* Active Sliding Squircle Indicator (Amethyst Brand Purple #873FFF) */}
                        {isActive && (
                          <motion.div
                            layoutId="active-about-indicator-line"
                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                            className="absolute -bottom-[13px] left-0 right-0 h-[2.5px] bg-[#873FFF] rounded-[2px]"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Editorial Headline & Narrative Copy */}
                <div className="mt-12 md:mt-20 min-h-[220px]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={ABOUT_TABS[activeTab].id}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <h2 className="font-heading font-medium text-4xl sm:text-5xl md:text-[52px] text-[#181F2F] tracking-tight leading-[1.04]">
                        {ABOUT_TABS[activeTab].heading}
                      </h2>
                      <p className="font-body text-sm sm:text-base text-[#181F2F]/80 leading-relaxed max-w-lg mt-5">
                        {ABOUT_TABS[activeTab].description}
                      </p>

                      {/* Micro-Metrics Bar */}
                      <div className="grid grid-cols-3 gap-3 mt-8 pt-6 border-t border-black/[0.06] max-w-lg">
                        {ABOUT_TABS[activeTab].metrics.map((m) => (
                          <div key={m.label} className="flex flex-col">
                            <span className="font-heading font-bold text-base sm:text-lg text-[#181F2F]">
                              {m.value}
                            </span>
                            <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-wider mt-0.5">
                              {m.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Bottom CTA Button: Cult UI OrganicButton Themed to Amethyst */}
              <div className="pt-6">
                <OrganicButton
                  href={ABOUT_TABS[activeTab].href}
                  label={ABOUT_TABS[activeTab].cta}
                  variantColor="amethyst"
                  size="sm"
                  icon={
                    <ArrowRight className="w-4 h-4 text-white group-hover/organic:translate-x-1 transition-transform duration-200" />
                  }
                />
              </div>
            </div>

            {/* ========================================================
                RIGHT BENTO CARD: 3D TEXTURED AMETHYST GRADIENT & APPLE GLASS STAGE
               ======================================================== */}
            <div className="col-span-6 rounded-[20px] overflow-hidden relative h-full border border-black/[0.08] shadow-[0_12px_36px_-10px_rgba(0,0,0,0.06)] flex items-center justify-center p-6 md:p-8">
              
              {/* Textured Amethyst Logo Gradient Backdrop */}
              <TexturedAmethystBackground />

              {/* Centered Apple Glass Interactive Window */}
              <div className="relative z-10 w-full flex items-center justify-center">
                <AnimatePresence mode="wait" initial={false}>
                  {activeTab === 0 && (
                    <motion.div
                      key="ws"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="w-full flex justify-center"
                    >
                      <AgentWorkspaceStage progress={stageProgress} />
                    </motion.div>
                  )}
                  {activeTab === 1 && (
                    <motion.div
                      key="integ"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="w-full flex justify-center"
                    >
                      <IntegrationsStage progress={stageProgress} />
                    </motion.div>
                  )}
                  {activeTab === 2 && (
                    <motion.div
                      key="mod"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="w-full flex justify-center"
                    >
                      <ModelsStage progress={stageProgress} />
                    </motion.div>
                  )}
                  {activeTab === 3 && (
                    <motion.div
                      key="mem"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="w-full flex justify-center"
                    >
                      <MemoryStage progress={stageProgress} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>

          </div>
        </div>
      ) : (
        /* ========================================================
            MOBILE VIEWPORT BENTO CARD (< 1024px)
           ======================================================== */
        <div className="w-full px-2 sm:px-3">
          <div className="w-full max-w-xl mx-auto bg-white rounded-[20px] border border-black/[0.08] shadow-[0_12px_36px_-10px_rgba(0,0,0,0.06)] p-4 sm:p-5 flex flex-col gap-3.5 overflow-hidden">
            
            {/* Top: Sleek Segmented Squircle Tab Bar */}
            <div className="w-full bg-[#F5F6F4] p-1 rounded-xl flex items-center gap-1 border border-black/[0.04]">
              {ABOUT_TABS.map((tab, idx) => {
                const isActive = activeTab === idx;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(idx)}
                    className={`relative flex-1 py-1.5 px-1 rounded-lg text-center transition-all cursor-pointer focus:outline-none ${
                      isActive ? 'text-[#181F2F]' : 'text-neutral-500 hover:text-neutral-800'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="mobile-about-tab-indicator"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 bg-white rounded-lg shadow-xs border border-black/[0.06]"
                      />
                    )}
                    <span className="relative z-10 font-heading text-[11px] sm:text-xs font-semibold tracking-tight block truncate">
                      {tab.tabLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Middle: Textured Amethyst Stage with Touch Swipe */}
            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={handleDragEnd}
              className="relative w-full min-h-[340px] rounded-2xl overflow-hidden border border-black/[0.08] shadow-inner flex items-center justify-center p-3 sm:p-4 select-none cursor-grab active:cursor-grabbing"
            >
              <TexturedAmethystBackground />

              {/* Floating UI Elements inside */}
              <div className="relative z-10 w-full flex items-center justify-center">
                <AnimatePresence mode="wait" initial={false}>
                  {activeTab === 0 && <AgentWorkspaceStage key="ws-m" progress={1} isMobile />}
                  {activeTab === 1 && <IntegrationsStage key="integ-m" progress={1} isMobile />}
                  {activeTab === 2 && <ModelsStage key="mod-m" progress={1} isMobile />}
                  {activeTab === 3 && <MemoryStage key="mem-m" progress={1} isMobile />}
                </AnimatePresence>
              </div>

              {/* Step Badge & Progress Indicators */}
              <div className="absolute bottom-2 inset-x-0 flex items-center justify-between px-3 pointer-events-none z-20">
                <span className="text-[10px] font-mono font-medium text-white/90 bg-white/10 backdrop-blur-md px-2 py-0.5 rounded-md border border-white/15 shadow-xs">
                  {activeTab + 1} / {ABOUT_TABS.length}
                </span>

                {/* Progress Indicators (Strict Squircle Dashes per wayn-design-system) */}
                <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-2 py-1 rounded-md border border-white/10">
                  {ABOUT_TABS.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActiveTab(i)}
                      className={`h-1.5 rounded-[2px] transition-all duration-300 pointer-events-auto cursor-pointer ${
                        activeTab === i ? 'w-4 bg-[#c47cf9]' : 'w-1.5 bg-white/40'
                      }`}
                      aria-label={`Jump to tab ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Bottom: Dynamic Narrative & Action Row */}
            <div className="flex flex-col gap-2.5 pt-1">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={ABOUT_TABS[activeTab].id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-heading font-medium text-2xl sm:text-3xl text-[#181F2F] tracking-tight">
                      {ABOUT_TABS[activeTab].heading}
                    </h3>
                    <span className="text-[11px] font-mono text-[#873FFF] font-medium shrink-0">
                      {ABOUT_TABS[activeTab].tabSublabel}
                    </span>
                  </div>
                  <p className="font-body text-xs sm:text-sm text-[#181F2F]/75 leading-relaxed mt-1.5">
                    {ABOUT_TABS[activeTab].description}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Action Buttons Row */}
              <div className="pt-2 flex items-center justify-between gap-3 border-t border-black/[0.05]">
                <a
                  href={ABOUT_TABS[activeTab].href}
                  className="bg-[#181F2F] hover:bg-[#121622] text-white px-5 py-2.5 rounded-xl font-heading text-xs font-semibold tracking-wide flex items-center gap-2 shadow-xs transition-all active:scale-95 cursor-pointer"
                >
                  <span>{ABOUT_TABS[activeTab].cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-white/70" />
                </a>

                {/* Arrow Step Navigation */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setActiveTab((prev) => Math.max(0, prev - 1))}
                    disabled={activeTab === 0}
                    aria-label="Previous tab"
                    className="w-8 h-8 rounded-xl bg-neutral-100 hover:bg-neutral-200 disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center text-[#181F2F] transition-all cursor-pointer active:scale-95"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveTab((prev) =>
                        Math.min(ABOUT_TABS.length - 1, prev + 1)
                      )
                    }
                    disabled={activeTab === ABOUT_TABS.length - 1}
                    aria-label="Next tab"
                    className="w-8 h-8 rounded-xl bg-neutral-100 hover:bg-neutral-200 disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center text-[#181F2F] transition-all cursor-pointer active:scale-95"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
