import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, ChevronDown, Check } from 'lucide-react';
import { enter, SCROLL_VIEWPORT } from '../../lib/reveal';

function GreenMascotFace() {
  const [blink, setBlink] = useState(false);
  const [isHappy, setIsHappy] = useState(false);

  // Periodic blinking effect
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 160);
    }, 3800);
    return () => clearInterval(blinkInterval);
  }, []);

  return (
    <div
      onClick={() => setIsHappy((prev) => !prev)}
      className="relative w-44 sm:w-56 h-44 sm:h-56 cursor-pointer select-none group"
      title="Click me!"
    >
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
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-full h-full flex items-center justify-center relative"
      >
        {/* Triangular Mascot Body with soft rounded corners */}
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full drop-shadow-[0_20px_40px_rgba(20,184,166,0.3)]"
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
            d={isHappy ? 'M 92 136 Q 100 148 108 136' : 'M 94 136 Q 100 142 106 136'}
            stroke="white"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
        </svg>

        {/* Ambient pulse ring */}
        <div className="absolute inset-0 rounded-full bg-emerald-500/10 blur-2xl pointer-events-none -z-10 group-hover:bg-emerald-500/25 transition-colors" />
      </motion.div>
    </div>
  );
}

export default function MeetYourFirstBotSection() {
  const [downloadOS, setDownloadOS] = useState('Ubuntu');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const OS_OPTIONS = ['Ubuntu', 'macOS (Apple Silicon)', 'macOS (Intel)', 'Windows (x64)', 'Docker'];

  return (
    <section
      id="first-bot"
      className="w-full bg-[#F7F7F5] text-[#181F2F] py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-black/[0.06] relative overflow-hidden flex flex-col items-center text-center"
    >
      <div className="max-w-3xl mx-auto flex flex-col items-center">
        {/* Header Title */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.7)}
          className="font-heading font-medium text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#181F2F] mb-4"
        >
          Meet your first bot
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.75, 0.1)}
          className="font-body text-sm sm:text-base text-neutral-600 max-w-xl leading-relaxed mb-8"
        >
          Free and open source. Connect one supported provider and start with a useful task. Provider fees and limits apply.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.75, 0.15)}
          className="flex flex-wrap items-center justify-center gap-3.5 mb-10 relative z-20"
        >
          {/* Download with Dropdown */}
          <div className="relative">
            <div className="inline-flex rounded-full bg-[#18202F] text-white p-1 font-heading font-semibold text-xs tracking-tight shadow-md hover:bg-[#121622] transition-colors">
              <button
                type="button"
                onClick={() => alert(`Starting download for Amethyst on ${downloadOS}...`)}
                className="flex items-center gap-2 pl-4 pr-3 py-2 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-white text-white" />
                <span>Download for {downloadOS}</span>
              </button>

              <button
                type="button"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="pl-1.5 pr-3 py-2 border-l border-white/20 hover:bg-white/10 rounded-r-full cursor-pointer flex items-center justify-center"
                title="Change OS"
              >
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Dropdown Menu */}
            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.95 }}
                  className="absolute left-0 mt-2 w-52 rounded-2xl bg-[#18202F] border border-black/10 p-1.5 shadow-2xl text-left z-30 font-body text-xs text-white"
                >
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

          {/* Explore optional Cloud */}
          <button
            type="button"
            onClick={() => alert('Amethyst Cloud: Hosted sandboxes and remote pairing.')}
            className="px-5 py-3 rounded-full bg-black/5 hover:bg-black/10 text-[#181F2F] font-heading font-medium text-xs tracking-tight border border-black/10 transition-transform active:scale-95 cursor-pointer"
          >
            Explore optional Cloud
          </button>
        </motion.div>

        {/* Support Links */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.7, 0.2)}
          className="flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-neutral-600 mb-14"
        >
          <a
            href="https://github.com/Wayn-Git/Amethyst#installation"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#181F2F] underline underline-offset-4 decoration-black/20 hover:decoration-black transition-colors"
          >
            Installation help
          </a>
          <a
            href="https://discord.gg"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#181F2F] underline underline-offset-4 decoration-black/20 hover:decoration-black transition-colors"
          >
            Discord support
          </a>
          <a
            href="https://github.com/Wayn-Git/Amethyst/issues"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#181F2F] underline underline-offset-4 decoration-black/20 hover:decoration-black transition-colors"
          >
            Report an Issue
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
