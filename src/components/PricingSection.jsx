import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Check,
  ArrowLeft,
  ArrowUpRight,
  ChevronDown,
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
  // Collapsed by default so cards remain clean, calm, and spacious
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

          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white border border-black/[0.06] font-mono text-[10.5px] uppercase tracking-wider text-[#181F2F]/70 shadow-2xs">
            <span className="w-2 h-2 rounded-[2px] bg-[#873FFF] inline-block shrink-0" />
            <span>100% FREE · FULLY SELF-HOSTED</span>
          </div>
        </div>

        {/* =====================================================================
            EDITORIAL HERO TITLE
           ===================================================================== */}
        <div className="pt-14 sm:pt-20 pb-16 sm:pb-20 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#873FFF]/10 border border-[#873FFF]/20 text-[#873FFF] font-mono text-[10.5px] uppercase tracking-widest font-semibold mb-5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ZERO SOFTWARE COSTS</span>
          </div>

          <InViewTitle
            as="h1"
            variant="word"
            initialInView={true}
            text="100% Free and self-hosted. You own your compute."
            className="font-heading font-normal text-3xl sm:text-5xl lg:text-6xl text-[#181F2F] tracking-tight leading-[1.08]"
          />

          <p className="font-body text-base sm:text-lg text-[#181F2F]/70 leading-relaxed pt-4">
            Amethyst has no subscriptions, licenses, or paywalls. Run it locally for $0 on your machine with Ollama, or deploy an always-on 24/7 background relay using Cloudflare’s free tier.{' '}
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
            3 SPACIOUS SELF-HOSTED DEPLOYMENT CARDS
            Generous breathing room, minimal visual noise, and clean disclosure
           ===================================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10 items-start">
          {/* ================================================================
              CARD 1: LOCAL WORKSTATION (Single Machine · $0 / mo)
             ================================================================ */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={enter(0.65, enterAt(0, 0.1))}
            whileHover={{ y: -4, transition: { duration: 0.2, ease: 'easeOut' } }}
            className="flex flex-col justify-between rounded-[24px] p-8 sm:p-9 lg:p-10 bg-white border border-black/[0.08] shadow-[0_4px_24px_-4px_rgba(0,0,0,0.03)] hover:shadow-[0_18px_40px_-6px_rgba(0,0,0,0.06)] transition-all duration-300 relative overflow-hidden"
          >
            <div>
              {/* Header: Glyph & License Badge with generous spacing */}
              <div className="flex items-center justify-between mb-8">
                <div className="w-11 h-11 rounded-xl bg-neutral-100 flex items-center justify-center text-[#181F2F]">
                  <Terminal className="w-5 h-5 stroke-[1.8]" />
                </div>
                <span className="font-mono text-[10.5px] uppercase tracking-wider text-neutral-500 font-medium px-2.5 py-1 rounded-md bg-neutral-100/70 border border-black/[0.04]">
                  MIT LICENSE
                </span>
              </div>

              {/* Title & Price Statement */}
              <h2 className="font-heading font-semibold text-2xl sm:text-3xl text-[#181F2F] tracking-tight">
                Local Machine
              </h2>

              <div className="flex items-baseline gap-2.5 mt-2 mb-4">
                <span className="font-heading font-normal text-4xl sm:text-5xl text-[#181F2F] tracking-tight">
                  $0
                </span>
                <span className="font-mono text-xs sm:text-sm text-neutral-500">
                  · Free Forever
                </span>
              </div>

              {/* Subtext description with clean leading */}
              <p className="font-body text-sm text-[#181F2F]/70 leading-relaxed mb-8 min-h-[44px]">
                Complete <strong className="text-[#181F2F] font-semibold">local AI sovereignty</strong> on your laptop or desktop. All models, vectors, and files stay on your machine.
              </p>

              {/* Primary Action Button */}
              <a
                href="https://github.com/Wayn-Git/Amethyst"
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-2 rounded-xl py-3.5 px-5 bg-neutral-100 hover:bg-neutral-200 text-[#181F2F] font-mono text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer active:scale-[0.97]"
              >
                <GitHubIcon className="w-4 h-4" />
                <span>Clone on GitHub</span>
              </a>

              {/* Unobtrusive, minimal text-based disclosure trigger */}
              <div className="mt-5 text-center">
                <button
                  type="button"
                  onClick={() => toggleCard('local')}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] text-neutral-500 hover:text-[#181F2F] uppercase tracking-wider transition-colors cursor-pointer py-1"
                >
                  <span>{expandedCards['local'] ? 'Hide architecture' : 'Explore architecture & specs'}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      expandedCards['local'] ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>

              {/* Collapsible Architecture & Specs Drawer */}
              <AnimatePresence initial={false}>
                {expandedCards['local'] && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pt-6 mt-6 border-t border-black/[0.06] space-y-5">
                      <LocalEngineSkeleton />

                      <ul className="space-y-2.5 text-xs text-[#181F2F]/80 pt-1">
                        <li className="flex items-center gap-2.5">
                          <span className="w-4 h-4 rounded-[3px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span>100% offline local inference via Ollama & LM Studio</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <span className="w-4 h-4 rounded-[3px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span>Unlimited local markdown vault (`~/.amethyst`)</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <span className="w-4 h-4 rounded-[3px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span>sqlite-vec hybrid semantic vector search</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <span className="w-4 h-4 rounded-[3px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span>Deterministic permission gate on all operations</span>
                        </li>
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* ================================================================
              CARD 2: ALWAYS-ON RELAY (Cloudflare Free Tier or Homelab VPS)
              Highlighted with calm purple hairline border & generous spacing
             ================================================================ */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={enter(0.65, enterAt(1, 0.1))}
            whileHover={{ y: -4, transition: { duration: 0.2, ease: 'easeOut' } }}
            className="flex flex-col justify-between rounded-[24px] p-8 sm:p-9 lg:p-10 bg-white border-2 border-[#873FFF]/40 hover:border-[#873FFF]/70 shadow-[0_8px_32px_-6px_rgba(135,63,255,0.08)] transition-all duration-300 relative overflow-hidden"
          >
            <div>
              {/* Header: Glyph & Highlight Tag */}
              <div className="flex items-center justify-between mb-8">
                <div className="w-11 h-11 rounded-xl bg-[#873FFF]/12 text-[#873FFF] flex items-center justify-center">
                  <Cloud className="w-5 h-5 stroke-[1.8]" />
                </div>
                <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#873FFF] font-semibold px-2.5 py-1 rounded-md bg-[#873FFF]/10 border border-[#873FFF]/25">
                  POPULAR SETUP
                </span>
              </div>

              {/* Title & Price Statement */}
              <h2 className="font-heading font-semibold text-2xl sm:text-3xl text-[#181F2F] tracking-tight flex items-center gap-2">
                <span>Always-On Relay</span>
                <Zap className="w-4 h-4 text-[#873FFF]" />
              </h2>

              <div className="flex items-baseline gap-2.5 mt-2 mb-4">
                <span className="font-heading font-normal text-4xl sm:text-5xl text-[#181F2F] tracking-tight">
                  $0
                </span>
                <span className="font-mono text-xs sm:text-sm text-neutral-500">
                  · Free Software
                </span>
              </div>

              {/* Subtext description with clean leading */}
              <p className="font-body text-sm text-[#181F2F]/70 leading-relaxed mb-8 min-h-[44px]">
                Buffers incoming links, notes, and messages 24/7 on <strong className="text-[#181F2F] font-semibold">Cloudflare’s free tier</strong>, syncing securely when your machine wakes.
              </p>

              {/* Primary Action Button */}
              <a
                href="https://github.com/Wayn-Git/Amethyst/tree/master/relay"
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-2 rounded-xl py-3.5 px-5 bg-[#18202F] hover:bg-[#0E131F] text-white font-mono text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer active:scale-[0.97] shadow-sm"
              >
                <span>View Relay Worker Setup</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-white/80" />
              </a>

              {/* Unobtrusive, minimal text-based disclosure trigger */}
              <div className="mt-5 text-center">
                <button
                  type="button"
                  onClick={() => toggleCard('relay')}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#873FFF] hover:text-[#7C3AED] uppercase tracking-wider transition-colors cursor-pointer py-1 font-semibold"
                >
                  <span>{expandedCards['relay'] ? 'Hide architecture' : 'Explore architecture & specs'}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      expandedCards['relay'] ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>

              {/* Collapsible Architecture & Specs Drawer */}
              <AnimatePresence initial={false}>
                {expandedCards['relay'] && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pt-6 mt-6 border-t border-[#873FFF]/20 space-y-5">
                      <CloudRelaySkeleton />

                      <p className="text-xs text-neutral-600 leading-relaxed font-body bg-neutral-50 p-3 rounded-xl border border-black/[0.04]">
                        <strong className="text-[#181F2F] font-semibold">Hosting Note:</strong> Cloudflare Workers & D1 offer generous free tiers (100k requests/day & 10 GB storage for $0). Deploying to your own homelab or private VPS typically costs ~$3–$5/mo.
                      </p>

                      <ul className="space-y-2.5 text-xs text-[#181F2F] pt-1">
                        <li className="flex items-center gap-2.5">
                          <span className="w-4 h-4 rounded-[3px] bg-[#873FFF]/15 text-[#873FFF] flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span>24/7 background capture from mobile share sheet</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <span className="w-4 h-4 rounded-[3px] bg-[#873FFF]/15 text-[#873FFF] flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span>Multi-device encrypted sync across laptops & phones</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <span className="w-4 h-4 rounded-[3px] bg-[#873FFF]/15 text-[#873FFF] flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span>Task-aware search router (Exa, Tavily, Firecrawl)</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <span className="w-4 h-4 rounded-[3px] bg-[#873FFF]/15 text-[#873FFF] flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span>Hosted Whisper speech-to-text audio enrichment</span>
                        </li>
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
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
            className="flex flex-col justify-between rounded-[24px] p-8 sm:p-9 lg:p-10 bg-white border border-black/[0.08] shadow-[0_4px_24px_-4px_rgba(0,0,0,0.03)] hover:shadow-[0_18px_40px_-6px_rgba(0,0,0,0.06)] transition-all duration-300 relative overflow-hidden"
          >
            <div>
              {/* Header: Glyph & Tag */}
              <div className="flex items-center justify-between mb-8">
                <div className="w-11 h-11 rounded-xl bg-neutral-100 flex items-center justify-center text-[#181F2F]">
                  <Users className="w-5 h-5 stroke-[1.8]" />
                </div>
                <span className="font-mono text-[10.5px] uppercase tracking-wider text-neutral-500 font-medium px-2.5 py-1 rounded-md bg-neutral-100/70 border border-black/[0.04]">
                  MULTI-SEAT
                </span>
              </div>

              {/* Title & Price Statement */}
              <h2 className="font-heading font-semibold text-2xl sm:text-3xl text-[#181F2F] tracking-tight">
                Team Enclave
              </h2>

              <div className="flex items-baseline gap-2.5 mt-2 mb-4">
                <span className="font-heading font-normal text-4xl sm:text-5xl text-[#181F2F] tracking-tight">
                  $0
                </span>
                <span className="font-mono text-xs sm:text-sm text-neutral-500">
                  · Free Software
                </span>
              </div>

              {/* Subtext description with clean leading */}
              <p className="font-body text-sm text-[#181F2F]/70 leading-relaxed mb-8 min-h-[44px]">
                Deploy inside your team’s intranet or private cloud with <strong className="text-[#181F2F] font-semibold">shared vaults</strong>, MCP token governance, and audit streams.
              </p>

              {/* Primary Action Button */}
              <button
                type="button"
                onClick={onBackHome}
                className="w-full flex items-center justify-center gap-2 rounded-xl py-3.5 px-5 bg-neutral-100 hover:bg-neutral-200 text-[#181F2F] font-mono text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer active:scale-[0.97]"
              >
                <span>Read Self-Hosted Guide</span>
              </button>

              {/* Unobtrusive, minimal text-based disclosure trigger */}
              <div className="mt-5 text-center">
                <button
                  type="button"
                  onClick={() => toggleCard('team')}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] text-neutral-500 hover:text-[#181F2F] uppercase tracking-wider transition-colors cursor-pointer py-1"
                >
                  <span>{expandedCards['team'] ? 'Hide architecture' : 'Explore architecture & specs'}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      expandedCards['team'] ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>

              {/* Collapsible Architecture & Specs Drawer */}
              <AnimatePresence initial={false}>
                {expandedCards['team'] && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pt-6 mt-6 border-t border-black/[0.06] space-y-5">
                      <TeamVaultSkeleton />

                      <ul className="space-y-2.5 text-xs text-[#181F2F]/80 pt-1">
                        <li className="flex items-center gap-2.5">
                          <span className="w-4 h-4 rounded-[3px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span>Shared team vaults & collective organization memory</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <span className="w-4 h-4 rounded-[3px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span>Centralized MCP server auth governance (GitHub, Slack)</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <span className="w-4 h-4 rounded-[3px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span>Audit compliance trails and permission decision streams</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                          <span className="w-4 h-4 rounded-[3px] bg-[#181F2F]/8 text-[#181F2F] flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span>100% air-gappable on isolated corporate networks</span>
                        </li>
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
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
          className="mt-16 sm:mt-20 rounded-[24px] p-8 sm:p-11 lg:p-12 bg-white border border-black/[0.08] shadow-[0_4px_24px_-4px_rgba(0,0,0,0.03)] relative overflow-hidden"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-black/[0.06]">
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-md bg-neutral-100 font-mono text-[10px] uppercase tracking-wider text-neutral-600 mb-3">
                <Server className="w-3 h-3 text-neutral-500" />
                <span>TOTAL COST TRANSPARENCY</span>
              </div>
              <h2 className="font-heading font-semibold text-2xl sm:text-3xl text-[#181F2F] tracking-tight">
                Zero software license fees. Built on free open standards.
              </h2>
              <p className="mt-2.5 font-body text-sm sm:text-base text-[#181F2F]/70 max-w-2xl leading-relaxed">
                We believe your operating system should never hold your knowledge hostage behind monthly subscriptions. Here is how hosting and compute costs work in practice:
              </p>
            </div>

            <a
              href="https://github.com/Wayn-Git/Amethyst"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl px-5 py-3.5 bg-[#18202F] hover:bg-[#0E131F] text-white font-mono text-xs uppercase tracking-wider font-semibold transition-all duration-200 cursor-pointer active:scale-[0.97] self-start lg:self-auto shrink-0 shadow-sm flex items-center gap-2"
            >
              <GitHubIcon className="w-4 h-4" />
              <span>Browse Open Repository</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 pt-8">
            <div className="p-6 rounded-2xl bg-neutral-50/70 border border-black/[0.04] space-y-2.5">
              <span className="font-mono text-[10.5px] text-[#873FFF] uppercase font-bold tracking-wider block">
                1. Amethyst Software
              </span>
              <div className="font-heading font-semibold text-xl text-[#181F2F]">$0.00 / Free Forever</div>
              <p className="font-body text-xs sm:text-sm text-neutral-600 leading-relaxed">
                MIT Licensed. Every feature, the Director agent loop, OpenCode workspace, and markdown vault is free forever.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-neutral-50/70 border border-black/[0.04] space-y-2.5">
              <span className="font-mono text-[10.5px] text-[#873FFF] uppercase font-bold tracking-wider block">
                2. Background Relay
              </span>
              <div className="font-heading font-semibold text-xl text-[#181F2F]">$0.00 Cloudflare Free Tier</div>
              <p className="font-body text-xs sm:text-sm text-neutral-600 leading-relaxed">
                Cloudflare Workers & D1 provide 100k requests/day for free. If you prefer a private Linux VPS, expect ~$3–$5/mo.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-neutral-50/70 border border-black/[0.04] space-y-2.5">
              <span className="font-mono text-[10.5px] text-[#873FFF] uppercase font-bold tracking-wider block">
                3. AI Compute Models
              </span>
              <div className="font-heading font-semibold text-xl text-[#181F2F]">$0.00 Local (or BYOK)</div>
              <p className="font-body text-xs sm:text-sm text-neutral-600 leading-relaxed">
                Run local models via Ollama at zero cost, or bring your own direct API keys and pay only wholesale token rates.
              </p>
            </div>
          </div>
        </motion.div>

        {/* ===================================================================
            EXPANDABLE COMPARISON TABLE (COLLAPSIBLE SPEC MATRIX)
           =================================================================== */}
        <div id="comparison-matrix" className="mt-16 sm:mt-24 mb-16 sm:mb-20 scroll-mt-28">
          <div className="rounded-[24px] border border-black/[0.08] bg-white shadow-xs overflow-hidden">
            {/* Accordion Header Trigger */}
            <button
              type="button"
              onClick={() => setIsMatrixExpanded((prev) => !prev)}
              className="w-full px-7 sm:px-9 py-6 flex items-center justify-between text-left cursor-pointer hover:bg-neutral-50/80 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-[2px] bg-[#873FFF]" />
                <span className="font-heading font-medium text-lg sm:text-xl text-[#181F2F] tracking-tight">
                  Detailed Architecture & Subsystems Breakdown
                </span>
              </div>

              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#181F2F]/60">
                <span>{isMatrixExpanded ? 'Hide Breakdown' : 'Compare Deployments'}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isMatrixExpanded ? 'rotate-180' : ''
                  }`}
                />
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
                  <div className="p-7 sm:p-9 overflow-x-auto">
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
                <HelpCircle className="w-3.5 h-3.5" />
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
                    className="rounded-[20px] border border-black/[0.07] bg-white overflow-hidden shadow-2xs transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(idx)}
                      className="w-full p-6 sm:p-7 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-neutral-50/80 transition-colors"
                    >
                      <span className="font-heading font-medium text-base sm:text-lg text-[#181F2F] tracking-tight">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-neutral-400 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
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
                          <p className="p-6 sm:p-7 font-body text-sm sm:text-base text-neutral-600 leading-relaxed bg-neutral-50/40">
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
