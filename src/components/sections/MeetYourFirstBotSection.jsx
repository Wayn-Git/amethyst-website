import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check, Terminal, ArrowUpRight } from 'lucide-react';
import { enter, SCROLL_VIEWPORT } from '../../lib/reveal';

// Architectural First Bot Runtime Skeleton Wireframe
function FirstBotRuntimeSkeleton() {
  return (
    <div className="relative w-full max-w-[520px] rounded-2xl bg-white border border-black/[0.08] shadow-[0_20px_50px_rgba(18,22,33,0.06)] overflow-hidden select-none text-left">
      {/* Subtle Ambient Shimmer */}
      <div className="absolute inset-0 pointer-events-none shimmer-effect opacity-35 z-10" />

      {/* Title Bar */}
      <div className="h-10 px-4 bg-neutral-50 border-b border-black/[0.06] flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
          <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
          <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
        </div>
        <div className="h-4 w-32 rounded bg-neutral-200" />
        <div className="h-4 w-12 rounded bg-neutral-200" />
      </div>

      {/* Terminal Wireframe Canvas */}
      <div className="p-6 space-y-4 font-mono text-xs">
        <div className="flex items-center gap-2 text-neutral-800">
          <span className="text-neutral-400">$</span>
          <span className="font-semibold">amethyst bot init --local</span>
        </div>

        <div className="space-y-2 pt-2 border-t border-black/[0.04]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-[1px] bg-neutral-400" />
              <div className="h-2.5 w-36 rounded bg-neutral-300" />
            </div>
            <div className="h-2 w-16 rounded bg-neutral-200" />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-[1px] bg-neutral-400" />
              <div className="h-2.5 w-44 rounded bg-neutral-300" />
            </div>
            <div className="h-2 w-12 rounded bg-neutral-200" />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-[1px] bg-neutral-400" />
              <div className="h-2.5 w-40 rounded bg-neutral-300" />
            </div>
            <div className="h-2 w-14 rounded bg-neutral-200" />
          </div>
        </div>

        {/* Status Box */}
        <div className="p-3 rounded-xl bg-neutral-50 border border-black/[0.04] flex items-center justify-between mt-4">
          <div className="flex items-center gap-2.5">
            <div className="w-3.5 h-3.5 rounded bg-neutral-300" />
            <div className="h-2.5 w-32 rounded bg-neutral-300" />
          </div>
          <div className="h-2 w-16 rounded bg-neutral-300" />
        </div>
      </div>
    </div>
  );
}

export default function MeetYourFirstBotSection() {
  const [downloadOS, setDownloadOS] = useState('macOS (Apple Silicon)');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const OS_OPTIONS = [
    'macOS (Apple Silicon)',
    'macOS (Intel)',
    'Windows (x64 / ARM)',
    'Ubuntu / Debian',
    'Fedora / Arch',
    'Docker Container',
  ];

  return (
    <section
      id="first-bot"
      className="w-full bg-[#F7F7F5] text-[#181F2F] py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-black/[0.06] relative overflow-hidden flex flex-col items-center text-center"
    >
      <div className="max-w-3xl mx-auto flex flex-col items-center relative z-10">
        {/* Header Title (Zero indicator badges) */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.7)}
          className="font-heading font-medium text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#181F2F] mb-4"
        >
          Meet your first bot.
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.75, 0.1)}
          className="font-body text-sm sm:text-base text-neutral-600 max-w-xl leading-relaxed mb-8"
        >
          Free and open source under MIT. Connect your preferred model provider (Claude, OpenAI, Ollama) and start with a meaningful workflow in under two minutes.
        </motion.p>

        {/* Action Buttons: Architectural Dropdown + Secondary GitHub Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.75, 0.15)}
          className="flex flex-wrap items-center justify-center gap-3.5 mb-10 relative z-20"
        >
          {/* Platform Selector Dropdown */}
          <div className="relative inline-flex items-center">
            <button
              type="button"
              onClick={() => alert(`Starting download for Amethyst on ${downloadOS}...`)}
              className="px-5 py-3 rounded-l-xl bg-[#181F2F] hover:bg-black text-white font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer border-r border-white/15"
            >
              Download for {downloadOS}
            </button>

            <button
              type="button"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="px-3 py-3 rounded-r-xl bg-[#181F2F] hover:bg-black text-white border-l-0 cursor-pointer flex items-center justify-center transition-colors"
              title="Select Platform"
            >
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown Menu */}
            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  className="absolute left-0 top-full mt-2 w-64 rounded-xl bg-[#181F2F] border border-white/10 p-2 shadow-2xl text-left z-30 font-body text-xs text-white"
                >
                  <div className="px-3 py-1.5 text-[10px] font-mono uppercase text-neutral-400 border-b border-white/10 mb-1">
                    Select Target OS
                  </div>
                  {OS_OPTIONS.map((os) => (
                    <button
                      key={os}
                      type="button"
                      onClick={() => {
                        setDownloadOS(os);
                        setIsDropdownOpen(false);
                      }}
                      className={`w-full px-3 py-2 rounded-lg flex items-center justify-between transition-colors cursor-pointer ${
                        downloadOS === os
                          ? 'bg-white/20 text-white font-semibold'
                          : 'text-white/70 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <span>{os}</span>
                      {downloadOS === os && <Check className="w-3.5 h-3.5 text-white" />}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Secondary GitHub Action */}
          <a
            href="https://github.com/Wayn-Git/Amethyst"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-black/15 bg-white hover:bg-neutral-50 text-[#181F2F] font-mono text-xs uppercase tracking-wider transition-colors shadow-2xs"
          >
            <span>View Source on GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-neutral-500" />
          </a>
        </motion.div>

        {/* Documentation Links */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.7, 0.2)}
          className="flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-neutral-600 mb-12"
        >
          <a
            href="https://github.com/Wayn-Git/Amethyst#installation"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#181F2F] underline underline-offset-4 decoration-black/20 hover:decoration-black transition-colors"
          >
            Installation docs
          </a>
          <a
            href="https://discord.gg"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#181F2F] underline underline-offset-4 decoration-black/20 hover:decoration-black transition-colors"
          >
            Discord community
          </a>
          <a
            href="https://github.com/Wayn-Git/Amethyst/issues"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#181F2F] underline underline-offset-4 decoration-black/20 hover:decoration-black transition-colors"
          >
            Report an issue
          </a>
        </motion.div>

        {/* Architectural Grey Wireframe Skeleton (Replaces Cartoon Mascot) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.8, 0.25)}
          className="relative w-full flex justify-center mt-2"
        >
          <FirstBotRuntimeSkeleton />
        </motion.div>
      </div>
    </section>
  );
}
