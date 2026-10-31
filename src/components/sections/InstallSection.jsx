import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check, Copy } from 'lucide-react';
import { SCROLL_VIEWPORT } from '../../lib/reveal';

/**
 * Clean line-art icons matching the exact stroke geometry in the reference bento grid
 */
function MacScreenIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <rect x="2.5" y="4" width="19" height="12.5" rx="2" />
      <path strokeLinecap="round" d="M7 20h10" />
    </svg>
  );
}

function WindowsGridIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
    </svg>
  );
}

function TerminalBoxIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <rect x="2.5" y="4" width="19" height="16" rx="3" />
      <path strokeLinecap="round" strokeLinejoin="round" d="m7 9.5 2.5 2.5L7 14.5M12.5 14.5h4" />
    </svg>
  );
}

function SmartphoneIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <rect x="6" y="2.5" width="12" height="19" rx="3" />
      <path strokeLinecap="round" d="M10.5 5.5h3" />
    </svg>
  );
}

export default function InstallSection() {
  const [copiedId, setCopiedId] = useState(null);
  const [screenReaderAnnouncement, setScreenReaderAnnouncement] = useState('');
  const shouldReduceMotion = useReducedMotion();

  const handleCopy = (id, command, label) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(command).then(() => {
        setCopiedId(id);
        setScreenReaderAnnouncement(`Copied ${label} command to clipboard`);
        setTimeout(() => {
          setCopiedId(null);
          setScreenReaderAnnouncement('');
        }, 2000);
      }).catch(() => {
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
      });
    }
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 20,
    },
    visible: (customIndex) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.2 : 0.5,
        delay: shouldReduceMotion ? 0 : customIndex * 0.08,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  };

  return (
    <section
      id="install"
      aria-label="Install Amethyst"
      className="w-full bg-[#F7F7F5] text-[#181F2F] pt-24 sm:pt-32 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8 relative select-none"
    >
      {/* Polite live region for screen-reader clipboard feedback */}
      <div
        role="status"
        aria-live="polite"
        className="sr-only"
      >
        {screenReaderAnnouncement}
      </div>

      <div className="max-w-[880px] mx-auto">
        {/* Section Heading & Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={{ duration: shouldReduceMotion ? 0.2 : 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-xl mx-auto mb-14 sm:mb-16"
        >
          <h2 className="font-heading font-bold text-4xl sm:text-5xl md:text-[50px] tracking-[-0.035em] text-[#111827] leading-[1.08] mb-4">
            Install once. Run everywhere.
          </h2>
          <p className="font-body text-sm sm:text-base text-neutral-600 leading-relaxed max-w-md mx-auto">
            Put Amethyst on your main machine, then pair your other devices. Native packages, with no external daemon to set up.
          </p>
        </motion.div>

        {/* 2x2 Bento Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch mb-12 sm:mb-14">
          
          {/* Card 1: macOS */}
          <motion.div
            custom={0}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={SCROLL_VIEWPORT}
            whileHover={shouldReduceMotion ? {} : { y: -2 }}
            className="bg-white rounded-[32px] p-7 sm:p-9 border border-black/[0.04] shadow-[0_4px_24px_rgba(0,0,0,0.02)] flex flex-col justify-between transition-shadow duration-200 hover:shadow-[0_12px_36px_rgba(0,0,0,0.05)]"
          >
            <div>
              {/* Header Badge & Icon */}
              <div className="flex items-center justify-between mb-3">
                <span className="font-medium text-xs sm:text-[13px] text-[#6355F6] tracking-tight">
                  Recommended
                </span>
                <MacScreenIcon className="w-5 h-5 text-neutral-400 stroke-[1.5]" />
              </div>

              {/* Title */}
              <h3 className="font-heading font-bold text-3xl sm:text-[34px] tracking-tight text-[#111827] mb-2 sm:mb-2.5">
                macOS
              </h3>

              {/* Description */}
              <p className="font-body text-sm sm:text-[14.5px] text-neutral-600 leading-relaxed mb-6">
                Native Cocoa and Metal runtime. Runs local models directly, using unified memory.
              </p>

              {/* Code snippet pill */}
              <div className="bg-[#F4F4F6] rounded-2xl px-4 py-3.5 flex items-center justify-between font-mono text-xs sm:text-[13px] text-neutral-800 mb-6">
                <span className="truncate mr-3 select-all">
                  brew install --cask amethyst
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy('mac', 'brew install --cask amethyst', 'Homebrew')}
                  aria-label="Copy brew install command to clipboard"
                  className="cursor-pointer shrink-0 p-1 rounded text-neutral-400 hover:text-neutral-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6355F6]"
                >
                  {copiedId === 'mac' ? (
                    <Check className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {/* Bottom Action Row */}
            <div className="flex items-center gap-4 flex-wrap sm:flex-nowrap pt-1">
              <button
                type="button"
                onClick={() => alert('Downloading Amethyst for macOS (Universal .dmg for Apple Silicon & Intel)...')}
                className="cursor-pointer shrink-0 px-6 py-2.5 rounded-full bg-[#5E43F3] hover:bg-[#5035E4] text-white font-medium text-xs sm:text-[13px] tracking-wide transition-all duration-150 active:scale-[0.97] shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6355F6] focus-visible:ring-offset-2"
              >
                Download .dmg
              </button>
              <span className="text-[11.5px] sm:text-xs text-neutral-500 leading-tight">
                macOS 14 Sonoma or Sequoia, Apple Silicon and Intel
              </span>
            </div>
          </motion.div>

          {/* Card 2: Windows */}
          <motion.div
            custom={1}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={SCROLL_VIEWPORT}
            whileHover={shouldReduceMotion ? {} : { y: -2 }}
            className="bg-white rounded-[32px] p-7 sm:p-9 border border-black/[0.04] shadow-[0_4px_24px_rgba(0,0,0,0.02)] flex flex-col justify-between transition-shadow duration-200 hover:shadow-[0_12px_36px_rgba(0,0,0,0.05)]"
          >
            <div>
              {/* Header Badge & Icon */}
              <div className="flex items-center justify-between mb-3">
                <span className="font-medium text-xs sm:text-[13px] text-[#6355F6] tracking-tight">
                  DirectML active
                </span>
                <WindowsGridIcon className="w-5 h-5 text-neutral-400 stroke-[1.5]" />
              </div>

              {/* Title */}
              <h3 className="font-heading font-bold text-3xl sm:text-[34px] tracking-tight text-[#111827] mb-2 sm:mb-2.5">
                Windows
              </h3>

              {/* Description */}
              <p className="font-body text-sm sm:text-[14.5px] text-neutral-600 leading-relaxed mb-6">
                DirectML acceleration, with a built-in WSL2 background daemon and tray controls.
              </p>

              {/* Code snippet pill */}
              <div className="bg-[#F4F4F6] rounded-2xl px-4 py-3.5 flex items-center justify-between font-mono text-xs sm:text-[13px] text-neutral-800 mb-6">
                <span className="truncate mr-3 select-all">
                  winget install Amethyst.App
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy('windows', 'winget install Amethyst.App', 'winget')}
                  aria-label="Copy winget install command to clipboard"
                  className="cursor-pointer shrink-0 p-1 rounded text-neutral-400 hover:text-neutral-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6355F6]"
                >
                  {copiedId === 'windows' ? (
                    <Check className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {/* Bottom Action Row */}
            <div className="flex items-center gap-4 flex-wrap sm:flex-nowrap pt-1">
              <button
                type="button"
                onClick={() => alert('Downloading Amethyst Installer for Windows (.exe)...')}
                className="cursor-pointer shrink-0 px-6 py-2.5 rounded-full bg-[#5E43F3] hover:bg-[#5035E4] text-white font-medium text-xs sm:text-[13px] tracking-wide transition-all duration-150 active:scale-[0.97] shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6355F6] focus-visible:ring-offset-2"
              >
                Download .exe
              </button>
              <span className="text-[11.5px] sm:text-xs text-neutral-500 leading-tight">
                Windows 10 or 11, DirectX 12
              </span>
            </div>
          </motion.div>

          {/* Card 3: Linux and server (Dark card) */}
          <motion.div
            custom={2}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={SCROLL_VIEWPORT}
            whileHover={shouldReduceMotion ? {} : { y: -2 }}
            className="bg-[#18181B] text-white rounded-[32px] p-7 sm:p-9 shadow-[0_4px_24px_rgba(0,0,0,0.12)] flex flex-col justify-between transition-shadow duration-200 hover:shadow-[0_12px_36px_rgba(0,0,0,0.22)]"
          >
            <div>
              {/* Header Badge & Icon */}
              <div className="flex items-center justify-between mb-3">
                <span className="font-medium text-xs sm:text-[13px] text-[#C4B5FD] tracking-tight">
                  Headless and GUI
                </span>
                <TerminalBoxIcon className="w-5 h-5 text-neutral-400 stroke-[1.5]" />
              </div>

              {/* Title */}
              <h3 className="font-heading font-bold text-3xl sm:text-[34px] tracking-tight text-white mb-2 sm:mb-2.5 leading-[1.05]">
                Linux and<br />server
              </h3>

              {/* Description */}
              <p className="font-body text-sm sm:text-[14.5px] text-neutral-300 leading-relaxed mb-6">
                Universal AppImage, plus a headless systemd daemon for cloud VPS and homelabs.
              </p>

              {/* Code snippet pill */}
              <div className="bg-[#27272A] rounded-2xl px-4 py-3.5 flex items-center justify-between font-mono text-xs sm:text-[13px] text-neutral-200 border border-white/[0.06] mb-6">
                <span className="truncate mr-3 select-all">
                  curl -fsSL https://get.amethyst.app
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy('linux', 'curl -fsSL https://get.amethyst.app', 'curl')}
                  aria-label="Copy curl install command to clipboard"
                  className="cursor-pointer shrink-0 p-1 rounded text-neutral-400 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
                >
                  {copiedId === 'linux' ? (
                    <Check className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {/* Bottom Action Row (Button with Footnote stacked directly below) */}
            <div className="flex flex-col items-start gap-2 pt-1">
              <button
                type="button"
                onClick={() => alert('Server Docs & CLI: Linux packages available on GitHub Releases.')}
                className="cursor-pointer shrink-0 px-6 py-2.5 rounded-full bg-white hover:bg-neutral-100 text-neutral-900 font-medium text-xs sm:text-[13px] tracking-wide transition-all duration-150 active:scale-[0.97] shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#18181B]"
              >
                Server docs and CLI
              </button>
              <span className="text-[11.5px] sm:text-xs text-neutral-400 leading-tight">
                glibc 2.34 or newer, systemd
              </span>
            </div>
          </motion.div>

          {/* Card 4: Mobile companion */}
          <motion.div
            custom={3}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={SCROLL_VIEWPORT}
            whileHover={shouldReduceMotion ? {} : { y: -2 }}
            className="bg-white rounded-[32px] p-7 sm:p-9 border border-black/[0.04] shadow-[0_4px_24px_rgba(0,0,0,0.02)] flex flex-col justify-between transition-shadow duration-200 hover:shadow-[0_12px_36px_rgba(0,0,0,0.05)]"
          >
            <div>
              {/* Header Badge & Icon */}
              <div className="flex items-center justify-between mb-3">
                <span className="font-medium text-xs sm:text-[13px] text-[#6355F6] tracking-tight">
                  Peer to peer, encrypted
                </span>
                <SmartphoneIcon className="w-5 h-5 text-neutral-400 stroke-[1.5]" />
              </div>

              {/* Title */}
              <h3 className="font-heading font-bold text-3xl sm:text-[34px] tracking-tight text-[#111827] mb-2 sm:mb-2.5">
                Mobile companion
              </h3>

              {/* Description */}
              <p className="font-body text-sm sm:text-[14.5px] text-neutral-600 leading-relaxed mb-6">
                Pair your phone over an encrypted local WireGuard loop, then prompt your agents on the go.
              </p>

              {/* Code snippet pill */}
              <div className="bg-[#F4F4F6] rounded-2xl px-4 py-3.5 flex items-center justify-between font-mono text-xs sm:text-[13px] text-neutral-800 mb-2">
                <span className="truncate mr-3 select-all">
                  amethyst pair --qr
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy('mobile', 'amethyst pair --qr', 'pair')}
                  aria-label="Copy pair command to clipboard"
                  className="cursor-pointer shrink-0 p-1 rounded text-neutral-400 hover:text-neutral-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6355F6]"
                >
                  {copiedId === 'mobile' ? (
                    <Check className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>

              {/* Sub-instruction under snippet */}
              <p className="text-[11.5px] sm:text-xs text-neutral-500 mb-6">
                Run this on your computer, then scan the code with the app.
              </p>
            </div>

            {/* Bottom Action Row */}
            <div className="flex items-center gap-4 flex-wrap sm:flex-nowrap pt-1">
              <button
                type="button"
                onClick={() => alert('Mobile companion pairing is available in desktop app settings.')}
                className="cursor-pointer shrink-0 px-6 py-2.5 rounded-full bg-[#5E43F3] hover:bg-[#5035E4] text-white font-medium text-xs sm:text-[13px] tracking-wide transition-all duration-150 active:scale-[0.97] shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6355F6] focus-visible:ring-offset-2"
              >
                Get the companion app
              </button>
              <span className="text-[11.5px] sm:text-xs text-neutral-500 leading-tight">
                iOS 17 or Android 14
              </span>
            </div>
          </motion.div>

        </div>

        {/* Footer Link matching reference image exactly */}
        <div className="text-center font-body text-xs sm:text-[13px] text-neutral-500">
          Amethyst is open source.{' '}
          <a
            href="https://github.com/amethyst/amethyst"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#6355F6] hover:underline font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6355F6] rounded"
          >
            Read the code on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
