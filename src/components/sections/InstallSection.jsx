import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Apple,
  Smartphone,
  Terminal,
  Copy,
  Check,
  Download,
  Cpu,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import AmethystShaderGradient from '../transitions/AmethystShaderGradient';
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

const PLATFORMS = [
  {
    id: 'mac',
    name: 'macOS',
    category: 'macOS',
    badge: 'Apple Silicon & Intel',
    tag: 'Recommended',
    icon: Apple,
    title: 'macOS',
    description: 'Native Cocoa & Metal runtime. Runs local models directly using unified memory.',
    command: 'brew install --cask amethyst',
    ctaText: 'Download .dmg',
    ctaAction: () => alert('Downloading Amethyst for macOS (Universal .dmg for Apple Silicon M1-M4 & Intel)...'),
    metaIcon: Cpu,
    metaText: 'macOS 14+ Sonoma & Sequoia · 84 MB · Universal Binary',
  },
  {
    id: 'windows',
    name: 'Windows',
    category: 'Windows',
    badge: 'Windows 11 & 10',
    tag: 'DirectML Active',
    icon: WindowsIcon,
    title: 'Windows',
    description: 'DirectML acceleration with integrated WSL2 background daemon and tray controls.',
    command: 'winget install Amethyst.App',
    ctaText: 'Download .exe',
    ctaAction: () => alert('Downloading Amethyst Installer for Windows (x64 / ARM64 .exe)...'),
    metaIcon: Layers,
    metaText: 'Windows 10/11 · DirectX 12 / DirectML · 92 MB',
  },
  {
    id: 'linux',
    name: 'Linux & Server',
    category: 'Linux',
    badge: 'Debian · Ubuntu · Arch',
    tag: 'Headless & GUI',
    icon: LinuxTuxIcon,
    title: 'Linux & Server',
    description: 'Universal AppImage plus headless systemd daemon for cloud VPS and homelabs.',
    command: 'curl -fsSL https://get.amethyst.app | sh',
    ctaText: 'Server Docs & CLI',
    ctaAction: () => alert('Linux Packages: .deb, .rpm, and AppImage available on GitHub Releases.'),
    metaIcon: Terminal,
    metaText: 'glibc 2.34+ · systemd daemon · Zero display required',
  },
  {
    id: 'mobile',
    name: 'Mobile',
    category: 'Mobile',
    badge: 'iOS & Android',
    tag: 'P2P Encrypted',
    icon: Smartphone,
    title: 'Mobile Companion',
    description: 'Pair your phone via encrypted local WireGuard loop. Prompt your agents on the go.',
    command: 'amethyst pair --qr',
    ctaText: 'Get Companion',
    ctaAction: () => alert('Mobile companion pairing available in desktop app settings.'),
    metaIcon: ShieldCheck,
    metaText: 'iOS 17+ & Android 14+ · End-to-end Encrypted',
  },
];

const TABS = [
  { id: 'all', label: 'All Platforms' },
  { id: 'mac', label: 'macOS' },
  { id: 'windows', label: 'Windows' },
  { id: 'linux', label: 'Linux' },
  { id: 'mobile', label: 'Mobile' },
];

function detectInitialPlatform() {
  if (typeof window === 'undefined') return 'mac';
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes('mac')) return 'mac';
  if (ua.includes('win')) return 'windows';
  if (ua.includes('linux') && !ua.includes('android')) return 'linux';
  if (ua.includes('android') || ua.includes('iphone') || ua.includes('ipad')) return 'mobile';
  return 'mac';
}

