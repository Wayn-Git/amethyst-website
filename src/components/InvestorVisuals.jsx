import React from 'react';
import { motion } from 'motion/react';

// =========================================================================
// 1. AUTHENTIC PARTNER SVG LOGOS (Matching Screenshot 2 / IntegratedBio)
// =========================================================================

export function IntegratedBioLogo({ className = 'text-white' }) {
  return (
    <div className={`flex items-center justify-center gap-2 select-none ${className}`}>
      <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="5" width="20" height="14" rx="7" stroke="currentColor" strokeWidth="2" />
        <circle cx="8" cy="12" r="3" fill="currentColor" />
      </svg>
      <span className="font-heading font-medium text-base tracking-tight">
        IntegratedBio
      </span>
    </div>
  );
}

export function SutterHillLogo({ className = 'text-white' }) {
  return (
    <div className={`flex flex-col items-center justify-center gap-2 select-none ${className}`}>
      {/* 4x2 matrix of rounded white blocks matching Screenshot 2 */}
      <div className="grid grid-cols-4 gap-1.5">
        {[...Array(8)].map((_, i) => (
          <span
            key={i}
            className="w-2.5 h-1.5 rounded-[2px] bg-current transition-opacity duration-200"
          />
        ))}
      </div>
      <div className="flex flex-col items-center leading-none tracking-[0.14em] uppercase text-[10px] sm:text-[11px] font-heading font-semibold">
        <span>SUTTER HILL</span>
        <span className="tracking-[0.24em] mt-0.5">VENTURES</span>
      </div>
    </div>
  );
}

export function IlluminaLogo({ className = 'text-white' }) {
  return (
    <div className={`flex flex-col items-center justify-center select-none ${className}`}>
      <div className="flex items-center gap-0.5 leading-none">
        <span className="font-body text-xl sm:text-2xl font-normal lowercase tracking-tight">
          illumina
        </span>
        {/* Dynamic Curved Ribbon Swoosh Wave */}
        <svg
          className="w-5 h-3.5 inline-block -ml-0.5 -mt-2 text-current"
          viewBox="0 0 24 14"
          fill="none"
        >
          <path
            d="M1.5 12C7.5 1.5 16 1.5 22.5 10.5C18 7.5 10 7.5 1.5 12Z"
            fill="currentColor"
          />
        </svg>
      </div>
      <span className="font-mono text-[9px] uppercase tracking-[0.32em] opacity-80 mt-1">
        VENTURES™
      </span>
    </div>
  );
}

export function CivilizationLogo({ className = 'text-white' }) {
  return (
    <div className={`flex items-center justify-center gap-3 select-none ${className}`}>
      {/* 3D Isometric Hexagon Prism Glyph */}
      <svg className="w-7 h-7 shrink-0 text-current" viewBox="0 0 32 32" fill="none">
        <path
          d="M16 2.5L28.5 9.7V24.3L16 31.5L3.5 24.3V9.7L16 2.5Z"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        <path
          d="M16 2.5V17M28.5 9.7L16 17M3.5 9.7L16 17"
          stroke="currentColor"
          strokeWidth="2.2"
        />
      </svg>
      <div className="flex flex-col text-left leading-tight">
        <span className="font-heading font-bold text-[11px] sm:text-xs tracking-wider">
          CIVILIZATION
        </span>
        <span className="font-mono text-[9px] tracking-widest opacity-80">
          VENTURES
        </span>
      </div>
    </div>
  );
}

export function RootLogo({ className = 'text-white' }) {
  return (
    <div className={`flex items-center justify-center gap-2.5 select-none ${className}`}>
      {/* Circular Tree / Synaptic Root Emblem Seal */}
      <svg className="w-8 h-8 shrink-0 text-current" viewBox="0 0 36 36" fill="none">
        <circle cx="18" cy="18" r="16.5" stroke="currentColor" strokeWidth="1.4" />
        <path
          d="M18 29V17M18 17L12.5 10M18 17L23.5 10M18 21L11.5 16M18 21L24.5 16M12.5 10L9 7.5M12.5 10L15.5 7M23.5 10L20.5 7M23.5 10L27 7.5M18 29L13.5 33M18 29L22.5 33M18 25L11 30M18 25L25 30"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </svg>
      <span className="font-mono font-medium text-xs sm:text-[13px] tracking-wider">
        ROOT/VENTURES
      </span>
    </div>
  );
}

