import React, { useRef } from 'react';
import DotMatrixText from '../ui/DotMatrixText';
import BentoProofCard from './BentoProofCard';
import SimCoreShowcase from './SimCoreShowcase';

// Architectural Skyscraper / Window Grid Blueprint Background
function ArchitecturalBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none opacity-[0.45]">
      <svg
        className="w-full h-full"
        viewBox="0 0 1440 600"
        preserveAspectRatio="xMidYMin slice"
        fill="none"
        stroke="currentColor"
      >
        <g stroke="rgba(0, 0, 0, 0.05)" strokeWidth="1">
          {/* Vertical Structural Columns */}
          {Array.from({ length: 24 }).map((_, i) => (
            <line key={`v-${i}`} x1={i * 60 + 30} y1="0" x2={i * 60 + 30} y2="340" />
          ))}

          {/* Horizontal Floor Beams & Mullions */}
          {Array.from({ length: 8 }).map((_, i) => (
            <line
              key={`h-${i}`}
              x1="60"
              y1={i * 40 + 20}
              x2="1380"
              y2={i * 40 + 20}
              strokeDasharray={i % 2 === 0 ? 'none' : '4 4'}
            />
          ))}

          {/* Window mullion grid blocks */}
          {Array.from({ length: 18 }).map((_, c) =>
            Array.from({ length: 6 }).map((_, r) => (
              <rect
                key={`win-${c}-${r}`}
                x={c * 70 + 90}
                y={r * 40 + 30}
                width="40"
                height="22"
                stroke="rgba(0, 0, 0, 0.03)"
                strokeWidth="1"
              />
            ))
          )}
        </g>
      </svg>
    </div>
  );
}

// Exact PlayerZero Geometric 4-Lobe Cross Emblem with hollow square center
function GeometricCrossEmblem({ className = 'w-16 h-16' }) {
  return (
    <svg className={className} viewBox="0 0 80 80" fill="currentColor">
      {/* 4 Symmetrical Rounded Lobes joined around a square central aperture */}
      {/* Top lobe */}
      <rect x="27" y="2" width="26" height="28" rx="8" />
      {/* Bottom lobe */}
      <rect x="27" y="50" width="26" height="28" rx="8" />
      {/* Left lobe */}
      <rect x="2" y="27" width="28" height="26" rx="8" />
      {/* Right lobe */}
      <rect x="50" y="27" width="28" height="26" rx="8" />
      {/* Center solid core */}
      <rect x="25" y="25" width="30" height="30" rx="3" />
      {/* Cutout hollow square aperture */}
      <rect x="33" y="33" width="14" height="14" rx="2" fill="white" />
    </svg>
  );
}

function OrangeDotGridIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="white" aria-hidden="true">
      <circle cx="3.5" cy="3.5" r="1.4" />
      <circle cx="8" cy="3.5" r="1.4" />
      <circle cx="12.5" cy="3.5" r="1.4" />
      <circle cx="3.5" cy="8" r="1.4" />
      <circle cx="8" cy="8" r="1.4" />
      <circle cx="12.5" cy="8" r="1.4" />
      <circle cx="3.5" cy="12.5" r="1.4" />
      <circle cx="8" cy="12.5" r="1.4" />
      <circle cx="12.5" cy="12.5" r="1.4" />
    </svg>
  );
}

/**
 * SchematicAboutSection
 * Exact high-craft implementation of PlayerZero's architectural schematic,
 * fully responsive, spacious, and seamlessly integrated into the Amethyst canvas.
 */
