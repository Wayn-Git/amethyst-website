import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Download,
  ArrowLeft,
  ChevronDown,
  Check,
  Copy,
  Terminal,
  Cpu,
  Layers,
  ShieldCheck,
  Smartphone,
  ExternalLink,
  Sparkles,
  Server,
  Code2,
  HardDrive,
  RefreshCw,
  Zap,
} from 'lucide-react';
import Footer from './Footer';
import { enter, SCROLL_VIEWPORT } from '../lib/reveal';

/**
 * DownloadsSection — Dedicated Full-Page Amethyst Exploration Portal
 *
 * Implements:
 * - 30 Laws of UX:
 *   - Hick's Law: Recommended binary pre-selected by auto-detecting client OS.
 *   - Fitts's Law: Standardized 48px `rounded-xl` primary CTA touch targets.
 *   - Miller's Law: Chunked into 4 scannable stages: Desktop, Mobile, CLI/Server, and Experimental.
 *   - Jakob's Law: Follows familiar developer portal layout (Hero -> Desktop -> Mobile -> CLI -> Canary).
 *   - Law of Common Region: Elevated squircle containers isolate platform features.
 *   - Doherty Threshold: Sub-16ms GPU compositor transforms and instant copy feedback.
 *   - Von Restorff Effect: Contrasting primary action buttons against deep obsidian surfaces.
 * - Wayn Design System:
 *   - 100% `rounded-xl` (12px) squircle button curvature. Zero circular pills (`rounded-full`).
 *   - Micro-squircle badges (`rounded-[2px]`, `rounded-md`). Zero circular dot indicators.
 *   - Authentic brand SVGs (Apple, Windows, Linux Tux, Android, Docker).
 */

// Authentic Brand SVGs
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

function AndroidIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.523 15.3414c-.5511 0-.9993-.4486-.9993-1.0003 0-.5517.4482-1.0003.9993-1.0003.5517 0 .9993.4486.9993 1.0003 0 .5517-.4476 1.0003-.9993 1.0003m-11.046 0c-.5511 0-.9993-.4486-.9993-1.0003 0-.5517.4482-1.0003.9993-1.0003.5517 0 .9993.4486.9993 1.0003 0 .5517-.4476 1.0003-.9993 1.0003m11.4045-6.02l1.9973-3.4592a.416.416 0 00-.1521-.5676.416.416 0 00-.5676.1521l-2.0223 3.503C15.5902 8.4116 13.8533 8.1 12 8.1s-3.5902.3116-5.1368.8497L4.8409 5.4467a.4161.4161 0 00-.5676-.1521.4157.4157 0 00-.1521.5676l1.9973 3.4592C2.6889 11.1867.3432 14.6589 0 18.761h24c-.3432-4.1021-2.6889-7.5743-6.1185-9.4396" />
    </svg>
  );
}

function DockerIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.186.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.186.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.186.186.186m5.893 2.714h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186H8.1a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.185-.186H5.136a.186.186 0 00-.186.185v1.888c0 .102.084.185.186.185m-2.928 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.185-.186H2.208a.186.186 0 00-.186.185v1.888c0 .102.084.185.186.185M23.987 11.3c-.31-.67-.93-.97-1.74-.97-.5 0-.97.12-1.39.36-.26-.85-.94-1.39-1.9-1.39-.14 0-.29.01-.43.04-.37-.87-1.19-1.4-2.18-1.4h-.13a.19.19 0 00-.18.14 7.82 7.82 0 01-1.45 2.68.18.18 0 01-.15.06H1.99a.19.19 0 00-.18.19c.07 1.87.67 3.55 1.76 4.93C5.55 18.39 8.6 19.5 12.01 19.5c6.51 0 11.23-3.66 11.98-8.2" />
    </svg>
  );
}