export function OpenAILogo({ className = 'text-white' }) {
  return (
    <div className={`flex items-center justify-center gap-2.5 select-none ${className}`}>
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22.28 10.4a6.03 6.03 0 0 0-.5-4.83 6.07 6.07 0 0 0-5.83-3.15 6.03 6.03 0 0 0-4.48-2 6.07 6.07 0 0 0-5.78 4.2 6.03 6.03 0 0 0-3.99 2.9 6.07 6.07 0 0 0 .74 6.57 6.03 6.03 0 0 0 .5 4.83 6.07 6.07 0 0 0 5.83 3.15 6.03 6.03 0 0 0 4.48 2 6.07 6.07 0 0 0 5.78-4.2 6.03 6.03 0 0 0 3.99-2.9 6.07 6.07 0 0 0-.74-6.57zM12 20.15a4.2 4.2 0 0 1-2.48-.8l1.37-1.37a2.26 2.26 0 0 0 3.2-3.2l-1.37-1.37 2.92-1.69a4.2 4.2 0 0 1-3.64 8.43zm-6.28-3.63a4.2 4.2 0 0 1-.8-2.48l1.94-.04a2.26 2.26 0 0 0 3.2-3.2l-.04-1.94 3.37.07a4.2 4.2 0 0 1-7.67 7.59zm-1.84-7.9a4.2 4.2 0 0 1 1.68-1.98l1.24 1.49a2.26 2.26 0 0 0 3.2 3.2l-1.24 1.49-1.68-2.92a4.2 4.2 0 0 1-3.2-1.28zm8.12-6.77a4.2 4.2 0 0 1 2.48.8l-1.37 1.37a2.26 2.26 0 0 0-3.2 3.2l1.37 1.37-2.92 1.69a4.2 4.2 0 0 1 3.64-8.43zm6.28 3.63a4.2 4.2 0 0 1 .8 2.48l-1.94.04a2.26 2.26 0 0 0-3.2 3.2l.04 1.94-3.37-.07a4.2 4.2 0 0 1 7.67-7.59zm1.84 7.9a4.2 4.2 0 0 1-1.68 1.98l-1.24-1.49a2.26 2.26 0 0 0-3.2-3.2l1.24-1.49 1.68 2.92a4.2 4.2 0 0 1 3.2 1.28z" />
      </svg>
      <span className="font-heading font-medium text-sm sm:text-base tracking-tight">
        OpenAI
      </span>
    </div>
  );
}

export function AnthropicLogo({ className = 'text-white' }) {
  return (
    <div className={`flex items-center justify-center gap-2.5 select-none ${className}`}>
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none">
        <path
          d="M13.8 4L21 20H16.5L12 10.2L7.5 20H3L10.2 4H13.8Z"
          fill="currentColor"
        />
      </svg>
      <span className="font-heading font-semibold text-xs sm:text-sm tracking-wider">
        ANTHROPIC
      </span>
    </div>
  );
}

export function AppleLogo({ className = 'text-white' }) {
  return (
    <div className={`flex items-center justify-center gap-2.5 select-none ${className}`}>
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M7 12C7 9 17 9 17 12C17 15 7 15 7 12Z"
          stroke="#C4B5FD"
          strokeWidth="1.6"
        />
      </svg>
      <span className="font-heading font-medium text-xs sm:text-sm tracking-tight">
        Apple Intelligence
      </span>
    </div>
  );
}

export function LinuxLogo({ className = 'text-white' }) {
  return (
    <div className={`flex items-center justify-center gap-2.5 select-none ${className}`}>
      <div className="w-6 h-6 rounded-md bg-white/10 border border-white/20 flex items-center justify-center font-mono text-xs font-bold text-brand-tint">
        &gt;_
      </div>
      <span className="font-mono text-xs sm:text-sm tracking-wider">
        LINUX KERNEL
      </span>
    </div>
  );
}

