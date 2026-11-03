import React, { useState } from 'react';
import { motion } from 'motion/react';
import OrganicButton from '../ui/OrganicButton';
import { SCROLL_VIEWPORT } from '../../lib/reveal';

function CopyIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function CheckIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
    </svg>
  );
}

function QrCodeGraphic({ className = 'w-12 h-12' }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="currentColor">
      {/* Top Left Finder Pattern */}
      <rect x="2" y="2" width="16" height="16" rx="3" fill="none" stroke="currentColor" strokeWidth="3.5" />
      <rect x="6.5" y="6.5" width="7" height="7" rx="1.5" />

      {/* Top Right Finder Pattern */}
      <rect x="30" y="2" width="16" height="16" rx="3" fill="none" stroke="currentColor" strokeWidth="3.5" />
      <rect x="34.5" y="6.5" width="7" height="7" rx="1.5" />

      {/* Bottom Left Finder Pattern */}
      <rect x="2" y="30" width="16" height="16" rx="3" fill="none" stroke="currentColor" strokeWidth="3.5" />
      <rect x="6.5" y="34.5" width="7" height="7" rx="1.5" />

      {/* Center & Data Modules */}
      <rect x="22" y="4" width="4" height="4" rx="1" />
      <rect x="22" y="14" width="4" height="4" rx="1" />
      <rect x="4" y="22" width="4" height="4" rx="1" />
      <rect x="14" y="22" width="4" height="4" rx="1" />
      <rect x="22" y="22" width="4" height="4" rx="1" />
      <rect x="30" y="22" width="4" height="4" rx="1" />
      <rect x="40" y="22" width="4" height="4" rx="1" />
      <rect x="22" y="30" width="4" height="4" rx="1" />
      <rect x="34" y="30" width="5" height="5" rx="1" />
      <rect x="22" y="40" width="4" height="4" rx="1" />
      <rect x="30" y="40" width="4" height="4" rx="1" />
      <rect x="40" y="38" width="6" height="6" rx="1" />
    </svg>
  );
}

