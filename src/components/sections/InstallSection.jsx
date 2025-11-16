import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Apple,
  Smartphone,
  Terminal,
  Copy,
  Check,
  Download,
  Sparkles,
} from 'lucide-react';
import { enter, SCROLL_VIEWPORT } from '../../lib/reveal';
import { BorderBeam } from '../ui/BorderBeam';
import { AnimatedShinyText } from '../ui/AnimatedShinyText';
import { CandyButton } from '../ui/CandyButton';

function WindowsIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-13.051-1.8" />
    </svg>
  );
}

function LinuxTuxIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2C9.5 2 7.5 4 7.5 6.5C7.5 7.5 7.8 8.4 8.3 9.1C6.9 10.3 6 12 6 14C6 14.9 6.2 15.7 6.6 16.4C5.1 17.3 4 19 4 21H6C6 19.3 7.3 18 9 18C9.3 18 9.7 18.1 10 18.2C10.6 18.7 11.3 19 12 19C12.7 19 13.4 18.7 14 18.2C14.3 18.1 14.7 18 15 18C16.7 18 18 19.3 18 21H20C20 19 18.9 17.3 17.4 16.4C17.8 15.7 18 14.9 18 14C18 12 17.1 10.3 15.7 9.1C16.2 8.4 16.5 7.5 16.5 6.5C16.5 4 14.5 2 12 2Z" />
    </svg>
  );
}