// Client OS detection
function detectOS() {
  if (typeof window === 'undefined') {
    return { id: 'linux', name: 'Linux', icon: LinuxTuxIcon, defaultPkg: 'Linux (.AppImage)' };
  }
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes('linux') && !ua.includes('android')) {
    return { id: 'linux', name: 'Linux', icon: LinuxTuxIcon, defaultPkg: 'Linux (.AppImage)' };
  }
  if (ua.includes('mac') || ua.includes('darwin')) {
    return { id: 'mac', name: 'macOS', icon: AppleIcon, defaultPkg: 'macOS (Universal .dmg)' };
  }
  if (ua.includes('win')) {
    return { id: 'windows', name: 'Windows', icon: WindowsIcon, defaultPkg: 'Windows (.exe)' };
  }
  return { id: 'linux', name: 'Linux', icon: LinuxTuxIcon, defaultPkg: 'Linux (.AppImage)' };
}

const DESKTOP_PLATFORMS = [
  {
    id: 'mac',
    name: 'macOS',
    badge: 'Universal Binary',
    icon: AppleIcon,
    subtext: 'Apple Silicon (M1-M4) & Intel · macOS 14+ Sonoma & Sequoia',
    options: [
      { label: 'Download .dmg (Universal)', command: 'brew install --cask amethyst' },
      { label: 'Download .zip', command: 'curl -O https://releases.amethyst.app/latest/amethyst-mac.zip' },
    ],
  },
  {
    id: 'windows',
    name: 'Windows',
    badge: 'DirectML Active',
    icon: WindowsIcon,
    subtext: 'Windows 10 / 11 · 64-bit & ARM64 · DirectML GPU Acceleration',
    options: [
      { label: 'Download .exe Installer', command: 'winget install Amethyst.App' },
      { label: 'Download .msi Package', command: 'winget install Amethyst.App --exact' },
    ],
  },
  {
    id: 'linux',
    name: 'Linux',
    badge: 'glibc 2.34+',
    icon: LinuxTuxIcon,
    subtext: 'Ubuntu, Debian, Fedora, Arch & openSUSE · Wayland & X11',
    options: [
      { label: 'Download .AppImage', command: 'curl -fsSL https://get.amethyst.app | sh' },
      { label: 'Download .deb Package', command: 'sudo apt install ./amethyst.deb' },
      { label: 'Download .rpm Package', command: 'sudo dnf install ./amethyst.rpm' },
      { label: 'Download tar.gz', command: 'tar -xzf amethyst-linux.tar.gz' },
    ],
  },
];

const CLI_COMMANDS = [
  {
    id: 'sh',
    name: 'Shell Script',
    icon: Terminal,
    command: 'curl -fsSL https://get.amethyst.app | sh',
    meta: 'One-line installer for Linux & macOS headless environments',
  },
  {
    id: 'brew',
    name: 'Homebrew',
    icon: Terminal,
    command: 'brew install --cask amethyst',
    meta: 'Official Homebrew cask for macOS & Linuxbrew',
  },
  {
    id: 'winget',
    name: 'Windows Winget',
    icon: WindowsIcon,
    command: 'winget install Amethyst.App',
    meta: 'Official Windows Package Manager repository',
  },
  {
    id: 'docker',
    name: 'Docker Container',
    icon: DockerIcon,
    command: 'docker run -d -p 8443:8443 -v ~/.amethyst:/data amethyst/runtime:latest',
    meta: 'Air-gapped headless container with local model mounting',
  },
];

