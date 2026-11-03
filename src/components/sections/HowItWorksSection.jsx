import React from 'react';
import { motion } from 'motion/react';
import { Cpu, Terminal, HardDrive, Zap, ShieldCheck } from 'lucide-react';
import { motionTokens } from '../ui/motion-tokens';

// Viewport trigger tuned for early, silky smooth Apple-like scroll reveals
const sectionViewport = {
  once: true,
  amount: 0.1,
  margin: '0px 0px -40px 0px',
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: motionTokens.ease.enter,
    },
  },
};

// Modern Grey Skeleton 1: Autonomous Agent Daemon Runtime Wireframe
function AgentRuntimeWireframe() {
  return (
    <div className="w-full h-48 bg-neutral-100/80 rounded-xl p-4 flex flex-col justify-between border border-black/[0.06] relative overflow-hidden select-none">
      {/* Header bar */}
      <div className="flex items-center justify-between pb-3 border-b border-black/[0.06]">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-[3px] bg-red-400/80" />
          <span className="w-2.5 h-2.5 rounded-[3px] bg-yellow-400/80" />
          <span className="w-2.5 h-2.5 rounded-[3px] bg-emerald-400/80" />
        </div>
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-[2px] bg-emerald-500" />
          <span className="font-mono text-[10px] text-neutral-500 uppercase tracking-wider">amethystd · active</span>
        </div>
      </div>

      {/* Execution Steps */}
      <div className="space-y-2 py-1 font-mono text-[11px]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-[#873FFF] font-bold">➜</span>
            <span className="text-neutral-700 font-medium">daemon --local-ipc</span>
          </div>
          <span className="text-emerald-600 font-semibold text-[10px]">60 FPS</span>
        </div>

        <div className="w-full bg-neutral-200/80 h-1.5 rounded-[2px] overflow-hidden">
          <div className="h-full bg-[#873FFF] w-[84%] rounded-[2px]" />
        </div>

        <div className="flex items-center justify-between text-[10px] text-neutral-400">
          <span>0ms cloud queue</span>
          <span>PID: 10429</span>
        </div>
      </div>

      {/* Footer Status */}
      <div className="p-2.5 rounded-lg bg-white/95 border border-black/[0.05] flex items-center justify-between shadow-2xs font-mono text-[11px]">
        <div className="flex items-center gap-2">
          <span className="text-emerald-500 font-bold">✔</span>
          <span className="text-neutral-700">All local agent tasks queued</span>
        </div>
        <span className="font-mono text-[10px] text-neutral-400">READY</span>
      </div>
    </div>
  );
}

// Modern Grey Skeleton 2: Unified Local Event Bus Wireframe (127.0.0.1)
function LocalHarnessWireframe() {
  return (
    <div className="w-full h-48 bg-neutral-100/80 rounded-xl p-4 flex flex-col justify-between border border-black/[0.06] relative overflow-hidden select-none">
      {/* Header bar */}
      <div className="flex items-center justify-between pb-3 border-b border-black/[0.06]">
        <span className="font-mono text-[11px] font-semibold text-neutral-700">127.0.0.1 · LOCAL BUS</span>
        <span className="font-mono text-[10px] text-emerald-600 font-medium">REACTIVE STREAM</span>
      </div>

      {/* Modular Hub Nodes */}
      <div className="grid grid-cols-3 gap-2.5 py-1">
        {[
          { label: 'Claude CLI', status: 'IPC' },
          { label: 'Ollama', status: 'SOCKET' },
          { label: 'Codex', status: 'PIPE' },
        ].map((node, i) => (
          <div
            key={i}
            className="p-3 rounded-lg bg-white/95 border border-black/[0.06] flex flex-col items-center text-center shadow-2xs"
          >
            <div className="w-6 h-6 rounded-md bg-neutral-100 flex items-center justify-center mb-1.5">
              <Cpu className="w-3.5 h-3.5 text-neutral-700" />
            </div>
            <span className="font-mono text-[10px] text-neutral-800 font-medium">{node.label}</span>
            <span className="font-mono text-[9px] text-neutral-400">{node.status}</span>
          </div>
        ))}
      </div>

      {/* Footer Status */}
      <div className="p-2.5 rounded-lg bg-white/95 border border-black/[0.05] flex items-center justify-between shadow-2xs font-mono text-[11px]">
        <div className="flex items-center gap-2">
          <Zap className="w-3 h-3 text-[#873FFF]" />
          <span className="text-neutral-600">Zero proxy in middle</span>
        </div>
        <span className="text-neutral-400 text-[10px]">IPC FAST</span>
      </div>
    </div>
  );
}

