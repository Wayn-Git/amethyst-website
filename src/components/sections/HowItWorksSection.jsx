import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Cpu, HardDrive, ShieldCheck, Terminal } from 'lucide-react';
import { enter, enterAt, SCROLL_VIEWPORT } from '../../lib/reveal';
import AnimatedShinyText from '../ui/AnimatedShinyText';
import CandyButton from '../ui/CandyButton';

function LaptopAgentsIllustration() {
  return (
    <div className="w-full h-56 flex items-center justify-center relative select-none">
      <svg
        viewBox="0 0 320 220"
        className="w-full max-w-[280px] h-full stroke-white/40 fill-none"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Animated Connection Cables */}
        <motion.path
          d="M 120 120 C 120 90, 80 80, 80 65"
          className="stroke-[#873FFF]"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />
        <motion.path
          d="M 160 120 C 160 90, 160 80, 160 65"
          className="stroke-[#D5F278]"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.2, ease: 'easeOut' }}
        />
        <motion.path
          d="M 200 120 C 200 90, 240 80, 240 65"
          className="stroke-[#873FFF]"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.4, ease: 'easeOut' }}
        />

        {/* Left Agent: Circle Head */}
        <g transform="translate(80, 45)">
          <circle cx="0" cy="0" r="16" className="stroke-[#873FFF]/80 fill-[#0F1420]" />
          <circle cx="-5" cy="-2" r="1.5" className="fill-white stroke-none" />
          <circle cx="5" cy="-2" r="1.5" className="fill-white stroke-none" />
          <path d="M -4 5 Q 0 8 4 5" className="stroke-[#D5F278]" />
        </g>

        {/* Center Agent: Square Head */}
        <g transform="translate(160, 45)">
          <rect
            x="-14"
            y="-14"
            width="28"
            height="28"
            rx="6"
            className="stroke-[#D5F278]/80 fill-[#0F1420]"
          />
          <circle cx="-5" cy="-2" r="1.5" className="fill-white stroke-none" />
          <circle cx="5" cy="-2" r="1.5" className="fill-white stroke-none" />
          <line x1="-5" y1="5" x2="5" y2="5" className="stroke-[#873FFF]" />
        </g>

        {/* Right Agent: Diamond Head */}
        <g transform="translate(240, 45)">
          <polygon
            points="0,-16 16,0 0,16 -16,0"
            className="stroke-[#873FFF]/80 fill-[#0F1420]"
          />
          <circle cx="-4" cy="-1" r="1.5" className="fill-white stroke-none" />
          <circle cx="4" cy="-1" r="1.5" className="fill-white stroke-none" />
          <path d="M -3 4 Q 0 6 3 4" className="stroke-[#D5F278]" />
        </g>

        {/* Laptop Base */}
        <rect
          x="100"
          y="120"
          width="120"
          height="64"
          rx="6"
          className="stroke-white/70 fill-[#0A0D15]"
        />
        <rect
          x="106"
          y="125"
          width="108"
          height="48"
          rx="4"
          className="stroke-white/30 fill-black/60"
        />

        {/* Laptop Screen Content */}
        <text
          x="115"
          y="142"
          className="fill-[#D5F278] font-mono text-[9px] stroke-none select-none font-bold"
        >
          $ amethyst run
        </text>
        <line x1="115" y1="150" x2="165" y2="150" className="stroke-[#873FFF]/70 stroke-[1.5]" />
        <line x1="115" y1="156" x2="185" y2="156" className="stroke-white/30 stroke-[1]" />
        <line x1="115" y1="162" x2="145" y2="162" className="stroke-white/30 stroke-[1]" />

        {/* Laptop Keyboard bottom lip */}
        <path d="M 80 184 L 240 184 L 225 192 L 95 192 Z" className="stroke-white/60 fill-[#0F1420]" />
      </svg>
    </div>
  );
}

function LocalHarnessIllustration() {
  return (
    <div className="w-full h-56 flex items-center justify-center relative select-none">
      <svg
        viewBox="0 0 320 220"
        className="w-full max-w-[280px] h-full stroke-white/40 fill-none"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Radial Connection Rays */}
        <line x1="160" y1="78" x2="160" y2="48" className="stroke-[#873FFF]/60" />
        <line x1="184" y1="90" x2="220" y2="76" className="stroke-[#D5F278]/60" />
        <line x1="184" y1="130" x2="216" y2="154" className="stroke-[#873FFF]/60" />
        <line x1="136" y1="132" x2="108" y2="158" className="stroke-[#D5F278]/60" />
        <line x1="132" y1="92" x2="98" y2="82" className="stroke-[#873FFF]/60" />

        {/* Center Server Node (127.0.0.1 Hub) */}
        <circle cx="160" cy="110" r="32" className="stroke-[#873FFF] fill-[#0A0D15] shadow-[0_0_20px_#873FFF]" />
        <circle cx="160" cy="110" r="26" className="stroke-white/20 fill-black/60" />
        <text
          x="146"
          y="114"
          className="fill-[#D5F278] font-mono text-[11px] stroke-none font-bold"
        >
          127.0.0.1
        </text>

        {/* 5 Surrounding Nodes */}
        <g transform="translate(160, 36)">
          <circle cx="0" cy="0" r="10" className="stroke-white/70 fill-[#0F1420]" />
        </g>
        <g transform="translate(228, 72)">
          <polygon points="0,-9 9,0 0,9 -9,0" className="stroke-white/70 fill-[#0F1420]" />
        </g>
        <g transform="translate(222, 160)">
          <rect x="-8" y="-8" width="16" height="16" rx="2" className="stroke-white/70 fill-[#0F1420]" />
        </g>
        <g transform="translate(100, 166)">
          <polygon points="0,-10 -9,8 9,8" className="stroke-white/70 fill-[#0F1420]" />
        </g>
        <g transform="translate(92, 80)">
          <polygon points="-7,-7 7,-7 5,7 -9,7" className="stroke-white/70 fill-[#0F1420]" />
        </g>
      </svg>
    </div>
  );
}