export default function InstallSection() {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (id, text) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
      }).catch(() => {
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
      });
    }
  };

  return (
    <section
      id="install"
      aria-label="Download and Install Amethyst"
      className="w-full bg-[#F7F7F5] text-[#121316] py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-black/[0.06] relative select-none"
    >
      <div className="max-w-[1140px] mx-auto">
        {/* Eyebrow & Headline */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-14 sm:mb-16"
        >
          <div className="font-mono text-xs uppercase tracking-widest text-neutral-400 mb-4">
            DOWNLOAD
          </div>

          <h2 className="font-heading font-semibold text-5xl sm:text-6xl md:text-[68px] tracking-[-0.035em] text-[#121316] leading-[1.05] mb-5">
            Install once.<br />
            Run everywhere.
          </h2>

          <p className="font-body text-sm sm:text-base text-neutral-500 max-w-xl mx-auto leading-relaxed">
            No cloud setup, no daemons to configure. Amethyst runs<br className="hidden sm:inline" />
            as your personal AI on any machine.
          </p>
        </motion.div>

        {/* 12-Column Asymmetrical Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch mb-14">
          
          {/* =================================================================
              CARD 1: macOS (col-span-6)
             ================================================================= */}
          <motion.div
            whileHover={{ y: -3 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-6 bg-white rounded-[26px] p-7 sm:p-9 border border-black/[0.08] shadow-[0_2px_10px_rgba(0,0,0,0.02)] flex flex-col justify-between"
          >
            <div>
              <div className="font-mono text-[11px] text-neutral-400 uppercase tracking-wider mb-2">
                MACOS · APPLE SILICON &amp; INTEL
              </div>

              <h3 className="font-heading font-semibold text-3xl sm:text-4xl text-[#121316] tracking-tight mb-2.5">
                macOS
              </h3>

              <p className="font-body text-sm text-neutral-500 leading-relaxed mb-7 max-w-sm">
                Native Cocoa and Metal runtime. Runs open-weight models directly in unified memory.
              </p>

              {/* Code Snippet Box */}
              <div className="bg-[#F3F3F2] rounded-xl px-4 py-3 flex items-center justify-between font-mono text-xs text-neutral-800 mb-6">
                <div className="flex items-center gap-2 truncate">
                  <span className="text-[#6828EB] font-bold select-none">$</span>
                  <span className="truncate select-all">brew install --cask amethyst</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('mac', 'brew install --cask amethyst')}
                  aria-label="Copy macOS install command"
                  className="p-1 text-neutral-400 hover:text-neutral-700 transition-colors cursor-pointer shrink-0 ml-2"
                >
                  {copiedId === 'mac' ? (
                    <CheckIcon className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <CopyIcon className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            {/* Bottom Row */}
            <div className="flex items-center justify-between pt-2">
              <OrganicButton
                onClick={() => alert('Downloading Amethyst for macOS (Universal .dmg)...')}
                label="Download .dmg"
                variantColor="amethyst"
                size="sm"
              />
              <span className="font-mono text-xs text-neutral-400">
                macOS 14+ · Universal
              </span>
            </div>
          </motion.div>

          {/* =================================================================
              CARD 2: Windows (col-span-6)
             ================================================================= */}
          <motion.div
            whileHover={{ y: -3 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-6 bg-white rounded-[26px] p-7 sm:p-9 border border-black/[0.08] shadow-[0_2px_10px_rgba(0,0,0,0.02)] flex flex-col justify-between"
          >
            <div>
              <div className="font-mono text-[11px] text-neutral-400 uppercase tracking-wider mb-2">
                WINDOWS · DIRECTML
              </div>

              <h3 className="font-heading font-semibold text-3xl sm:text-4xl text-[#121316] tracking-tight mb-2.5">
                Windows
              </h3>

              <p className="font-body text-sm text-neutral-500 leading-relaxed mb-7 max-w-sm">
                GPU-accelerated with DirectML, a WSL2 background daemon and native tray controls.
              </p>

              {/* Code Snippet Box */}
              <div className="bg-[#F3F3F2] rounded-xl px-4 py-3 flex items-center justify-between font-mono text-xs text-neutral-800 mb-6">
                <div className="flex items-center gap-2 truncate">
                  <span className="text-[#6828EB] font-bold select-none">&gt;</span>
                  <span className="truncate select-all">winget install Amethyst.App</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('win', 'winget install Amethyst.App')}
                  aria-label="Copy Windows winget command"
                  className="p-1 text-neutral-400 hover:text-neutral-700 transition-colors cursor-pointer shrink-0 ml-2"
                >
                  {copiedId === 'win' ? (
                    <CheckIcon className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <CopyIcon className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            {/* Bottom Row */}
            <div className="flex items-center justify-between pt-2">
              <OrganicButton
                onClick={() => alert('Downloading Amethyst Installer for Windows (.exe)...')}
                label="Download .exe"
                variantColor="amethyst"
                size="sm"
              />
              <span className="font-mono text-xs text-neutral-400">
                Win 10/11 · 64-bit
              </span>
            </div>
          </motion.div>

          {/* =================================================================
              CARD 3: Linux & Homelab (col-span-5 · Dark Obsidian)
             ================================================================= */}
          <motion.div
            whileHover={{ y: -3 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-5 bg-[#101114] text-white rounded-[26px] p-7 sm:p-9 border border-white/[0.08] shadow-[0_4px_16px_rgba(0,0,0,0.15)] flex flex-col justify-between"
          >
            <div>
              <div className="font-mono text-[11px] text-neutral-400 uppercase tracking-wider mb-2">
                HEADLESS DAEMON &amp; GUI
              </div>

              <h3 className="font-heading font-semibold text-3xl sm:text-4xl text-white tracking-tight mb-2.5">
                Linux &amp; Homelab
              </h3>

              <p className="font-body text-sm text-neutral-400 leading-relaxed mb-7 max-w-sm">
                AppImage plus a headless systemd daemon for cloud VPS, private servers and Docker.
              </p>

              {/* Code Snippet Box */}
              <div className="bg-[#1C1D22] rounded-xl px-4 py-3 flex items-center justify-between font-mono text-xs text-neutral-200 mb-6 border border-white/[0.05]">
                <div className="flex items-center gap-2 truncate">
                  <span className="text-[#9D68FF] font-bold select-none">$</span>
                  <span className="truncate select-all">curl -fsSL get.amethyst.app | sh</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('linux', 'curl -fsSL get.amethyst.app | sh')}
                  aria-label="Copy Linux curl command"
                  className="p-1 text-neutral-400 hover:text-white transition-colors cursor-pointer shrink-0 ml-2"
                >
                  {copiedId === 'linux' ? (
                    <CheckIcon className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <CopyIcon className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            {/* Bottom Row */}
            <div className="flex items-center justify-between pt-2">
              <OrganicButton
                onClick={() => alert('Opening Linux CLI packages and documentation...')}
                label="CLI & docs"
                variantColor="secondary"
                size="sm"
              />
              <span className="font-mono text-xs text-neutral-500">
                glibc 2.34+ · systemd
              </span>
            </div>
          </motion.div>

          {/* =================================================================
              CARD 4: Pair your phone (col-span-7)
             ================================================================= */}
          <motion.div
            whileHover={{ y: -3 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-7 bg-white rounded-[26px] p-7 sm:p-9 border border-black/[0.08] shadow-[0_2px_10px_rgba(0,0,0,0.02)] flex flex-col justify-between"
          >
            <div>
              <div className="font-mono text-[11px] text-neutral-400 uppercase tracking-wider mb-2">
                MOBILE COMPANION · PEER-TO-PEER
              </div>

              <h3 className="font-heading font-semibold text-3xl sm:text-4xl text-[#121316] tracking-tight mb-2.5">
                Pair your phone
              </h3>

              <p className="font-body text-sm text-neutral-500 leading-relaxed mb-7 max-w-md">
                An encrypted local WireGuard loop. Get alerts when long agent runs finish and prompt your desktop models on the go.
              </p>

              {/* QR Code and Command Box Row */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 shrink-0 text-[#121316] flex items-center justify-center">
                  <QrCodeGraphic className="w-12 h-12 text-[#121316]" />
                </div>

                <div className="flex-1 min-w-0 bg-[#F3F3F2] rounded-xl px-4 py-3 flex items-center justify-between font-mono text-xs text-neutral-800">
                  <div className="flex items-center gap-2 truncate">
                    <span className="text-[#6828EB] font-bold select-none">$</span>
                    <span className="truncate select-all">amethyst pair --qr</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('pair', 'amethyst pair --qr')}
                    aria-label="Copy mobile pair command"
                    className="p-1 text-neutral-400 hover:text-neutral-700 transition-colors cursor-pointer shrink-0 ml-2"
                  >
                    {copiedId === 'pair' ? (
                      <CheckIcon className="w-3.5 h-3.5 text-emerald-500" />
                    ) : (
                      <CopyIcon className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Row */}
            <div className="flex items-center justify-between pt-2">
              <OrganicButton
                onClick={() => alert('Mobile companion pairing is available in desktop app settings.')}
                label="Get companion app"
                variantColor="amethyst"
                size="sm"
              />
              <span className="font-mono text-xs text-neutral-400">
                iOS 17+ · Android 14+
              </span>
            </div>
          </motion.div>

        </div>

        {/* Bottom Open Source Attribution */}
        <div className="text-center font-body text-xs sm:text-[13px] text-neutral-500">
          Free and open source under the MIT license.{' '}
          <a
            href="https://github.com/Wayn-Git/Amethyst"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#6828EB] underline hover:text-[#5820D0] transition-colors"
          >
            Read the source on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
