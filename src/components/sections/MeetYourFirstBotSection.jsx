import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, ChevronDown, Check, Sparkles, Terminal, MessageSquare, ArrowUpRight, ShieldCheck, Heart } from 'lucide-react';
import { enter, SCROLL_VIEWPORT } from '../../lib/reveal';
import { AnimatedShinyText } from '../ui/AnimatedShinyText';
import { CandyButton } from '../ui/CandyButton';
import { GenerateButton } from '../ui/GenerateButton';

const MASCOT_MESSAGES = [
  '100% local on your SSD 🔒',
  'Ready to pair with your repo! ⚡',
  'Zero telemetry. Zero clouds. 🛡️',
  'Ask me to refactor or run tests 🧪',
  'Click me again! 😊',
];

function GreenMascotFace() {
  const [blink, setBlink] = useState(false);
  const [isHappy, setIsHappy] = useState(false);
  const [messageIdx, setMessageIdx] = useState(0);

  // Periodic blinking effect
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 160);
    }, 3800);
    return () => clearInterval(blinkInterval);
  }, []);

  const handleMascotClick = () => {
    setIsHappy((prev) => !prev);
    setMessageIdx((prev) => (prev + 1) % MASCOT_MESSAGES.length);
  };

  return (
    <div
      onClick={handleMascotClick}
      className="relative w-48 sm:w-60 h-48 sm:h-60 cursor-pointer select-none group flex items-center justify-center"
      title="Click me to chat!"
    >
      {/* Speech Bubble */}
      <motion.div
        key={messageIdx}
        initial={{ opacity: 0, y: 10, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.25 }}
        className="absolute -top-12 z-30 px-3.5 py-1.5 rounded-full bg-[#18202F] text-white border border-white/20 shadow-xl font-mono text-[11px] whitespace-nowrap flex items-center gap-1.5"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#D5F278] animate-ping" />
        <span>{MASCOT_MESSAGES[messageIdx]}</span>
      </motion.div>

      {/* Orbiting Ring */}
      <div className="absolute inset-0 rounded-full border border-emerald-500/20 group-hover:border-emerald-500/40 animate-[spin_20s_linear_infinite] pointer-events-none" />

      <motion.div
        animate={{
          y: [0, -10, 0],
          rotate: [0, 1.5, -1.5, 0],
        }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="w-full h-full flex items-center justify-center relative"
      >
        {/* Triangular Mascot Body with soft rounded corners */}
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full drop-shadow-[0_20px_40px_rgba(20,184,166,0.35)]"
        >
          <defs>
            <linearGradient id="mascotGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="60%" stopColor="#059669" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
            <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Smooth rounded triangle shape matching screenshot */}
          <path
            d="M 100 24 C 114 24, 172 134, 176 148 C 180 162, 168 176, 150 176 L 50 176 C 32 176, 20 162, 24 148 C 28 134, 86 24, 100 24 Z"
            fill="url(#mascotGradient)"
          />

          {/* Left Eye */}
          <ellipse
            cx="80"
            cy="114"
            rx="14"
            ry={blink ? '1.5' : '9'}
            fill="white"
            transform="rotate(-15 80 114)"
            className="transition-all duration-150"
          />

          {/* Right Eye */}
          <ellipse
            cx="120"
            cy="114"
            rx="14"
            ry={blink ? '1.5' : '9'}
            fill="white"
            transform="rotate(15 120 114)"
            className="transition-all duration-150"
          />

          {/* Smile / Mouth */}
          <path
            d={isHappy ? 'M 90 134 Q 100 152 110 134' : 'M 94 136 Q 100 142 106 136'}
            stroke="white"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
        </svg>

        {/* Ambient pulse ring */}
        <div className="absolute inset-0 rounded-full bg-emerald-500/15 blur-2xl pointer-events-none -z-10 group-hover:bg-emerald-500/35 transition-colors" />
      </motion.div>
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
        {/* Animated Shiny Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.7)}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/[0.08] shadow-xs mb-4"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
          <AnimatedShinyText className="text-[11px] font-mono tracking-widest uppercase text-neutral-600">
            START BUILDING · 100% OPEN SOURCE & LOCAL
          </AnimatedShinyText>
        </motion.div>

        {/* Header Title */}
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

        {/* Action Buttons: CandyButton Dropdown + GenerateButton */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.75, 0.15)}
          className="flex flex-wrap items-center justify-center gap-4 mb-10 relative z-20"
        >
          {/* Download with Dropdown */}
          <div className="relative">
            <div className="inline-flex items-center">
              <CandyButton
                variant="purple"
                onClick={() => alert(`Starting download for Amethyst on ${downloadOS}...`)}
                className="rounded-r-none border-r-0 pr-3 text-xs"
              >
                <Play className="w-3.5 h-3.5 fill-current text-white" />
                <span>Download for {downloadOS}</span>
              </CandyButton>

              <button
                type="button"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="px-3 py-3 rounded-r-full bg-[#5741d8] hover:bg-[#4833c4] text-white border border-l-0 border-[#873FFF]/40 cursor-pointer flex items-center justify-center transition-colors active:scale-95"
                title="Select Platform"
              >
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
            </div>

            {/* Dropdown Menu */}
            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.95 }}
                  className="absolute left-0 mt-2 w-64 rounded-2xl bg-[#18202F] border border-white/10 p-2 shadow-2xl text-left z-30 font-body text-xs text-white backdrop-blur-xl"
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
                      className={`w-full px-3 py-2 rounded-xl flex items-center justify-between transition-colors cursor-pointer ${
                        downloadOS === os
                          ? 'bg-white/20 text-white font-semibold'
                          : 'text-white/70 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <span>{os}</span>
                      {downloadOS === os && <Check className="w-3.5 h-3.5 text-[#D5F278]" />}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Interactive Generate Button CTA */}
          <GenerateButton
            text="Build Your First Agent"
            activeText="Spawning Local Daemon…"
            onClick={() => {
              window.open('https://github.com/Wayn-Git/Amethyst', '_blank');
            }}
          />
        </motion.div>

        {/* Support Links */}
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

        {/* Mascot Centerpiece */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.85, 0.25)}
          className="relative mt-2"
        >
          <GreenMascotFace />
        </motion.div>
      </div>
    </section>
  );
}