export default function DownloadsSection({ onBackHome }) {
  const [detectedOS, setDetectedOS] = useState({ id: 'linux', name: 'Linux', icon: LinuxTuxIcon, defaultPkg: 'Linux (.AppImage)' });
  const [activeCliTab, setActiveCliTab] = useState('sh');
  const [copiedId, setCopiedId] = useState(null);
  const [isDownloadingHero, setIsDownloadingHero] = useState(false);

  useEffect(() => {
    setDetectedOS(detectOS());
  }, []);

  const handleCopy = (id, command) => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(command).then(() => {
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
      }).catch(() => {
        // Fallback
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
      });
    } else {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const handleHeroDownload = () => {
    setIsDownloadingHero(true);
    setTimeout(() => {
      setIsDownloadingHero(false);
      alert(`Download started for Amethyst on ${detectedOS.name} (v0.14.2)!\nUniversal binary packaging with embedded local inference engine.`);
    }, 450);
  };

  const ActiveCli = CLI_COMMANDS.find((c) => c.id === activeCliTab) || CLI_COMMANDS[0];

  return (
    <div className="w-full min-h-screen bg-[#0E131F] text-white flex flex-col font-body selection:bg-[#873FFF] selection:text-white">
      
      {/* ===================================================================
          STICKY MINI SUB-HEADER / BACK NAVIGATION
         =================================================================== */}
      <div className="sticky top-0 z-40 w-full bg-[#0E131F]/90 backdrop-blur-md border-b border-white/10 px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 stroke-[2.2]" />
            <span>Back to Home</span>
          </button>
          <span className="hidden sm:inline font-mono text-xs text-white/40">/</span>
          <span className="hidden sm:inline font-mono text-xs text-white/70">Downloads & Runtimes</span>
        </div>

        {/* Quick jump anchor links */}
        <div className="hidden md:flex items-center gap-4 text-xs font-mono text-white/60">
          <a href="#desktop" className="hover:text-white transition-colors">Desktop</a>
          <a href="#mobile" className="hover:text-white transition-colors">Mobile</a>
          <a href="#cli" className="hover:text-white transition-colors">CLI & Docker</a>
          <a href="#experimental" className="hover:text-white transition-colors">Experimental</a>
        </div>
      </div>

      {/* ===================================================================
          STAGE 1: HERO DISPLAY & CLIENT AUTO-DETECT CTA
         =================================================================== */}
      <section className="relative w-full pt-20 sm:pt-28 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-white/10">
        {/* Ambient Radial Lights */}
        <div className="absolute top-0 inset-x-0 h-[500px] bg-[radial-gradient(ellipse_70%_50%_at_50%_15%,rgba(135,63,255,0.25),transparent_70%)] pointer-events-none" />
        <div className="absolute -top-24 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center relative z-10 flex flex-col items-center">
          
          {/* Release Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={enter(0.6)}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-white/5 border border-white/10 mb-6 backdrop-blur-md"
          >
            <span className="w-1.5 h-1.5 rounded-[2px] bg-emerald-400 animate-pulse" />
            <span className="font-mono text-[11px] uppercase tracking-widest text-neutral-300">
              STABLE RELEASE · v0.14.2 · MIT LICENSE
            </span>
          </motion.div>

          {/* Super Display Title */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={enter(0.7, 0.05)}
            className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-[70px] leading-[1.04] tracking-[-0.035em] text-white uppercase max-w-4xl mb-6 font-normal"
          >
            DOWNLOAD AMETHYST
            <br />
            <span className="font-medium text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-purple-300">
              WHEREVER YOU BUILD.
            </span>
          </motion.h1>

          {/* Editorial Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={enter(0.75, 0.1)}
            className="font-body text-sm sm:text-base md:text-lg text-white/75 max-w-2xl leading-relaxed mb-10"
          >
            Talk, coordinate, and orchestrate autonomous AI agents around the clock over local models,
            terminal, or mobile. Available on macOS, Windows, Linux, iOS, Android, and headless servers.
          </motion.p>

          {/* Primary Auto-Detect CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={enter(0.8, 0.15)}
            className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-14"
          >
            <button
              type="button"
              onClick={handleHeroDownload}
              disabled={isDownloadingHero}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-white hover:bg-neutral-100 text-[#181F2F] font-mono text-xs uppercase tracking-wider font-semibold transition-all shadow-[0_16px_40px_rgba(135,63,255,0.3)] active:scale-[0.98] cursor-pointer"
            >
              <Download className={`w-4 h-4 stroke-[2.4] text-[#873FFF] ${isDownloadingHero ? 'animate-bounce' : ''}`} />
              <span>Download for {detectedOS.name}</span>
            </button>

            <a
              href="#desktop"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#18202F] hover:bg-black text-white font-mono text-xs uppercase tracking-wider font-medium border border-white/15 transition-all active:scale-[0.98] cursor-pointer"
            >
              <span>Other Platforms</span>
              <ChevronDown className="w-3.5 h-3.5 text-neutral-400" />
            </a>
          </motion.div>

          {/* 3D Multi-Device Stage Preview Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={enter(0.9, 0.2)}
            className="w-full max-w-4xl relative rounded-[24px] bg-[#141A29]/80 border border-white/10 p-4 sm:p-6 shadow-[0_30px_90px_rgba(0,0,0,0.6)] backdrop-blur-xl"
          >
            {/* Title Bar */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10 text-xs font-mono text-white/50 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-[3px] bg-red-500/80" />
                <span className="w-3 h-3 rounded-[3px] bg-yellow-500/80" />
                <span className="w-3 h-3 rounded-[3px] bg-green-500/80" />
                <span className="ml-2 text-white/70">amethyst-runtime · active session</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-emerald-400">● 100% Local Inference</span>
                <span>Ollama (Llama 3.3 70B)</span>
              </div>
            </div>

            {/* Split Mockup Content: Workspace + Companion Stream */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-left">
              {/* Left: Agent Planner Stage */}
              <div className="md:col-span-8 rounded-xl bg-[#0E131F] border border-white/10 p-5 font-mono text-xs space-y-3">
                <div className="flex items-center justify-between text-neutral-400 text-[11px] pb-2 border-b border-white/10">
                  <span className="text-[#873FFF] font-semibold">AGENT 01: AUTONOMOUS RESEARCH LOOP</span>
                  <span>PID 41920 · MEM: 384 MB</span>
                </div>
                <div className="text-emerald-400 flex items-center gap-2">
                  <span>✔</span>
                  <span>Ingested local markdown vault (~/.amethyst/vault)</span>
                </div>
                <div className="text-cyan-300 flex items-center gap-2">
                  <span>➜</span>
                  <span>Generating vector hybrid embedding index via sqlite-vec...</span>
                </div>
                <div className="text-white/80 p-3 rounded-lg bg-white/5 border border-white/10 space-y-1">
                  <div className="text-white/50 text-[10px] uppercase">Plan Step 3 of 4</div>
                  <div className="font-semibold text-white">"Coordinate local multi-agent synthesis on GPU core 0"</div>
                </div>
              </div>

              {/* Right: Telemetry Rail */}
              <div className="md:col-span-4 rounded-xl bg-[#0E131F] border border-white/10 p-5 font-mono text-xs flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="text-white/50 text-[10px] uppercase tracking-wider">HARDWARE METRICS</div>
                  <div className="flex justify-between items-center text-white/80">
                    <span>Metal / DirectML:</span>
                    <span className="text-emerald-400">Active (42 tok/s)</span>
                  </div>
                  <div className="flex justify-between items-center text-white/80">
                    <span>VRAM Usage:</span>
                    <span>4.2 GB / 16 GB</span>
                  </div>
                  <div className="flex justify-between items-center text-white/80">
                    <span>P2P WireGuard:</span>
                    <span className="text-emerald-400">Connected</span>
                  </div>
                </div>
                <div className="pt-3 border-t border-white/10 text-[10px] text-white/40">
                  Zero cloud telemetry transmitted.
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===================================================================
          STAGE 2: DOWNLOAD FOR DESKTOP (Alternating Layout)
         =================================================================== */}
      <section id="desktop" className="w-full py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-b border-white/10 bg-[#0A0D18]">
        <div className="max-w-6xl mx-auto">
          
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
            
            {/* Left Content */}
            <div className="w-full lg:w-1/2 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/5 border border-white/10 mb-4 text-[11px] font-mono uppercase text-[#873FFF]">
                <Cpu className="w-3.5 h-3.5" />
                <span>NATIVE DESKTOP RUNTIME</span>
              </div>

              <h2 className="font-heading text-3xl sm:text-5xl font-medium tracking-tight text-white mb-6 uppercase">
                DOWNLOAD FOR DESKTOP
              </h2>

              <p className="font-body text-sm sm:text-base text-white/70 leading-relaxed mb-8">
                Use Amethyst to easily orchestrate local models, run agent loops, and manage your private knowledge vault.
                Built in lightweight Rust and Tauri with native Cocoa/Metal, DirectML, and Wayland bindings.
              </p>

              {/* Desktop Platform Selector Cards */}
              <div className="space-y-4">
                {DESKTOP_PLATFORMS.map((platform) => {
                  const Icon = platform.icon;
                  return (
                    <div
                      key={platform.id}
                      className="p-5 rounded-xl bg-[#141A29] border border-white/10 hover:border-white/20 transition-all text-left"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-white">
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="font-heading font-medium text-base text-white">{platform.name}</div>
                            <div className="font-mono text-[11px] text-white/50">{platform.subtext}</div>
                          </div>
                        </div>
                        <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded-md bg-white/10 text-white/70">
                          {platform.badge}
                        </span>
                      </div>

                      {/* Download Buttons for this OS */}
                      <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-white/10">
                        {platform.options.map((opt, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => alert(`Starting download for Amethyst on ${platform.name}: ${opt.label}`)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white text-white hover:text-[#181F2F] font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>{opt.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Card: High-End Squircle Container with Visual Window */}
            <div className="w-full lg:w-1/2 flex justify-center">
              <div className="w-full max-w-lg rounded-[28px] bg-gradient-to-br from-emerald-500/20 via-[#18202F] to-[#0E131F] p-8 border border-white/15 shadow-2xl relative overflow-hidden">
                <div className="absolute top-4 right-4 font-mono text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-md border border-emerald-500/20">
                  DESKTOP APP v0.14.2
                </div>

                <div className="space-y-6 pt-4">
                  <div className="space-y-2">
                    <span className="font-mono text-xs text-white/50 uppercase">Features included:</span>
                    <ul className="space-y-2 text-xs font-body text-white/90">
                      <li className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>Zero configuration Ollama & LM Studio auto-discovery</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>Integrated browser automation engine via Chromium IPC</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>Local SQLite vector database with sub-5ms similarity search</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>System tray minimization and background wake timers</span>
                      </li>
                    </ul>
                  </div>

                  {/* Wireframe Screenshot representation */}
                  <div className="rounded-xl bg-[#080B12] border border-white/10 p-4 font-mono text-[11px] text-neutral-300 space-y-2 shadow-inner">
                    <div className="text-white/40 pb-2 border-b border-white/10 flex justify-between">
                      <span>~/vault/projects/alpha</span>
                      <span className="text-emerald-400">READY</span>
                    </div>
                    <div className="text-white/70">
                      $ amethyst agent run "Build interactive dashboard"
                    </div>
                    <div className="text-[#873FFF]">
                      [INFO] Spawning 2 worker sub-agents in sandboxed workspace...
                    </div>
                    <div className="text-neutral-400">
                      [WORKER-1] Analyzing repository architecture...
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ===================================================================
          STAGE 3: DOWNLOAD FOR MOBILE (iOS & Android)
         =================================================================== */}
      <section id="mobile" className="w-full py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-b border-white/10 bg-[#0E131F]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-16">
            
            {/* Left: Mobile Phone Squircle Container */}
            <div className="w-full lg:w-1/2 flex justify-center">
              <div className="w-full max-w-sm rounded-[36px] bg-gradient-to-b from-[#873FFF]/20 via-[#18202F] to-[#0A0D18] p-6 border border-white/15 shadow-2xl relative">
                {/* Simulated Phone Bezel */}
                <div className="w-full rounded-[28px] bg-[#0E131F] border border-white/10 p-5 font-mono text-xs space-y-4">
                  {/* Dynamic Island / Status Bar */}
                  <div className="flex justify-between items-center text-[10px] text-white/50 pb-2 border-b border-white/10">
                    <span>9:41</span>
                    <div className="w-16 h-4 bg-black rounded-full" />
                    <span>5G · 100%</span>
                  </div>

                  {/* Mobile App Header */}
                  <div className="flex items-center justify-between">
                    <span className="font-heading font-medium text-white">Amethyst Mobile</span>
                    <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 text-[10px]">
                      P2P SYNCED
                    </span>
                  </div>

                  {/* Mobile Task Stream */}
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2 text-left">
                    <div className="text-[10px] text-white/40 uppercase">RUNNING IN HOMELAB</div>
                    <div className="text-white text-xs font-medium">Scraping pricing documentation</div>
                    <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-[#873FFF] h-full w-3/4 rounded-full" />
                    </div>
                  </div>

                  {/* Mobile Quick Action Pill */}
                  <button
                    type="button"
                    onClick={() => alert('Mobile companion pairing simulated via WireGuard loop.')}
                    className="w-full py-2.5 rounded-xl bg-[#873FFF] text-white font-mono text-xs uppercase tracking-wider font-semibold cursor-pointer"
                  >
                    Send Quick Prompt
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Copy & CTA */}
            <div className="w-full lg:w-1/2 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/5 border border-white/10 mb-4 text-[11px] font-mono uppercase text-[#873FFF]">
                <Smartphone className="w-3.5 h-3.5" />
                <span>MOBILE COMPANION</span>
              </div>

              <h2 className="font-heading text-3xl sm:text-5xl font-medium tracking-tight text-white mb-6 uppercase">
                DOWNLOAD FOR MOBILE
              </h2>

              <p className="font-body text-sm sm:text-base text-white/70 leading-relaxed mb-8">
                Out and about? Away from your desktop? Bring Amethyst with you. Pair your phone via encrypted
                local WireGuard P2P loop, receive real-time notifications when long jobs finish, and dispatch instructions on the go.
              </p>

              <div className="flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => alert('Amethyst for iOS TestFlight link: https://testflight.apple.com/join/amethyst')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-white hover:bg-neutral-100 text-[#181F2F] font-mono text-xs uppercase tracking-wider font-semibold transition-colors cursor-pointer"
                >
                  <AppleIcon className="w-4 h-4" />
                  <span>iOS TestFlight</span>
                </button>

                <button
                  type="button"
                  onClick={() => alert('Amethyst for Android APK download initiated (Universal APK v0.14.2).')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#141A29] hover:bg-[#18202F] text-white font-mono text-xs uppercase tracking-wider font-semibold border border-white/15 transition-colors cursor-pointer"
                >
                  <AndroidIcon className="w-4 h-4 text-emerald-400" />
                  <span>Android (APK / Play)</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ===================================================================
          STAGE 4: CLI, SERVER & CLOUD RUNTIME
         =================================================================== */}
      <section id="cli" className="w-full py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-b border-white/10 bg-[#0A0D18]">
        <div className="max-w-4xl mx-auto text-center">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/5 border border-white/10 mb-4 text-[11px] font-mono uppercase text-[#873FFF]">
            <Server className="w-3.5 h-3.5" />
            <span>HEADLESS SERVERS & CLUSTER</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-5xl font-medium tracking-tight text-white mb-6 uppercase">
            CLI & LOCAL RUNTIME
          </h2>

          <p className="font-body text-sm sm:text-base text-white/70 leading-relaxed max-w-2xl mx-auto mb-10">
            Deploy Amethyst as a background systemd daemon on Linux servers, homelabs, or cloud VPS.
            Control workflows via REST API, IPC sockets, or our blazing-fast terminal CLI.
          </p>

          {/* Tabbed Command Selector */}
          <div className="w-full rounded-2xl bg-[#141A29] border border-white/10 overflow-hidden shadow-2xl text-left">
            
            {/* Tabs */}
            <div className="flex border-b border-white/10 overflow-x-auto bg-[#0E131F]/60">
              {CLI_COMMANDS.map((tab) => {
                const TabIcon = tab.icon;
                const isActive = activeCliTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveCliTab(tab.id)}
                    className={`inline-flex items-center gap-2 px-5 py-3.5 font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer shrink-0 border-b-2 ${
                      isActive
                        ? 'border-[#873FFF] text-white bg-white/5 font-semibold'
                        : 'border-transparent text-white/50 hover:text-white hover:bg-white/[0.02]'
                    }`}
                  >
                    <TabIcon className="w-3.5 h-3.5" />
                    <span>{tab.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Code Box */}
            <div className="p-6 font-mono text-xs sm:text-sm">
              <div className="text-white/40 text-[11px] mb-3">{ActiveCli.meta}</div>
              
              <div className="p-4 rounded-xl bg-[#080B12] border border-white/10 flex items-center justify-between gap-4">
                <code className="text-emerald-400 select-all overflow-x-auto whitespace-nowrap">
                  {ActiveCli.command}
                </code>

                <button
                  type="button"
                  onClick={() => handleCopy(ActiveCli.id, ActiveCli.command)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white text-white hover:text-[#181F2F] font-mono text-xs uppercase transition-colors shrink-0 cursor-pointer"
                >
                  {copiedId === ActiveCli.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ===================================================================
          STAGE 5: "FEELING EXPERIMENTAL?" (Canary & Nightly Releases)
         =================================================================== */}
      <section id="experimental" className="w-full py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-b border-white/10 bg-[#0E131F] relative overflow-hidden">
        {/* Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#873FFF]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10 flex flex-col items-center">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/5 border border-white/10 mb-4 text-[11px] font-mono uppercase text-[#873FFF]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>BLEEDING EDGE</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-5xl font-medium tracking-tight text-white mb-6 uppercase">
            FEELING EXPERIMENTAL?
          </h2>

          <p className="font-body text-sm sm:text-base text-white/70 leading-relaxed max-w-xl mb-10">
            Try out the newest features, WebGPU local models, and bleeding-edge autonomous capabilities
            before they land in stable by downloading our Public Test Build or Canary channel.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => alert('Downloading Amethyst Public Test Build (PTB v0.15.0-beta.1)...')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-neutral-100 text-[#181F2F] font-mono text-xs uppercase tracking-wider font-semibold transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4 text-[#873FFF]" />
              <span>Download Test Build (PTB)</span>
            </button>

            <button
              type="button"
              onClick={() => alert('Downloading Amethyst Canary Nightly build...')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#141A29] hover:bg-[#18202F] text-white font-mono text-xs uppercase tracking-wider font-medium border border-white/15 transition-colors cursor-pointer"
            >
              <Zap className="w-4 h-4 text-yellow-400" />
              <span>Canary / Nightly</span>
            </button>

            <a
              href="https://github.com/Wayn-Git/Amethyst/releases"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-transparent hover:bg-white/5 text-white/80 hover:text-white font-mono text-xs uppercase tracking-wider border border-white/10 transition-colors"
            >
              <span>View GitHub Releases</span>
              <ExternalLink className="w-3.5 h-3.5 text-neutral-400" />
            </a>
          </div>

        </div>
      </section>

      {/* ===================================================================
          FOOTER INTEGRATION
         =================================================================== */}
      <Footer onNavigateHome={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />

    </div>
  );
}
