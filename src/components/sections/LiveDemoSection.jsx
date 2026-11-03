import React from 'react';
import { motion } from 'motion/react';
import { enter, SCROLL_VIEWPORT } from '../../lib/reveal';
import { Terminal, Shield, Cpu, Sparkles } from 'lucide-react';

export default function LiveDemoSection() {
  return (
    <section
      id="demo"
      className="relative w-full py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#F7F7F5] text-[#181F2F] border-t border-black/[0.06] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Heading & Subtext */}
        <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#873FFF]/10 border border-[#873FFF]/20 text-[#873FFF] text-xs font-mono font-medium tracking-widest uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>LOCAL RUNTIME CHECKPOINT</span>
          </div>

          <motion.h2
            variants={enter}
            initial="hidden"
            whileInView="visible"
            viewport={SCROLL_VIEWPORT}
            className="font-heading font-normal text-3xl sm:text-5xl md:text-6xl text-[#181F2F] tracking-tight leading-[1.08] mb-5"
          >
            Full workspace runtime,{' '}
            <span className="font-light text-neutral-500 italic">zero remote handoffs.</span>
          </motion.h2>

          <motion.p
            variants={enter}
            initial="hidden"
            whileInView="visible"
            viewport={SCROLL_VIEWPORT}
            className="font-body text-base sm:text-lg text-neutral-600 leading-relaxed max-w-2xl mx-auto"
          >
            Every mutating command, disk modification, or API invocation runs through a
            deterministic permission checkpoint. Nothing modifies your files without your explicit permission.
          </motion.p>
        </div>

        {/* ===================================================================
            ANIMATED WORKSPACE WIREFRAME STAGE
           =================================================================== */}
        <motion.div
          variants={enter}
          initial="hidden"
          whileInView="visible"
          viewport={SCROLL_VIEWPORT}
          whileHover={{ y: -4 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="relative max-w-5xl mx-auto rounded-[20px] bg-white border border-black/[0.08] shadow-[0_12px_40px_rgba(18,22,33,0.04)] overflow-hidden select-none"
        >
          {/* Subtle Ambient Shimmer */}
          <div className="absolute inset-0 pointer-events-none shimmer-effect opacity-35 z-10" />

          {/* Clean Window Title Bar */}
          <div className="h-11 px-5 bg-neutral-50/90 border-b border-black/[0.06] flex items-center justify-between">
            {/* 3 Grey Window Controls */}
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-[3px] bg-red-400/80" />
              <span className="w-2.5 h-2.5 rounded-[3px] bg-yellow-400/80" />
              <span className="w-2.5 h-2.5 rounded-[3px] bg-emerald-400/80" />
            </div>

            {/* Centered URL Bar with Live Status */}
            <div className="h-6 px-4 rounded-md bg-white border border-black/[0.06] flex items-center gap-2 font-mono text-[11px] text-neutral-600 shadow-2xs">
              <span className="w-2 h-2 rounded-[2px] bg-emerald-500" />
              <span>amethyst://workspace · local sandbox</span>
            </div>

            {/* Right Status Pill */}
            <div className="flex items-center gap-1.5 font-mono text-[10px] text-neutral-500">
              <Shield className="w-3.5 h-3.5 text-[#873FFF]" />
              <span>Gated</span>
            </div>
          </div>

          {/* Canvas Body */}
          <div className="p-6 sm:p-8 space-y-6 sm:space-y-8">
            {/* 1. Header Row */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-black/[0.06]">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#873FFF]/10 border border-[#873FFF]/20 flex items-center justify-center text-[#873FFF] shrink-0">
                  <Terminal className="w-6 h-6 stroke-[2]" />
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-lg text-[#181F2F]">
                    Autonomous Workspace Daemon
                  </h4>
                  <p className="font-body text-xs text-neutral-500">
                    Active PID 42091 · 0 external sockets · SQLite Vector Enclave
                  </p>
                </div>
              </div>
              
              <div className="px-3.5 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 font-mono text-xs font-medium flex items-center gap-2">
                <span className="w-2 h-2 rounded-[2px] bg-emerald-500" />
                <span>Deterministic Safety Gate: Armed</span>
              </div>
            </div>

            {/* 2. Three Bento Cards with Refined Hover */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {[
                {
                  icon: <Cpu className="w-4 h-4 text-[#873FFF]" />,
                  title: 'Local Context Ingestion',
                  desc: 'Diff streams, git logs, and SQLite vectors synced on hardware.',
                },
                {
                  icon: <Shield className="w-4 h-4 text-emerald-500" />,
                  title: 'Zero Egress Sandbox',
                  desc: 'All file system edits require human review before write.',
                },
                {
                  icon: <Terminal className="w-4 h-4 text-cyan-600" />,
                  title: 'Multi-Agent Mesh',
                  desc: 'Parallel sub-agents execute tests concurrently with zero lock.',
                },
              ].map((card, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  whileTap={{ scale: 0.98 }}
                  className="rounded-xl border border-black/[0.06] hover:border-black/15 bg-neutral-50/80 p-5 space-y-3 hover:bg-white transition-colors duration-200 cursor-pointer shadow-2xs"
                >
                  <div className="w-9 h-9 rounded-xl bg-white border border-black/[0.05] flex items-center justify-center shadow-2xs">
                    {card.icon}
                  </div>
                  <h5 className="font-heading font-semibold text-sm text-[#181F2F]">
                    {card.title}
                  </h5>
                  <p className="font-body text-xs text-neutral-600 leading-relaxed">
                    {card.desc}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* 3. Lower Content: Live Streaming Terminal Simulation */}
            <div className="flex flex-col md:flex-row gap-5 pt-2">
              {/* Left Side Rail */}
              <div className="w-full md:w-1/3 space-y-2">
                {[
                  { name: 'Synthesize PR #142', status: 'COMPLETE', color: 'text-emerald-600 bg-emerald-50' },
                  { name: 'Run test suite locally', status: 'RUNNING', color: 'text-[#873FFF] bg-[#873FFF]/10' },
                  { name: 'Audit security diffs', status: 'QUEUED', color: 'text-neutral-500 bg-neutral-100' },
                  { name: 'Compile native binary', status: 'QUEUED', color: 'text-neutral-500 bg-neutral-100' },
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ x: 4, transition: { duration: 0.15 } }}
                    className="p-3 rounded-xl bg-neutral-50/90 border border-black/[0.04] flex items-center justify-between font-mono text-xs cursor-pointer hover:bg-neutral-100 transition-colors"
                  >
                    <span className="truncate text-neutral-700">{item.name}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-md font-semibold ${item.color}`}>
                      {item.status}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Right Content Area: Terminal Stream */}
              <div className="flex-1 rounded-2xl bg-[#0E131F] text-white p-5 font-mono text-xs space-y-3 border border-white/10 shadow-inner">
                <div className="flex items-center justify-between pb-2 border-b border-white/10 text-neutral-400 text-[11px]">
                  <span>AMETHYST RUNTIME LOG</span>
                  <span className="text-emerald-400">0s LATENCY</span>
                </div>
                
                <div className="space-y-1.5 text-neutral-300">
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-400">✔</span>
                    <span>Loaded 24 workspace files into vector cache in 4.2ms</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-cyan-400">➜</span>
                    <span>Running 3 worker agents across local GPU cores</span>
                  </div>
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-[#C47CF9] text-[11px] leading-relaxed">
                    [TASK] Executed deterministic state transition without cloud telemetry egress.
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 text-[10px] text-neutral-500">
                  <span>Hardware verified: Apple M-Series / DirectML</span>
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="text-emerald-400 font-semibold"
                  >
                    LISTENING ON LOCAL SOCKET
                  </motion.span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