export function DeepMindLogo({ className = 'text-white' }) {
  return (
    <div className={`flex items-center justify-center gap-2 select-none ${className}`}>
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="7" height="7" rx="2" fill="currentColor" />
        <rect x="14" y="3" width="7" height="7" rx="2" fill="#C4B5FD" />
        <rect x="3" y="14" width="7" height="7" rx="2" fill="#C4B5FD" />
        <rect x="14" y="14" width="7" height="7" rx="2" fill="currentColor" />
      </svg>
      <span className="font-heading font-medium text-xs sm:text-sm tracking-tight">
        Google DeepMind
      </span>
    </div>
  );
}

export function HuggingFaceLogo({ className = 'text-white' }) {
  return (
    <div className={`flex items-center justify-center gap-2 select-none ${className}`}>
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="9" cy="10" r="1.5" fill="currentColor" />
        <circle cx="15" cy="10" r="1.5" fill="currentColor" />
        <path d="M8 15C9.5 17 14.5 17 16 15" stroke="#C4B5FD" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <span className="font-heading font-medium text-xs sm:text-sm tracking-tight">
        Hugging Face
      </span>
    </div>
  );
}

export function MITLogo({ className = 'text-white' }) {
  return (
    <div className={`flex items-center justify-center gap-2 select-none ${className}`}>
      <div className="flex items-center gap-1 font-mono font-bold text-xs sm:text-sm tracking-wider">
        <span className="text-brand-tint">MIT</span>
        <span className="text-white/80">CSAIL</span>
      </div>
    </div>
  );
}

export function MissionLogo({ className = 'text-white' }) {
  return (
    <div className={`flex flex-col items-center justify-center select-none ${className}`}>
      <span className="font-heading font-bold text-lg sm:text-xl tracking-tight lowercase">
        mission
      </span>
      <span className="font-mono text-[8px] sm:text-[9px] uppercase tracking-[0.25em] opacity-80 mt-0.5">
        BIOCAPITAL
      </span>
    </div>
  );
}

export function LifespanLogo({ className = 'text-white' }) {
  return (
    <div className={`flex items-center justify-center gap-2 select-none ${className}`}>
      <svg className="w-5 h-5 shrink-0 text-current" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
        <path d="M7 7L17 17M17 7L7 17" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="3" fill="currentColor" />
      </svg>
      <div className="flex flex-col text-left leading-tight">
        <span className="font-heading font-semibold text-[10px] sm:text-[11px] tracking-wider uppercase">
          LIFESPAN VISION
        </span>
        <span className="font-mono text-[8px] uppercase tracking-[0.2em] opacity-75">
          VENTURES
        </span>
      </div>
    </div>
  );
}

export function PolymathLogo({ className = 'text-white' }) {
  return (
    <div className={`flex items-center justify-center gap-2.5 select-none ${className}`}>
      <div className="w-6 h-6 bg-white text-[#1C2627] font-heading font-black text-xs flex items-center justify-center rounded-[3px]">
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M4 4h16v4l-8 8h8v4H4v-4l8-8H4V4z" />
        </svg>
      </div>
      <div className="flex flex-col text-left leading-none">
        <span className="font-heading font-bold text-xs sm:text-[13px] tracking-tight">
          Polymath
        </span>
        <span className="font-body text-[8px] sm:text-[9px] text-white/70 mt-0.5 tracking-wider">
          Capital Partners
        </span>
      </div>
    </div>
  );
}

export function OverlapLogo({ className = 'text-white' }) {
  return (
    <div className={`flex items-center justify-center gap-2 select-none ${className}`}>
      <svg className="w-6 h-4 shrink-0 text-current" viewBox="0 0 32 20" fill="none">
        <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="22" cy="10" r="7" stroke="currentColor" strokeWidth="2.2" />
      </svg>
      <div className="flex flex-col text-left leading-tight">
        <span className="font-heading font-bold text-xs sm:text-[13px] tracking-wider">
          OVERLAP
        </span>
        <span className="font-mono text-[8px] tracking-[0.25em] opacity-80">
          HOLDINGS
        </span>
      </div>
    </div>
  );
}

