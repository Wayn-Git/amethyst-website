import React from 'react';
import AmethystShaderGradient from '../transitions/AmethystShaderGradient';

/**
 * 1. LocalCardGraphic
 * Clean Dia Browser-inspired morning sky gradient with a pristine
 * minimalist white browser window rising from the bottom edge.
 * Zero noisy colored indicators or harsh borders.
 */
export function LocalCardGraphic({ isHovered = false }) {
  return (
    <div className="relative w-full h-[148px] sm:h-[156px] rounded-card overflow-hidden mb-6 flex items-end justify-center select-none bg-gradient-to-b from-[#E2E8F0] via-[#CBD5E1] to-[#94A3B8]">
      {/* 3D WebGL ShaderGradient Canvas (Morning mist wave) */}
      <div className="absolute inset-0 pointer-events-none">
        <AmethystShaderGradient
          color1="#873FFF"
          color2="#93C5FD"
          color3="#E0E7FF"
          bgColor1="#CBD5E1"
          bgColor2="#94A3B8"
          brightness={1.1}
          uSpeed={0.3}
          uFrequency={4.0}
          uStrength={3.0}
          grain="off"
        />
      </div>

      {/* Subtle atmospheric vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-white/10 pointer-events-none" />

      {/* Pristine Minimalist Browser Mockup (Apple & Dia style) */}
      <div
        className={`relative z-10 w-[86%] max-w-[260px] h-[86px] rounded-t-xl rounded-b-none bg-white/95 backdrop-blur-md shadow-[0_12px_28px_rgba(0,0,0,0.1)] p-3 flex flex-col justify-between transition-transform duration-300 ${
          isHovered ? '-translate-y-1' : 'translate-y-1'
        }`}
      >
        {/* Browser Top Bar: 3 monochrome dots + address pill */}
        <div className="flex items-center gap-2 pb-1.5 border-b border-black/[0.04]">
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-indicator bg-neutral-300" />
            <span className="w-1.5 h-1.5 rounded-indicator bg-neutral-300" />
            <span className="w-1.5 h-1.5 rounded-indicator bg-neutral-300" />
          </div>
          <div className="flex-1 h-4 rounded bg-neutral-100/90 flex items-center px-2">
            <span className="font-mono text-micro text-neutral-400 tracking-wider">
              amethyst://vault/local
            </span>
          </div>
        </div>

        {/* Minimalist Architectural Content Lines */}
        <div className="space-y-1.5 pt-1">
          <div className="h-2 rounded-sm bg-neutral-100 w-3/4" />
          <div className="h-2 rounded-sm bg-neutral-100/70 w-1/2" />
        </div>
      </div>
    </div>
  );
}

/**
 * 2. RelayCardGraphic
 * Clean Dia Browser-inspired sunset twilight gradient (#ff5005, #dbba95, #d0bce1)
 * with a pristine minimalist white AI chat/relay window rising from the bottom edge.
 * Zero noisy colored indicators or harsh borders.
 */
export function RelayCardGraphic({ isHovered = false }) {
  return (
    <div className="relative w-full h-[148px] sm:h-[156px] rounded-card overflow-hidden mb-6 flex items-end justify-center select-none bg-gradient-to-b from-[#FF5005] via-[#DBBA95] to-[#D0BCE1]">
      {/* 3D WebGL ShaderGradient Canvas (Warm sunset twilight wave) */}
      <div className="absolute inset-0 pointer-events-none">
        <AmethystShaderGradient
          color1="#ff5005"
          color2="#dbba95"
          color3="#d0bce1"
          bgColor1="#1E1014"
          bgColor2="#0C0709"
          brightness={1.2}
          uSpeed={0.4}
          uFrequency={5.5}
          uStrength={4.0}
          grain="on"
        />
      </div>

      {/* Subtle atmospheric vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-white/10 pointer-events-none" />

      {/* Pristine Minimalist Relay/AI Card Mockup (Dia middle card style) */}
      <div
        className={`relative z-10 w-[86%] max-w-[260px] h-[86px] rounded-t-xl rounded-b-none bg-white/95 backdrop-blur-md shadow-[0_12px_32px_rgba(255,80,5,0.15)] p-3 flex flex-col justify-between transition-transform duration-300 ${
          isHovered ? '-translate-y-1' : 'translate-y-1'
        }`}
      >
        {/* Minimalist search/prompt bar */}
        <div className="h-5 rounded-tag bg-neutral-100/90 flex items-center px-2.5 justify-between">
          <span className="font-mono text-micro text-neutral-400">
            relay ⇄ background sync
          </span>
          <span className="w-1.5 h-1.5 rounded-indicator bg-neutral-300" />
        </div>

        {/* Minimalist Architectural Content Lines */}
        <div className="space-y-1.5 pt-1">
          <div className="h-2 rounded-sm bg-neutral-100 w-4/5" />
          <div className="h-2 rounded-sm bg-neutral-100/70 w-3/5" />
        </div>
      </div>
    </div>
  );
}

/**
 * 3. ClusterCardGraphic
 * Clean Dia Browser-inspired cerulean sky gradient (#38BDF8, #873FFF, #873FFF)
 * with overlapping pristine minimalist document/report cards rising from the bottom edge.
 * Zero noisy colored indicators or harsh borders.
 */
export function ClusterCardGraphic({ isHovered = false }) {
  return (
    <div className="relative w-full h-[148px] sm:h-[156px] rounded-card overflow-hidden mb-6 flex items-end justify-center select-none bg-gradient-to-b from-[#38BDF8] via-[#873FFF] to-brand">
      {/* 3D WebGL ShaderGradient Canvas (Cerulean azure sky wave) */}
      <div className="absolute inset-0 pointer-events-none">
        <AmethystShaderGradient
          color1="#38BDF8"
          color2="#873FFF"
          color3="#873FFF"
          bgColor1="#0C1D38"
          bgColor2="#060E1C"
          brightness={1.15}
          uSpeed={0.3}
          uFrequency={4.5}
          uStrength={3.5}
          grain="on"
        />
      </div>

      {/* Subtle atmospheric vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-white/10 pointer-events-none" />

      {/* Back Angled Card */}
      <div
        className="absolute z-0 w-[78%] max-w-[230px] h-[78px] rounded-t-xl bg-white/75 backdrop-blur-sm shadow-sm -rotate-3 -translate-x-3 transition-transform duration-300"
      />

      {/* Front Pristine Report Card Mockup (Dia right card style) */}
      <div
        className={`relative z-10 w-[86%] max-w-[260px] h-[86px] rounded-t-xl rounded-b-none bg-white/95 backdrop-blur-md shadow-[0_12px_28px_rgba(0,0,0,0.12)] p-3 flex flex-col justify-between transition-transform duration-300 ${
          isHovered ? '-translate-y-1' : 'translate-y-1'
        }`}
      >
        {/* Report Title */}
        <div className="flex items-center justify-between pb-1.5 border-b border-black/[0.04]">
          <span className="font-heading font-medium text-micro text-ink tracking-tight">
            The Morning Brief
          </span>
          <span className="font-mono text-micro text-neutral-400 uppercase tracking-wider">
            SHARED VAULT
          </span>
        </div>

        {/* Minimalist Architectural Content Lines */}
        <div className="space-y-1.5 pt-1">
          <div className="h-2 rounded-sm bg-neutral-100 w-full" />
          <div className="h-2 rounded-sm bg-neutral-100/70 w-2/3" />
        </div>
      </div>
    </div>
  );
}
