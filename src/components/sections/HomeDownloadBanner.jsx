import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Download, ChevronDown, Check, ArrowRight, Sparkles, Terminal } from 'lucide-react';
import BotCrewIllustration from '../ui/BotCrewIllustration';
import { enter, SCROLL_VIEWPORT } from '../../lib/reveal';

/**
 * HomeDownloadBanner — "YOU CAN'T SCROLL ANYMORE. BETTER GO BUILD."
 *
 * Implements:
 * - 30 Laws of UX:
 *   - Peak-End Rule: Atmospheric character stage and starry cosmic night sky capping the home runway.
 *   - Fitts's Law: 48px `rounded-xl` primary hit targets with generous margins.
 *   - Hick's Law: Pre-selected recommended binary per client OS, reducing cognitive load.
 *   - Doherty Threshold: 60fps GPU compositor transforms and sub-16ms interactive feedback.
 *   - Law of Common Region: Isolated dark stage grouping download triggers and bot crew.
 * - Wayn Design System: 12px squircle geometry (`rounded-xl`), zero circular pills or dots.
 */

// Authentic Brand SVG Icons
function LinuxTuxIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2C9.5 2 7.5 4 7.5 6.5C7.5 7.5 7.8 8.4 8.3 9.1C6.9 10.3 6 12 6 14C6 14.9 6.2 15.7 6.6 16.4C5.1 17.3 4 19 4 21H6C6 19.3 7.3 18 9 18C9.3 18 9.7 18.1 10 18.2C10.6 18.7 11.3 19 12 19C12.7 19 13.4 18.7 14 18.2C14.3 18.1 14.7 18 15 18C16.7 18 18 19.3 18 21H20C20 19 18.9 17.3 17.4 16.4C17.8 15.7 18 14.9 18 14C18 12 17.1 10.3 15.7 9.1C16.2 8.4 16.5 7.5 16.5 6.5C16.5 4 14.5 2 12 2Z" />
    </svg>
  );
}

function AppleIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8 0.92-2.85-.9.04-1.98.6-2.61 1.34-.55.63-.99 1.68-.86 2.7.99.08 2-.44 2.55-1.19" />
    </svg>
  );
}

function WindowsIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-13.051-1.8" />
    </svg>
  );
}

// Client OS detection
function detectOS() {
  if (typeof window === 'undefined') {
    return { name: 'Linux', icon: LinuxTuxIcon, defaultPackage: 'Linux (.AppImage)' };
  }
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes('linux') && !ua.includes('android')) {
    return { name: 'Linux', icon: LinuxTuxIcon, defaultPackage: 'Linux (.AppImage)' };
  }
  if (ua.includes('mac') || ua.includes('darwin')) {
    return { name: 'macOS', icon: AppleIcon, defaultPackage: 'macOS (Apple Silicon .dmg)' };
  }
  if (ua.includes('win')) {
    return { name: 'Windows', icon: WindowsIcon, defaultPackage: 'Windows (.exe)' };
  }
  return { name: 'Linux', icon: LinuxTuxIcon, defaultPackage: 'Linux (.AppImage)' };
}

const PACKAGE_OPTIONS = [
  { id: 'linux-appimage', label: 'Linux (.AppImage · Universal)', os: 'Linux', icon: LinuxTuxIcon },
  { id: 'linux-deb', label: 'Linux (.deb · Debian / Ubuntu)', os: 'Linux', icon: LinuxTuxIcon },
  { id: 'linux-rpm', label: 'Linux (.rpm · Fedora / RHEL)', os: 'Linux', icon: LinuxTuxIcon },
  { id: 'mac-arm', label: 'macOS (Apple Silicon M1-M4 .dmg)', os: 'macOS', icon: AppleIcon },
  { id: 'mac-intel', label: 'macOS (Intel Core .dmg)', os: 'macOS', icon: AppleIcon },
  { id: 'win-exe', label: 'Windows (x64 / ARM64 .exe)', os: 'Windows', icon: WindowsIcon },
  { id: 'cli-sh', label: 'Headless CLI (curl -fsSL ... | sh)', os: 'Server', icon: Terminal },
];