export function ReinforcedLogo({ className = 'text-white' }) {
  return (
    <div className={`flex flex-col items-center justify-center select-none ${className}`}>
      <div className="flex items-center justify-center text-lg font-heading font-black tracking-tighter leading-none mb-0.5">
        <span className="text-white">R</span>
        <span className="text-white -ml-0.5">V</span>
      </div>
      <span className="font-heading font-semibold text-[10px] tracking-wider lowercase">
        reinforced
      </span>
      <span className="font-mono text-[8px] tracking-[0.2em] uppercase opacity-75">
        ventures
      </span>
    </div>
  );
}

export function ConscienceLogo({ className = 'text-white' }) {
  return (
    <div className={`flex flex-col items-center justify-center gap-1 select-none ${className}`}>
      <div className="flex items-end gap-1 h-5">
        <span className="w-0.5 h-3 bg-white" />
        <span className="w-0.5 h-4.5 bg-white" />
        <span className="w-0.5 h-5 bg-white" />
        <span className="w-0.5 h-5 bg-white" />
        <span className="w-0.5 h-4.5 bg-white" />
        <span className="w-0.5 h-3 bg-white" />
      </div>
      <span className="font-heading font-semibold text-[10px] sm:text-[11px] tracking-[0.2em] uppercase">
        CONSCIENCE
      </span>
    </div>
  );
}

export function PyTorchLogo({ className = 'text-white' }) {
  return (
    <div className={`flex items-center justify-center gap-2 select-none ${className}`}>
      {/* PyTorch Flame Emblem */}
      <svg className="w-5 h-5 shrink-0 text-[#EE4C2C]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.5 2C12.5 2 7 6 7 11.5C7 14.5 9.5 17 12.5 17C15.5 17 18 14.5 18 11.5C18 6 12.5 2 12.5 2ZM15.5 11.5C15.5 13.2 14.2 14.5 12.5 14.5C10.8 14.5 9.5 13.2 9.5 11.5C9.5 9.2 11.5 6.4 12.5 5.2C13.5 6.4 15.5 9.2 15.5 11.5ZM16.5 4.5C16.5 5.3 15.8 6 15 6C14.2 6 13.5 5.3 13.5 4.5C13.5 3.7 14.2 3 15 3C15.8 3 16.5 3.7 16.5 4.5Z" />
      </svg>
      <span className="font-heading font-medium text-xs sm:text-sm tracking-tight text-white">
        PyTorch
      </span>
    </div>
  );
}

export function OllamaLogo({ className = 'text-white' }) {
  return (
    <div className={`flex items-center justify-center gap-2 select-none ${className}`}>
      <div className="w-5 h-5 rounded-md bg-white/10 border border-white/20 flex items-center justify-center text-[10px] font-mono font-bold text-brand-tint">
        ⚡
      </div>
      <span className="font-heading font-semibold text-xs sm:text-sm tracking-wide text-white">
        Ollama
      </span>
    </div>
  );
}

export function PartnerLogo({ partnerId, className }) {
  switch (partnerId) {
    case 'integratedbio':
    case 'integrated-bio':
      return <IntegratedBioLogo className={className} />;
    case 'sutter-hill':
      return <SutterHillLogo className={className} />;
    case 'illumina':
      return <IlluminaLogo className={className} />;
    case 'civilization':
      return <CivilizationLogo className={className} />;
    case 'root':
      return <RootLogo className={className} />;
    case 'mission':
      return <MissionLogo className={className} />;
    case 'lifespan':
      return <LifespanLogo className={className} />;
    case 'polymath':
      return <PolymathLogo className={className} />;
    case 'overlap':
      return <OverlapLogo className={className} />;
    case 'reinforced':
      return <ReinforcedLogo className={className} />;
    case 'conscience':
      return <ConscienceLogo className={className} />;
    case 'openai':
      return <OpenAILogo className={className} />;
    case 'anthropic':
      return <AnthropicLogo className={className} />;
    case 'apple':
      return <AppleLogo className={className} />;
    case 'deepmind':
      return <DeepMindLogo className={className} />;
    case 'linux':
      return <LinuxLogo className={className} />;
    case 'huggingface':
      return <HuggingFaceLogo className={className} />;
    case 'mit':
      return <MITLogo className={className} />;
    case 'pytorch':
      return <PyTorchLogo className={className} />;
    case 'ollama':
      return <OllamaLogo className={className} />;
    default:
      return null;
  }
}

