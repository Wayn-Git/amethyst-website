import React from 'react';
import { motion } from 'motion/react';
import { Cpu, Terminal, HardDrive } from 'lucide-react';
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
      staggerChildren: 0.08,
      delayChildren: 0.02,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 16,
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
    <div className="w-full h-48 bg-neutral-100/80 rounded-xl p-4 flex flex-col justify-between border border-black/[0.04] relative overflow-hidden select-none">
      <div className="absolute inset-0 pointer-events-none shimmer-effect opacity-25 z-10" />
      <div className="flex items-center justify-between pb-3 border-b border-black/[0.06] relative z-20">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-[2px] bg-neutral-300" />
          <span className="w-2.5 h-2.5 rounded-[2px] bg-neutral-300" />
          <span className="w-2.5 h-2.5 rounded-[2px] bg-neutral-300" />
        </div>
        <div className="h-4 w-28 rounded-md bg-neutral-200/90" />
      </div>

      <div className="space-y-2.5 py-2 relative z-20">
        <div className="flex items-center justify-between">
          <div className="h-3 w-36 rounded-md bg-neutral-300" />
          <div className="h-3 w-14 rounded-md bg-neutral-200" />
        </div>
        <div className="h-2 w-48 rounded-[2px] bg-neutral-200" />
        <div className="h-2 w-40 rounded-[2px] bg-neutral-200" />
      </div>

      <div className="p-2.5 rounded-lg bg-white/80 border border-black/[0.04] flex items-center justify-between relative z-20">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-[2px] bg-neutral-400" />
          <div className="h-2.5 w-24 rounded-[2px] bg-neutral-300" />
        </div>
        <div className="h-2 w-16 rounded-[2px] bg-neutral-300" />
      </div>
    </div>
  );
}

// Modern Grey Skeleton 2: Unified Local Event Bus Wireframe (127.0.0.1)
function LocalHarnessWireframe() {
  return (
    <div className="w-full h-48 bg-neutral-100/80 rounded-xl p-4 flex flex-col justify-between border border-black/[0.04] relative overflow-hidden select-none">
      <div className="absolute inset-0 pointer-events-none shimmer-effect opacity-25 z-10" />
      <div className="flex items-center justify-between pb-3 border-b border-black/[0.06] relative z-20">
        <div className="h-3.5 w-24 rounded-md bg-neutral-300" />
        <div className="h-3 w-16 rounded-md bg-neutral-200" />
      </div>

      {/* Modular Hub Nodes Wireframe */}
      <div className="grid grid-cols-3 gap-2 py-1 relative z-20">
        <div className="p-2.5 rounded-lg bg-white/90 border border-black/[0.04] space-y-1.5 flex flex-col items-center text-center">
          <div className="w-5 h-5 rounded-md bg-neutral-200" />
          <div className="h-2 w-10 rounded-[2px] bg-neutral-300" />
        </div>
        <div className="p-2.5 rounded-lg bg-white/90 border border-black/[0.04] space-y-1.5 flex flex-col items-center text-center">
          <div className="w-5 h-5 rounded-md bg-neutral-300" />
          <div className="h-2 w-12 rounded-[2px] bg-neutral-300" />
        </div>
        <div className="p-2.5 rounded-lg bg-white/90 border border-black/[0.04] space-y-1.5 flex flex-col items-center text-center">
          <div className="w-5 h-5 rounded-md bg-neutral-200" />
          <div className="h-2 w-10 rounded-[2px] bg-neutral-300" />
        </div>
      </div>

      <div className="p-2.5 rounded-lg bg-white/80 border border-black/[0.04] flex items-center justify-between relative z-20">
        <div className="h-2.5 w-28 rounded-[2px] bg-neutral-300" />
        <div className="h-2 w-12 rounded-[2px] bg-neutral-300" />
      </div>
    </div>
  );
}

