import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Check,
  ArrowLeft,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Terminal,
  Cloud,
  Users,
  Shield,
  HelpCircle,
} from 'lucide-react';
import { InViewTitle } from './ui/InViewTitle';
import BorderBeam from './ui/BorderBeam';
import AnimatedShinyText from './ui/AnimatedShinyText';
import {
  LocalEngineSkeleton,
  CloudRelaySkeleton,
  TeamVaultSkeleton,
} from './ui/PricingSkeletons';
import Footer from './Footer';
import { enter, enterAt } from '../lib/reveal';

// Authentic brand GitHub SVG icon from thesvg.org
function GitHubIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

// Procedural film grain overlay inspired by Pryzm visual design studio (pryzm.design/gallery)
function PryzmTextureOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.035] mix-blend-multiply select-none z-10"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
      }}
    />
  );
}

// Frequently Asked Questions tailored to Amethyst architecture
const PRICING_FAQS = [
  {
    q: 'Can I use Amethyst completely free forever with zero cloud connection?',
    a: 'Yes, 100%. Amethyst is open source under the permissive MIT license. When you clone and run it locally on macOS, Linux, or Windows, you can connect it to local Ollama or LM Studio models with zero cost, zero tracking, and zero telemetry.',
  },
  {
    q: 'Do I have to purchase an AI subscription if I upgrade to Cloud Pro?',
    a: 'No. Cloud Pro covers the managed 24/7 Cloudflare D1 relay worker, multi-device encrypted sync, and task-aware search routing. You can continue running 100% free local models, or bring your own API keys for any of Amethyst’s 21 supported cloud model providers.',
  },
  {
    q: 'How does the Cloudflare Relay capture data while my laptop is asleep?',
    a: 'The lightweight Cloudflare Worker buffers incoming links, notes, Instagram mentions, and mobile share-sheet items. The moment your primary machine wakes up, Amethyst pulls down the buffered items, embeds them with sqlite-vec, and commits them to your local markdown vault.',
  },
  {
    q: 'Can I self-host the Cloudflare Relay instead of using managed Cloud Pro?',
    a: 'Yes! The full Cloudflare Worker code and deployment scripts are in the open-source repository under the relay/ directory. Cloud Pro is simply our turn-key, managed infrastructure for users who want zero devops configuration.',
  },
  {
    q: 'How does the Deterministic Permission Gate protect my files and terminal?',
    a: 'Every mutating operation requires explicit approval before executing. In Amethyst, approving a read operation never approves a write operation. You see the exact tool, file path, and command arguments in the live streaming trace before deciding to approve or deny.',
  },
];