// =========================================================================
// 2. INTERACTIVE ANIMATED TECH BENCHMARK VISUALS (FOR THE FEATURED CARD)
// =========================================================================

// Sutter Hill: 3x4 capsule grid with exact clean layout (Matching Reference Screenshot)
export function SutterHillVisual() {
  return (
    <div className="w-full h-full flex items-center justify-center p-4">
      <div className="grid grid-cols-4 gap-2.5 w-full max-w-[210px]">
        {/* Row 1: 4 white capsules */}
        <div className="h-4 rounded-[4px] bg-white shadow-xs" />
        <div className="h-4 rounded-[4px] bg-white shadow-xs" />
        <div className="h-4 rounded-[4px] bg-white shadow-xs" />
        <div className="h-4 rounded-[4px] bg-white shadow-xs" />

        {/* Row 2: 3 white capsules + 1 shaded capsule */}
        <div className="h-4 rounded-[4px] bg-white shadow-xs" />
        <div className="h-4 rounded-[4px] bg-white shadow-xs" />
        <div className="h-4 rounded-[4px] bg-white shadow-xs" />
        <div className="h-4 rounded-[4px] bg-white/60 shadow-xs" />

        {/* Row 3: 2 white capsules + 1 double-width capsule */}
        <div className="h-4 rounded-[4px] bg-white shadow-xs" />
        <div className="h-4 rounded-[4px] bg-white shadow-xs" />
        <div className="col-span-2 h-4 rounded-[4px] bg-white shadow-xs" />
      </div>
    </div>
  );
}

// Illumina: Animated Genomic Sine Waves and Frequency Bars
export function IlluminaVisual() {
  return (
    <div className="w-full h-full flex flex-col justify-between items-center py-2">
      <div className="w-full flex items-center justify-between px-1">
        <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">
          BIOMODEL RUNTIME
        </span>
        <span className="text-[10px] font-mono text-brand-tint">99.98% FIDELITY</span>
      </div>

      <div className="w-full flex items-center justify-center gap-1.5 h-16">
        {[40, 65, 85, 55, 95, 75, 45, 90, 60, 80, 50, 70].map((h, i) => (
          <motion.div
            key={i}
            animate={{ height: [`${h * 0.4}%`, `${h}%`, `${h * 0.4}%`] }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              delay: i * 0.1,
              ease: 'easeInOut',
            }}
            className={`w-2 rounded-full ${
              i % 4 === 0 ? 'bg-brand-tint' : 'bg-white/70'
            }`}
          />
        ))}
      </div>

      <span className="text-[10px] font-mono tracking-widest uppercase text-white/45">
        GENOMIC SEQUENCE PARSER
      </span>
    </div>
  );
}

// Civilization: Rotating 3D Isometric Wireframe Cube Lattice
export function CivilizationVisual() {
  return (
    <div className="w-full h-full flex flex-col justify-between items-center py-2">
      <div className="w-full flex items-center justify-between px-1">
        <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">
          TOPOLOGY LATTICE
        </span>
        <span className="text-[10px] font-mono text-brand-tint">SEED LAYER</span>
      </div>

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        className="w-16 h-16 relative flex items-center justify-center"
      >
        <svg className="w-16 h-16 text-white/80" viewBox="0 0 32 32" fill="none">
          <path
            d="M16 2.5L28.5 9.7V24.3L16 31.5L3.5 24.3V9.7L16 2.5Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M16 2.5V17M28.5 9.7L16 17M3.5 9.7L16 17"
            stroke="#C4B5FD"
            strokeWidth="1.8"
          />
        </svg>
      </motion.div>

      <span className="text-[10px] font-mono tracking-widest uppercase text-white/45">
        ISOMETRIC GRAPH COMPILER
      </span>
    </div>
  );
}

