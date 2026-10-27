import React from 'react';
import { motion } from 'framer-motion';
import AnimatedCrosshair from './components/AnimatedCrosshair';
import TypeText from './components/TypeText';
import { fadeUp, EASE_OUT, VIEWPORT } from './components/motion-tokens';

function GitHubIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function ArrowDownIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
    </svg>
  );
}

const CORNER_RETICLES = [
  'top-6 left-6 lg:top-12 lg:left-12',
  'top-6 right-6 lg:top-12 lg:right-12',
  'bottom-6 left-6 lg:bottom-12 lg:left-12',
  'bottom-6 right-6 lg:bottom-12 lg:right-12',
];

/**
 * AmbitiousMissionStage
 * Climactic closing stage of the About section using HIFI's authentic comp-bg asset,
 * corner framing reticles, typewriter display typography, and 12px squircle CTAs.
 */
export default function AmbitiousMissionStage() {
  const scrollToInstall = (e) => {
    e.preventDefault();
    const el = document.getElementById('install');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="mission-stage"
      className="relative grid min-h-dvh place-items-center overflow-hidden bg-black px-6 py-28 text-center text-white sm:px-10 md:py-36 lg:px-16"
    >
      {/* Authentic Atmospheric Horizon Streak Background Image */}
      <img
        src="/assets/about-comp-bg.webp"
        alt=""
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-85"
      />

      {/* Deep Obsidian Blend Overlays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#000000_0%,rgba(0,0,0,0)_22%,rgba(0,0,0,0)_72%,#000000_100%)]"
      />

      {/* Corner Framing Reticles */}
      <div className="pointer-events-none absolute inset-0 max-sm:hidden" aria-hidden="true">
        {CORNER_RETICLES.map((pos, idx) => (
          <div key={pos} className={`absolute ${pos} opacity-60`}>
            <AnimatedCrosshair delay={0.2 + idx * 0.1} className="w-8 h-8 lg:w-10 lg:h-10" />
          </div>
        ))}
      </div>

      <div className="relative z-10 flex w-full max-w-[54rem] flex-col items-center gap-8 md:gap-10">
        {/* Monospace Micro-Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/[0.08] border border-white/10 text-white/90 font-mono text-xs uppercase tracking-widest backdrop-blur-xs">
          <span className="w-1.5 h-1.5 rounded-[1px] bg-[#D5F278]" />
          <span>Local Autonomy • Zero Cloud Egress</span>
        </div>

        {/* Display H2 Headline with TypeText */}
        <h2 className="font-heading font-normal text-4xl sm:text-6xl md:text-7xl leading-[1.08] tracking-[-0.035em] text-white">
          <TypeText text="Sovereign runtime." delay={0.1} />
          <br />
          <TypeText text="Local intelligence." delay={0.4} />
        </h2>

        {/* Editorial Subtext */}
        <motion.p
          className="font-body text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          transition={{ duration: 1, ease: EASE_OUT, delay: 0.2 }}
        >
          Engineered by systems builders obsessed with local execution, cryptographic privacy,
          and deterministic AI memory. Free, open source, and built directly on your machine.
        </motion.p>

        {/* 12px Squircle CTA Controls (strictly compliant with AGENTS.md) */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          transition={{ duration: 1, ease: EASE_OUT, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 mt-2"
        >
          {/* Primary CTA */}
          <button
            onClick={scrollToInstall}
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-white text-[#0E131F] font-heading font-semibold text-sm hover:bg-neutral-200 transition-all duration-160 active:scale-[0.97] shadow-[0_8px_24px_rgba(255,255,255,0.15)] cursor-pointer"
          >
            <span>Download Amethyst</span>
            <ArrowDownIcon className="w-4 h-4" />
          </button>

          {/* Secondary CTA */}
          <a
            href="https://github.com/Wayn-Git/Amethyst"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-white font-heading font-medium text-sm border border-white/15 transition-all duration-160 active:scale-[0.97] backdrop-blur-xs"
          >
            <GitHubIcon className="w-4 h-4 text-white" />
            <span>Explore on GitHub</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