export default function PricingSection({ onBackHome }) {
  const [isAnnual, setIsAnnual] = useState(true);
  const [isMatrixExpanded, setIsMatrixExpanded] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  const scrollToComparison = (e) => {
    e.preventDefault();
    setIsMatrixExpanded(true);
    setTimeout(() => {
      document.getElementById('comparison-matrix')?.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  };

  return (
    <div
      id="pricing-deck"
      className="relative w-full min-h-screen bg-[#F7F7F5] text-[#181F2F] selection:bg-[#873FFF] selection:text-white font-body overflow-x-hidden pt-28 sm:pt-32"
    >
      {/* =====================================================================
          PRYZM-INSPIRED AMBIENT BACKGROUND
          Soft celestial gradients + subtle procedural paper grain (pryzm.design/gallery)
         ===================================================================== */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[550px] bg-[radial-gradient(ellipse_at_top,rgba(135,63,255,0.08),transparent_70%)]" />
        <div className="absolute top-[400px] -left-40 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(185,200,242,0.1),transparent_65%)]" />
        <div className="absolute top-[800px] -right-40 w-[650px] h-[650px] bg-[radial-gradient(circle,rgba(213,242,120,0.06),transparent_65%)]" />
      </div>
      <PryzmTextureOverlay />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        {/* =====================================================================
            TOP NAVIGATION / STATUS BAR
           ===================================================================== */}
        <div className="flex items-center justify-between pb-8 sm:pb-12 border-b border-black/[0.06]">
          <button
            type="button"
            onClick={onBackHome}
            className="group flex items-center gap-2.5 rounded-xl px-4 py-2.5 bg-white border border-black/[0.08] text-[#181F2F]/80 hover:text-[#181F2F] hover:bg-neutral-50 shadow-2xs font-mono text-[11px] sm:text-xs tracking-wider uppercase transition-all duration-200 cursor-pointer active:scale-[0.97]"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
            <span>Back to Home</span>
          </button>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-black/[0.06] font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[#181F2F]/70 shadow-2xs">
            <span className="w-2 h-2 rounded-[2px] bg-[#873FFF] shadow-[0_0_8px_rgba(135,63,255,0.45)] inline-block shrink-0" />
            <span>LOCAL-FIRST · MIT OPEN SOURCE</span>
          </div>
        </div>

        {/* =====================================================================
            EDITORIAL HERO TITLE + BILLING FREQUENCY TOGGLE
           ===================================================================== */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pt-12 sm:pt-16 pb-14 sm:pb-20">
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#873FFF]/10 border border-[#873FFF]/20 text-[#873FFF] font-mono text-[10.5px] uppercase tracking-widest font-semibold">
              <Sparkles className="w-3 h-3" />
              <span>TRANSPARENT ARCHITECTURE</span>
            </div>

            <InViewTitle
              as="h1"
              variant="word"
              initialInView={true}
              text="Free and local-first forever. Powerful cloud scale when you want it."
              className="font-heading font-normal text-3xl sm:text-5xl lg:text-6xl text-[#181F2F] tracking-tight leading-[1.08]"
            />

            <p className="font-body text-base sm:text-lg text-[#181F2F]/70 leading-relaxed pt-1">
              Amethyst runs entirely on your machine at zero cost with Ollama, your local markdown vault, and sqlite-vec. Upgrade to Cloud Pro for 24/7 background relay, multi-device synchronization, and task-aware search.{' '}
              <a
                href="#comparison-matrix"
                onClick={scrollToComparison}
                className="font-medium text-[#181F2F] hover:text-[#873FFF] inline-flex items-center gap-1 underline underline-offset-4 decoration-black/20 hover:decoration-[#873FFF] transition-colors cursor-pointer"
              >
                detailed subsystem breakdown
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </p>
          </div>

          {/* BILLING FREQUENCY TOGGLE (Squircle Pill Switch with Framer Motion spring) */}
          <div className="flex items-center gap-3 self-start lg:self-end shrink-0">
            <div className="p-1 rounded-xl bg-[#ECEEEA] border border-black/[0.06] flex items-center gap-1 shadow-2xs relative">
              <button
                type="button"
                onClick={() => setIsAnnual(false)}
                className={`relative z-10 rounded-lg px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors duration-200 cursor-pointer ${
                  !isAnnual
                    ? 'text-white font-semibold'
                    : 'text-[#181F2F]/70 hover:text-[#181F2F]'
                }`}
              >
                {!isAnnual && (
                  <motion.div
                    layoutId="pricing-billing-switch"
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                    className="absolute inset-0 bg-[#18202F] rounded-lg shadow-xs"
                  />
                )}
                <span className="relative z-10">Monthly</span>
              </button>

              <button
                type="button"
                onClick={() => setIsAnnual(true)}
                className={`relative z-10 rounded-lg px-4 py-2 font-mono text-xs uppercase tracking-wider flex items-center gap-2 transition-colors duration-200 cursor-pointer ${
                  isAnnual
                    ? 'text-white font-semibold'
                    : 'text-[#181F2F]/70 hover:text-[#181F2F]'
                }`}
              >
                {isAnnual && (
                  <motion.div
                    layoutId="pricing-billing-switch"
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                    className="absolute inset-0 bg-[#18202F] rounded-lg shadow-xs"
                  />
                )}
                <span className="relative z-10">Annually</span>
                <span className="relative z-10 rounded-md px-1.5 py-0.5 text-[9.5px] font-mono tracking-wide uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 font-semibold">
                  Save 20%
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* ===================================================================
            3 CORE AMETHYST TIERS GRID
            Desktop: 3 columns with Cloud Pro centered and highlighted
            Mobile: Cloud Pro card placed first via order-first
           =================================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {/* ================================================================
              TIER 1: COMMUNITY (100% Free & Open Source)
             ================================================================ */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={enter(0.7, enterAt(0, 0.12))}
            whileHover={{ y: -6, transition: { duration: 0.25, ease: 'easeOut' } }}
            className="flex flex-col justify-between rounded-[22px] p-6 sm:p-8 bg-white border border-black/[0.08] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] hover:shadow-[0_18px_38px_-8px_rgba(0,0,0,0.09)] transition-all duration-300 relative overflow-hidden"
          >
            <div>
              {/* Header block (fixed height for baseline alignment) */}
              <div className="min-h-[145px] flex flex-col justify-between mb-6">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center text-[#181F2F]">
                      <Terminal className="w-5 h-5" />
                    </div>
                    <span className="rounded-md px-2 py-0.5 bg-neutral-100 border border-black/[0.06] text-neutral-600 font-mono text-[10px] uppercase font-medium">
                      MIT LICENSE
                    </span>
                  </div>

                  <h2 className="font-heading font-semibold text-2xl text-[#181F2F] tracking-tight">
                    Community
                  </h2>

                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="font-heading font-normal sm:font-medium text-4xl text-[#181F2F] tracking-tight">
                      Free
                    </span>
                    <span className="font-mono text-xs sm:text-sm text-[#181F2F]/60">
                      · $0 forever
                    </span>
                  </div>
                </div>
                <p className="font-body text-xs sm:text-sm text-[#181F2F]/70 leading-relaxed pt-2">
                  Complete <strong className="text-[#181F2F] font-semibold">local AI sovereignty</strong> on your own hardware. Zero cloud dependencies.
                </p>
              </div>

              {/* Action Button: Rounded-xl secondary */}
              <div className="mb-6">
                <a
                  href="https://github.com/Wayn-Git/Amethyst"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-center gap-2 rounded-xl py-3 px-4 bg-neutral-100 hover:bg-neutral-200 text-[#181F2F] font-mono text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer active:scale-[0.97]"
                >
                  <GitHubIcon className="w-4 h-4" />
                  <span>Clone on GitHub</span>
                </a>
              </div>

              {/* Architectural Grey Wireframe Skeleton */}
              <div className="mb-6">
                <LocalEngineSkeleton />
              </div>

              {/* Feature Checklist */}
              <div className="space-y-3 pt-4 border-t border-black/[0.06]">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#181F2F]/55 font-semibold">
                  Included Core Features:
                </div>
                <ul className="space-y-2.5">
                  <li className="flex items-center gap-3 text-xs sm:text-sm text-[#181F2F]/85">
                    <span className="w-4 h-4 rounded-[4px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>100% Local offline inference via Ollama</span>
                  </li>
                  <li className="flex items-center gap-3 text-xs sm:text-sm text-[#181F2F]/85">
                    <span className="w-4 h-4 rounded-[4px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>Unlimited local markdown vault storage</span>
                  </li>
                  <li className="flex items-center gap-3 text-xs sm:text-sm text-[#181F2F]/85">
                    <span className="w-4 h-4 rounded-[4px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>sqlite-vec hybrid semantic & keyword search</span>
                  </li>
                  <li className="flex items-center gap-3 text-xs sm:text-sm text-[#181F2F]/85">
                    <span className="w-4 h-4 rounded-[4px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>Deterministic permission gate on all operations</span>
                  </li>
                  <li className="flex items-center gap-3 text-xs sm:text-sm text-[#181F2F]/85">
                    <span className="w-4 h-4 rounded-[4px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>Embedded OpenCode live coding session</span>
                  </li>
                  <li className="flex items-center gap-3 text-xs sm:text-sm text-[#181F2F]/85">
                    <span className="w-4 h-4 rounded-[4px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>Local Model Context Protocol (MCP) server support</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* ================================================================
              TIER 2: CLOUD PRO (Recommended Tier - Highlighted Amethyst Purple)
              Elevated, BorderBeam rotating squircle, recommended badge
             ================================================================ */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={enter(0.7, enterAt(1, 0.12))}
            whileHover={{ y: -8, transition: { duration: 0.25, ease: 'easeOut' } }}
            className="flex flex-col justify-between rounded-[22px] p-6 sm:p-8 bg-white border-2 border-[#873FFF]/50 hover:border-[#873FFF] transition-all duration-300 shadow-[0_12px_42px_-6px_rgba(135,63,255,0.14)] relative overflow-hidden order-first lg:order-none lg:-translate-y-2.5"
          >
            {/* Rotating Squircle Border Light Beam (MagicUI/Pryzm style) */}
            <BorderBeam
              size={90}
              duration={7}
              delay={0}
              colorFrom="#873FFF"
              colorTo="#B9C8F2"
              borderWidth={2}
            />

            {/* Subtle Brand Purple Ambient Wash in Corner */}
            <div className="absolute top-0 right-0 w-52 h-52 bg-[radial-gradient(circle_at_top_right,rgba(135,63,255,0.12),transparent_70%)] pointer-events-none" />

            <div>
              {/* Header block with Recommended Squircle Badge */}
              <div className="min-h-[145px] flex flex-col justify-between mb-6">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-[#873FFF]/12 text-[#873FFF] flex items-center justify-center">
                      <Cloud className="w-5 h-5" />
                    </div>
                    <span className="rounded-md px-2.5 py-1 bg-[#873FFF]/12 border border-[#873FFF]/30 text-[#873FFF] font-mono text-[9.5px] uppercase tracking-wider font-semibold">
                      RECOMMENDED
                    </span>
                  </div>

                  <h2 className="font-heading font-semibold text-2xl text-[#181F2F] tracking-tight flex items-center gap-2">
                    <span>Cloud Pro</span>
                    <Sparkles className="w-4 h-4 text-[#873FFF]" />
                  </h2>

                  <div className="flex items-baseline gap-2 mt-1">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={isAnnual ? 'annual-price' : 'monthly-price'}
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="font-heading font-normal sm:font-medium text-4xl text-[#181F2F] tracking-tight inline-block"
                      >
                        {isAnnual ? '$15' : '$19'}
                      </motion.span>
                    </AnimatePresence>
                    <span className="font-mono text-xs sm:text-sm text-[#181F2F]/60">
                      / mo
                    </span>
                    {isAnnual && (
                      <span className="font-mono text-[11px] text-[#873FFF] font-medium ml-auto">
                        Billed $180/yr (Save $48)
                      </span>
                    )}
                  </div>
                </div>
                <p className="font-body text-xs sm:text-sm text-[#181F2F]/70 leading-relaxed pt-2">
                  Always-on <strong className="text-[#181F2F] font-semibold">background relay</strong>, multi-device sync, and managed search.
                </p>
              </div>

              {/* Action Button: Dark Primary Squircle with Purple Accent */}
              <div className="mb-6">
                <button
                  type="button"
                  onClick={onBackHome}
                  className="w-full rounded-xl py-3.5 px-4 bg-[#18202F] hover:bg-[#0E131F] text-white font-mono text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer active:scale-[0.97] shadow-sm flex items-center justify-center gap-2 group"
                >
                  <AnimatedShinyText className="text-white">Start 14-Day Free Pro Trial</AnimatedShinyText>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-white/80" />
                </button>
              </div>

              {/* Architectural Grey Wireframe Skeleton */}
              <div className="mb-6">
                <CloudRelaySkeleton />
              </div>

              {/* Feature Checklist */}
              <div className="space-y-3 pt-4 border-t border-black/[0.06]">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#873FFF] font-semibold flex items-center justify-between">
                  <span>Pro Capabilities:</span>
                  <span className="text-[10px] text-neutral-400 font-mono">EVERYTHING IN COMMUNITY, PLUS:</span>
                </div>
                <ul className="space-y-2.5">
                  <li className="flex items-center gap-3 text-xs sm:text-sm text-[#181F2F]">
                    <span className="w-4 h-4 rounded-[4px] bg-[#873FFF]/15 border border-[#873FFF]/30 text-[#873FFF] flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span className="font-medium">24/7 Managed Cloudflare Relay Worker</span>
                  </li>
                  <li className="flex items-center gap-3 text-xs sm:text-sm text-[#181F2F]">
                    <span className="w-4 h-4 rounded-[4px] bg-[#873FFF]/15 border border-[#873FFF]/30 text-[#873FFF] flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>Multi-device encrypted sync across laptops & mobile</span>
                  </li>
                  <li className="flex items-center gap-3 text-xs sm:text-sm text-[#181F2F]">
                    <span className="w-4 h-4 rounded-[4px] bg-[#873FFF]/15 border border-[#873FFF]/30 text-[#873FFF] flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>Task-Aware Search Router (Exa / Tavily / Firecrawl)</span>
                  </li>
                  <li className="flex items-center gap-3 text-xs sm:text-sm text-[#181F2F]">
                    <span className="w-4 h-4 rounded-[4px] bg-[#873FFF]/15 border border-[#873FFF]/30 text-[#873FFF] flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>Hosted Whisper speech-to-text audio enrichment</span>
                  </li>
                  <li className="flex items-center gap-3 text-xs sm:text-sm text-[#181F2F]">
                    <span className="w-4 h-4 rounded-[4px] bg-[#873FFF]/15 border border-[#873FFF]/30 text-[#873FFF] flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>Automated daily encrypted vault backups</span>
                  </li>
                  <li className="flex items-center gap-3 text-xs sm:text-sm text-[#181F2F]">
                    <span className="w-4 h-4 rounded-[4px] bg-[#873FFF]/15 border border-[#873FFF]/30 text-[#873FFF] flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>Priority developer Discord channel & preview builds</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* ================================================================
              TIER 3: TEAM ($49 / seat / mo or $39 annual)
             ================================================================ */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={enter(0.7, enterAt(2, 0.12))}
            whileHover={{ y: -6, transition: { duration: 0.25, ease: 'easeOut' } }}
            className="flex flex-col justify-between rounded-[22px] p-6 sm:p-8 bg-white border border-black/[0.08] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] hover:shadow-[0_18px_38px_-8px_rgba(0,0,0,0.09)] transition-all duration-300 relative overflow-hidden"
          >
            <div>
              {/* Header block (fixed height for baseline alignment) */}
              <div className="min-h-[145px] flex flex-col justify-between mb-6">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center text-[#181F2F]">
                      <Users className="w-5 h-5" />
                    </div>
                    <span className="rounded-md px-2 py-0.5 bg-neutral-100 border border-black/[0.06] text-neutral-600 font-mono text-[10px] uppercase font-medium">
                      MULTI-SEAT
                    </span>
                  </div>

                  <h2 className="font-heading font-semibold text-2xl text-[#181F2F] tracking-tight">
                    Team
                  </h2>

                  <div className="flex items-baseline gap-2 mt-1">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={isAnnual ? 'annual-team-price' : 'monthly-team-price'}
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="font-heading font-normal sm:font-medium text-4xl text-[#181F2F] tracking-tight inline-block"
                      >
                        {isAnnual ? '$39' : '$49'}
                      </motion.span>
                    </AnimatePresence>
                    <span className="font-mono text-xs sm:text-sm text-[#181F2F]/60">
                      / seat / mo
                    </span>
                    {isAnnual && (
                      <span className="font-mono text-[11px] text-[#181F2F]/70 ml-auto">
                        Billed $468/yr per seat
                      </span>
                    )}
                  </div>
                </div>
                <p className="font-body text-xs sm:text-sm text-[#181F2F]/70 leading-relaxed pt-2">
                  Shared <strong className="text-[#181F2F] font-semibold">team knowledge vaults</strong>, connector policy governance, and audit trails.
                </p>
              </div>

              {/* Action Button: Rounded-xl dark */}
              <div className="mb-6">
                <button
                  type="button"
                  onClick={onBackHome}
                  className="w-full rounded-xl py-3.5 px-4 bg-[#18202F] hover:bg-[#0E131F] text-white font-mono text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer active:scale-[0.97] shadow-2xs"
                >
                  Create Team Vault
                </button>
              </div>

              {/* Architectural Grey Wireframe Skeleton */}
              <div className="mb-6">
                <TeamVaultSkeleton />
              </div>

              {/* Feature Checklist */}
              <div className="space-y-3 pt-4 border-t border-black/[0.06]">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#181F2F]/55 font-semibold flex items-center justify-between">
                  <span>Team Additions:</span>
                  <span className="text-[10px] text-neutral-400 font-mono">EVERYTHING IN PRO, PLUS:</span>
                </div>
                <ul className="space-y-2.5">
                  <li className="flex items-center gap-3 text-xs sm:text-sm text-[#181F2F]">
                    <span className="w-4 h-4 rounded-[4px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span className="font-medium">Shared team vaults & collective memory</span>
                  </li>
                  <li className="flex items-center gap-3 text-xs sm:text-sm text-[#181F2F]/85">
                    <span className="w-4 h-4 rounded-[4px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>Centralized MCP server auth & OAuth management</span>
                  </li>
                  <li className="flex items-center gap-3 text-xs sm:text-sm text-[#181F2F]/85">
                    <span className="w-4 h-4 rounded-[4px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>Organization audit trails & permission logging</span>
                  </li>
                  <li className="flex items-center gap-3 text-xs sm:text-sm text-[#181F2F]/85">
                    <span className="w-4 h-4 rounded-[4px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>Scheduled team morning briefings & digests</span>
                  </li>
                  <li className="flex items-center gap-3 text-xs sm:text-sm text-[#181F2F]/85">
                    <span className="w-4 h-4 rounded-[4px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>Multi-seat administration & role access controls</span>
                  </li>
                  <li className="flex items-center gap-3 text-xs sm:text-sm text-[#181F2F]/85">
                    <span className="w-4 h-4 rounded-[4px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>Shared Slack engineering bridge with core team</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ===================================================================
            TIER 4: ENTERPRISE (Full Width Card matching inspiration format)
           =================================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={enter(0.7, 0.15)}
          className="mt-12 sm:mt-16 rounded-[22px] p-8 sm:p-10 bg-white border border-black/[0.08] shadow-[0_4px_24px_-4px_rgba(0,0,0,0.04)] relative overflow-hidden"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-black/[0.06]">
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-md bg-neutral-100 font-mono text-[10px] uppercase tracking-wider text-neutral-600 mb-2">
                <Shield className="w-3 h-3 text-neutral-500" />
                <span>SELF-HOSTED / AIR-GAPPED VPC</span>
              </div>
              <h2 className="font-heading font-semibold text-3xl sm:text-4xl text-[#181F2F] tracking-tight">
                Enterprise
              </h2>
              <p className="mt-2 font-body text-sm sm:text-base text-[#181F2F]/70 max-w-2xl leading-relaxed">
                Dedicated VPC clusters, air-gapped infrastructure, custom MCP connector development, and security review compliance.
              </p>
            </div>

            <button
              type="button"
              onClick={onBackHome}
              className="rounded-xl px-6 py-3.5 bg-[#18202F] hover:bg-[#0E131F] text-white font-mono text-xs uppercase tracking-wider font-semibold transition-all duration-200 cursor-pointer active:scale-[0.97] self-start lg:self-auto shrink-0 shadow-sm"
            >
              Contact Engineering Team
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-6">
            <div className="flex items-center gap-3 text-xs sm:text-sm text-[#181F2F]/85">
              <span className="w-4 h-4 rounded-[4px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                <Check className="w-2.5 h-2.5 stroke-[3]" />
              </span>
              <span>Air-Gapped & Dedicated VPC Deployment</span>
            </div>
            <div className="flex items-center gap-3 text-xs sm:text-sm text-[#181F2F]/85">
              <span className="w-4 h-4 rounded-[4px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                <Check className="w-2.5 h-2.5 stroke-[3]" />
              </span>
              <span>SSO / SAML 2.0 & Okta Integration</span>
            </div>
            <div className="flex items-center gap-3 text-xs sm:text-sm text-[#181F2F]/85">
              <span className="w-4 h-4 rounded-[4px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                <Check className="w-2.5 h-2.5 stroke-[3]" />
              </span>
              <span>SOC2 Type II Compliance Documentation Pack</span>
            </div>
            <div className="flex items-center gap-3 text-xs sm:text-sm text-[#181F2F]/85">
              <span className="w-4 h-4 rounded-[4px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                <Check className="w-2.5 h-2.5 stroke-[3]" />
              </span>
              <span>Bespoke MCP Connector Engineering</span>
            </div>
            <div className="flex items-center gap-3 text-xs sm:text-sm text-[#181F2F]/85">
              <span className="w-4 h-4 rounded-[4px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                <Check className="w-2.5 h-2.5 stroke-[3]" />
              </span>
              <span>99.99% Uptime SLA & Custom Commercial Terms</span>
            </div>
            <div className="flex items-center gap-3 text-xs sm:text-sm text-[#181F2F]/85">
              <span className="w-4 h-4 rounded-[4px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                <Check className="w-2.5 h-2.5 stroke-[3]" />
              </span>
              <span>Direct Founder & Engineering Channel</span>
            </div>
          </div>
        </motion.div>

        {/* ===================================================================
            EXPANDABLE COMPARISON TABLE (COLLAPSIBLE SPEC MATRIX)
           =================================================================== */}
        <div id="comparison-matrix" className="mt-16 sm:mt-24 mb-16 sm:mb-20 scroll-mt-28">
          <div className="rounded-[22px] border border-black/[0.08] bg-white shadow-xs overflow-hidden">
            {/* Accordion Header Trigger */}
            <button
              type="button"
              onClick={() => setIsMatrixExpanded((prev) => !prev)}
              className="w-full px-6 sm:px-8 py-5 flex items-center justify-between text-left cursor-pointer hover:bg-neutral-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-[2px] bg-[#873FFF]" />
                <span className="font-heading font-medium text-lg sm:text-xl text-[#181F2F] tracking-tight">
                  Detailed Capabilities & Architecture Breakdown
                </span>
              </div>

              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#181F2F]/60">
                <span>{isMatrixExpanded ? 'Hide Breakdown' : 'Compare All Tiers'}</span>
                {isMatrixExpanded ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </div>
            </button>

            {/* Collapsible Content */}
            <AnimatePresence initial={false}>
              {isMatrixExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden border-t border-black/[0.06]"
                >
                  <div className="p-6 sm:p-8 overflow-x-auto">
                    <table className="w-full min-w-[640px] text-left border-collapse font-body text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-black/[0.08] text-[#181F2F]/60 font-mono text-[11px] uppercase tracking-wider">
                          <th className="py-3.5 pr-4 font-medium">Core Subsystem</th>
                          <th className="py-3.5 px-4 font-medium">Community</th>
                          <th className="py-3.5 px-4 font-semibold text-[#873FFF]">Cloud Pro</th>
                          <th className="py-3.5 px-4 font-medium">Team</th>
                          <th className="py-3.5 pl-4 font-medium">Enterprise</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-black/[0.04] text-[#181F2F]/80">
                        {/* Section: Inference & AI Runtime */}
                        <tr className="bg-neutral-50">
                          <td colSpan={5} className="py-2.5 px-2 font-mono text-[10px] uppercase tracking-widest text-[#873FFF] font-semibold">
                            AI Runtime & Inference Engine
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-medium text-[#181F2F]">Local Model Support (Ollama)</td>
                          <td className="py-3 px-4">Unlimited ($0 fee)</td>
                          <td className="py-3 px-4 text-[#873FFF] font-semibold">Unlimited ($0 fee)</td>
                          <td className="py-3 px-4">Unlimited ($0 fee)</td>
                          <td className="py-3 pl-4">Custom Cluster / Air-gapped</td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-medium text-[#181F2F]">Cloud Provider Presets</td>
                          <td className="py-3 px-4">21 Providers (BYO Keys)</td>
                          <td className="py-3 px-4">21 Providers (BYO Keys)</td>
                          <td className="py-3 px-4">Centralized Key Vault</td>
                          <td className="py-3 pl-4">Dedicated Gateway & Keys</td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-medium text-[#181F2F]">Director Loop Tracing</td>
                          <td className="py-3 px-4">Live streaming SSE</td>
                          <td className="py-3 px-4 text-[#873FFF]">Live streaming SSE</td>
                          <td className="py-3 px-4">Live streaming SSE</td>
                          <td className="py-3 pl-4">Live + Full Trajectory DB</td>
                        </tr>

                        {/* Section: Vault & Retrieval */}
                        <tr className="bg-neutral-50">
                          <td colSpan={5} className="py-2.5 px-2 font-mono text-[10px] uppercase tracking-widest text-[#873FFF] font-semibold">
                            Vault & Knowledge Storage
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-medium text-[#181F2F]">Vault Format</td>
                          <td className="py-3 px-4">Plain Markdown on disk</td>
                          <td className="py-3 px-4 text-[#873FFF]">Plain Markdown on disk</td>
                          <td className="py-3 px-4">Shared Markdown Repos</td>
                          <td className="py-3 pl-4">Enterprise KMS Encryption</td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-medium text-[#181F2F]">Semantic Indexing</td>
                          <td className="py-3 px-4">sqlite-vec + FTS5</td>
                          <td className="py-3 px-4 text-[#873FFF]">sqlite-vec + FTS5</td>
                          <td className="py-3 px-4">Multi-seat vector fusion</td>
                          <td className="py-3 pl-4">Dedicated Vector Database</td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-medium text-[#181F2F]">Permission Checkpoint</td>
                          <td className="py-3 px-4">Deterministic gate</td>
                          <td className="py-3 px-4">Deterministic gate</td>
                          <td className="py-3 px-4">Role-based policies (RBAC)</td>
                          <td className="py-3 pl-4">Custom Approval Workflows</td>
                        </tr>

                        {/* Section: Sync & Cloud Features */}
                        <tr className="bg-neutral-50">
                          <td colSpan={5} className="py-2.5 px-2 font-mono text-[10px] uppercase tracking-widest text-[#873FFF] font-semibold">
                            Background Relay & Cloud Services
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-medium text-[#181F2F]">Cloudflare Relay Worker</td>
                          <td className="py-3 px-4">Self-deployed (Free)</td>
                          <td className="py-3 px-4 text-[#873FFF] font-semibold">Managed 24/7 Always-On</td>
                          <td className="py-3 px-4">Dedicated Worker instance</td>
                          <td className="py-3 pl-4">VPC Private Cloud Relay</td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-medium text-[#181F2F]">Multi-Device Sync</td>
                          <td className="py-3 px-4">Manual CLI / Local</td>
                          <td className="py-3 px-4 text-[#873FFF]">Realtime encrypted sync</td>
                          <td className="py-3 px-4">Realtime team sync</td>
                          <td className="py-3 pl-4">Enterprise device management</td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-medium text-[#181F2F]">Web Search Router</td>
                          <td className="py-3 px-4">BYO API Keys</td>
                          <td className="py-3 px-4 text-[#873FFF]">Managed (Exa / Firecrawl)</td>
                          <td className="py-3 px-4">Managed (High Quota)</td>
                          <td className="py-3 pl-4">Custom Enterprise Search</td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-medium text-[#181F2F]">Media Transcription</td>
                          <td className="py-3 px-4">Local Whisper</td>
                          <td className="py-3 px-4 text-[#873FFF]">Cloud Accelerated Whisper</td>
                          <td className="py-3 px-4">Cloud Accelerated Whisper</td>
                          <td className="py-3 pl-4">Dedicated GPU Cluster</td>
                        </tr>

                        {/* Section: Developer Tooling & Support */}
                        <tr className="bg-neutral-50">
                          <td colSpan={5} className="py-2.5 px-2 font-mono text-[10px] uppercase tracking-widest text-[#873FFF] font-semibold">
                            Developer Tooling & Support
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-medium text-[#181F2F]">OpenCode Session Supervisor</td>
                          <td className="py-3 px-4">Local Process</td>
                          <td className="py-3 px-4 text-[#873FFF]">Local + Cloud Session Sync</td>
                          <td className="py-3 px-4">Multi-seat collaborative sessions</td>
                          <td className="py-3 pl-4">Air-gapped Code Environment</td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-medium text-[#181F2F]">Support & SLAs</td>
                          <td className="py-3 px-4">Discord Community</td>
                          <td className="py-3 px-4 text-[#873FFF]">Priority Developer Discord</td>
                          <td className="py-3 px-4">Dedicated Slack Channel</td>
                          <td className="py-3 pl-4">Founders 24/7 + 99.99% SLA</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* ===================================================================
            FREQUENTLY ASKED PRICING QUESTIONS ACCORDION
           =================================================================== */}
        <div className="mb-24 sm:mb-32">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-neutral-100 font-mono text-[10px] uppercase tracking-wider text-neutral-600 mb-2">
                <HelpCircle className="w-3 h-3" />
                <span>FREQUENTLY ASKED QUESTIONS</span>
              </div>
              <h2 className="font-heading font-normal text-3xl sm:text-4xl text-[#181F2F] tracking-tight">
                Common questions about Amethyst pricing
              </h2>
            </div>

            <div className="space-y-3">
              {PRICING_FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-[18px] border border-black/[0.07] bg-white overflow-hidden shadow-2xs transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(idx)}
                      className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-neutral-50/80 transition-colors"
                    >
                      <span className="font-heading font-medium text-base sm:text-lg text-[#181F2F] tracking-tight">
                        {faq.q}
                      </span>
                      <motion.div
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="shrink-0 text-neutral-400"
                      >
                        <ChevronDown className="w-4 h-4" />
                      </motion.div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden border-t border-black/[0.04]"
                        >
                          <p className="p-5 sm:p-6 font-body text-sm sm:text-base text-neutral-600 leading-relaxed bg-neutral-50/40">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* FULL-WIDTH FOOTER INTEGRATION */}
      <div className="w-full">
        <Footer onNavigateHome={onBackHome} />
      </div>
    </div>
  );
}