export default function InstallSection() {
  const [activePlatformId, setActivePlatformId] = useState(detectInitialPlatform);
  const [selectedTab, setSelectedTab] = useState('all');
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (id, command) => {
    navigator.clipboard?.writeText(command);
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  const handleTabChange = (tabId) => {
    setSelectedTab(tabId);
    if (tabId !== 'all') {
      setActivePlatformId(tabId);
    }
  };

  // Filter cards if a single platform tab is explicitly selected, or show all 4
  const visiblePlatforms = selectedTab === 'all'
    ? PLATFORMS
    : PLATFORMS.filter((p) => p.id === selectedTab);

  return (
    <section
      id="install"
      className="w-full bg-[#F7F7F5] text-[#181F2F] py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-black/[0.06] relative overflow-hidden select-none"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* ===================================================================
            HEADER: Apple-like two-tone editorial layout with micro-capsule badge
           =================================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.7)}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-12"
        >
          {/* Micro-Capsule Header Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-black/[0.08] bg-white/80 backdrop-blur-sm shadow-2xs mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#873FFF]" />
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-neutral-600 font-medium">
              LOCAL OPERATING SYSTEM
            </span>
          </div>

          {/* Editorial Display Heading */}
          <h2 className="font-heading font-medium text-4xl sm:text-5xl md:text-6xl tracking-[-0.035em] text-[#181F2F] leading-[1.08] mb-4">
            Install Once.{' '}
            <span className="text-neutral-400 font-light block sm:inline">
              Run Everywhere.
            </span>
          </h2>

          <p className="font-body text-sm sm:text-base text-neutral-600 max-w-xl mx-auto leading-relaxed">
            Put Amethyst on your primary machine, then pair your companion devices. Universal native packages with zero external daemon requirements.
          </p>
        </motion.div>

        {/* ===================================================================
            PLATFORM SELECTOR CAPSULE (Apple-Inspired Pill Bar)
           =================================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SCROLL_VIEWPORT}
          transition={enter(0.65, 0.1)}
          className="flex justify-center mb-12 sm:mb-14 overflow-x-auto pb-2 scrollbar-none"
        >
          <div className="inline-flex items-center gap-1 p-1 rounded-2xl bg-neutral-200/70 border border-black/[0.04] backdrop-blur-sm shadow-inner">
            {TABS.map((tab) => {
              const isActive = selectedTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabChange(tab.id)}
                  className={`relative px-4 sm:px-5 py-2 rounded-xl font-mono text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'text-white font-medium'
                      : 'text-neutral-600 hover:text-black hover:bg-black/[0.04]'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="install-tab-indicator"
                      transition={{ type: 'spring', bounce: 0.15, duration: 0.4 }}
                      className="absolute inset-0 bg-[#181F2F] rounded-xl shadow-xs -z-10"
                    />
                  )}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* ===================================================================
            ARCHITECTURAL CARDS: 4-Column Row matching reference aesthetic
            Active/Selected Card utilizes 3D WebGL ShaderGradient with grain!
           =================================================================== */}
        <div
          className={`grid gap-6 items-stretch ${
            visiblePlatforms.length === 1
              ? 'grid-cols-1 max-w-lg mx-auto'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
          }`}
        >
          {visiblePlatforms.map((platform, idx) => {
            const isFeatured = activePlatformId === platform.id;
            const IconComponent = platform.icon;
            const MetaIconComponent = platform.metaIcon;
            const isCopied = copiedId === platform.id;

            return (
              <motion.div
                key={platform.id}
                layout
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={SCROLL_VIEWPORT}
                transition={enter(0.65, idx * 0.08)}
                onClick={() => setActivePlatformId(platform.id)}
                whileHover={{ y: isFeatured ? -4 : -2 }}
                className={`group relative rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 cursor-pointer ${
                  isFeatured
                    ? 'border border-purple-500/40 shadow-[0_24px_60px_-12px_rgba(135,63,255,0.28)] lg:scale-[1.02] z-20'
                    : 'bg-white border border-black/[0.08] shadow-[0_10px_30px_rgba(18,22,33,0.03)] hover:border-black/[0.14] hover:shadow-[0_16px_40px_rgba(18,22,33,0.06)]'
                }`}
              >
                {/* 3D WebGL ShaderGradient Background (Active Card) */}
                {isFeatured && (
                  <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none -z-10">
                    <AmethystShaderGradient
                      color1="#873FFF"
                      color2="#C47CF9"
                      color3="#4F28D9"
                      bgColor1="#000000"
                      bgColor2="#000000"
                    />
                    {/* Frosted dark lens over the shader gradient for Apple clarity */}
                    <div className="absolute inset-0 bg-black/45 backdrop-blur-[1.5px] pointer-events-none" />
                    {/* Top glass highlight rim */}
                    <div className="absolute inset-x-0 top-0 h-[1px] bg-white/30 pointer-events-none" />
                  </div>
                )}

                {/* Card Header: Top Tag Pill + Icon */}
                <div>
                  <div className="flex items-center justify-between mb-5">
                    {/* Tag Pill (matching "More" pill in reference image) */}
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full font-mono text-[11px] font-medium tracking-wide transition-colors ${
                        isFeatured
                          ? 'bg-white/15 text-white border border-white/20 backdrop-blur-md'
                          : 'bg-emerald-50 text-emerald-700 border border-emerald-200/60'
                      }`}
                    >
                      {platform.tag}
                    </span>

                    {/* Icon Squircle */}
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                        isFeatured
                          ? 'bg-white/15 text-white border border-white/20'
                          : 'bg-neutral-100 text-[#181F2F]'
                      }`}
                    >
                      <IconComponent className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Title & Badge */}
                  <h3
                    className={`font-heading font-semibold text-2xl tracking-tight mb-1 transition-colors ${
                      isFeatured ? 'text-white' : 'text-[#181F2F]'
                    }`}
                  >
                    {platform.title}
                  </h3>

                  <p
                    className={`font-mono text-[11px] mb-3 transition-colors ${
                      isFeatured ? 'text-white/60' : 'text-neutral-400'
                    }`}
                  >
                    {platform.badge}
                  </p>

                  {/* Description */}
                  <p
                    className={`font-body text-xs sm:text-[13px] leading-relaxed mb-5 min-h-[44px] transition-colors ${
                      isFeatured ? 'text-white/85' : 'text-neutral-600'
                    }`}
                  >
                    {platform.description}
                  </p>

                  {/* Code Command Pill with One-Click Copy */}
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className={`flex items-center justify-between p-2.5 rounded-xl font-mono text-[11px] mb-5 transition-colors group/code ${
                      isFeatured
                        ? 'bg-black/50 border border-white/20 text-white/95'
                        : 'bg-[#181F2F] border border-white/10 text-white/90'
                    }`}
                  >
                    <span className="truncate mr-2 select-all font-mono">
                      {platform.command}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(platform.id, platform.command)}
                      className="cursor-pointer shrink-0 p-1 text-white/60 hover:text-white transition-colors"
                      title="Copy command"
                    >
                      {isCopied ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Bottom Row: Download CTA + System Metadata Footnote */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      platform.ctaAction();
                    }}
                    className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-mono text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-xs active:scale-[0.98] mb-4 ${
                      isFeatured
                        ? 'bg-white text-[#181F2F] hover:bg-neutral-100 font-semibold shadow-md'
                        : 'bg-[#181F2F] hover:bg-black text-white'
                    }`}
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{platform.ctaText}</span>
                  </button>

                  {/* Bottom Footnote (matching citation footnote at bottom of cards in reference image) */}
                  <div
                    className={`flex items-center gap-2 pt-3 border-t font-mono text-[10px] sm:text-[11px] transition-colors ${
                      isFeatured
                        ? 'border-white/15 text-white/65'
                        : 'border-black/[0.06] text-neutral-400'
                    }`}
                  >
                    <MetaIconComponent className="w-3 h-3 shrink-0 opacity-70" />
                    <span className="truncate">{platform.metaText}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
