import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Apple,
  Smartphone,
  Terminal,
  Copy,
  Check,
  Download,
} from 'lucide-react';
import { enter, SCROLL_VIEWPORT } from '../../lib/reveal';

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
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Clean Editorial Header (Zero indicator badges, zero circle pills) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.7)}
          className="mb-14 sm:mb-18"
        >
          <h2 className="font-heading font-medium text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#181F2F] mb-3">
            Install once. Run everywhere.
          </h2>
          <p className="font-body text-sm sm:text-base text-neutral-600 max-w-xl leading-relaxed">
            Put Amethyst on the computer your agents run on, then pair your phone from it. Universal packages with zero external daemon requirements.
          </p>
        </motion.div>

        {/* 4 Clean Architectural Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {/* Card 1: macOS */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -3 }}
            viewport={SCROLL_VIEWPORT}
            transition={enter(0.65, 0.05)}
            className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-[0_12px_36px_rgba(18,22,33,0.04)] flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center text-[#181F2F] mb-4">
                <Apple className="w-5 h-5" />
              </div>

              <h3 className="font-heading font-semibold text-lg text-[#181F2F] mb-1">
                macOS
              </h3>
              <p className="font-mono text-[11px] text-neutral-400 mb-2">Apple Silicon & Intel</p>
              <p className="font-body text-xs text-neutral-600 leading-relaxed mb-4">
                Open Amethyst and it starts the host itself. Or install directly with Homebrew:
              </p>

              {/* Code Box with Copy */}
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#181F2F] border border-white/10 font-mono text-[11px] text-white/90 mb-6 group/code">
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
                    <Copy className="w-3.5 h-3.5 text-white/60 hover:text-white" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => alert('Downloading Amethyst for macOS (Apple Silicon & Intel .dmg)...')}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#181F2F] hover:bg-black text-white font-mono text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-xs active:scale-[0.98]"
            >
              <Apple className="w-3.5 h-3.5" />
              <span>Download for Mac</span>
            </button>
          </motion.div>

          {/* Card 2: Windows */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -3 }}
            viewport={SCROLL_VIEWPORT}
            transition={enter(0.65, 0.1)}
            className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-[0_12px_36px_rgba(18,22,33,0.04)] flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center text-[#181F2F] mb-4">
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
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#181F2F] border border-white/10 font-mono text-[11px] text-white/90 mb-6 group/code">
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
                    <Copy className="w-3.5 h-3.5 text-white/60 hover:text-white" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => alert('Downloading Amethyst Installer for Windows (x64 / ARM64 .exe)...')}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#181F2F] hover:bg-black text-white font-mono text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-xs active:scale-[0.98]"
            >
              <WindowsIcon className="w-3.5 h-3.5" />
              <span>Download for PC</span>
            </button>
          </motion.div>

          {/* Card 3: Linux & Servers */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -3 }}
            viewport={SCROLL_VIEWPORT}
            transition={enter(0.65, 0.15)}
            className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-[0_12px_36px_rgba(18,22,33,0.04)] flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center text-[#181F2F] mb-4">
                <LinuxTuxIcon className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-[#181F2F] mb-1">
                Linux & Servers
              </h3>
              <p className="font-mono text-[11px] text-neutral-400 mb-2">Debian · Ubuntu · Arch</p>
              <p className="font-body text-xs text-neutral-600 leading-relaxed mb-4">
                Desktop app plus headless daemon for cloud VPS and homelabs with zero display required:
              </p>

              {/* Code Box with Copy */}
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#181F2F] border border-white/10 font-mono text-[11px] text-white/90 mb-6 group/code">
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
                    <Copy className="w-3.5 h-3.5 text-white/60 hover:text-white" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => alert('Linux Package: .deb, .rpm, and AppImage available on GitHub Releases.')}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#181F2F] hover:bg-black text-white font-mono text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-xs active:scale-[0.98]"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Server Docs & CLI</span>
            </button>
          </motion.div>

          {/* Card 4: Mobile Companion */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -3 }}
            viewport={SCROLL_VIEWPORT}
            transition={enter(0.65, 0.2)}
            className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-[0_12px_36px_rgba(18,22,33,0.04)] flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center text-[#181F2F] mb-4">
                <Smartphone className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-[#181F2F] mb-1">
                iOS & Android
              </h3>
              <p className="font-mono text-[11px] text-neutral-400 mb-2">Private Mobile Companion</p>
              <p className="font-body text-xs text-neutral-600 leading-relaxed mb-4">
                Pair your phone with your machine via encrypted peer-to-peer wireguard loop. Control tasks from anywhere.
              </p>

              <div className="p-3 rounded-xl bg-neutral-50 border border-black/[0.04] mb-6 space-y-1">
                <div className="h-2 w-32 rounded bg-neutral-300" />
                <div className="h-2 w-20 rounded bg-neutral-200" />
              </div>
            </div>

            <button
              type="button"
              onClick={() => alert('Mobile companion pairing available in desktop app settings.')}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#181F2F] hover:bg-black text-white font-mono text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-xs active:scale-[0.98]"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Get Mobile Companion</span>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