// Root Ventures: Branching Neural Tree with Synaptic Pulses
export function RootVisual() {
  return (
    <div className="w-full h-full flex flex-col justify-between items-center py-2">
      <div className="w-full flex items-center justify-between px-1">
        <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">
          COMPILER TRUNK
        </span>
        <span className="text-[10px] font-mono text-brand-tint">ZERO OVERHEAD</span>
      </div>

      <div className="w-full max-w-[180px] h-16 flex items-center justify-center relative">
        <svg className="w-full h-full text-white/70" viewBox="0 0 100 40" fill="none">
          <path
            d="M10 20H40M40 20L65 8M40 20L65 32M65 8H90M65 32H90"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="10" cy="20" r="3" fill="#C4B5FD" />
          <circle cx="40" cy="20" r="3" fill="#FFFFFF" />
          <circle cx="65" cy="8" r="3" fill="#C4B5FD" />
          <circle cx="65" cy="32" r="3" fill="#FFFFFF" />
          <circle cx="90" cy="8" r="3" fill="#FFFFFF" />
          <circle cx="90" cy="32" r="3" fill="#C4B5FD" />
        </svg>
      </div>

      <span className="text-[10px] font-mono tracking-widest uppercase text-white/45">
        DISTRIBUTED KERNEL IPC
      </span>
    </div>
  );
}

// OpenAI: Token Lattice & Streaming Heatmap
export function OpenAIVisual() {
  return (
    <div className="w-full h-full flex flex-col justify-between items-center py-2">
      <div className="w-full flex items-center justify-between px-1">
        <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">
          ATTENTION MATRIX
        </span>
        <span className="text-[10px] font-mono text-brand-tint">128K TOKENS/S</span>
      </div>

      <div className="grid grid-cols-6 gap-1 w-full max-w-[200px]">
        {[...Array(18)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              opacity: [0.3, 0.9, 0.3],
              backgroundColor: i % 5 === 0 ? '#C4B5FD' : '#FFFFFF',
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              delay: (i * 0.08) % 1.2,
              ease: 'easeInOut',
            }}
            className="h-3 rounded-[2px]"
          />
        ))}
      </div>

      <span className="text-[10px] font-mono tracking-widest uppercase text-white/45">
        SUB-WORD TENSOR STREAM
      </span>
    </div>
  );
}

// Anthropic: Tree of Thoughts Constitutional Safety Tree
export function AnthropicVisual() {
  return (
    <div className="w-full h-full flex flex-col justify-between items-center py-2">
      <div className="w-full flex items-center justify-between px-1">
        <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">
          CONSTITUTIONAL TREE
        </span>
        <span className="text-[10px] font-mono text-brand-tint">100% VERIFIED</span>
      </div>

      <div className="flex items-center justify-center gap-3 w-full">
        {['INPUT', 'AUDIT', 'GUARD', 'PASS'].map((step, idx) => (
          <div key={step} className="flex items-center gap-2">
            <div className="flex flex-col items-center">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-tint" />
              <span className="font-mono text-[8px] text-white/70 mt-1">{step}</span>
            </div>
            {idx < 3 && <div className="w-3 h-0.5 bg-white/30 -mt-3" />}
          </div>
        ))}
      </div>

      <span className="text-[10px] font-mono tracking-widest uppercase text-white/45">
        STATEFUL GRAPH VALIDATOR
      </span>
    </div>
  );
}

// Apple Intelligence: 16-Core Neural Engine Matrix
export function AppleVisual() {
  return (
    <div className="w-full h-full flex flex-col justify-between items-center py-2">
      <div className="w-full flex items-center justify-between px-1">
        <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">
          16-CORE NEURAL ENGINE
        </span>
        <span className="text-[10px] font-mono text-brand-tint">0.00ms LEAK</span>
      </div>

      <div className="grid grid-cols-4 gap-2 w-full max-w-[160px]">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              borderColor: ['rgba(255,255,255,0.2)', '#C4B5FD', 'rgba(255,255,255,0.2)'],
            }}
            transition={{
              duration: 2.0,
              repeat: Infinity,
              delay: i * 0.15,
            }}
            className="h-6 rounded-md border border-white/20 bg-white/5 flex items-center justify-center font-mono text-[9px] text-white"
          >
            N{i + 1}
          </motion.div>
        ))}
      </div>

      <span className="text-[10px] font-mono tracking-widest uppercase text-white/45">
        SILICON ENCLAVE SANDBOX
      </span>
    </div>
  );
}

