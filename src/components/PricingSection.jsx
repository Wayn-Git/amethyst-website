import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Check,
  ArrowLeft,
  ArrowUpRight,
  ChevronDown,
} from 'lucide-react';
import {
  LocalCardGraphic,
  RelayCardGraphic,
  ClusterCardGraphic,
} from './ui/PricingCardGradients';
import Footer from './Footer';
import { enter } from '../lib/reveal';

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

// 3 Dynamic Card Definitions with Dia-aligned visual moods and living ShaderGradient graphics
const TIERS = [
  {
    id: 'local',
    name: 'Local Machine',
    tagline: 'Better Personal OS',
    priceDisplay: 'Free',
    priceSub: '· Free Forever',
    bgImage: '/background/pricing-morning.jpg',
    graphic: LocalCardGraphic,
    badge: 'MIT LICENSE',
    description: 'Complete local AI sovereignty on your laptop or desktop. All models, vectors, and files stay on your machine.',
    ctaText: 'Clone on GitHub',
    ctaLink: 'https://github.com/Wayn-Git/Amethyst',
    ctaIcon: GitHubIcon,
    ctaStyle: 'bg-black/[0.05] hover:bg-black/[0.09] text-[#181F2F] border border-black/[0.06]',
    isPrimary: false,
    headerLabel: 'INCLUDES',
    features: [
      '100% offline local inference via Ollama & LM Studio',
      'Private sqlite-vec hybrid embeddings',
      'Deterministic permission gate on all operations',
      'Local plain Markdown vault (~/.amethyst)',
      'Zero telemetry, tracking, or cloud phone-home',
    ],
  },
  {
    id: 'relay',
    name: 'Always-On Relay',
    tagline: 'Better Sync & Routing',
    priceDisplay: '$0',
    priceSub: '/month · Free Tier',
    bgImage: '/background/pricing-sunset.jpg',
    graphic: RelayCardGraphic,
    badge: 'POPULAR SETUP',
    description: 'Buffers incoming links, notes, and messages 24/7 on Cloudflare’s free tier, syncing securely when your machine wakes.',
    ctaText: 'Deploy Relay Worker',
    ctaLink: 'https://github.com/Wayn-Git/Amethyst/tree/master/relay',
    ctaIcon: ArrowUpRight,
    ctaStyle: 'bg-black/[0.07] hover:bg-black/[0.12] text-[#181F2F] border border-black/[0.08]',
    isPrimary: false,
    headerLabel: 'EVERYTHING IN LOCAL, AND:',
    features: [
      '24/7 background capture from mobile share sheet',
      'Multi-device encrypted sync across laptops & phones',
      '100,000 requests/day on Cloudflare Free Tier',
      'Task-aware web search router (Exa, Tavily, Firecrawl)',
      'Whisper speech-to-text audio enrichment',
    ],
  },
  {
    id: 'team',
    name: 'Private Cluster',
    tagline: 'Better Team Governance',
    priceDisplay: 'Custom',
    priceSub: '/self-hosted · MIT',
    bgImage: '/background/pricing-azure.jpg',
    graphic: ClusterCardGraphic,
    badge: 'MULTI-SEAT CLUSTER',
    description: 'Deploy inside your team’s intranet or private cloud with shared vaults, MCP token governance, and audit streams.',
    ctaText: 'Deploy Cluster',
    ctaLink: 'https://github.com/Wayn-Git/Amethyst#deploy-cluster',
    ctaIcon: ArrowUpRight,
    ctaStyle: 'bg-[#18202F] hover:bg-[#0E131F] text-white shadow-sm',
    isPrimary: true,
    headerLabel: 'EVERYTHING IN RELAY, AND:',
    features: [
      'Shared team vaults & collective organization memory',
      'Centralized MCP server auth governance (GitHub, Slack)',
      'Multi-node agent delegation mesh & headless daemon',
      'Audit compliance trails and permission decision streams',
      '100% air-gappable on isolated corporate networks',
    ],
  },
];