export default function InstallSection() {
  const [copiedMac, setCopiedMac] = useState(false);
  const [copiedLinux, setCopiedLinux] = useState(false);
  const [copiedWindows, setCopiedWindows] = useState(false);

  const handleCopy = (text, setCopied) => {
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="install"
      className="w-full bg-[#F7F7F5] text-[#181F2F] py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-black/[0.06] relative overflow-hidden"
    >
      {/* Halftone / Dot Grid pattern fading in on the right edge */}
      <div
        className="absolute right-0 top-0 bottom-0 w-1/3 opacity-20 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(rgba(0,0,0,0.2) 1px, transparent 1px)',
          backgroundSize: '16px 16px',
          maskImage: 'linear-gradient(to right, transparent, black)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black)',
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.7)}
          className="mb-14 sm:mb-18"
        >
          {/* Animated Shiny Pill Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/[0.08] shadow-xs mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#873FFF] animate-pulse" />
            <AnimatedShinyText className="text-[11px] font-mono tracking-widest uppercase text-neutral-600">
              ONE-COMMAND SETUP · CROSS-PLATFORM
            </AnimatedShinyText>
          </div>

          <h2 className="font-heading font-medium text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#181F2F] mb-3">
            Install once. Run everywhere.
          </h2>
          <p className="font-body text-sm sm:text-base text-neutral-600 max-w-xl leading-relaxed">
            Put Amethyst on the computer your agents run on, then pair your phone from it. Universal packages with zero external daemon requirements.
          </p>
        </motion.div>

        {/* 4 Cards Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {/* Card 1: Mac (Featured with BorderBeam) */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            viewport={SCROLL_VIEWPORT}
            transition={enter(0.7, 0.05)}
            className="relative p-6 rounded-2xl bg-white border border-[#873FFF]/20 shadow-md flex flex-col justify-between overflow-hidden group"
          >
            <BorderBeam
              size={120}
              duration={10}
              colorFrom="#873FFF"
              colorTo="#D5F278"
            />

            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#873FFF]/10 flex items-center justify-center text-[#873FFF] group-hover:bg-[#873FFF] group-hover:text-white transition-all duration-300">
                  <Apple className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono font-semibold uppercase px-2 py-0.5 rounded-full bg-[#873FFF]/10 text-[#873FFF] border border-[#873FFF]/20">
                  Recommended
                </span>
              </div>

              <h3 className="font-heading font-semibold text-lg text-[#181F2F] mb-1">
                macOS
              </h3>
              <p className="font-mono text-[11px] text-neutral-400 mb-2">Apple Silicon & Intel</p>
              <p className="font-body text-xs text-neutral-600 leading-relaxed mb-4">
                Open Amethyst and it starts the host itself. Or install directly with Homebrew:
              </p>

              {/* Code Box with Copy */}
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#18202F] border border-white/10 font-mono text-[11px] text-white/90 mb-6 group/code">
                <span className="truncate mr-2 select-all">brew install --cask amethyst</span>
                <button
                  type="button"
                  onClick={() => handleCopy('brew install --cask amethyst', setCopiedMac)}
                  className="text-white/50 hover:text-white transition-colors cursor-pointer shrink-0 p-1"
                  title="Copy command"
                >
                  {copiedMac ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 group-hover/code:text-[#D5F278]" />
                  )}
                </button>
              </div>
            </div>

            <CandyButton
              variant="purple"
              onClick={() => alert('Downloading Amethyst for macOS (Apple Silicon & Intel .dmg)...')}
              className="w-full text-xs py-3"
            >
              <Apple className="w-3.5 h-3.5" />
              <span>Download for Mac</span>
            </CandyButton>
          </motion.div>

          {/* Card 2: Windows */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            viewport={SCROLL_VIEWPORT}
            transition={enter(0.7, 0.1)}
            className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-sm flex flex-col justify-between hover:border-black/20 hover:shadow-md transition-all group"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-black/[0.04] flex items-center justify-center text-[#181F2F] mb-4 group-hover:bg-[#181F2F] group-hover:text-white transition-all duration-300">
                <WindowsIcon className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-[#181F2F] mb-1">
                Windows
              </h3>
              <p className="font-mono text-[11px] text-neutral-400 mb-2">Windows 10 / 11 (x64 / ARM)</p>
              <p className="font-body text-xs text-neutral-600 leading-relaxed mb-4">
                Run the installer and Amethyst starts the host itself. Automatically pairs with your local WSL2 environment.
              </p>

              {/* Code Box with Copy */}
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#18202F] border border-white/10 font-mono text-[11px] text-white/90 mb-6 group/code">
                <span className="truncate mr-2 select-all">winget install Amethyst.App</span>
                <button
                  type="button"
                  onClick={() => handleCopy('winget install Amethyst.App', setCopiedWindows)}
                  className="text-white/50 hover:text-white transition-colors cursor-pointer shrink-0 p-1"
                  title="Copy command"
                >
                  {copiedWindows ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 group-hover/code:text-[#D5F278]" />
                  )}
                </button>
              </div>
            </div>

            <CandyButton
              variant="dark"
              onClick={() => alert('Downloading Amethyst Installer for Windows (x64 / ARM64 .exe)...')}
              className="w-full text-xs py-3"
            >
              <WindowsIcon className="w-3.5 h-3.5" />
              <span>Download for PC</span>
            </CandyButton>
          </motion.div>

          {/* Card 3: Linux and servers */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            viewport={SCROLL_VIEWPORT}
            transition={enter(0.7, 0.15)}
            className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-sm flex flex-col justify-between hover:border-black/20 hover:shadow-md transition-all group"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-black/[0.04] flex items-center justify-center text-[#181F2F] mb-4 group-hover:bg-[#181F2F] group-hover:text-white transition-all duration-300">
                <LinuxTuxIcon className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-[#181F2F] mb-1">
                Linux & Servers
              </h3>
              <p className="font-mono text-[11px] text-neutral-400 mb-2">Debian · Ubuntu · Fedora · Arch</p>
              <p className="font-body text-xs text-neutral-600 leading-relaxed mb-4">
                Desktop app plus headless daemon for cloud VPS and homelabs with zero display required:
              </p>

              {/* Code Box with Copy */}
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#18202F] border border-white/10 font-mono text-[11px] text-white/90 mb-6 group/code">
                <span className="truncate mr-2 select-all">curl -fsSL https://get.amethyst.app | sh</span>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy('curl -fsSL https://get.amethyst.app | sh', setCopiedLinux)
                  }
                  className="text-white/50 hover:text-white transition-colors cursor-pointer shrink-0 p-1"
                  title="Copy curl script"
                >
                  {copiedLinux ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 group-hover/code:text-[#D5F278]" />
                  )}
                </button>
              </div>
            </div>

            <CandyButton
              variant="dark"
              onClick={() => alert('Linux Package: .deb, .rpm, and AppImage available on GitHub Releases.')}
              className="w-full text-xs py-3"
            >
              <Terminal className="w-3.5 h-3.5 text-[#D5F278]" />
              <span>Server Docs & CLI</span>
            </CandyButton>
          </motion.div>

          {/* Card 4: iPhone */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            viewport={SCROLL_VIEWPORT}
            transition={enter(0.7, 0.2)}
            className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-sm flex flex-col justify-between hover:border-black/20 hover:shadow-md transition-all group"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#D5F278]/20 flex items-center justify-center text-[#181F2F] mb-4 group-hover:bg-[#D5F278] transition-all duration-300">
                <Smartphone className="w-5 h-5 text-[#181F2F]" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-[#181F2F] mb-1">
                iPhone & iPad
              </h3>
              <p className="font-mono text-[11px] text-neutral-400 mb-2">iOS 16+ Companion</p>
              <p className="font-body text-xs text-neutral-600 leading-relaxed mb-6">
                Instant push alerts and interactive code approvals. Pair via local QR code with <code className="text-[#873FFF] font-mono text-[11px]">amethyst pair</code>.
              </p>
            </div>

            {/* Apple App Store Candy Pill */}
            <a
              href="https://apps.apple.com"
              target="_blank"
              rel="noreferrer"
              className="w-full"
            >
              <CandyButton
                variant="lime"
                className="w-full text-xs py-3 text-[#181F2F]"
              >
                <Apple className="w-4 h-4 fill-current" />
                <span>Get on App Store</span>
              </CandyButton>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