export default function SchematicAboutSection() {
  const containerRef = useRef(null);

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-[#F5F6F4] text-neutral-900 pt-0 pb-20 sm:pb-28 overflow-hidden select-none -mt-44 sm:-mt-56 lg:-mt-64"
    >
      {/* Background Architectural Blueprint Elevation */}
      <ArchitecturalBackground />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* =================================================================
            1. THE MAIN SCHEMATIC DIAGRAM (Exact PlayerZero Architecture)
           ================================================================= */}
        <div className="relative w-full mt-2 sm:mt-4 mb-10 sm:mb-14">
          {/* TOP RAIL */}
          <div className="relative w-full flex items-center justify-between mb-8 sm:mb-12">
            {/* Full Horizontal Hairline */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-black/[0.12] z-0" />

            {/* Left Cluster: [ ● --- Customer --- ● ] */}
            <div className="relative z-10 flex items-center gap-3 sm:gap-6 pl-4 sm:pl-12 lg:pl-20 bg-[#F5F6F4] pr-4">
              <span className="w-2 h-2 rounded-full bg-neutral-900 flex-shrink-0" />
              <div className="px-4 py-1.5 rounded-full bg-white border border-black/10 shadow-xs flex items-center justify-center">
                <span className="font-body text-xs sm:text-[13px] font-medium text-neutral-800 tracking-tight">
                  Customer
                </span>
              </div>
              <span className="w-2 h-2 rounded-full bg-neutral-900 flex-shrink-0" />
            </div>

            {/* Right Cluster: [ Code --- ● ] */}
            <div className="relative z-10 flex items-center gap-3 sm:gap-6 pr-4 sm:pr-12 lg:pr-20 bg-[#F5F6F4] pl-4">
              <div className="px-4 py-1.5 rounded-full bg-white border border-black/10 shadow-xs flex items-center justify-center">
                <span className="font-body text-xs sm:text-[13px] font-medium text-neutral-800 tracking-tight">
                  Code
                </span>
              </div>
              <span className="w-2 h-2 rounded-full bg-neutral-900 flex-shrink-0" />
            </div>
          </div>

          {/* CENTER STAGE: FIX. LEARN. — [ CENTER EMBLEM ] — PREVENT. */}
          <div className="relative w-full min-h-[260px] sm:min-h-[320px] lg:min-h-[360px] flex items-center justify-between px-1 sm:px-4 lg:px-8 my-2 sm:my-4">
            {/* Background SVG S-Curve Spline Traces */}
            <div className="absolute inset-0 pointer-events-none z-0">
              <svg
                viewBox="0 0 1200 360"
                preserveAspectRatio="none"
                className="w-full h-full"
                aria-hidden="true"
              >
                <defs>
                  <filter id="pulseGlow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="2.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Base Continuous Circuit Lines */}
                <path
                  d="M 230 0 C 230 110, 470 120, 505 120"
                  fill="none"
                  stroke="#18202F"
                  strokeWidth="1.25"
                  strokeOpacity="0.25"
                />
                <path
                  d="M 970 0 C 970 110, 730 120, 695 120"
                  fill="none"
                  stroke="#18202F"
                  strokeWidth="1.25"
                  strokeOpacity="0.25"
                />
                <path
                  d="M 505 240 C 470 240, 230 250, 230 360"
                  fill="none"
                  stroke="#18202F"
                  strokeWidth="1.25"
                  strokeOpacity="0.25"
                />
                <path
                  d="M 695 240 C 730 240, 970 250, 970 360"
                  fill="none"
                  stroke="#18202F"
                  strokeWidth="1.25"
                  strokeOpacity="0.25"
                />

                {/* Animated Flowing Signal Pulses (GPU accelerated, never frozen) */}
                <circle r="3" fill="#873FFF" filter="url(#pulseGlow)">
                  <animateMotion
                    path="M 230 0 C 230 110, 470 120, 505 120"
                    dur="3.6s"
                    repeatCount="indefinite"
                  />
                </circle>
                <circle r="3" fill="#873FFF" filter="url(#pulseGlow)">
                  <animateMotion
                    path="M 970 0 C 970 110, 730 120, 695 120"
                    dur="4.2s"
                    repeatCount="indefinite"
                    begin="1s"
                  />
                </circle>
                <circle r="3" fill="#873FFF" filter="url(#pulseGlow)">
                  <animateMotion
                    path="M 505 240 C 470 240, 230 250, 230 360"
                    dur="3.4s"
                    repeatCount="indefinite"
                    begin="0.6s"
                  />
                </circle>
                <circle r="3" fill="#873FFF" filter="url(#pulseGlow)">
                  <animateMotion
                    path="M 695 240 C 730 240, 970 250, 970 360"
                    dur="3.9s"
                    repeatCount="indefinite"
                    begin="1.8s"
                  />
                </circle>
              </svg>
            </div>

            {/* Left Dot-Matrix: FIX. LEARN. */}
            <div className="flex-1 flex justify-center lg:justify-end pr-1 sm:pr-4 lg:pr-6 z-10">
              <DotMatrixText
                text="FIX. LEARN."
                activeRatio={1}
                dotSize={4.4}
                gap={2.4}
                className="scale-[0.70] sm:scale-[0.85] md:scale-95 lg:scale-100 origin-center lg:origin-right"
              />
            </div>

            {/* Center Squircle Badge with Exact Geometric 4-Lobe Cross */}
            <div className="flex-shrink-0 z-10 px-2 sm:px-6">
              <div className="w-36 h-36 sm:w-48 sm:h-48 lg:w-56 lg:h-56 rounded-[32px] sm:rounded-[38px] lg:rounded-[44px] bg-[#E3E6DF] p-3 sm:p-4.5 lg:p-5 shadow-xs border border-black/[0.04] flex items-center justify-center transition-transform duration-300 hover:scale-[1.02]">
                <div className="w-full h-full rounded-[24px] sm:rounded-[28px] lg:rounded-[32px] bg-white border border-black/[0.05] shadow-[0_4px_24px_rgba(0,0,0,0.04)] flex items-center justify-center p-4 sm:p-6 lg:p-8">
                  <GeometricCrossEmblem className="w-16 h-16 sm:w-22 sm:h-22 lg:w-26 lg:h-26 text-neutral-900" />
                </div>
              </div>
            </div>

            {/* Right Dot-Matrix: PREVENT. */}
            <div className="flex-1 flex justify-center lg:justify-start pl-1 sm:pl-4 lg:pl-6 z-10">
              <DotMatrixText
                text="PREVENT."
                activeRatio={1}
                dotSize={4.4}
                gap={2.4}
                className="scale-[0.70] sm:scale-[0.85] md:scale-95 lg:scale-100 origin-center lg:origin-left"
              />
            </div>
          </div>

          {/* BOTTOM RAIL */}
          <div className="relative w-full flex items-center justify-between mt-8 sm:mt-12">
            {/* Full Horizontal Hairline */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-black/[0.12] z-0" />

            {/* Left Cluster: [ Bug --- Issues --- ● ] */}
            <div className="relative z-10 flex items-center gap-2.5 sm:gap-4 pl-4 sm:pl-12 lg:pl-20 bg-[#F5F6F4] pr-4">
              <div className="px-3.5 py-1.5 rounded-full bg-white border border-black/10 shadow-xs flex items-center justify-center">
                <span className="font-body text-xs sm:text-[13px] font-medium text-neutral-800 tracking-tight">
                  Bug
                </span>
              </div>
              <div className="px-3.5 py-1.5 rounded-full bg-white border border-black/10 shadow-xs flex items-center justify-center">
                <span className="font-body text-xs sm:text-[13px] font-medium text-neutral-800 tracking-tight">
                  Issues
                </span>
              </div>
              <span className="w-2 h-2 rounded-full bg-neutral-900 flex-shrink-0 ml-1" />
            </div>

            {/* Right Cluster: [ ● --- Ticket --- Commit --- PR ] */}
            <div className="relative z-10 flex items-center gap-2 sm:gap-3.5 pr-4 sm:pr-12 lg:pr-20 bg-[#F5F6F4] pl-4">
              <span className="w-2 h-2 rounded-full bg-neutral-900 flex-shrink-0 mr-1" />
              <div className="px-3.5 py-1.5 rounded-full bg-white border border-black/10 shadow-xs flex items-center justify-center">
                <span className="font-body text-xs sm:text-[13px] font-medium text-neutral-800 tracking-tight">
                  Ticket
                </span>
              </div>
              <div className="px-3.5 py-1.5 rounded-full bg-white border border-black/10 shadow-xs flex items-center justify-center">
                <span className="font-body text-xs sm:text-[13px] font-medium text-neutral-800 tracking-tight">
                  Commit
                </span>
              </div>
              <div className="px-3.5 py-1.5 rounded-full bg-white border border-black/10 shadow-xs flex items-center justify-center">
                <span className="font-body text-xs sm:text-[13px] font-medium text-neutral-800 tracking-tight">
                  PR
                </span>
              </div>
            </div>
          </div>

          {/* Subtext & Request a Demo CTA Button */}
          <div className="text-center flex flex-col items-center mt-12 sm:mt-16">
            <p className="font-body text-sm sm:text-base text-neutral-600 max-w-xl mx-auto mb-6 leading-relaxed">
              PlayerZero brings AI to a new era of software development beyond the code editor.
            </p>

            <a
              href="https://github.com/Wayn-Git/Amethyst"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-[#111622] hover:bg-black text-white font-body text-sm font-medium shadow-md transition-all duration-160 active:scale-[0.97]"
            >
              <span className="w-6 h-6 rounded-lg bg-[#E85D3F] flex items-center justify-center flex-shrink-0">
                <OrangeDotGridIcon className="w-3.5 h-3.5" />
              </span>
              <span>Request a Demo</span>
            </a>
          </div>
        </div>

        {/* =================================================================
            2. FLOATING BENTO PROOF CARD (Keydata, Zuora, Cayuse, Sign up)
           ================================================================= */}
        <div className="mt-20 sm:mt-28">
          <BentoProofCard />
        </div>

        {/* =================================================================
            3. INTRODUCING SIM-1 & ASCII HALFTONE SIMULATION CLOUD
           ================================================================= */}
        <SimCoreShowcase />
      </div>
    </div>
  );
}