// Linux Kernel: Sub-millisecond IPC Latency Monitor
export function LinuxVisual() {
  return (
    <div className="w-full h-full flex flex-col justify-between items-center py-2">
      <div className="w-full flex items-center justify-between px-1">
        <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">
          eBPF TELEMETRY
        </span>
        <span className="text-[10px] font-mono text-brand-tint">0.08ms IPC</span>
      </div>

      <div className="w-full max-w-[200px] h-12 flex items-end gap-1 px-2 border-b border-white/20">
        {[20, 35, 18, 55, 24, 78, 30, 22, 65, 28, 19, 42, 33, 85].map((val, i) => (
          <motion.div
            key={i}
            animate={{ height: [`${val * 0.5}%`, `${val}%`, `${val * 0.5}%`] }}
            transition={{
              duration: 1.4,
              repeat: Infinity,
              delay: i * 0.07,
            }}
            className={`flex-1 rounded-t-[1px] ${
              i === 13 ? 'bg-brand-tint' : 'bg-white/60'
            }`}
          />
        ))}
      </div>

      <span className="text-[10px] font-mono tracking-widest uppercase text-white/45">
        CGROUP V2 MEMORY QUOTA
      </span>
    </div>
  );
}

// DeepMind: Neural Attention Synthesis & Latent Vector Matrix
export function DeepMindVisual() {
  return (
    <div className="w-full h-full flex flex-col justify-between items-center py-2">
      <div className="w-full flex items-center justify-between px-1">
        <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">
          REASONING SYNTHESIS
        </span>
        <span className="text-[10px] font-mono text-brand-tint">AUTONOMOUS</span>
      </div>

      <div className="grid grid-cols-5 gap-1.5 w-full max-w-[180px]">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              opacity: [0.3, 0.9, 0.3],
              backgroundColor: i % 3 === 0 ? ['#C4B5FD', '#FFFFFF', '#C4B5FD'] : ['rgba(255,255,255,0.2)', 'rgba(255,255,255,0.7)', 'rgba(255,255,255,0.2)'],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              delay: (i % 5) * 0.12,
            }}
            className="h-3 rounded-[2px]"
          />
        ))}
      </div>

      <span className="text-[10px] font-mono tracking-widest uppercase text-white/45">
        MULTI-MODAL LATENT EMBEDDING
      </span>
    </div>
  );
}

// Hugging Face: Quantized Weight Cache
export function HuggingFaceVisual() {
  return (
    <div className="w-full h-full flex flex-col justify-between items-center py-2">
      <div className="w-full flex items-center justify-between px-1">
        <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">
          EDGE QUANTIZATION
        </span>
        <span className="text-[10px] font-mono text-brand-tint">4-BIT AWQ</span>
      </div>

      <div className="flex items-center justify-center gap-2 w-full">
        {['Q4_K_M', 'FP16', 'KV_CACHE'].map((tag, idx) => (
          <div key={tag} className="px-2 py-1 rounded bg-white/10 border border-white/15 text-[9px] font-mono text-white flex items-center gap-1.5">
            <span className={`w-1.5 h-1.5 rounded-full ${idx === 0 ? 'bg-brand-tint' : 'bg-white/50'}`} />
            <span>{tag}</span>
          </div>
        ))}
      </div>

      <span className="text-[10px] font-mono tracking-widest uppercase text-white/45">
        WEIGHT PIPELINE DISTILLATION
      </span>
    </div>
  );
}

