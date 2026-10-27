import React from 'react';
import { motion } from 'framer-motion';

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

/**
 * AmbitiousMissionStage
 * Climactic closing stage of the About section with warm atmospheric horizon glow,
 * mission statement, and Amethyst design-system compliant 12px squircle CTAs.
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
      className="relative grid min-h-[80vh] lg:min-h-screen place-items-center overflow-hidden bg-black px-6 py-28 text-center text-white sm:px-10 md:py-36 lg:px-16 border-t border-white/10"
    >
      {/* Background Cinematic Horizon Light Streak */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Soft Radial Ambient Purple Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70rem] h-[35rem] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#873FFF]/20 via-[#E85D3F]/10 to-transparent blur-3xl opacity-60" />
        {/* Horizon Streak Bar */}
        <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D5F278]/40 to-transparent blur-xs" />
        <div className="absolute top-[calc(50%+4px)] left-0 right-0 h-[30px] bg-gradient-to-r from-transparent via-[#873FFF]/15 to-transparent blur-md" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
        {/* Monospace Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/[0.06] border border-white/10 text-white/80 font-mono text-xs uppercase tracking-widest mb-8">
          <span className="w-1.5 h-1.5 rounded-[1px] bg-[#D5F278]" />
          <span>Local Autonomy • Zero Cloud Egress</span>
        </div>

        {/* Display H2 Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-heading font-medium text-4xl sm:text-6xl md:text-7xl leading-[1.08] tracking-[-0.035em] text-white max-w-3xl"
        >
          Sovereign runtime.
          <br />
          <span className="text-white/85 font-light">Local intelligence.</span>
        </motion.h2>

        {/* Editorial Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="font-body text-base sm:text-lg text-white/70 max-w-2xl mt-6 leading-relaxed"
        >
          Engineered by systems builders obsessed with local execution, cryptographic privacy,
          and deterministic AI memory. Free, open source, and built directly on your machine.
        </motion.p>

        {/* 12px Squircle CTA Controls (strictly compliant with AGENTS.md) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 mt-10"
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
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-white font-heading font-medium text-sm border border-white/15 transition-all duration-160 active:scale-[0.97]"
          >
            <GitHubIcon className="w-4 h-4 text-white" />
            <span>Explore on GitHub</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
