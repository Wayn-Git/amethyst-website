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
  HelpCircle,
  Server,
  Zap,
} from 'lucide-react';
import { InViewTitle } from './ui/InViewTitle';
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

// Frequently Asked Questions tailored to Amethyst's self-hosted, 100% free model
const PRICING_FAQS = [
  {
    q: 'Is Amethyst completely free and open source?',
    a: 'Yes, 100%. Amethyst is free software licensed under the permissive MIT license. There are no paywalls, closed-source enterprise tiers, or locked features. Every single line of code is open source and runs entirely under your own control.',
  },
  {
    q: 'How does the Always-On Relay work if Amethyst is self-hosted?',
    a: 'The relay is a lightweight Cloudflare Worker with a D1 database (found in the relay/ folder of the repository). It runs 24/7 on Cloudflare’s generous Free Tier (100,000 requests/day, 10 GB D1 storage for $0). It buffers incoming links and notes while your machine sleeps, and syncs them as soon as you open your laptop.',
  },
  {
    q: 'Can always-on hosting incur any costs?',
    a: 'Amethyst itself costs $0. For 99% of personal users, deploying the Cloudflare Worker costs $0 on Cloudflare’s free tier. If you prefer hosting a dedicated 24/7 Linux server or VPS instead of serverless, you only pay your chosen VPS provider (e.g. $3–$5/mo on Hetzner or DigitalOcean), or $0 if you run it on a Raspberry Pi or old home PC.',
  },
  {
    q: 'Do I have to pay for LLM inference or API keys?',
    a: 'Not if you don’t want to! You can run local open-weight models (Llama 3, DeepSeek, Mistral) with Ollama or LM Studio completely offline with zero API costs. If you prefer frontier models like Claude 3.5 Sonnet or GPT-4o, you can bring your own direct API keys and pay only wholesale token rates directly to the provider.',
  },
  {
    q: 'Can our company run Amethyst in an air-gapped corporate network?',
    a: 'Yes. Because Amethyst is self-hosted, you can package and deploy it inside an isolated VPC, on-premise hardware, or an intranet with no external internet access. It uses local SQLite, local vector search, and local models with zero telemetry.',
  },
];