// MIT CSAIL: Formal AST Graph & Provable Logic
export function MITVisual() {
  return (
    <div className="w-full h-full flex flex-col justify-between items-center py-2">
      <div className="w-full flex items-center justify-between px-1">
        <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">
          FORMAL VERIFICATION
        </span>
        <span className="text-[10px] font-mono text-brand-tint">PROVEN 100%</span>
      </div>

      <div className="flex items-center justify-center gap-3 w-full">
        {['SPEC', 'SMT_SOLVE', 'COQ_PROOF'].map((step, idx) => (
          <div key={step} className="flex items-center gap-2">
            <div className="flex flex-col items-center">
              <span className={`w-2 h-2 rounded-[2px] ${idx === 2 ? 'bg-brand-tint' : 'bg-white'}`} />
              <span className="font-mono text-[8px] text-white/70 mt-1">{step}</span>
            </div>
            {idx < 2 && <div className="w-2.5 h-0.5 bg-white/30 -mt-3" />}
          </div>
        ))}
      </div>

      <span className="text-[10px] font-mono tracking-widest uppercase text-white/45">
        DISTRIBUTED CONSENSUS AST
      </span>
    </div>
  );
}

// PyTorch: Dynamic Tensor Shape Engine & JIT Compiler
export function PyTorchVisual() {
  return (
    <div className="w-full h-full flex flex-col justify-between items-center py-2">
      <div className="w-full flex items-center justify-between px-1">
        <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">
          AUTOGRAD TENSOR
        </span>
        <span className="text-[10px] font-mono text-brand-tint">CUDA JIT</span>
      </div>

      <div className="flex items-center justify-center gap-2 w-full">
        {['[B, 4096]', 'MATMUL', 'FUSED_KERNEL'].map((tag, idx) => (
          <div key={tag} className="px-2 py-1 rounded bg-white/10 border border-white/15 text-[9px] font-mono text-white flex items-center gap-1.5">
            <span className={`w-1.5 h-1.5 rounded-full ${idx === 1 ? 'bg-[#EE4C2C]' : 'bg-brand-tint'}`} />
            <span>{tag}</span>
          </div>
        ))}
      </div>

      <span className="text-[10px] font-mono tracking-widest uppercase text-white/45">
        TORCH COMPILE PIPELINE
      </span>
    </div>
  );
}

// Ollama: On-Device Model Runtime & Streaming Tokens
export function OllamaVisual() {
  return (
    <div className="w-full h-full flex flex-col justify-between items-center py-2">
      <div className="w-full flex items-center justify-between px-1">
        <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">
          LOCAL INFERENCE
        </span>
        <span className="text-[10px] font-mono text-brand-tint">14.2 TOK/S</span>
      </div>

      <div className="flex items-center justify-center gap-2 w-full">
        {['LLAMA-3.3', 'Q4_K_M', 'METAL / CUDA'].map((tag, idx) => (
          <div key={tag} className="px-2 py-1 rounded bg-white/10 border border-white/15 text-[9px] font-mono text-white flex items-center gap-1.5">
            <span className={`w-1.5 h-1.5 rounded-full ${idx === 0 ? 'bg-brand-tint' : 'bg-white/60'}`} />
            <span>{tag}</span>
          </div>
        ))}
      </div>

      <span className="text-[10px] font-mono tracking-widest uppercase text-white/45">
        ZERO-CLOUD LOCAL RUNTIME
      </span>
    </div>
  );
}

export function PartnerVisual({ partnerId }) {
  switch (partnerId) {
    case 'integratedbio':
    case 'integrated-bio':
      return <SutterHillVisual />;
    case 'sutter-hill':
      return <SutterHillVisual />;
    case 'illumina':
      return <IlluminaVisual />;
    case 'civilization':
      return <CivilizationVisual />;
    case 'root':
      return <RootVisual />;
    case 'openai':
      return <OpenAIVisual />;
    case 'anthropic':
      return <AnthropicVisual />;
    case 'apple':
      return <AppleVisual />;
    case 'deepmind':
      return <DeepMindVisual />;
    case 'linux':
      return <LinuxVisual />;
    case 'huggingface':
      return <HuggingFaceVisual />;
    case 'mit':
      return <MITVisual />;
    case 'pytorch':
      return <PyTorchVisual />;
    case 'ollama':
      return <OllamaVisual />;
    default:
      return <SutterHillVisual />;
  }
}

