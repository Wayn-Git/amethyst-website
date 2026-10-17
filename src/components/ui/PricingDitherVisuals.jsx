import React from 'react';
import { motion } from 'motion/react';

// =========================================================================
// PRYZM PROCEDURAL FILM GRAIN OVERLAY
// Sourced from Pryzm visual studio style: grain texture with soft-light blending
// =========================================================================
export function PryzmGrainOverlay({ opacity = 0.07, className = '' }) {
  const grainId = React.useId().replace(/:/g, '');

  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 size-full mix-blend-soft-light select-none z-30 ${className}`}
      style={{ opacity }}
    >
      <filter id={grainId} x="0" y="0" width="100%" height="100%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.75"
          numOctaves="4"
          stitchTiles="stitch"
        />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#${grainId})`} />
    </svg>
  );
}

// =========================================================================
// PROCEDURAL PIXEL/DITHER PATTERN GENERATOR
// Renders authentic Bayer/diffusion dithered architectural illustrations
// =========================================================================

/** Hobby Tier: Monochrome Silver/Slate Solo Developer Dither Art */
export function DitherHobbyVisual({ className = '' }) {
  return (
    <div
      className={`relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-[#0D121F] border border-white/[0.08] flex items-center justify-center select-none ${className}`}
    >
      {/* Background Matrix & Subtle Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#161C2C] via-[#0E1422] to-[#0A0E18]" />
      
      {/* Dither Pixel Grid Overlay */}
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'radial-gradient(circle, #94A3B8 0.75px, transparent 0.75px), radial-gradient(circle, #64748B 0.75px, transparent 0.75px)',
          backgroundSize: '6px 6px, 12px 12px',
          backgroundPosition: '0 0, 3px 3px',
        }}
      />

      {/* Stylized Vector Dither Illustration: Hacker at Laptop */}
      <svg
        viewBox="0 0 320 200"
        className="w-full h-full object-cover relative z-10 opacity-90"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="hobby-dither-1" width="4" height="4" patternUnits="userSpaceOnUse">
            <rect x="0" y="0" width="1" height="1" fill="#94A3B8" fillOpacity="0.4" />
            <rect x="2" y="2" width="1" height="1" fill="#CBD5E1" fillOpacity="0.7" />
          </pattern>
          <pattern id="hobby-dither-dense" width="3" height="3" patternUnits="userSpaceOnUse">
            <rect x="0" y="0" width="1" height="1" fill="#E2E8F0" fillOpacity="0.8" />
            <rect x="1" y="2" width="1" height="1" fill="#94A3B8" fillOpacity="0.5" />
          </pattern>
          <linearGradient id="hobby-beam" x1="0" y1="0" x2="0" y2="200" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#94A3B8" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#0E1422" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Ambient Screen Light Cone */}
        <polygon points="120,70 200,70 260,190 60,190" fill="url(#hobby-beam)" opacity="0.3" />

        {/* Background Terminal Wireframe Panels */}
        <rect x="20" y="24" width="110" height="70" rx="6" fill="#141B2D" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
        <rect x="28" y="34" width="40" height="4" rx="2" fill="#64748B" fillOpacity="0.5" />
        <rect x="28" y="44" width="70" height="3" rx="1.5" fill="#475569" fillOpacity="0.6" />
        <rect x="28" y="52" width="55" height="3" rx="1.5" fill="#475569" fillOpacity="0.4" />
        <rect x="28" y="60" width="85" height="3" rx="1.5" fill="#475569" fillOpacity="0.5" />

        {/* Headphone & Head Silhouette in Dither Pattern */}
        <circle cx="160" cy="82" r="32" fill="url(#hobby-dither-1)" />
        <path d="M136 78 C136 60, 184 60, 184 78" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
        <rect x="130" y="74" width="10" height="22" rx="4" fill="#94A3B8" />
        <rect x="180" y="74" width="10" height="22" rx="4" fill="#94A3B8" />

        {/* Hoodie / Torso Silhouette */}
        <path d="M120 190 L134 114 C138 102 182 102 186 114 L200 190 Z" fill="url(#hobby-dither-dense)" />

        {/* Laptop Screen & Glow */}
        <polygon points="105,170 215,170 225,130 95,130" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.2" />
        <polygon points="110,166 210,166 218,135 102,135" fill="#38BDF8" fillOpacity="0.12" />
        
        {/* Animated Typing Cursor in Screen */}
        <rect x="155" y="148" width="8" height="2" fill="#E2E8F0" />
        
        {/* Base Keyboard */}
        <polygon points="80,192 240,192 215,170 105,170" fill="#0F172A" stroke="#475569" strokeWidth="1" />
        <line x1="120" y1="181" x2="200" y2="181" stroke="#64748B" strokeWidth="1" strokeDasharray="4 2" />
      </svg>

      {/* Micro Status Label */}
      <div className="absolute bottom-2.5 right-3 px-2 py-0.5 rounded-[4px] bg-white/[0.06] border border-white/[0.08] text-[9.5px] font-mono tracking-wider text-slate-300 uppercase">
        DEV://LOCAL_RUNNER
      </div>
    </div>
  );
}