// Modern Grey Skeleton 3: Air-Gapped Local Storage Partition Wireframe
function StorageVaultWireframe() {
  return (
    <div className="w-full h-48 bg-neutral-100/80 rounded-xl p-4 flex flex-col justify-between border border-black/[0.04] relative overflow-hidden select-none">
      <div className="absolute inset-0 pointer-events-none shimmer-effect opacity-25 z-10" />
      <div className="flex items-center justify-between pb-3 border-b border-black/[0.06] relative z-20">
        <div className="flex items-center gap-2">
          <div className="w-3.5 h-3.5 rounded-[2px] bg-neutral-300" />
          <div className="h-3 w-28 rounded-md bg-neutral-300" />
        </div>
        <div className="h-3 w-14 rounded-md bg-neutral-200" />
      </div>

      <div className="space-y-2 py-1 relative z-20">
        <div className="flex items-center justify-between p-2 rounded-lg bg-white/80 border border-black/[0.03]">
          <div className="h-2 w-32 rounded-[2px] bg-neutral-300" />
          <div className="h-2 w-10 rounded-[2px] bg-neutral-200" />
        </div>
        <div className="flex items-center justify-between p-2 rounded-lg bg-white/80 border border-black/[0.03]">
          <div className="h-2 w-28 rounded-[2px] bg-neutral-300" />
          <div className="h-2 w-12 rounded-[2px] bg-neutral-200" />
        </div>
      </div>

      <div className="p-2.5 rounded-lg bg-white/80 border border-black/[0.04] flex items-center justify-between relative z-20">
        <div className="h-2.5 w-32 rounded-[2px] bg-neutral-300" />
        <div className="h-2 w-14 rounded-[2px] bg-neutral-300" />
      </div>
    </div>
  );
}

export default function HowItWorksSection() {
  const cards = [
    {
      id: 'machine',
      icon: <Cpu className="w-4 h-4 text-neutral-600" />,
      title: 'Your agents, your machine',
      text: 'Bots run on the claude, codex, and grok CLIs already installed on your computer, using your logins and subscriptions, with zero proxy in the middle.',
      illustration: <AgentRuntimeWireframe />,
    },
    {
      id: 'harness',
      icon: <Terminal className="w-4 h-4 text-neutral-600" />,
      title: 'One local harness',
      text: 'A single lightweight daemon on 127.0.0.1 orchestrates every agent process and normalizes provider APIs into a unified reactive stream.',
      illustration: <LocalHarnessWireframe />,
    },
    {
      id: 'storage',
      icon: <HardDrive className="w-4 h-4 text-neutral-600" />,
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
        {/* Section Heading with ZERO indicator badges */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={sectionViewport}
          transition={{ duration: 0.7, ease: motionTokens.ease.enter }}
          className="mb-14 sm:mb-18 text-center max-w-3xl mx-auto transform-gpu"
        >
          <h2 className="font-heading font-medium text-3xl sm:text-5xl tracking-tight text-[#181F2F] mb-4">
            Ask in one line. It picks the tools. You see what it did.
          </h2>
          <p className="font-body text-base text-neutral-600 leading-relaxed">
            Deterministic state machines replace stochastic prompt chaining. You get predictable, verifiable steps every turn.
          </p>
        </motion.div>

        {/* 3 Pillars Grid with Apple-like Staggered Entry and Silky Motion */}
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
              whileHover={{ y: -4, transition: { duration: 0.25, ease: motionTokens.ease.enter } }}
              className="flex flex-col group p-6 rounded-2xl bg-white border border-black/[0.08] shadow-[0_12px_36px_rgba(18,22,33,0.04)] hover:shadow-[0_20px_48px_rgba(18,22,33,0.08)] hover:border-black/[0.12] transition-[box-shadow,border-color] duration-300 transform-gpu backface-hidden"
              style={{ willChange: 'transform, opacity' }}
            >
              {/* Wireframe Stage */}
              <div className="w-full mb-6">
                {card.illustration}
              </div>

              {/* Title with Icon */}
              <div className="flex items-center gap-2.5 mb-2.5">
                <span className="p-1.5 rounded-md bg-neutral-100 shrink-0">
                  {card.icon}
                </span>
                <h3 className="font-heading font-semibold text-base sm:text-lg text-[#181F2F] tracking-tight">
                  {card.title}
                </h3>
              </div>

              {/* Body Text */}
              <p className="font-body text-xs sm:text-[13.5px] text-neutral-600 leading-relaxed">
                {card.text}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