function VaultSafeIllustration() {
  const [dialRotation, setDialRotation] = useState(0);

  return (
    <div
      onMouseEnter={() => setDialRotation((prev) => prev + 120)}
      className="w-full h-56 flex items-center justify-center relative select-none cursor-pointer group"
    >
      <svg
        viewBox="0 0 320 220"
        className="w-full max-w-[280px] h-full stroke-white/40 fill-none"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect
          x="105"
          y="35"
          width="110"
          height="145"
          rx="14"
          className="stroke-white/70 fill-[#0A0D15]"
        />

        <rect
          x="115"
          y="45"
          width="90"
          height="125"
          rx="9"
          className="stroke-white/30 fill-[#0E131E]"
        />

        <rect x="100" y="55" width="6" height="18" rx="2" className="stroke-[#873FFF] fill-[#1A2234]" />
        <rect x="100" y="140" width="6" height="18" rx="2" className="stroke-[#873FFF] fill-[#1A2234]" />

        <rect x="214" y="65" width="4" height="12" rx="1" className="stroke-white/40 fill-white/20" />
        <rect x="214" y="130" width="4" height="12" rx="1" className="stroke-white/40 fill-white/20" />

        <g transform="translate(160, 107)">
          <circle cx="0" cy="0" r="28" className="stroke-white/60 fill-[#0A0D14]" />
          <circle cx="0" cy="0" r="22" className="stroke-white/30 fill-none" />

          <motion.g
            animate={{ rotate: dialRotation }}
            transition={{ type: 'spring', stiffness: 220, damping: 20 }}
          >
            <circle cx="0" cy="0" r="14" className="stroke-[#D5F278] fill-[#131A26]" />
            <line x1="0" y1="-14" x2="0" y2="14" className="stroke-[#D5F278]/60" />
            <line x1="-14" y1="0" x2="14" y2="0" className="stroke-[#D5F278]/60" />
            <line x1="-10" y1="-10" x2="10" y2="10" className="stroke-[#D5F278]/40" />
            <line x1="-10" y1="10" x2="10" y2="-10" className="stroke-[#D5F278]/40" />
            <circle cx="0" cy="0" r="4" className="fill-[#D5F278] stroke-none" />
          </motion.g>

          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
            const rad = (angle * Math.PI) / 180;
            const x1 = Math.cos(rad) * 24;
            const y1 = Math.sin(rad) * 24;
            const x2 = Math.cos(rad) * 27;
            const y2 = Math.sin(rad) * 27;
            return (
              <line
                key={angle}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                className="stroke-white/50"
              />
            );
          })}
        </g>
      </svg>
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
      illustration: <LaptopAgentsIllustration />,
    },
    {
      id: 'harness',
      icon: <Terminal className="w-4 h-4 text-[#D5F278]" />,
      title: 'One local harness',
      text: "A single lightweight daemon on 127.0.0.1 orchestrates every agent process and normalizes provider APIs into a unified reactive stream.",
      illustration: <LocalHarnessIllustration />,
    },
    {
      id: 'storage',
      icon: <HardDrive className="w-4 h-4 text-[#873FFF]" />,
      title: 'Nothing leaves unless you send it',
      text: 'Transcripts, keys, and events live in ~/.amethyst on your own SSD. Local-first is the architecture, not an optional toggle.',
      illustration: <VaultSafeIllustration />,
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
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.7)}
          className="mb-14 sm:mb-18 text-center max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-black/10 text-xs font-mono tracking-widest uppercase mb-4 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#873FFF] shadow-[0_0_8px_#873FFF]" />
            <AnimatedShinyText className="text-xs uppercase tracking-wider">
              HOW IT WORKS
            </AnimatedShinyText>
          </div>
          <h2 className="font-heading font-medium text-3xl sm:text-5xl tracking-tight text-[#181F2F] mb-4">
            Ask in one line. It picks the tools. You see what it did.
          </h2>
          <p className="font-body text-base text-neutral-600 leading-relaxed">
            Deterministic state machines replace stochastic prompt chaining. You get predictable, verifiable steps every turn.
          </p>
        </motion.div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 lg:gap-12">
          {cards.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SCROLL_VIEWPORT}
              transition={enter(0.75, enterAt(idx, 0.12))}
              className="flex flex-col group p-6 rounded-2xl bg-white border border-black/[0.06] hover:border-[#873FFF]/40 hover:shadow-[0_20px_40px_-15px_rgba(135,63,255,0.15)] transition-all duration-300"
            >
              {/* Illustration Stage */}
              <div className="w-full bg-[#18202F] border border-black/10 rounded-xl mb-6 overflow-hidden transition-all group-hover:shadow-md">
                {card.illustration}
              </div>

              {/* Title with Icon */}
              <div className="flex items-center gap-2 mb-2">
                <span className="p-1 rounded-md bg-black/5">{card.icon}</span>
                <h3 className="font-heading font-semibold text-base sm:text-lg text-[#181F2F] tracking-tight group-hover:text-[#873FFF] transition-colors">
                  {card.title}
                </h3>
              </div>

              {/* Body Text */}
              <p className="font-body text-xs sm:text-[13px] text-neutral-600 leading-relaxed">
                {card.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