// Modern Grey Skeleton 3: Air-Gapped Local Storage Partition Wireframe
function StorageVaultWireframe() {
  return (
    <div className="w-full h-48 bg-neutral-100/80 rounded-xl p-4 flex flex-col justify-between border border-black/[0.06] relative overflow-hidden select-none">
      {/* Header bar */}
      <div className="flex items-center justify-between pb-3 border-b border-black/[0.06]">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-[#873FFF]" />
          <span className="font-mono text-[11px] font-semibold text-neutral-700">~/.amethyst/vault</span>
        </div>
        <span className="font-mono text-[10px] text-emerald-600 font-medium">AIR-GAPPED</span>
      </div>

      {/* Encrypted Vault Partition Rows */}
      <div className="space-y-2 py-1 font-mono text-[11px]">
        <div className="flex items-center justify-between p-2 rounded-lg bg-white/95 border border-black/[0.04] shadow-2xs">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-[2px] bg-emerald-500" />
            <span className="text-neutral-700 text-xs">sqlite-vec vector index</span>
          </div>
          <span className="text-neutral-400 text-[10px]">LOCAL SSD</span>
        </div>

        <div className="flex items-center justify-between p-2 rounded-lg bg-white/95 border border-black/[0.04] shadow-2xs">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-[2px] bg-[#873FFF]" />
            <span className="text-neutral-700 text-xs">OS Keychain API keys</span>
          </div>
          <span className="text-neutral-400 text-[10px]">ENCRYPTED</span>
        </div>
      </div>

      {/* Footer Status */}
      <div className="p-2.5 rounded-lg bg-white/95 border border-black/[0.05] flex items-center justify-between shadow-2xs font-mono text-[11px]">
        <span className="text-neutral-600">Zero telemetry egress</span>
        <span className="text-emerald-600 font-medium">100% PRIVATE</span>
      </div>
    </div>
  );
}

export default function HowItWorksSection() {
  const cards = [
    {
      id: 'machine',
      icon: <Cpu className="w-4 h-4 text-[#873FFF]" />,
      title: 'Your agents, your machine',
      text: 'Bots run on the claude, codex, and grok CLIs already installed on your computer, using your logins and subscriptions, with zero proxy in the middle.',
      illustration: <AgentRuntimeWireframe />,
    },
    {
      id: 'harness',
      icon: <Terminal className="w-4 h-4 text-[#873FFF]" />,
      title: 'One local harness',
      text: 'A single lightweight daemon on 127.0.0.1 orchestrates every agent process and normalizes provider APIs into a unified reactive stream.',
      illustration: <LocalHarnessWireframe />,
    },
    {
      id: 'storage',
      icon: <HardDrive className="w-4 h-4 text-[#873FFF]" />,
      title: 'Nothing leaves unless you send it',
      text: 'Transcripts, keys, and events live in ~/.amethyst on your own SSD. Local-first is the architecture, not an optional toggle.',
      illustration: <StorageVaultWireframe />,
    },
  ];

  return (
    <section
      id="how-it-works"
      className="w-full bg-[#F7F7F5] text-[#181F2F] py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-black/[0.06] relative"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={sectionViewport}
          transition={{ duration: 0.7, ease: motionTokens.ease.enter }}
          className="mb-14 sm:mb-18 text-center max-w-3xl mx-auto transform-gpu"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#873FFF]/10 border border-[#873FFF]/20 text-[#873FFF] text-xs font-mono font-medium tracking-widest uppercase mb-3">
            <span>DETERMINISTIC CONTROL</span>
          </div>
          <h2 className="font-heading font-medium text-3xl sm:text-5xl tracking-tight text-[#181F2F] mb-4">
            Ask in one line. It picks the tools. You see what it did.
          </h2>
          <p className="font-body text-base text-neutral-600 leading-relaxed">
            Deterministic state machines replace stochastic prompt chaining. You get predictable, verifiable steps every turn.
          </p>
        </motion.div>

        {/* 3 Pillars Grid with Apple-like Staggered Entry and 3D Tilt Spring Physics */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewport}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8"
        >
          {cards.map((card) => (
            <motion.div
              key={card.id}
              variants={cardVariants}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              whileTap={{ scale: 0.98 }}
              className="flex flex-col group p-6 sm:p-7 rounded-[20px] bg-white border border-black/[0.06] hover:border-black/15 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] cursor-pointer transition-colors duration-200"
            >
              {/* Wireframe Stage */}
              <div className="w-full mb-6">
                {card.illustration}
              </div>

              {/* Title with Icon */}
              <div className="flex items-center gap-3 mb-2.5">
                <span className="p-2 rounded-xl bg-[#873FFF]/10 shrink-0">
                  {card.icon}
                </span>
                <h3 className="font-heading font-semibold text-lg text-[#181F2F] tracking-tight">
                  {card.title}
                </h3>
              </div>

              {/* Body Text */}
              <p className="font-body text-xs sm:text-[14px] text-neutral-600 leading-relaxed">
                {card.text}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