export default function PricingSection({ onBackHome }) {
  const [activeTierIndex, setActiveTierIndex] = useState(0);
  const [hoveredTierIndex, setHoveredTierIndex] = useState(null);
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  // The active background follows hovered card, or falls back to active card
  const currentBgIndex = hoveredTierIndex !== null ? hoveredTierIndex : activeTierIndex;

  const toggleFaq = (index) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div
      id="pricing-deck"
      className="relative w-full min-h-screen text-[#181F2F] selection:bg-[#873FFF] selection:text-white font-body overflow-x-hidden pt-24 sm:pt-28"
    >
      {/* =====================================================================
          DYNAMIC DIA-STYLE CROSS-FADING BACKGROUNDS
          Cross-fades smoothly between Morning Mist, Sunset Twilight, and Painted Azure Sky
         ===================================================================== */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        {TIERS.map((tier, idx) => (
          <motion.div
            key={tier.id}
            initial={false}
            animate={{
              opacity: currentBgIndex === idx ? 1 : 0,
              scale: currentBgIndex === idx ? 1 : 1.03,
            }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 w-full h-full bg-cover bg-center will-change-transform"
            style={{ backgroundImage: `url("${tier.bgImage}")` }}
          />
        ))}

        {/* Ethereal Vignette Overlay for Crisp Contrast & Legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#F7F7F5]/50 via-transparent to-[#F7F7F5] pointer-events-none" />
        <div className="absolute inset-0 bg-white/20 backdrop-blur-[1px] pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        
        {/* =====================================================================
            TOP NAVIGATION / STATUS CAPSULE
           ===================================================================== */}
        <div className="flex items-center justify-between pb-8 sm:pb-12 border-b border-black/[0.06]">
          <button
            type="button"
            onClick={onBackHome}
            className="group flex items-center gap-2.5 rounded-xl px-4 py-2.5 bg-white/90 backdrop-blur-md border border-black/[0.08] text-[#181F2F]/80 hover:text-[#181F2F] hover:bg-white shadow-2xs font-mono text-[11px] sm:text-xs tracking-wider uppercase transition-all duration-200 cursor-pointer active:scale-[0.97]"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
            <span>Back to Home</span>
          </button>

          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/90 backdrop-blur-md border border-black/[0.06] font-mono text-[10.5px] uppercase tracking-wider text-[#181F2F]/70 shadow-2xs">
            <span className="w-2 h-2 rounded-[2px] bg-[#873FFF] inline-block shrink-0" />
            <span>100% Free · Fully Self-Hosted</span>
          </div>
        </div>

        {/* =====================================================================
            HERO HEADER: DOME ORB + EDITORIAL DISPLAY TITLE
           ===================================================================== */}
        <div className="text-center max-w-4xl mx-auto pt-10 sm:pt-14 pb-14 sm:pb-16">
          {/* Centered Semicircular Dome (Dia-matching hemisphere graphic with sunset-to-sky gradient) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={enter(0.7, 0.05)}
            className="w-16 h-8 sm:w-20 sm:h-10 rounded-t-full rounded-b-none mx-auto mb-6 shadow-[0_8px_24px_rgba(255,80,5,0.22)] relative overflow-hidden flex items-end justify-center"
          >
            {/* Smooth sunset twilight to sky blue gradient fill */}
            <div className="w-full h-full rounded-t-full rounded-b-none bg-gradient-to-t from-[#FF5005] via-[#DBBA95] to-[#60A5FA]" />
            {/* Glass specular sheen on the dome surface */}
            <div className="absolute inset-x-1.5 top-0.5 h-1.5 rounded-t-full bg-white/40 blur-[0.5px] pointer-events-none" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={enter(0.75, 0.1)}
            className="font-heading font-normal text-4xl sm:text-6xl md:text-7xl lg:text-[4.75rem] leading-[1.06] tracking-[-0.035em] text-[#181F2F] mb-5"
          >
            A sovereign mind is waiting.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={enter(0.7, 0.18)}
            className="font-body text-base sm:text-lg text-[#181F2F]/75 max-w-2xl mx-auto leading-relaxed"
          >
            Amethyst has no subscriptions, licenses, or paywalls. Run it locally for $0 on your machine with Ollama, or deploy an always-on 24/7 background relay using Cloudflare’s free tier.
          </motion.p>
        </div>

        {/* =====================================================================
            DIA BROWSER 3-CARD PRICING DECK
            Cards feature living 3D ShaderGradient preview boxes and glass elevation
           ===================================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch mb-12 sm:mb-16">
          {TIERS.map((tier, idx) => {
            const isHovered = hoveredTierIndex === idx;
            const isSelected = activeTierIndex === idx;
            const isDimmed = hoveredTierIndex !== null && !isHovered;
            const GraphicComponent = tier.graphic;
            const CtaIcon = tier.ctaIcon;

            return (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={enter(0.65, idx * 0.1)}
                onMouseEnter={() => setHoveredTierIndex(idx)}
                onMouseLeave={() => setHoveredTierIndex(null)}
                onClick={() => setActiveTierIndex(idx)}
                whileHover={{ y: -6 }}
                data-tier-index={idx}
                className={`relative rounded-[24px] p-7 sm:p-8 lg:p-9 flex flex-col justify-between transition-all duration-300 cursor-pointer ${
                  isHovered || isSelected
                    ? 'bg-white/95 backdrop-blur-2xl border border-white shadow-[0_24px_60px_-10px_rgba(0,0,0,0.12)] z-10'
                    : 'bg-white/80 backdrop-blur-xl border border-white/60 shadow-[0_12px_36px_rgba(18,22,33,0.04)]'
                } ${isDimmed ? 'opacity-85' : 'opacity-100'}`}
              >
                <div>
                  {/* Living 3D WebGL ShaderGradient Card Window */}
                  <GraphicComponent isHovered={isHovered || isSelected} />

                  {/* Tier Title & Micro Badge */}
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-heading font-medium text-lg sm:text-xl text-[#181F2F] tracking-tight">
                      {tier.name}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 font-medium px-2 py-0.5 rounded-md bg-neutral-100/80 border border-black/[0.04]">
                      {tier.badge}
                    </span>
                  </div>

                  {/* Pricing Headline */}
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="font-heading font-light italic text-4xl sm:text-5xl text-[#181F2F] tracking-tight">
                      {tier.priceDisplay}
                    </span>
                    <span className="font-mono text-xs uppercase tracking-wider text-neutral-500">
                      {tier.priceSub}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="font-body text-xs sm:text-[13.5px] leading-relaxed text-[#181F2F]/70 mb-7 min-h-[56px]">
                    {tier.description}
                  </p>

                  {/* Action CTA Button (Strict 12px squircle token: rounded-xl) */}
                  <div className="mb-8">
                    <a
                      href={tier.ctaLink}
                      target={tier.ctaLink.startsWith('http') ? '_blank' : '_self'}
                      rel="noreferrer"
                      className={`w-full py-3.5 px-4 rounded-xl font-mono text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer active:scale-[0.98] ${tier.ctaStyle}`}
                    >
                      <span>{tier.ctaText}</span>
                      <CtaIcon className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  </div>

                  {/* Features Divider & Header */}
                  <div className="pt-6 border-t border-black/[0.06] mb-4">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#181F2F]/50 font-medium block">
                      {tier.headerLabel}
                    </span>
                  </div>

                  {/* Feature Check List */}
                  <ul className="space-y-3">
                    {tier.features.map((feat, fIdx) => (
                      <li
                        key={fIdx}
                        className="flex items-start gap-2.5 font-body text-xs sm:text-[13px] text-[#181F2F]/80 leading-normal"
                      >
                        <Check className="w-3.5 h-3.5 text-[#181F2F] shrink-0 mt-0.5 stroke-[2.2]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* =====================================================================
            DIA BROWSER BOTTOM ATTRIBUTION FOOTNOTE
           ===================================================================== */}
        <p className="text-center font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-[#181F2F]/50 pb-16 sm:pb-24">
          USAGE LIMITS APPLY &nbsp;|&nbsp; GET IN TOUCH TO LEARN ABOUT OUR ENTERPRISE AI SECURITY AND AIR-GAPPED DEPLOYMENTS.
        </p>

        {/* =====================================================================
            FREQUENTLY ASKED QUESTIONS ACCORDION
           ===================================================================== */}
        <div className="max-w-3xl mx-auto mb-20 sm:mb-28">
          <div className="text-center mb-10">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#181F2F]/60 block mb-2">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className="font-heading font-medium text-2xl sm:text-3xl text-[#181F2F] tracking-tight">
              Self-hosting and deployment questions
            </h2>
          </div>

          <div className="space-y-3">
            {PRICING_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-[20px] border border-black/[0.07] bg-white/90 backdrop-blur-md overflow-hidden shadow-2xs transition-colors"
                >
                  <button
                    type="button"
                    data-faq-button
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(idx)}
                    className="w-full p-6 sm:p-7 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white transition-colors"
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
                        <p className="p-6 sm:p-7 pt-2 font-body text-sm sm:text-[15px] leading-relaxed text-[#181F2F]/75">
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

      {/* Full-width concentric footer matching AGENTS.md design tokens */}
      <Footer onSectionChange={onBackHome} />
    </div>
  );
}
