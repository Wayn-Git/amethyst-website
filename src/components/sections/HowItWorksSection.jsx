import { useState } from 'react';
import { motion } from 'motion/react';
import { enter, enterAt, SCROLL_VIEWPORT } from '../../lib/reveal';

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
        {/* Connection Cables from laptop to agent heads */}
        <motion.path
          d="M 120 120 C 120 90, 80 80, 80 65"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />
        <motion.path
          d="M 160 120 C 160 90, 160 80, 160 65"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.2, ease: 'easeOut' }}
        />
        <motion.path
          d="M 200 120 C 200 90, 240 80, 240 65"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.4, ease: 'easeOut' }}
        />

        {/* Left Agent: Circle Head */}
        <g transform="translate(80, 45)">
          <circle cx="0" cy="0" r="16" className="stroke-white/60 fill-[#0F1420]" />
          <circle cx="-5" cy="-2" r="1.2" className="fill-white stroke-none" />
          <circle cx="5" cy="-2" r="1.2" className="fill-white stroke-none" />
          <path d="M -4 5 Q 0 8 4 5" className="stroke-white/80" />
        </g>

        {/* Center Agent: Triangle Head */}
        <g transform="translate(160, 42)">
          <polygon
            points="0,-16 -16,14 16,14"
            className="stroke-[#D5F278] fill-[#0F1420]"
          />
          <circle cx="-4" cy="2" r="1.2" className="fill-[#D5F278] stroke-none" />
          <circle cx="4" cy="2" r="1.2" className="fill-[#D5F278] stroke-none" />
          <path d="M -3 7 Q 0 9 3 7" className="stroke-[#D5F278]" />
        </g>

        {/* Right Agent: Rounded Square Head */}
        <g transform="translate(240, 45)">
          <rect
            x="-14"
            y="-14"
            width="28"
            height="28"
            rx="6"
            className="stroke-white/60 fill-[#0F1420]"
          />
          <circle cx="-5" cy="-2" r="1.2" className="fill-white stroke-none" />
          <circle cx="5" cy="-2" r="1.2" className="fill-white stroke-none" />
          <path d="M -4 5 Q 0 8 4 5" className="stroke-white/80" />
        </g>

        {/* Laptop Screen Frame */}
        <rect
          x="85"
          y="110"
          width="150"
          height="75"
          rx="5"
          className="stroke-white/70 fill-[#0A0D15]"
        />
        {/* Screen inner display */}
        <rect
          x="93"
          y="117"
          width="134"
          height="61"
          rx="2"
          className="stroke-white/20 fill-black/60"
        />

        {/* Terminal Prompt on screen */}
        <text
          x="103"
          y="136"
          className="fill-white font-mono text-[11px] stroke-none"
        >
          &gt; _
        </text>
        <line x1="103" y1="148" x2="160" y2="148" className="stroke-white/30" />
        <line x1="103" y1="156" x2="140" y2="156" className="stroke-white/20" />
        <line x1="103" y1="164" x2="180" y2="164" className="stroke-white/25" />

        {/* Laptop Keyboard Base & Trackpad */}
        <path
          d="M 70 185 L 250 185 L 260 193 L 60 193 Z"
          className="stroke-white/60 fill-[#0F1420]"
        />
        {/* Trackpad notch */}
        <rect
          x="142"
          y="186"
          width="36"
          height="5"
          rx="1"
          className="stroke-white/30 fill-none"
        />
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
        {/* Outer Circular Boundary */}
        <circle cx="160" cy="110" r="70" className="stroke-white/20 stroke-dashed" />

        {/* Animated Rotating Arc Ring */}
        <motion.circle
          cx="160"
          cy="110"
          r="48"
          className="stroke-[#873FFF] stroke-dasharray-[60,180]"
          animate={{ rotate: 360 }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '160px 110px' }}
        />

        {/* Connecting Spokes */}
        <line x1="160" y1="75" x2="160" y2="46" className="stroke-white/30" />
        <line x1="188" y1="92" x2="222" y2="76" className="stroke-white/30" />
        <line x1="182" y1="134" x2="216" y2="155" className="stroke-white/30" />
        <line x1="138" y1="134" x2="108" y2="160" className="stroke-white/30" />
        <line x1="132" y1="92" x2="98" y2="82" className="stroke-white/30" />

        {/* Center Server Node (127.0.0.1 Hub) */}
        <circle cx="160" cy="110" r="32" className="stroke-white/70 fill-[#0A0D15]" />
        <circle cx="160" cy="110" r="26" className="stroke-white/20 fill-black/60" />
        <text
          x="151"
          y="114"
          className="fill-[#D5F278] font-mono text-[11px] stroke-none"
        >
          &gt;_
        </text>

        {/* 5 Surrounding Nodes */}
        {/* Node 1: Top Circle */}
        <g transform="translate(160, 36)">
          <circle cx="0" cy="0" r="10" className="stroke-white/70 fill-[#0F1420]" />
        </g>
        {/* Node 2: Top Right Diamond */}
        <g transform="translate(228, 72)">
          <polygon
            points="0,-9 9,0 0,9 -9,0"
            className="stroke-white/70 fill-[#0F1420]"
          />
        </g>
        {/* Node 3: Bottom Right Square */}
        <g transform="translate(222, 160)">
          <rect
            x="-8"
            y="-8"
            width="16"
            height="16"
            rx="2"
            className="stroke-white/70 fill-[#0F1420]"
          />
        </g>
        {/* Node 4: Bottom Left Triangle */}
        <g transform="translate(100, 166)">
          <polygon
            points="0,-10 -9,8 9,8"
            className="stroke-white/70 fill-[#0F1420]"
          />
        </g>
        {/* Node 5: Top Left Parallelogram */}
        <g transform="translate(92, 80)">
          <polygon
            points="-7,-7 7,-7 5,7 -9,7"
            className="stroke-white/70 fill-[#0F1420]"
          />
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
        {/* Vault Outer Cabinet Body with isometric depth */}
        <rect
          x="105"
          y="35"
          width="110"
          height="145"
          rx="14"
          className="stroke-white/70 fill-[#0A0D15]"
        />

        {/* Inner Door Inset */}
        <rect
          x="115"
          y="45"
          width="90"
          height="125"
          rx="9"
          className="stroke-white/30 fill-[#0E131E]"
        />

        {/* Vault Door Hinges */}
        <rect x="100" y="55" width="6" height="18" rx="2" className="stroke-white/60 fill-[#1A2234]" />
        <rect x="100" y="140" width="6" height="18" rx="2" className="stroke-white/60 fill-[#1A2234]" />

        {/* Right Locking Bolts */}
        <rect x="214" y="65" width="4" height="12" rx="1" className="stroke-white/40 fill-white/20" />
        <rect x="214" y="130" width="4" height="12" rx="1" className="stroke-white/40 fill-white/20" />

        {/* Circular Dial Housing */}
        <g transform="translate(160, 107)">
          <circle cx="0" cy="0" r="28" className="stroke-white/60 fill-[#0A0D14]" />
          <circle cx="0" cy="0" r="22" className="stroke-white/30 fill-none" />

          {/* Interactive Rotating Lock Dial with Spokes & Wheel */}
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

          {/* Radial tick marks around dial */}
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
      title: 'Your agents, your machine',
      text: 'Bots run on the claude, codex, and grok CLIs already installed on your computer, using your logins and your subscriptions, with no proxy in the middle.',
      illustration: <LaptopAgentsIllustration />,
    },
    {
      id: 'harness',
      title: 'One local harness',
      text: "A single server on 127.0.0.1 owns every agent process and normalizes each provider's native protocol into one event stream.",
      illustration: <LocalHarnessIllustration />,
    },
    {
      id: 'storage',
      title: 'Nothing leaves unless you send it',
      text: 'Transcripts, keys, and events live in ~/.amethyst on your own disk. Local-first is the default, not a setting.',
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
          className="mb-14 sm:mb-18"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/5 border border-black/10 text-xs font-mono tracking-widest uppercase mb-4 text-[#181F2F]">
            <span className="w-2 h-2 rounded-full bg-[#873FFF] shadow-[0_0_8px_#873FFF]" />
            <span>HOW IT WORKS</span>
          </div>
          <h2 className="font-heading font-medium text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#181F2F]">
            Ask in one line. It picks the tools. You see what it did.
          </h2>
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
              className="flex flex-col group"
            >
              {/* Illustration Stage */}
              <div className="w-full bg-[#18202F] border border-black/10 rounded-2xl mb-6 overflow-hidden transition-all group-hover:border-[#873FFF]/40 group-hover:shadow-lg shadow-sm">
                {card.illustration}
              </div>

              {/* Title */}
              <h3 className="font-heading font-medium text-base sm:text-lg text-[#181F2F] mb-2.5 tracking-tight group-hover:text-[#873FFF] transition-colors">
                {card.title}
              </h3>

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
