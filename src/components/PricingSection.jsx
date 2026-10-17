import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, ArrowLeft, ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import {
  PryzmGrainOverlay,
  DitherHobbyVisual,
  DitherDeveloperVisual,
  DitherStartupVisual,
} from './ui/PricingDitherVisuals';
import Footer from './Footer';

export default function PricingSection({ onBackHome }) {
  const [isAnnual, setIsAnnual] = useState(false);
  const [isMatrixExpanded, setIsMatrixExpanded] = useState(false);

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
      className="relative w-full min-h-screen bg-[#0A0D16] text-[#F3F4F6] selection:bg-[#873FFF] selection:text-white font-body overflow-x-hidden pt-28 pb-32"
    >
      {/* Procedural Film Grain Texture */}
      <PryzmGrainOverlay opacity={0.06} />

      {/* Atmospheric Mesh Lighting Blooms (Pryzm Inspired) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden select-none -z-10">
        {/* Top Center Brand Purple Aura */}
        <div className="absolute -top-[15%] left-1/2 -translate-x-1/2 w-[900px] h-[550px] bg-[radial-gradient(ellipse_at_center,rgba(135,63,255,0.14),transparent_65%)] blur-[90px]" />
        {/* Center-Left Cyan Light Blooming */}
        <div className="absolute top-[35%] -left-[10%] w-[650px] h-[650px] bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.08),transparent_65%)] blur-[100px]" />
        {/* Center-Right Amber Light Blooming */}
        <div className="absolute top-[40%] -right-[10%] w-[650px] h-[650px] bg-[radial-gradient(circle_at_center,rgba(250,204,21,0.07),transparent_65%)] blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        {/* TOP STATUS BAR: Back Button & Runtime Badge */}
        <div className="flex items-center justify-between pb-8 sm:pb-12 border-b border-white/[0.06]">
          <button
            type="button"
            onClick={onBackHome}
            className="group flex items-center gap-2.5 rounded-xl px-4 py-2.5 bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-neutral-300 hover:text-white font-mono text-[11px] sm:text-xs tracking-wider uppercase transition-all duration-200 cursor-pointer active:scale-[0.97]"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
            <span>Back to Home</span>
          </button>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/[0.03] border border-white/[0.06] font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-neutral-400">
            <span className="w-2 h-2 rounded-[2px] bg-[#873FFF] shadow-[0_0_8px_rgba(135,63,255,0.8)] inline-block shrink-0" />
            <span>CLOUD AGENT INFRASTRUCTURE</span>
          </div>
        </div>

        {/* SECTION HEADER: Title, Breakdown Link & Billing Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pt-10 sm:pt-14 pb-12 sm:pb-16">
          <div className="space-y-3">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="font-heading font-normal text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.08]"
            >
              Our Pricing
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-body text-sm sm:text-base text-neutral-400 flex items-center gap-1.5 flex-wrap"
            >
              <span>For info, limits and rates, explore a</span>
              <a
                href="#comparison-matrix"
                onClick={scrollToComparison}
                className="font-medium text-white hover:text-[#873FFF] inline-flex items-center gap-1 underline underline-offset-4 decoration-white/30 hover:decoration-[#873FFF] transition-colors cursor-pointer"
              >
                detailed pricing breakdown
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </motion.p>
          </div>

          {/* BILLING FREQUENCY TOGGLE (Squircle Switch) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 self-start md:self-end"
          >
            <div className="p-1 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center gap-1 shadow-inner">
              <button
                type="button"
                onClick={() => setIsAnnual(false)}
                className={`rounded-lg px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  !isAnnual
                    ? 'bg-white text-[#0A0D16] font-semibold shadow-xs'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                Monthly
              </button>

              <button
                type="button"
                onClick={() => setIsAnnual(true)}
                className={`rounded-lg px-4 py-2 font-mono text-xs uppercase tracking-wider flex items-center gap-2 transition-all duration-200 cursor-pointer ${
                  isAnnual
                    ? 'bg-white text-[#0A0D16] font-semibold shadow-xs'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <span>Annually</span>
                <span className="rounded-md px-1.5 py-0.5 text-[9.5px] font-mono tracking-wide uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-400/30">
                  Save 20%
                </span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* ===================================================================
            3 PRICING TIERS GRID
            Desktop: 3 columns with Developers centered and elevated
            Mobile: Developers card placed first via order-first
           =================================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {/* ================================================================
              TIER 1: HOBBY (Free / $10 Credits)
             ================================================================ */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-2xl p-6 sm:p-7 bg-white/[0.02] border border-white/[0.08] hover:border-white/20 transition-all duration-300 shadow-[0_12px_36px_rgba(0,0,0,0.3)] relative overflow-hidden"
          >
            <div>
              {/* Header block (fixed height for baseline alignment) */}
              <div className="min-h-[140px] flex flex-col justify-between mb-5">
                <div>
                  <h2 className="font-heading font-medium text-2xl sm:text-[26px] text-white tracking-tight">
                    Hobby
                  </h2>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-heading font-semibold text-3xl sm:text-4xl text-white tracking-tight">
                      Free
                    </span>
                    <span className="font-mono text-xs sm:text-sm text-neutral-400">
                      · $10 Credits / mo
                    </span>
                  </div>
                </div>
                <p className="font-body text-xs sm:text-sm text-neutral-400 leading-relaxed pt-2">
                  Everything you need to <strong className="text-white font-medium">start</strong> automating browsers.
                </p>
              </div>

              {/* Action Button (rounded-xl per Wayn Design System) */}
              <div className="mb-6">
                <button
                  type="button"
                  onClick={onBackHome}
                  className="w-full rounded-xl py-3 px-4 bg-white hover:bg-neutral-200 text-[#0A0D16] font-mono text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer active:scale-[0.97] shadow-sm"
                >
                  Start For Free
                </button>
              </div>

              {/* Dither Visual Artwork */}
              <div className="mb-6">
                <DitherHobbyVisual />
              </div>

              {/* Feature Checklist */}
              <div className="space-y-3 pt-2 border-t border-white/[0.06]">
                <div className="font-mono text-[11px] uppercase tracking-wider text-neutral-400 font-medium">
                  Monthly:
                </div>
                <ul className="space-y-2.5">
                  <li className="flex items-center gap-3 text-xs sm:text-sm text-neutral-300">
                    <span className="w-4 h-4 rounded-[4px] bg-white/10 text-white flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>100 Browser Hours</span>
                  </li>
                  <li className="flex items-center gap-3 text-xs sm:text-sm text-neutral-300">
                    <span className="w-4 h-4 rounded-[4px] bg-white/10 text-white flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>1 GB Proxy Bandwidth</span>
                  </li>
                  <li className="flex items-center gap-3 text-xs sm:text-sm text-neutral-300">
                    <span className="w-4 h-4 rounded-[4px] bg-white/10 text-white flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>1 Concurrent Session</span>
                  </li>
                  <li className="flex items-center gap-3 text-xs sm:text-sm text-neutral-300">
                    <span className="w-4 h-4 rounded-[4px] bg-white/10 text-white flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>Community Discord & Docs</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* ================================================================
              TIER 2: DEVELOPERS (Recommended Tier - Highlighted Cyan)
              Elevated, cyan border glow, most popular squircle badge
             ================================================================ */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-2xl p-6 sm:p-7 bg-[#051524]/90 border border-sky-400/50 hover:border-sky-400 transition-all duration-300 shadow-[0_0_50px_rgba(56,189,248,0.15)] relative overflow-hidden order-first lg:order-none lg:-translate-y-2.5"
          >
            {/* Ambient Cyan Corner Bloom */}
            <div className="absolute top-0 right-0 w-44 h-44 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.22),transparent_70%)] pointer-events-none" />

            <div>
              {/* Header block with Most Popular Badge */}
              <div className="min-h-[140px] flex flex-col justify-between mb-5">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="font-heading font-medium text-2xl sm:text-[26px] text-[#38BDF8] tracking-tight">
                      Developers
                    </h2>
                    <span className="rounded-md px-2 py-0.5 bg-sky-500/20 border border-sky-400/40 text-sky-300 font-mono text-[9.5px] uppercase tracking-wider font-semibold">
                      RECOMMENDED
                    </span>
                  </div>

                  <div className="flex items-baseline gap-2">
                    <span className="font-heading font-semibold text-3xl sm:text-4xl text-white tracking-tight">
                      {isAnnual ? '$79' : '$99'}
                    </span>
                    <span className="font-mono text-xs sm:text-sm text-neutral-300">
                      / mo
                    </span>
                    {isAnnual && (
                      <span className="font-mono text-[11px] text-sky-300/80 ml-auto">
                        Billed $948/yr
                      </span>
                    )}
                  </div>
                </div>
                <p className="font-body text-xs sm:text-sm text-sky-100/70 leading-relaxed pt-2">
                  Everything you need to <strong className="text-white font-medium">launch</strong> your project.
                </p>
              </div>

              {/* Action Button: Cyan Squircle */}
              <div className="mb-6">
                <button
                  type="button"
                  onClick={onBackHome}
                  className="w-full rounded-xl py-3 px-4 bg-[#38BDF8] hover:bg-[#00D2FF] text-[#03131F] font-mono text-xs font-bold uppercase tracking-wider shadow-[0_4px_24px_rgba(56,189,248,0.35)] transition-all duration-200 cursor-pointer active:scale-[0.97]"
                >
                  Get Started
                </button>
              </div>

              {/* Dither Visual Artwork */}
              <div className="mb-6">
                <DitherDeveloperVisual />
              </div>

              {/* Feature Checklist */}
              <div className="space-y-3 pt-2 border-t border-sky-400/20">
                <div className="font-mono text-[11px] uppercase tracking-wider text-sky-300/80 font-medium flex items-center justify-between">
                  <span>Monthly:</span>
                  <span className="text-[10px] text-sky-400/60 font-mono">EVERYTHING IN HOBBY, PLUS:</span>
                </div>
                <ul className="space-y-2.5">
                  <li className="flex items-center gap-3 text-xs sm:text-sm text-sky-100/90">
                    <span className="w-4 h-4 rounded-[4px] bg-sky-500/20 border border-sky-400/30 text-sky-300 flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span className="font-medium text-white">1,238 Browser Hours</span>
                  </li>
                  <li className="flex items-center gap-3 text-xs sm:text-sm text-sky-100/90">
                    <span className="w-4 h-4 rounded-[4px] bg-sky-500/20 border border-sky-400/30 text-sky-300 flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>12 GB Proxy Bandwidth</span>
                  </li>
                  <li className="flex items-center gap-3 text-xs sm:text-sm text-sky-100/90">
                    <span className="w-4 h-4 rounded-[4px] bg-sky-500/20 border border-sky-400/30 text-sky-300 flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>28k Captcha Solves</span>
                  </li>
                  <li className="flex items-center gap-3 text-xs sm:text-sm text-sky-100/90">
                    <span className="w-4 h-4 rounded-[4px] bg-sky-500/20 border border-sky-400/30 text-sky-300 flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>10 Concurrent Sessions</span>
                  </li>
                  <li className="flex items-center gap-3 text-xs sm:text-sm text-sky-100/90">
                    <span className="w-4 h-4 rounded-[4px] bg-sky-500/20 border border-sky-400/30 text-sky-300 flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>Live Headless & Headful Debugger</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* ================================================================
              TIER 3: STARTUPS (Warm Yellow Accent)
             ================================================================ */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-2xl p-6 sm:p-7 bg-[#171305]/80 border border-yellow-500/40 hover:border-yellow-400 transition-all duration-300 shadow-[0_0_40px_rgba(250,204,21,0.08)] relative overflow-hidden"
          >
            <div>
              {/* Header block (fixed height for baseline alignment) */}
              <div className="min-h-[140px] flex flex-col justify-between mb-5">
                <div>
                  <h2 className="font-heading font-medium text-2xl sm:text-[26px] text-[#FACC15] tracking-tight">
                    Startups
                  </h2>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-heading font-semibold text-3xl sm:text-4xl text-white tracking-tight">
                      {isAnnual ? '$399' : '$499'}
                    </span>
                    <span className="font-mono text-xs sm:text-sm text-neutral-300">
                      / mo
                    </span>
                    {isAnnual && (
                      <span className="font-mono text-[11px] text-yellow-300/80 ml-auto">
                        Billed $4,788/yr
                      </span>
                    )}
                  </div>
                </div>
                <p className="font-body text-xs sm:text-sm text-amber-100/70 leading-relaxed pt-2">
                  Everything you need to <strong className="text-white font-medium">scale</strong> your masterpiece.
                </p>
              </div>

              {/* Action Button: Yellow Squircle */}
              <div className="mb-6">
                <button
                  type="button"
                  onClick={onBackHome}
                  className="w-full rounded-xl py-3 px-4 bg-[#FACC15] hover:bg-[#EAB308] text-[#140F02] font-mono text-xs font-bold uppercase tracking-wider shadow-[0_4px_20px_rgba(250,204,21,0.3)] transition-all duration-200 cursor-pointer active:scale-[0.97]"
                >
                  Get Started
                </button>
              </div>

              {/* Dither Visual Artwork */}
              <div className="mb-6">
                <DitherStartupVisual />
              </div>

              {/* Feature Checklist */}
              <div className="space-y-3 pt-2 border-t border-yellow-500/20">
                <div className="font-mono text-[11px] uppercase tracking-wider text-yellow-400/80 font-medium flex items-center justify-between">
                  <span>Monthly:</span>
                  <span className="text-[10px] text-yellow-400/60 font-mono">EVERYTHING IN DEVELOPERS, PLUS:</span>
                </div>
                <ul className="space-y-2.5">
                  <li className="flex items-center gap-3 text-xs sm:text-sm text-amber-100/90">
                    <span className="w-4 h-4 rounded-[4px] bg-yellow-500/20 border border-yellow-400/30 text-yellow-300 flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span className="font-medium text-white">9,980 Browser Hours</span>
                  </li>
                  <li className="flex items-center gap-3 text-xs sm:text-sm text-amber-100/90">
                    <span className="w-4 h-4 rounded-[4px] bg-yellow-500/20 border border-yellow-400/30 text-yellow-300 flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>166 GB Proxy Bandwidth</span>
                  </li>
                  <li className="flex items-center gap-3 text-xs sm:text-sm text-amber-100/90">
                    <span className="w-4 h-4 rounded-[4px] bg-yellow-500/20 border border-yellow-400/30 text-yellow-300 flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>166k Captcha Solves</span>
                  </li>
                  <li className="flex items-center gap-3 text-xs sm:text-sm text-amber-100/90">
                    <span className="w-4 h-4 rounded-[4px] bg-yellow-500/20 border border-yellow-400/30 text-yellow-300 flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>50 Concurrent Sessions</span>
                  </li>
                  <li className="flex items-center gap-3 text-xs sm:text-sm text-amber-100/90">
                    <span className="w-4 h-4 rounded-[4px] bg-yellow-500/20 border border-yellow-400/30 text-yellow-300 flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>Dedicated IP Pools & Stealth Proxies</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ===================================================================
            TIER 4: ENTERPRISE (Full Width Card matching reference)
           =================================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 sm:mt-12 rounded-2xl p-7 sm:p-9 bg-white/[0.02] border border-white/[0.08] hover:border-white/20 transition-all duration-300 relative overflow-hidden"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/[0.06]">
            <div>
              <h2 className="font-heading font-medium text-3xl sm:text-4xl text-white tracking-tight">
                Enterprise
              </h2>
              <p className="mt-2 font-body text-sm sm:text-base text-neutral-400">
                Spin up <strong className="text-white font-medium">thousands</strong> of browser sessions on the cloud.
              </p>
            </div>

            <button
              type="button"
              onClick={onBackHome}
              className="rounded-xl px-6 py-3.5 bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] text-white font-mono text-xs uppercase tracking-wider font-semibold transition-all duration-200 cursor-pointer active:scale-[0.97] self-start lg:self-auto shrink-0"
            >
              Talk to the founders
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-6">
            <div className="flex items-center gap-3 text-xs sm:text-sm text-neutral-300">
              <span className="w-4 h-4 rounded-[4px] bg-white/10 text-white flex items-center justify-center shrink-0">
                <Check className="w-2.5 h-2.5 stroke-[3]" />
              </span>
              <span>Custom Pricing</span>
            </div>
            <div className="flex items-center gap-3 text-xs sm:text-sm text-neutral-300">
              <span className="w-4 h-4 rounded-[4px] bg-white/10 text-white flex items-center justify-center shrink-0">
                <Check className="w-2.5 h-2.5 stroke-[3]" />
              </span>
              <span>Dedicated Clusters & APIs</span>
            </div>
            <div className="flex items-center gap-3 text-xs sm:text-sm text-neutral-300">
              <span className="w-4 h-4 rounded-[4px] bg-white/10 text-white flex items-center justify-center shrink-0">
                <Check className="w-2.5 h-2.5 stroke-[3]" />
              </span>
              <span>Higher Limits</span>
            </div>
            <div className="flex items-center gap-3 text-xs sm:text-sm text-neutral-300">
              <span className="w-4 h-4 rounded-[4px] bg-white/10 text-white flex items-center justify-center shrink-0">
                <Check className="w-2.5 h-2.5 stroke-[3]" />
              </span>
              <span>Higher Session Concurrency</span>
            </div>
            <div className="flex items-center gap-3 text-xs sm:text-sm text-neutral-300">
              <span className="w-4 h-4 rounded-[4px] bg-white/10 text-white flex items-center justify-center shrink-0">
                <Check className="w-2.5 h-2.5 stroke-[3]" />
              </span>
              <span>Discounted Rates</span>
            </div>
            <div className="flex items-center gap-3 text-xs sm:text-sm text-neutral-300">
              <span className="w-4 h-4 rounded-[4px] bg-white/10 text-white flex items-center justify-center shrink-0">
                <Check className="w-2.5 h-2.5 stroke-[3]" />
              </span>
              <span>Custom SLA & SOC2 Compliance</span>
            </div>
          </div>
        </motion.div>

        {/* ===================================================================
            EXPANDABLE COMPARISON TABLE (COLLAPSIBLE SPEC MATRIX)
           =================================================================== */}
        <div id="comparison-matrix" className="mt-16 sm:mt-20 scroll-mt-28">
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.015] overflow-hidden">
            {/* Accordion Header Trigger */}
            <button
              type="button"
              onClick={() => setIsMatrixExpanded((prev) => !prev)}
              className="w-full px-6 sm:px-8 py-5 flex items-center justify-between text-left cursor-pointer hover:bg-white/[0.02] transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-[2px] bg-[#38BDF8]" />
                <span className="font-heading font-medium text-lg sm:text-xl text-white tracking-tight">
                  Detailed Specifications & Limits Breakdown
                </span>
              </div>

              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-neutral-400">
                <span>{isMatrixExpanded ? 'Hide Matrix' : 'Compare All Plans'}</span>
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
                  className="overflow-hidden border-t border-white/[0.06]"
                >
                  <div className="p-6 sm:p-8 overflow-x-auto">
                    <table className="w-full min-w-[640px] text-left border-collapse font-body text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-white/[0.08] text-neutral-400 font-mono text-[11px] uppercase tracking-wider">
                          <th className="py-3.5 pr-4 font-medium">Platform Feature</th>
                          <th className="py-3.5 px-4 font-medium">Hobby</th>
                          <th className="py-3.5 px-4 font-semibold text-[#38BDF8]">Developers</th>
                          <th className="py-3.5 px-4 font-semibold text-[#FACC15]">Startups</th>
                          <th className="py-3.5 pl-4 font-medium">Enterprise</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.04] text-neutral-300">
                        {/* Compute */}
                        <tr className="bg-white/[0.01]">
                          <td colSpan={5} className="py-2.5 font-mono text-[10px] uppercase tracking-widest text-[#873FFF] font-semibold">
                            Browser Execution & Compute
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-medium text-white">Browser Hours</td>
                          <td className="py-3 px-4">100 hrs</td>
                          <td className="py-3 px-4 text-[#38BDF8] font-semibold">1,238 hrs</td>
                          <td className="py-3 px-4 text-[#FACC15] font-semibold">9,980 hrs</td>
                          <td className="py-3 pl-4">Custom Volume</td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-medium text-white">Session Concurrency</td>
                          <td className="py-3 px-4">1 runner</td>
                          <td className="py-3 px-4">10 runners</td>
                          <td className="py-3 px-4">50 runners</td>
                          <td className="py-3 pl-4">Unlimited</td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-medium text-white">Max Session Duration</td>
                          <td className="py-3 px-4">15 mins</td>
                          <td className="py-3 px-4">60 mins</td>
                          <td className="py-3 px-4">180 mins</td>
                          <td className="py-3 pl-4">24 hrs</td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-medium text-white">Headless / Headful Mode</td>
                          <td className="py-3 px-4">Headless only</td>
                          <td className="py-3 px-4">Both</td>
                          <td className="py-3 px-4">Both</td>
                          <td className="py-3 pl-4">Both + Live Stream</td>
                        </tr>

                        {/* Network & Solvers */}
                        <tr className="bg-white/[0.01]">
                          <td colSpan={5} className="py-2.5 font-mono text-[10px] uppercase tracking-widest text-[#873FFF] font-semibold">
                            Network & Stealth Solvers
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-medium text-white">Proxy Bandwidth</td>
                          <td className="py-3 px-4">1 GB</td>
                          <td className="py-3 px-4 text-[#38BDF8]">12 GB</td>
                          <td className="py-3 px-4 text-[#FACC15]">166 GB</td>
                          <td className="py-3 pl-4">Custom Dedicated</td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-medium text-white">Captcha Auto-Solves</td>
                          <td className="py-3 px-4">—</td>
                          <td className="py-3 px-4 text-[#38BDF8]">28k solves</td>
                          <td className="py-3 px-4 text-[#FACC15]">166k solves</td>
                          <td className="py-3 pl-4">Unlimited</td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-medium text-white">Cloudflare Turnstile Bypass</td>
                          <td className="py-3 px-4">Basic</td>
                          <td className="py-3 px-4">Advanced</td>
                          <td className="py-3 px-4">Priority</td>
                          <td className="py-3 pl-4">Custom Pipeline</td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-medium text-white">Fingerprint Randomization</td>
                          <td className="py-3 px-4">Standard</td>
                          <td className="py-3 px-4">Ultra-Stealth</td>
                          <td className="py-3 px-4">Ultra-Stealth</td>
                          <td className="py-3 pl-4">Dedicated Profile Pool</td>
                        </tr>

                        {/* Developer Tooling & Support */}
                        <tr className="bg-white/[0.01]">
                          <td colSpan={5} className="py-2.5 font-mono text-[10px] uppercase tracking-widest text-[#873FFF] font-semibold">
                            Developer Tooling & SLA
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-medium text-white">Playwright & Puppeteer SDK</td>
                          <td className="py-3 px-4">Yes</td>
                          <td className="py-3 px-4">Yes</td>
                          <td className="py-3 px-4">Yes</td>
                          <td className="py-3 pl-4">Yes</td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-medium text-white">Live Video Recording</td>
                          <td className="py-3 px-4">—</td>
                          <td className="py-3 px-4">7 days storage</td>
                          <td className="py-3 px-4">30 days storage</td>
                          <td className="py-3 pl-4">90 days storage</td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-medium text-white">Support Channel</td>
                          <td className="py-3 px-4">Discord</td>
                          <td className="py-3 px-4">Priority Email</td>
                          <td className="py-3 px-4">Slack Shared Channel</td>
                          <td className="py-3 pl-4">Founders Direct 24/7</td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-medium text-white">Uptime Guarantee</td>
                          <td className="py-3 px-4">99.0%</td>
                          <td className="py-3 px-4">99.9%</td>
                          <td className="py-3 px-4">99.95%</td>
                          <td className="py-3 pl-4">99.99% Custom SLA</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* FULL-WIDTH FOOTER INTEGRATION */}
      <div className="mt-28 w-full">
        <Footer onNavigateHome={onBackHome} />
      </div>
    </div>
  );
}
