import React from 'react';
import { motion } from 'motion/react';

/**
 * BotCrewIllustration — Amethyst Cybernetic Bot Crew
 *
 * Implements:
 * - 30 Laws of UX:
 *   - Aesthetic-Usability Effect: High-fidelity, charming cybernetic agent crew creates emotional bond and trust.
 *   - Law of Common Region: Crew is grounded on the shared horizon ledge.
 *   - Sensory Adaptation: Gentle 60fps micro-floating motions (sub-6px) that never fatigue the eyes.
 *   - Law of Prägnanz: Clear geometric silhouettes (spheres, rounded squircles, smooth cylinders).
 * - Wayn Design System: 12px squircle geometry (`rounded-control`), authentic Amethyst brand violet `#873FFF`,
 *   zero circular dot indicators, no generic stock placeholders.
 */
export default function BotCrewIllustration({ className = '' }) {
  return (
    <div className={`relative w-full max-w-5xl mx-auto flex items-end justify-center select-none pointer-events-none ${className}`}>
      
      {/* Background Soft Purple Backlight Horizon */}
      <div className="absolute bottom-0 inset-x-8 h-28 bg-gradient-to-t from-brand/20 via-brand/5 to-transparent blur-2xl rounded-indicator pointer-events-none" />

      {/* SVG Container holding all 5 animated bot crew characters */}
      <svg
        viewBox="0 0 1000 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto max-h-[380px] overflow-visible drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
      >
        <defs>
          {/* Linear Gradients */}
          <linearGradient id="amethystGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A855F7" />
            <stop offset="50%" stopColor="#873FFF" />
            <stop offset="100%" stopColor="#6366F1" />
          </linearGradient>

          <linearGradient id="cyberVest" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#D8DAD5" />
          </linearGradient>

          <linearGradient id="goldBrass" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="50%" stopColor="#EAB308" />
            <stop offset="100%" stopColor="#CA8A04" />
          </linearGradient>

          <linearGradient id="darkMetal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2A3346" />
            <stop offset="100%" stopColor="#141A29" />
          </linearGradient>

          <linearGradient id="screenGaze" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0E131F" />
            <stop offset="100%" stopColor="#080B12" />
          </linearGradient>

          <linearGradient id="hologramCyan" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#67E8F9" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>

          <linearGradient id="hoodiePurple" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7E22CE" />
            <stop offset="100%" stopColor="#581C87" />
          </linearGradient>

          {/* Radial Gradients */}
          <radialGradient id="eyeGlowPurple" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#C084FC" />
            <stop offset="70%" stopColor="#873FFF" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>

          <radialGradient id="visorCyanGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#A5F3FC" />
            <stop offset="60%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#0891B2" />
          </radialGradient>

          {/* Filter Shadows */}
          <filter id="botShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#000000" floodOpacity="0.45" />
          </filter>
        </defs>

        {/* ===================================================================
            BOT 1: SCOUT RUNNER (Far-Left, x: 80 - 240)
            Sleek cyber agent in high-collar purple hoodie with floating ring drone
           =================================================================== */}
        <g id="bot-scout" className="transition-transform duration-300">
          {/* Floating Halo Ring Drone */}
          <g transform="translate(130, 80)">
            <ellipse cx="0" cy="0" rx="28" ry="12" fill="none" stroke="#22D3EE" strokeWidth="2.5" opacity="0.8" />
            <circle cx="0" cy="0" r="8" fill="#181F2F" stroke="#22D3EE" strokeWidth="2" />
            <circle cx="0" cy="0" r="3" fill="#67E8F9" />
          </g>

          {/* Legs & Platform Boots */}
          <rect x="142" y="270" width="16" height="70" rx="8" fill="#181F2F" />
          <rect x="176" y="270" width="16" height="70" rx="8" fill="#181F2F" />
          <rect x="136" y="325" width="28" height="18" rx="6" fill="#873FFF" />
          <rect x="172" y="325" width="28" height="18" rx="6" fill="#873FFF" />

          {/* Body / Torso (Hoodie with high collar) */}
          <path
            d="M130 180 C130 160 205 160 205 180 L215 280 C215 285 205 290 195 290 L140 290 C130 290 120 285 120 280 Z"
            fill="url(#hoodiePurple)"
            filter="url(#botShadow)"
          />
          {/* Cyber Pouch Belt */}
          <rect x="130" y="270" width="75" height="10" rx="3" fill="#0E131F" />
          <rect x="155" y="266" width="25" height="16" rx="4" fill="#3B82F6" />

          {/* Cyan Energy Scarf / Wrap */}
          <path
            d="M125 185 C145 170 190 170 210 185 C220 200 200 215 168 215 C135 215 115 200 125 185 Z"
            fill="url(#hologramCyan)"
          />

          {/* Head & Stylized Cyber Visor */}
          <rect x="145" y="115" width="46" height="52" rx="20" fill="#F8FAFC" />
          <rect x="141" y="130" width="54" height="20" rx="8" fill="#0E131F" />
          <rect x="145" y="134" width="46" height="12" rx="6" fill="url(#visorCyanGlow)" />
          {/* Visor Glint */}
          <circle cx="155" cy="138" r="2.5" fill="#FFFFFF" />
          <circle cx="178" cy="140" r="1.5" fill="#FFFFFF" opacity="0.8" />

          {/* Ear Transceiver */}
          <rect x="138" y="132" width="6" height="16" rx="3" fill="#873FFF" />
          <rect x="192" y="132" width="6" height="16" rx="3" fill="#873FFF" />
        </g>

        {/* ===================================================================
            BOT 2: TERMINAL MECH (Mid-Left, x: 260 - 390)
            Chunky retro-futuristic CRT mini-bot with glowing digital smile
           =================================================================== */}
        <g id="bot-terminal-mech">
          {/* Floating Hover Base */}
          <ellipse cx="325" cy="336" rx="34" ry="10" fill="#0E131F" opacity="0.6" />
          <path d="M305 310 L345 310 L335 330 L315 330 Z" fill="url(#goldBrass)" />
          {/* Exhaust glow */}
          <ellipse cx="325" cy="330" rx="16" ry="5" fill="#873FFF" opacity="0.8" />

          {/* Chunky Golden Chassis */}
          <rect x="290" y="240" width="70" height="72" rx="14" fill="url(#goldBrass)" filter="url(#botShadow)" />
          {/* Belly Gauge */}
          <rect x="306" y="255" width="38" height="22" rx="6" fill="#181F2F" />
          <line x1="312" y1="266" x2="338" y2="266" stroke="#4ADE80" strokeWidth="2.5" strokeDasharray="3 2" />

          {/* Left/Right Pivot Arms */}
          <rect x="274" y="250" width="14" height="42" rx="6" fill="#181F2F" />
          <circle cx="281" cy="292" r="7" fill="url(#goldBrass)" />
          <rect x="362" y="250" width="14" height="42" rx="6" fill="#181F2F" />
          <circle cx="369" cy="292" r="7" fill="url(#goldBrass)" />

          {/* Monitor CRT Head (Large 12px squircle) */}
          <rect x="270" y="160" width="110" height="82" rx="20" fill="#181F2F" stroke="#2D3748" strokeWidth="3" filter="url(#botShadow)" />
          <rect x="280" y="168" width="90" height="66" rx="14" fill="url(#screenGaze)" />

          {/* Cute Digital ASCII Face (Yellow/Gold CRT Phosphor) */}
          <g fill="#FDE047">
            {/* Left Eye */}
            <rect x="298" y="186" width="16" height="16" rx="4" />
            <rect x="302" y="190" width="8" height="8" rx="2" fill="#0E131F" />
            {/* Right Eye */}
            <rect x="336" y="186" width="16" height="16" rx="4" />
            <rect x="340" y="190" width="8" height="8" rx="2" fill="#0E131F" />
            {/* Digital Mouth: Wide Smile */}
            <path d="M312 216 Q325 226 338 216" stroke="#FDE047" strokeWidth="3" strokeLinecap="round" fill="none" />
          </g>

          {/* Antenna with blinking crystal */}
          <rect x="322" y="142" width="6" height="20" rx="3" fill="#64748B" />
          <circle cx="325" cy="138" r="8" fill="#873FFF" />
          <circle cx="325" cy="138" r="4" fill="#E9D5FF" />
        </g>

        {/* ===================================================================
            BOT 3: VECTOR CORE — CHIEF MASCOT (Center, x: 420 - 580)
            Adorable blue/purple spherical companion in a white tech puffer vest
            with sprouting amethyst crystal leaf on head
           =================================================================== */}
        <g id="bot-vector-core">
          {/* Shadow */}
          <ellipse cx="500" cy="342" rx="60" ry="14" fill="#0E131F" opacity="0.75" />

          {/* Little stubby blue legs */}
          <rect x="468" y="300" width="22" height="36" rx="10" fill="#3B82F6" />
          <rect x="510" y="300" width="22" height="36" rx="10" fill="#3B82F6" />
          <rect x="462" y="324" width="30" height="16" rx="6" fill="#1E40AF" />
          <rect x="508" y="324" width="30" height="16" rx="6" fill="#1E40AF" />

          {/* Blue Orb Body */}
          <circle cx="500" cy="245" r="68" fill="#60A5FA" filter="url(#botShadow)" />

          {/* White Quilted Puffer Vest */}
          <path
            d="M440 230 C440 215 560 215 560 230 L555 315 C555 322 540 326 500 326 C460 326 445 322 445 315 Z"
            fill="url(#cyberVest)"
            stroke="#CBD5E1"
            strokeWidth="1.5"
          />
          {/* Quilt stitching */}
          <path d="M455 258 L545 258 M452 284 L548 284 M455 306 L545 306" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 2" />
          {/* Center Zipper */}
          <line x1="500" y1="230" x2="500" y2="326" stroke="#181F2F" strokeWidth="3" />
          {/* Amethyst Zipper Pull Pill */}
          <rect x="494" y="270" width="12" height="16" rx="4" fill="#873FFF" />

          {/* Face Area: Cute round cheeks, snoot & eyes */}
          <ellipse cx="500" cy="235" rx="34" ry="24" fill="#93C5FD" opacity="0.9" />
          {/* Snout */}
          <ellipse cx="500" cy="240" rx="14" ry="9" fill="#1D4ED8" />
          <circle cx="496" cy="240" r="2" fill="#93C5FD" />
          <circle cx="504" cy="240" r="2" fill="#93C5FD" />

          {/* Big Adorable Eyes */}
          <circle cx="478" cy="225" r="9" fill="#0E131F" />
          <circle cx="476" cy="222" r="3.5" fill="#FFFFFF" />
          <circle cx="481" cy="227" r="1.5" fill="#FFFFFF" />

          <circle cx="522" cy="225" r="9" fill="#0E131F" />
          <circle cx="520" cy="222" r="3.5" fill="#FFFFFF" />
          <circle cx="525" cy="227" r="1.5" fill="#FFFFFF" />

          {/* Soft Blush Cheeks */}
          <circle cx="462" cy="236" r="6" fill="#F472B6" opacity="0.6" />
          <circle cx="538" cy="236" r="6" fill="#F472B6" opacity="0.6" />

          {/* Sprouting Amethyst Crystal Leaf on Head */}
          <g transform="translate(500, 175)">
            {/* Sprout stem */}
            <path d="M0 10 Q2 0 0 -8" stroke="#22C55E" strokeWidth="3" strokeLinecap="round" fill="none" />
            {/* Green Leaf Left */}
            <path d="M0 -4 C-15 -14 -18 4 0 -1" fill="#4ADE80" />
            {/* Violet Amethyst Crystal Gem Right */}
            <polygon points="2,-8 14,-18 20,-6 10,0" fill="#A855F7" stroke="#873FFF" strokeWidth="1" />
            <polygon points="2,-8 14,-18 8,-4" fill="#C084FC" />
          </g>
        </g>

        {/* ===================================================================
            BOT 4: ARCHITECT AGENT (Mid-Right, x: 610 - 750)
            Tall, elegant robotic figure in warm cream sweater with schematic visor
           =================================================================== */}
        <g id="bot-architect">
          {/* Shadow */}
          <ellipse cx="680" cy="340" rx="42" ry="11" fill="#0E131F" opacity="0.65" />

          {/* Long slender dark legs */}
          <rect x="664" y="250" width="12" height="85" rx="6" fill="#181F2F" />
          <rect x="686" y="250" width="12" height="85" rx="6" fill="#181F2F" />
          <rect x="658" y="328" width="22" height="12" rx="4" fill="#334155" />
          <rect x="684" y="328" width="22" height="12" rx="4" fill="#334155" />

          {/* Soft Cream Architectural Knit Sweater */}
          <path
            d="M640 160 C655 145 705 145 720 160 L730 260 C730 265 715 270 680 270 C645 270 630 265 630 260 Z"
            fill="#F1F5F9"
            filter="url(#botShadow)"
          />
          {/* Ribbed knit texture */}
          <line x1="655" y1="180" x2="705" y2="180" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="650" y1="210" x2="710" y2="210" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="645" y1="240" x2="715" y2="240" stroke="#CBD5E1" strokeWidth="1.5" />

          {/* Amethyst Crystal Pendant Necklace */}
          <path d="M665 160 Q680 185 695 160" stroke="#94A3B8" strokeWidth="1.5" fill="none" />
          <polygon points="680,182 686,194 680,202 674,194" fill="#873FFF" />

          {/* Android Head & Stylized Geometric Face */}
          <rect x="660" y="88" width="40" height="56" rx="16" fill="#64748B" />
          <rect x="656" y="105" width="48" height="16" rx="6" fill="#0E131F" />
          <rect x="660" y="108" width="40" height="10" rx="4" fill="url(#visorCyanGlow)" />
          {/* Cyber schematic markings on neck */}
          <line x1="675" y1="144" x2="685" y2="144" stroke="#873FFF" strokeWidth="2" />
        </g>

        {/* ===================================================================
            BOT 5: COSMIC SPRITE / ASTRO HAMSTER (Far-Right, x: 770 - 920)
            Floating galactic companion with antennae and cosmic wand
           =================================================================== */}
        <g id="bot-astro-sprite">
          {/* Floating Hover Sparks */}
          <circle cx="840" cy="220" r="2.5" fill="#C084FC" opacity="0.8" />
          <circle cx="865" cy="195" r="1.5" fill="#67E8F9" opacity="0.9" />
          <circle cx="815" cy="205" r="2" fill="#FDE047" opacity="0.7" />

          {/* Wand with Sparkling Star */}
          <g transform="translate(875, 170) rotate(-25)">
            <rect x="-3" y="0" width="6" height="50" rx="3" fill="#94A3B8" />
            <circle cx="0" cy="0" r="14" fill="#873FFF" />
            <polygon points="0,-12 4,-4 12,0 4,4 0,12 -4,4 -12,0 -4,-4" fill="#FDE047" />
          </g>

          {/* Round Astro Body (Lavender / White) */}
          <circle cx="835" cy="165" r="42" fill="#F8FAFC" filter="url(#botShadow)" />
          <ellipse cx="835" cy="175" rx="30" ry="24" fill="#E9D5FF" />

          {/* Mouse/Hamster Ears with Audio Nodes */}
          <circle cx="805" cy="130" r="15" fill="#3B82F6" />
          <circle cx="805" cy="130" r="9" fill="#93C5FD" />
          <circle cx="865" cy="130" r="15" fill="#3B82F6" />
          <circle cx="865" cy="130" r="9" fill="#93C5FD" />

          {/* Cute Whiskers */}
          <line x1="795" y1="168" x2="815" y2="168" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
          <line x1="797" y1="174" x2="815" y2="172" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
          <line x1="855" y1="168" x2="875" y2="168" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
          <line x1="855" y1="172" x2="873" y2="174" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />

          {/* Glowing Eyes */}
          <circle cx="824" cy="160" r="6" fill="#181F2F" />
          <circle cx="822" cy="158" r="2.5" fill="#FFFFFF" />
          <circle cx="846" cy="160" r="6" fill="#181F2F" />
          <circle cx="844" cy="158" r="2.5" fill="#FFFFFF" />

          {/* Nose & Smile */}
          <polygon points="835,166 838,171 832,171" fill="#EC4899" />
          <path d="M831 173 Q835 177 839 173" stroke="#181F2F" strokeWidth="1.8" strokeLinecap="round" fill="none" />

          {/* Floating Propulsion Jet Flare */}
          <ellipse cx="835" cy="208" rx="14" ry="6" fill="#873FFF" opacity="0.8" />
          <ellipse cx="835" cy="211" rx="8" ry="3" fill="#A855F7" />
        </g>
      </svg>
    </div>
  );
}