/** Developers Tier: Electric Cyan Collaborative Hacker Setup Dither Art */
export function DitherDeveloperVisual({ className = '' }) {
  return (
    <div
      className={`relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-[#04111D] border border-sky-400/30 flex items-center justify-center select-none shadow-[inset_0_0_24px_rgba(56,189,248,0.12)] ${className}`}
    >
      {/* Cyan Ambient Glow from bottom */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(56,189,248,0.22),transparent_70%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#07192A] via-[#04121E] to-[#020A12]" />

      {/* High-density Cyan Dither Matrix */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(circle, #38BDF8 0.75px, transparent 0.75px), radial-gradient(circle, #0284C7 0.75px, transparent 0.75px)',
          backgroundSize: '6px 6px, 12px 12px',
          backgroundPosition: '0 0, 3px 3px',
        }}
      />

      <svg
        viewBox="0 0 320 200"
        className="w-full h-full object-cover relative z-10"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="cyan-dither-1" width="4" height="4" patternUnits="userSpaceOnUse">
            <rect x="0" y="0" width="1" height="1" fill="#38BDF8" fillOpacity="0.5" />
            <rect x="2" y="2" width="1" height="1" fill="#7DD3FC" fillOpacity="0.9" />
          </pattern>
          <pattern id="cyan-dither-dense" width="3" height="3" patternUnits="userSpaceOnUse">
            <rect x="0" y="0" width="1" height="1" fill="#E0F2FE" fillOpacity="0.95" />
            <rect x="1" y="2" width="1" height="1" fill="#0284C7" fillOpacity="0.6" />
          </pattern>
        </defs>

        {/* Dual Monitor Setup Behind Coders */}
        {/* Left Monitor */}
        <rect x="24" y="28" width="118" height="78" rx="6" fill="#082338" stroke="#38BDF8" strokeWidth="1.2" strokeOpacity="0.5" />
        <rect x="32" y="38" width="50" height="4" rx="2" fill="#38BDF8" fillOpacity="0.8" />
        <rect x="32" y="48" width="85" height="3" rx="1.5" fill="#7DD3FC" fillOpacity="0.6" />
        <rect x="32" y="56" width="70" height="3" rx="1.5" fill="#7DD3FC" fillOpacity="0.5" />
        <rect x="32" y="64" width="95" height="3" rx="1.5" fill="#7DD3FC" fillOpacity="0.6" />
        <rect x="32" y="72" width="60" height="3" rx="1.5" fill="#7DD3FC" fillOpacity="0.4" />

        {/* Right Monitor */}
        <rect x="160" y="24" width="136" height="86" rx="6" fill="#061E32" stroke="#38BDF8" strokeWidth="1.2" strokeOpacity="0.4" />
        <circle cx="228" cy="58" r="20" stroke="#38BDF8" strokeWidth="1" strokeDasharray="2 3" opacity="0.6" />
        <path d="M214 58 L242 58 M228 44 L228 72" stroke="#38BDF8" strokeWidth="1" opacity="0.5" />

        {/* Engineer 1 (Left - With Headphones & Focused Pose) */}
        <circle cx="106" cy="88" r="26" fill="url(#cyan-dither-1)" />
        <path d="M86 86 C86 70, 126 70, 126 86" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="82" y="82" width="8" height="18" rx="3" fill="#38BDF8" />
        <rect x="122" y="82" width="8" height="18" rx="3" fill="#38BDF8" />
        <path d="M74 190 L88 122 C92 110, 128 110, 132 122 L148 190 Z" fill="url(#cyan-dither-dense)" />

        {/* Engineer 2 (Right - Collaborator Pointing at Display) */}
        <circle cx="196" cy="80" r="28" fill="url(#cyan-dither-1)" />
        <path d="M156 190 L172 116 C176 102, 218 102, 222 116 L238 190 Z" fill="url(#cyan-dither-dense)" />
        <path d="M190 125 L160 92 L146 95" stroke="#7DD3FC" strokeWidth="3" strokeLinecap="round" />

        {/* Workstation Console Strip */}
        <rect x="20" y="172" width="280" height="18" rx="4" fill="#030E18" stroke="#0C4A6E" strokeWidth="1" />
        <circle cx="40" cy="181" r="3" fill="#38BDF8" />
        <circle cx="52" cy="181" r="3" fill="#38BDF8" opacity="0.5" />
        <circle cx="64" cy="181" r="3" fill="#38BDF8" opacity="0.5" />
      </svg>

      {/* Micro Status Label */}
      <div className="absolute bottom-2.5 right-3 px-2 py-0.5 rounded-[4px] bg-sky-500/20 border border-sky-400/30 text-[9.5px] font-mono tracking-wider text-sky-300 uppercase">
        CLUSTER://AGENT_ACTIVE
      </div>
    </div>
  );
}

/** Startups Tier: Solar Yellow Collaborative Team Lab Dither Art */
export function DitherStartupVisual({ className = '' }) {
  return (
    <div
      className={`relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-[#161205] border border-yellow-500/30 flex items-center justify-center select-none shadow-[inset_0_0_24px_rgba(250,204,21,0.12)] ${className}`}
    >
      {/* Warm Yellow Radial Light Bloom */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(250,204,21,0.22),transparent_70%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#221B07] via-[#151105] to-[#0A0802]" />

      {/* Yellow Dither Matrix Grid */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(circle, #FACC15 0.75px, transparent 0.75px), radial-gradient(circle, #CA8A04 0.75px, transparent 0.75px)',
          backgroundSize: '6px 6px, 12px 12px',
          backgroundPosition: '0 0, 3px 3px',
        }}
      />

      <svg
        viewBox="0 0 320 200"
        className="w-full h-full object-cover relative z-10"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="yellow-dither-1" width="4" height="4" patternUnits="userSpaceOnUse">
            <rect x="0" y="0" width="1" height="1" fill="#FACC15" fillOpacity="0.5" />
            <rect x="2" y="2" width="1" height="1" fill="#FEF08A" fillOpacity="0.9" />
          </pattern>
          <pattern id="yellow-dither-dense" width="3" height="3" patternUnits="userSpaceOnUse">
            <rect x="0" y="0" width="1" height="1" fill="#FEF9C3" fillOpacity="0.95" />
            <rect x="1" y="2" width="1" height="1" fill="#A16207" fillOpacity="0.6" />
          </pattern>
        </defs>

        {/* Large Blueprint / Architecture Display Board in Background */}
        <rect x="20" y="20" width="280" height="92" rx="6" fill="#241C06" stroke="#EAB308" strokeWidth="1.2" strokeOpacity="0.45" />
        <rect x="30" y="28" width="60" height="4" rx="2" fill="#FACC15" fillOpacity="0.8" />
        
        {/* Schematic Circuit Lines */}
        <path d="M30 46 H110 L125 62 H190 L205 46 H280" stroke="#FDE047" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.6" />
        <circle cx="125" cy="62" r="3" fill="#FACC15" />
        <circle cx="190" cy="62" r="3" fill="#FACC15" />

        {/* 3 People Team: Lead Engineer, Architect, Designer */}
        {/* Person 1 (Left) */}
        <circle cx="84" cy="94" r="22" fill="url(#yellow-dither-1)" />
        <path d="M50 190 L68 128 C72 116, 96 116, 100 128 L118 190 Z" fill="url(#yellow-dither-dense)" />

        {/* Person 2 (Center - Architect with Blueprint in hands) */}
        <circle cx="158" cy="84" r="26" fill="url(#yellow-dither-1)" />
        <path d="M124 190 L140 120 C144 108, 172 108, 176 120 L194 190 Z" fill="url(#yellow-dither-dense)" />
        <rect x="142" y="132" width="36" height="24" rx="3" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1" />

        {/* Person 3 (Right - Engineer with Laptop) */}
        <circle cx="236" cy="92" r="24" fill="url(#yellow-dither-1)" />
        <path d="M202 190 L220 126 C224 114, 250 114, 254 126 L272 190 Z" fill="url(#yellow-dither-dense)" />

        {/* Lab Table Front Rail */}
        <rect x="20" y="174" width="280" height="16" rx="4" fill="#1C1605" stroke="#713F12" strokeWidth="1" />
      </svg>

      {/* Micro Status Label */}
      <div className="absolute bottom-2.5 right-3 px-2 py-0.5 rounded-[4px] bg-yellow-500/20 border border-yellow-400/30 text-[9.5px] font-mono tracking-wider text-yellow-300 uppercase">
        SCALE://ENTERPRISE_READY
      </div>
    </div>
  );
}