export default function HomeDownloadBanner({ onExploreDownloads }) {
  const [detectedOS, setDetectedOS] = useState({ name: 'Linux', icon: LinuxTuxIcon, defaultPackage: 'Linux (.AppImage)' });
  const [selectedPackage, setSelectedPackage] = useState('Linux (.AppImage)');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    const os = detectOS();
    setDetectedOS(os);
    setSelectedPackage(os.defaultPackage);
  }, []);

  const handleDownload = () => {
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      alert(`Amethyst download initiated for ${selectedPackage} (v0.14.2)!\n\nAll models, vector indices, and memory vaults will run locally on your machine.`);
    }, 450);
  };

  const CurrentIcon = detectedOS.icon;

  return (
    <section
      id="home-download"
      className="w-full bg-[#0A0D18] text-white pt-28 sm:pt-36 lg:pt-44 pb-0 relative overflow-hidden select-none border-t border-white/10"
    >
      {/* ===================================================================
          ATMOSPHERIC DEEP COSMIC NIGHT SKY & NEBULA
         =================================================================== */}
      {/* Twinkling Star Field (Procedural SVG) */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-40 mix-blend-screen"
        xmlns="http://www.w3.org/2000/svg"
      >
        <pattern id="stars-pattern" width="240" height="240" patternUnits="userSpaceOnUse">
          <circle cx="12" cy="18" r="1" fill="#FFFFFF" opacity="0.7" />
          <circle cx="78" cy="45" r="1.5" fill="#E9D5FF" opacity="0.9" />
          <circle cx="140" cy="22" r="1" fill="#67E8F9" opacity="0.8" />
          <circle cx="210" cy="88" r="0.8" fill="#FFFFFF" opacity="0.5" />
          <circle cx="34" cy="140" r="1.2" fill="#FFFFFF" opacity="0.8" />
          <circle cx="110" cy="190" r="1" fill="#FDE047" opacity="0.7" />
          <circle cx="180" cy="160" r="1.8" fill="#C084FC" opacity="0.9" />
          <circle cx="230" cy="210" r="0.8" fill="#FFFFFF" opacity="0.6" />
        </pattern>
        <rect width="100%" height="100%" fill="url(#stars-pattern)" />
      </svg>

      {/* Atmospheric Radial Nebula Glows */}
      <div className="absolute top-0 inset-x-0 h-[480px] bg-[radial-gradient(ellipse_75%_50%_at_50%_20%,rgba(135,63,255,0.22),transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-[680px] h-[320px] bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.14),transparent_60%)] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 flex flex-col items-center">
        
        {/* Micro-Capsule Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.6)}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-white/5 border border-white/10 mb-6 backdrop-blur-md"
        >
          <span className="w-1.5 h-1.5 rounded-[2px] bg-[#873FFF] animate-pulse" />
          <span className="font-mono text-[11px] uppercase tracking-widest text-neutral-300">
            LOCAL ENGINE · ZERO SUBSCRIPTION
          </span>
        </motion.div>

        {/* Display Super-Headline (Montserrat) */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.7, 0.05)}
          className="font-heading font-normal text-3xl sm:text-5xl md:text-6xl lg:text-[68px] leading-[1.04] tracking-[-0.035em] text-white uppercase max-w-4xl mb-6"
        >
          YOU CAN'T SCROLL ANYMORE.
          <br />
          <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-purple-200">
            BETTER GO BUILD.
          </span>
        </motion.h2>

        {/* Subtitle (Inter) */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.75, 0.1)}
          className="font-body text-sm sm:text-base md:text-lg text-white/70 max-w-2xl leading-relaxed mb-10"
        >
          Amethyst runs 100% locally on your machine. Orchestrate autonomous agent workflows,
          connect private local models, and build with total sovereignty.
        </motion.p>

        {/* Action Controls: Primary OS Download CTA with Split Dropdown + Secondary Explore Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.8, 0.15)}
          className="flex flex-wrap items-center justify-center gap-4 mb-14 relative z-30"
        >
          {/* Main Download Split Button */}
          <div className="relative inline-flex items-center shadow-[0_12px_36px_rgba(135,63,255,0.28)]">
            <button
              type="button"
              onClick={handleDownload}
              disabled={isDownloading}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-l-xl bg-white hover:bg-neutral-100 text-[#181F2F] font-mono text-xs uppercase tracking-wider font-semibold transition-all active:scale-[0.98] cursor-pointer border-r border-neutral-300"
            >
              <Download className={`w-4 h-4 stroke-[2.4] text-[#873FFF] ${isDownloading ? 'animate-bounce' : ''}`} />
              <span>Download for {detectedOS.name}</span>
            </button>

            {/* Platform Dropdown Trigger */}
            <button
              type="button"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="px-3.5 py-3.5 rounded-r-xl bg-white hover:bg-neutral-100 text-[#181F2F] cursor-pointer flex items-center justify-center transition-colors border-l-0"
              title="Choose package format"
              aria-expanded={isDropdownOpen}
            >
              <ChevronDown className={`w-4 h-4 stroke-[2.2] transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown Menu (Squircle 12px) */}
            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  className="absolute left-0 top-full mt-2.5 w-72 rounded-xl bg-[#141A29] border border-white/15 p-2 shadow-[0_24px_60px_rgba(0,0,0,0.8)] text-left z-40 font-body text-xs text-white backdrop-blur-xl"
                >
                  <div className="px-3 py-1.5 text-[10px] font-mono uppercase text-neutral-400 border-b border-white/10 mb-1 flex items-center justify-between">
                    <span>Target Build</span>
                    <span className="text-[#873FFF]">v0.14.2</span>
                  </div>
                  {PACKAGE_OPTIONS.map((pkg) => {
                    const PkgIcon = pkg.icon;
                    const isSelected = selectedPackage === pkg.label;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => {
                          setSelectedPackage(pkg.label);
                          setIsDropdownOpen(false);
                          alert(`Switched download target to ${pkg.label}`);
                        }}
                        className={`w-full px-3 py-2.5 rounded-lg flex items-center justify-between transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-white/15 text-white font-medium'
                            : 'text-white/70 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 truncate">
                          <PkgIcon className="w-3.5 h-3.5 shrink-0 text-[#873FFF]" />
                          <span className="truncate">{pkg.label}</span>
                        </div>
                        {isSelected && <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 ml-2" />}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Secondary CTA: Explore All Platforms (Navigates to #download) */}
          <button
            type="button"
            onClick={() => onExploreDownloads?.()}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#18202F] hover:bg-black text-white font-mono text-xs uppercase tracking-wider font-semibold transition-all border border-white/15 hover:border-white/30 shadow-lg active:scale-[0.98] cursor-pointer"
          >
            <span>Explore All Downloads</span>
            <ArrowRight className="w-4 h-4 stroke-[2.2] text-[#873FFF]" />
          </button>
        </motion.div>

        {/* System Specs Micro-Meta */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.8, 0.2)}
          className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-white/50 mb-10"
        >
          <span>v0.14.2 Stable</span>
          <span className="text-white/20">·</span>
          <span>MIT License</span>
          <span className="text-white/20">·</span>
          <span>macOS, Windows, Linux, Mobile & CLI</span>
        </motion.div>

        {/* ===================================================================
            CYBERNETIC BOT CREW ANCHORED HORIZON
           =================================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.9, 0.25)}
          className="w-full flex justify-center -mb-2 relative z-10"
        >
          <BotCrewIllustration />
        </motion.div>
      </div>

      {/* Horizon Baseline Hairline */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent relative z-20" />
    </section>
  );
}