export default function PricingSection({ onBackHome }) {
  // Collapsed by default so users can choose to open cards to learn more
  const [expandedCards, setExpandedCards] = useState({});
  const [isMatrixExpanded, setIsMatrixExpanded] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const toggleCard = (cardId) => {
    setExpandedCards((prev) => ({
      ...prev,
      [cardId]: !prev[cardId],
    }));
  };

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
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[550px] bg-[radial-gradient(ellipse_at_top,rgba(135,63,255,0.06),transparent_70%)]" />
        <div className="absolute top-[400px] -left-40 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(185,200,242,0.08),transparent_65%)]" />
        <div className="absolute top-[800px] -right-40 w-[650px] h-[650px] bg-[radial-gradient(circle,rgba(213,242,120,0.05),transparent_65%)]" />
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
            <span className="w-2 h-2 rounded-[2px] bg-[#873FFF] inline-block shrink-0" />
            <span>100% FREE · FULLY SELF-HOSTED</span>
          </div>
        </div>

        {/* =====================================================================
            EDITORIAL HERO TITLE
           ===================================================================== */}
        <div className="pt-12 sm:pt-16 pb-12 sm:pb-16 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#873FFF]/10 border border-[#873FFF]/20 text-[#873FFF] font-mono text-[10.5px] uppercase tracking-widest font-semibold mb-4">
            <Sparkles className="w-3 h-3" />
            <span>ZERO SOFTWARE COSTS</span>
          </div>

          <InViewTitle
            as="h1"
            variant="word"
            initialInView={true}
            text="100% Free and self-hosted. You own your compute."
            className="font-heading font-normal text-3xl sm:text-5xl lg:text-6xl text-[#181F2F] tracking-tight leading-[1.08]"
          />

          <p className="font-body text-base sm:text-lg text-[#181F2F]/70 leading-relaxed pt-3">
            Amethyst has no subscriptions, licenses, or locked tiers. Run it for $0 on your machine with Ollama, or deploy an always-on 24/7 background relay using Cloudflare’s free tier.{' '}
            <a
              href="#comparison-matrix"
              onClick={scrollToComparison}
              className="font-medium text-[#181F2F] hover:text-[#873FFF] inline-flex items-center gap-1 underline underline-offset-4 decoration-black/20 hover:decoration-[#873FFF] transition-colors cursor-pointer"
            >
              detailed architecture breakdown
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </p>
        </div>

        {/* =====================================================================
            3 SELF-HOSTED DEPLOYMENT MODELS
            Clean, collapsed cards by default with interactive expand-to-learn-more
           ===================================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
          {/* ================================================================
              CARD 1: LOCAL WORKSTATION (Single Machine · $0 / mo)
             ================================================================ */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={enter(0.65, enterAt(0, 0.1))}
            whileHover={{ y: -4, transition: { duration: 0.2, ease: 'easeOut' } }}
            className="flex flex-col rounded-[22px] p-6 sm:p-7 bg-white border border-black/[0.08] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_36px_-6px_rgba(0,0,0,0.08)] transition-all duration-300 relative overflow-hidden"
          >
            {/* Header: Glyph, Title, Price, Summary */}
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center text-[#181F2F]">
                <Terminal className="w-5 h-5" />
              </div>
              <span className="rounded-md px-2 py-0.5 bg-neutral-100 border border-black/[0.06] text-neutral-600 font-mono text-[10px] uppercase font-medium">
                MIT LICENSE
              </span>
            </div>

            <h2 className="font-heading font-semibold text-2xl text-[#181F2F] tracking-tight">
              Local Machine
            </h2>

            <div className="flex items-baseline gap-2 mt-1">
              <span className="font-heading font-normal sm:font-medium text-4xl text-[#181F2F] tracking-tight">
                $0
              </span>
              <span className="font-mono text-xs sm:text-sm text-[#181F2F]/60">
                · Free Forever
              </span>
            </div>

            <div className="mt-2 py-1 px-2.5 rounded-lg bg-neutral-50 border border-black/[0.04] font-mono text-[11px] text-neutral-600 flex items-center justify-between">
              <span>Hosting Cost:</span>
              <strong className="text-emerald-700 font-semibold">$0.00 (On-device)</strong>
            </div>

            <p className="font-body text-xs sm:text-sm text-[#181F2F]/70 leading-relaxed mt-3">
              Complete <strong className="text-[#181F2F] font-semibold">local AI sovereignty</strong> on your laptop or desktop. Zero cloud dependencies.
            </p>

            {/* Action CTA Button */}
            <div className="mt-5">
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

            {/* Expand / Collapse Disclosure Button */}
            <div className="mt-4 pt-3 border-t border-black/[0.06]">
              <button
                type="button"
                onClick={() => toggleCard('local')}
                className="w-full py-2 px-3 rounded-xl bg-neutral-50/80 hover:bg-neutral-100 border border-black/[0.04] flex items-center justify-between font-mono text-[11px] text-[#181F2F]/80 uppercase tracking-wider transition-colors cursor-pointer"
              >
                <span>{expandedCards['local'] ? 'Hide Architecture' : 'View Architecture & Specs'}</span>
                {expandedCards['local'] ? (
                  <ChevronUp className="w-3.5 h-3.5 text-neutral-500" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5 text-neutral-500" />
                )}
              </button>
            </div>

            {/* Collapsible Architecture & Features Drawer */}
            <AnimatePresence initial={false}>
              {expandedCards['local'] && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pt-4 space-y-4">
                    <LocalEngineSkeleton />

                    <div className="space-y-2 pt-2">
                      <div className="font-mono text-[10.5px] uppercase tracking-wider text-neutral-500 font-semibold">
                        Included Core Features:
                      </div>
                      <ul className="space-y-2 text-xs text-[#181F2F]/80">
                        <li className="flex items-center gap-2.5">
                          <span className="w-3.5 h-3.5 rounded-[3px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span>100% Local inference via Ollama & LM Studio</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <span className="w-3.5 h-3.5 rounded-[3px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span>Unlimited local markdown vault (`~/.amethyst`)</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <span className="w-3.5 h-3.5 rounded-[3px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span>sqlite-vec hybrid semantic & keyword search</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <span className="w-3.5 h-3.5 rounded-[3px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span>Deterministic permission gate on all tool runs</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <span className="w-3.5 h-3.5 rounded-[3px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span>Embedded OpenCode live coding workspace</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <span className="w-3.5 h-3.5 rounded-[3px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span>Local MCP server and accessibility protocols</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* ================================================================
              CARD 2: ALWAYS-ON RELAY (Cloudflare Free Tier or VPS)
              Clean, prominent, subtle purple hairline border (NO shimmer/beam)
             ================================================================ */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={enter(0.65, enterAt(1, 0.1))}
            whileHover={{ y: -4, transition: { duration: 0.2, ease: 'easeOut' } }}
            className="flex flex-col rounded-[22px] p-6 sm:p-7 bg-white border-2 border-[#873FFF]/40 hover:border-[#873FFF]/70 shadow-[0_8px_30px_-4px_rgba(135,63,255,0.08)] transition-all duration-300 relative overflow-hidden"
          >
            {/* Header: Glyph, Title, Price, Summary */}
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-[#873FFF]/12 text-[#873FFF] flex items-center justify-center">
                <Cloud className="w-5 h-5" />
              </div>
              <span className="rounded-md px-2.5 py-1 bg-[#873FFF]/12 border border-[#873FFF]/25 text-[#873FFF] font-mono text-[9.5px] uppercase tracking-wider font-semibold">
                POPULAR SETUP
              </span>
            </div>

            <h2 className="font-heading font-semibold text-2xl text-[#181F2F] tracking-tight flex items-center gap-2">
              <span>Always-On Relay</span>
              <Zap className="w-4 h-4 text-[#873FFF]" />
            </h2>

            <div className="flex items-baseline gap-2 mt-1">
              <span className="font-heading font-normal sm:font-medium text-4xl text-[#181F2F] tracking-tight">
                $0
              </span>
              <span className="font-mono text-xs sm:text-sm text-[#181F2F]/60">
                · Free Software
              </span>
            </div>

            <div className="mt-2 py-1 px-2.5 rounded-lg bg-[#873FFF]/8 border border-[#873FFF]/20 font-mono text-[11px] text-[#181F2F] flex items-center justify-between">
              <span>Hosting Cost:</span>
              <strong className="text-[#873FFF] font-semibold">$0 Cloudflare Free Tier</strong>
            </div>

            <p className="font-body text-xs sm:text-sm text-[#181F2F]/70 leading-relaxed mt-3">
              Buffers incoming links, notes, and messages 24/7 on <strong className="text-[#181F2F] font-semibold">Cloudflare D1</strong> while your laptop sleeps.
            </p>

            {/* Action CTA Button */}
            <div className="mt-5">
              <a
                href="https://github.com/Wayn-Git/Amethyst/tree/master/relay"
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-2 rounded-xl py-3 px-4 bg-[#18202F] hover:bg-[#0E131F] text-white font-mono text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer active:scale-[0.97] shadow-sm"
              >
                <span>View Relay Worker Setup</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Expand / Collapse Disclosure Button */}
            <div className="mt-4 pt-3 border-t border-black/[0.06]">
              <button
                type="button"
                onClick={() => toggleCard('relay')}
                className="w-full py-2 px-3 rounded-xl bg-[#873FFF]/8 hover:bg-[#873FFF]/12 border border-[#873FFF]/20 flex items-center justify-between font-mono text-[11px] text-[#873FFF] uppercase tracking-wider transition-colors cursor-pointer font-semibold"
              >
                <span>{expandedCards['relay'] ? 'Hide Architecture' : 'View Architecture & Specs'}</span>
                {expandedCards['relay'] ? (
                  <ChevronUp className="w-3.5 h-3.5 text-[#873FFF]" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5 text-[#873FFF]" />
                )}
              </button>
            </div>

            {/* Collapsible Architecture & Features Drawer */}
            <AnimatePresence initial={false}>
              {expandedCards['relay'] && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pt-4 space-y-4">
                    <CloudRelaySkeleton />

                    <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-600/20 text-xs text-amber-900 leading-relaxed font-body">
                      <strong className="font-semibold block font-mono text-[10.5px] uppercase mb-1">
                        Hosting Cost Note:
                      </strong>
                      Runs on Cloudflare Worker & D1 Free Tier (100k requests/day & 10 GB storage for $0). If you prefer running your own 24/7 VPS instead, server hosting typically costs ~$3–$5/mo.
                    </div>

                    <div className="space-y-2 pt-1">
                      <div className="font-mono text-[10.5px] uppercase tracking-wider text-[#873FFF] font-semibold">
                        Relay Capabilities:
                      </div>
                      <ul className="space-y-2 text-xs text-[#181F2F]">
                        <li className="flex items-center gap-2.5">
                          <span className="w-3.5 h-3.5 rounded-[3px] bg-[#873FFF]/15 text-[#873FFF] flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span>24/7 background capture from phone share sheet</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <span className="w-3.5 h-3.5 rounded-[3px] bg-[#873FFF]/15 text-[#873FFF] flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span>Multi-device encrypted sync across mobile & desktop</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <span className="w-3.5 h-3.5 rounded-[3px] bg-[#873FFF]/15 text-[#873FFF] flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span>Task-aware search router (Exa, Tavily, Firecrawl)</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <span className="w-3.5 h-3.5 rounded-[3px] bg-[#873FFF]/15 text-[#873FFF] flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span>Whisper speech-to-text audio enrichment</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <span className="w-3.5 h-3.5 rounded-[3px] bg-[#873FFF]/15 text-[#873FFF] flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span>Instagram webhook & browser bookmark capture</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <span className="w-3.5 h-3.5 rounded-[3px] bg-[#873FFF]/15 text-[#873FFF] flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span>Complete open-source `relay/` deployment scripts</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* ================================================================
              CARD 3: TEAM & STUDIO (Intranet / Private VPC)
             ================================================================ */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={enter(0.65, enterAt(2, 0.1))}
            whileHover={{ y: -4, transition: { duration: 0.2, ease: 'easeOut' } }}
            className="flex flex-col rounded-[22px] p-6 sm:p-7 bg-white border border-black/[0.08] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_36px_-6px_rgba(0,0,0,0.08)] transition-all duration-300 relative overflow-hidden"
          >
            {/* Header: Glyph, Title, Price, Summary */}
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center text-[#181F2F]">
                <Users className="w-5 h-5" />
              </div>
              <span className="rounded-md px-2 py-0.5 bg-neutral-100 border border-black/[0.06] text-neutral-600 font-mono text-[10px] uppercase font-medium">
                MULTI-SEAT
              </span>
            </div>

            <h2 className="font-heading font-semibold text-2xl text-[#181F2F] tracking-tight">
              Team Enclave
            </h2>

            <div className="flex items-baseline gap-2 mt-1">
              <span className="font-heading font-normal sm:font-medium text-4xl text-[#181F2F] tracking-tight">
                $0
              </span>
              <span className="font-mono text-xs sm:text-sm text-[#181F2F]/60">
                · Free Software
              </span>
            </div>

            <div className="mt-2 py-1 px-2.5 rounded-lg bg-neutral-50 border border-black/[0.04] font-mono text-[11px] text-neutral-600 flex items-center justify-between">
              <span>Hosting Cost:</span>
              <strong className="text-blue-700 font-semibold">Your Intranet / VPC</strong>
            </div>

            <p className="font-body text-xs sm:text-sm text-[#181F2F]/70 leading-relaxed mt-3">
              Shared <strong className="text-[#181F2F] font-semibold">team knowledge vaults</strong>, connector policy governance, and multi-user audit trails.
            </p>

            {/* Action CTA Button */}
            <div className="mt-5">
              <button
                type="button"
                onClick={onBackHome}
                className="w-full flex items-center justify-center gap-2 rounded-xl py-3 px-4 bg-neutral-100 hover:bg-neutral-200 text-[#181F2F] font-mono text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer active:scale-[0.97]"
              >
                <span>Read Self-Hosted Guide</span>
              </button>
            </div>

            {/* Expand / Collapse Disclosure Button */}
            <div className="mt-4 pt-3 border-t border-black/[0.06]">
              <button
                type="button"
                onClick={() => toggleCard('team')}
                className="w-full py-2 px-3 rounded-xl bg-neutral-50/80 hover:bg-neutral-100 border border-black/[0.04] flex items-center justify-between font-mono text-[11px] text-[#181F2F]/80 uppercase tracking-wider transition-colors cursor-pointer"
              >
                <span>{expandedCards['team'] ? 'Hide Architecture' : 'View Architecture & Specs'}</span>
                {expandedCards['team'] ? (
                  <ChevronUp className="w-3.5 h-3.5 text-neutral-500" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5 text-neutral-500" />
                )}
              </button>
            </div>

            {/* Collapsible Architecture & Features Drawer */}
            <AnimatePresence initial={false}>
              {expandedCards['team'] && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pt-4 space-y-4">
                    <TeamVaultSkeleton />

                    <div className="space-y-2 pt-2">
                      <div className="font-mono text-[10.5px] uppercase tracking-wider text-neutral-500 font-semibold">
                        Team Architecture:
                      </div>
                      <ul className="space-y-2 text-xs text-[#181F2F]/80">
                        <li className="flex items-center gap-2.5">
                          <span className="w-3.5 h-3.5 rounded-[3px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span>Shared team vaults & collective organization memory</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <span className="w-3.5 h-3.5 rounded-[3px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span>Centralized MCP server auth (GitHub, Slack, Workspace)</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <span className="w-3.5 h-3.5 rounded-[3px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span>Audit compliance trails and permission decision streams</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <span className="w-3.5 h-3.5 rounded-[3px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span>Scheduled team morning briefings & digests</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <span className="w-3.5 h-3.5 rounded-[3px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span>Role-based access controls across connected tools</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <span className="w-3.5 h-3.5 rounded-[3px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span>100% air-gappable on isolated internal networks</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* ===================================================================
            INFRASTRUCTURE TRANSPARENCY CARD: HOW COSTS ACTUALLY WORK
           =================================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={enter(0.65, 0.15)}
          className="mt-12 sm:mt-16 rounded-[22px] p-8 sm:p-10 bg-white border border-black/[0.08] shadow-[0_4px_24px_-4px_rgba(0,0,0,0.04)] relative overflow-hidden"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-black/[0.06]">
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-md bg-neutral-100 font-mono text-[10px] uppercase tracking-wider text-neutral-600 mb-2">
                <Server className="w-3 h-3 text-neutral-500" />
                <span>TOTAL COST TRANSPARENCY</span>
              </div>
              <h2 className="font-heading font-semibold text-2xl sm:text-3xl text-[#181F2F] tracking-tight">
                Zero software license fees. Built on free open standards.
              </h2>
              <p className="mt-2 font-body text-sm sm:text-base text-[#181F2F]/70 max-w-2xl leading-relaxed">
                We believe your operating system should never hold your knowledge hostage behind monthly subscriptions. Here is how hosting and compute costs work in practice:
              </p>
            </div>

            <a
              href="https://github.com/Wayn-Git/Amethyst"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl px-5 py-3 bg-[#18202F] hover:bg-[#0E131F] text-white font-mono text-xs uppercase tracking-wider font-semibold transition-all duration-200 cursor-pointer active:scale-[0.97] self-start lg:self-auto shrink-0 shadow-sm flex items-center gap-2"
            >
              <GitHubIcon className="w-4 h-4" />
              <span>Browse Open Repository</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
            <div className="p-4 rounded-xl bg-neutral-50/80 border border-black/[0.04] space-y-2">
              <span className="font-mono text-[11px] text-[#873FFF] uppercase font-bold tracking-wider block">
                1. Amethyst Software
              </span>
              <div className="font-heading font-semibold text-lg text-[#181F2F]">$0.00 / Free Forever</div>
              <p className="font-body text-xs text-neutral-600 leading-relaxed">
                MIT Licensed. Every feature, the Director agent, OpenCode integration, and vault is completely free.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-neutral-50/80 border border-black/[0.04] space-y-2">
              <span className="font-mono text-[11px] text-[#873FFF] uppercase font-bold tracking-wider block">
                2. Background Relay
              </span>
              <div className="font-heading font-semibold text-lg text-[#181F2F]">$0.00 Cloudflare Free Tier</div>
              <p className="font-body text-xs text-neutral-600 leading-relaxed">
                Cloudflare Workers & D1 provide 100k requests/day for free. If you prefer a private Linux VPS, expect ~$3–$5/mo.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-neutral-50/80 border border-black/[0.04] space-y-2">
              <span className="font-mono text-[11px] text-[#873FFF] uppercase font-bold tracking-wider block">
                3. AI Compute Models
              </span>
              <div className="font-heading font-semibold text-lg text-[#181F2F]">$0.00 Local (or BYOK)</div>
              <p className="font-body text-xs text-neutral-600 leading-relaxed">
                Run local models via Ollama at zero cost, or bring your own direct API keys and pay only wholesale token rates.
              </p>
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
                  Detailed Architecture & Subsystems Breakdown
                </span>
              </div>

              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#181F2F]/60">
                <span>{isMatrixExpanded ? 'Hide Breakdown' : 'Compare Deployments'}</span>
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
                          <th className="py-3.5 px-4 font-medium">Local Machine</th>
                          <th className="py-3.5 px-4 font-semibold text-[#873FFF]">Always-On Relay</th>
                          <th className="py-3.5 pl-4 font-medium">Team Enclave</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-black/[0.04] text-[#181F2F]/80">
                        {/* Section: Inference & AI Runtime */}
                        <tr className="bg-neutral-50">
                          <td colSpan={4} className="py-2.5 px-2 font-mono text-[10px] uppercase tracking-widest text-[#873FFF] font-semibold">
                            AI Runtime & Inference Engine
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-medium text-[#181F2F]">Local Model Support (Ollama)</td>
                          <td className="py-3 px-4">Unlimited ($0 fee)</td>
                          <td className="py-3 px-4 text-[#873FFF] font-semibold">Unlimited ($0 fee)</td>
                          <td className="py-3 pl-4">Unlimited ($0 fee)</td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-medium text-[#181F2F]">Cloud Provider Presets</td>
                          <td className="py-3 px-4">21 Providers (BYO Keys)</td>
                          <td className="py-3 px-4 text-[#873FFF]">21 Providers (BYO Keys)</td>
                          <td className="py-3 pl-4">Shared Key Vault</td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-medium text-[#181F2F]">Director Loop Tracing</td>
                          <td className="py-3 px-4">Live streaming SSE</td>
                          <td className="py-3 px-4 text-[#873FFF]">Live streaming SSE</td>
                          <td className="py-3 pl-4">Live streaming SSE</td>
                        </tr>

                        {/* Section: Vault & Retrieval */}
                        <tr className="bg-neutral-50">
                          <td colSpan={4} className="py-2.5 px-2 font-mono text-[10px] uppercase tracking-widest text-[#873FFF] font-semibold">
                            Vault & Knowledge Storage
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-medium text-[#181F2F]">Vault Format</td>
                          <td className="py-3 px-4">Plain Markdown on disk</td>
                          <td className="py-3 px-4 text-[#873FFF]">Plain Markdown on disk</td>
                          <td className="py-3 pl-4">Shared Markdown Repos</td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-medium text-[#181F2F]">Semantic Indexing</td>
                          <td className="py-3 px-4">sqlite-vec + FTS5</td>
                          <td className="py-3 px-4 text-[#873FFF]">sqlite-vec + FTS5</td>
                          <td className="py-3 pl-4">sqlite-vec + FTS5</td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-medium text-[#181F2F]">Permission Checkpoint</td>
                          <td className="py-3 px-4">Deterministic gate</td>
                          <td className="py-3 px-4 text-[#873FFF]">Deterministic gate</td>
                          <td className="py-3 pl-4">Role-based policies (RBAC)</td>
                        </tr>

                        {/* Section: Sync & Cloud Features */}
                        <tr className="bg-neutral-50">
                          <td colSpan={4} className="py-2.5 px-2 font-mono text-[10px] uppercase tracking-widest text-[#873FFF] font-semibold">
                            Background Relay & Sync
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-medium text-[#181F2F]">Cloudflare Relay Worker</td>
                          <td className="py-3 px-4">Not deployed</td>
                          <td className="py-3 px-4 text-[#873FFF] font-semibold">Free Tier (100k req/day)</td>
                          <td className="py-3 pl-4">Dedicated Intranet Worker</td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-medium text-[#181F2F]">Multi-Device Sync</td>
                          <td className="py-3 px-4">Local only</td>
                          <td className="py-3 px-4 text-[#873FFF]">24/7 Encrypted Sync</td>
                          <td className="py-3 pl-4">Team Encrypted Mesh</td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-medium text-[#181F2F]">Web Search Router</td>
                          <td className="py-3 px-4">BYO API Keys / Keyless</td>
                          <td className="py-3 px-4 text-[#873FFF]">Exa / Tavily / Firecrawl</td>
                          <td className="py-3 pl-4">Custom Search Gateway</td>
                        </tr>

                        {/* Section: Developer Tooling */}
                        <tr className="bg-neutral-50">
                          <td colSpan={4} className="py-2.5 px-2 font-mono text-[10px] uppercase tracking-widest text-[#873FFF] font-semibold">
                            Developer Tooling & License
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-medium text-[#181F2F]">OpenCode Integration</td>
                          <td className="py-3 px-4">Included ($0)</td>
                          <td className="py-3 px-4 text-[#873FFF]">Included ($0)</td>
                          <td className="py-3 pl-4">Included ($0)</td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-medium text-[#181F2F]">Software License</td>
                          <td className="py-3 px-4 font-semibold text-emerald-700">MIT Permissive</td>
                          <td className="py-3 px-4 font-semibold text-emerald-700">MIT Permissive</td>
                          <td className="py-3 pl-4 font-semibold text-emerald-700">MIT Permissive</td>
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
                Self-hosting and deployment questions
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
