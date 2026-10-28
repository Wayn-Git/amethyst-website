import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUp } from 'lucide-react';
import { InViewTitle } from './ui/InViewTitle';
import { enter, ENTER_EASE, PACE, SCROLL_VIEWPORT } from '../lib/reveal';

export default function Footer({ onNavigateHome, onNavigateDownload }) {
  const handleCompanyClick = () => {
    if (onNavigateHome) {
      onNavigateHome();
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleDownloadClick = () => {
    if (onNavigateDownload) {
      onNavigateDownload();
    } else {
      window.location.hash = '#download';
    }
  };

  return (
    <footer className="w-full bg-[#0E131F] text-white overflow-hidden relative shadow-[0_-30px_90px_rgba(0,0,0,0.4)] min-h-[780px] sm:min-h-[880px] lg:min-h-[960px] pt-32 sm:pt-40 md:pt-48 px-6 sm:px-12 lg:px-20 pb-12 sm:pb-16 isolate relative z-10 mb-0 flex flex-col justify-between rounded-t-[40px] sm:rounded-t-[56px] lg:rounded-t-[64px] rounded-b-none border-t border-white/10 [transform:translateZ(0)]">
      {/* Night Sky Video Background spanning 100% of the entire page width */}
      <video
        src="/background/Night sky (1).mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none opacity-80 rounded-t-[40px] sm:rounded-t-[56px] lg:rounded-t-[64px] rounded-b-none"
      />

      {/* Cinematic Atmospheric Vignettes & Deep Purple Glow */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0E131F] via-[#0E131F]/50 to-[#0E131F]/80 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(135,63,255,0.18),transparent)] pointer-events-none" />
      <div className="absolute inset-0 bg-black/25 pointer-events-none" />

      <div className="relative z-10 w-full max-w-[1600px] mx-auto flex flex-col justify-between flex-1">
        {/* Top Grid: Mission Statement & Dual Button (Left) | Links & Up Button (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start pt-2 sm:pt-6">
          {/* Left Column: Headline and Buttons (Architectural Rounded-xl Buttons) */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <InViewTitle
              text="We are building the personal AI operating system for human agency."
              variant="word"
              as="h2"
              duration={1.8}
              className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-[54px] font-normal tracking-tight max-w-2xl leading-[1.08] text-white"
            />

            {/* Dual Button CTA - Sleek Architectural rounded-xl */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SCROLL_VIEWPORT}
              transition={enter(0.9, 0.2)}
              className="mt-8 sm:mt-10 flex items-center gap-3"
            >
              <motion.a
                href="https://github.com/Wayn-Git/Amethyst"
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#18202F] hover:bg-black text-white text-[11px] sm:text-xs font-mono uppercase tracking-widest font-semibold transition-colors shadow-lg border border-white/10 hover:border-white/20"
              >
                WORK WITH US
              </motion.a>
              <motion.a
                href="https://github.com/Wayn-Git/Amethyst"
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.08, y: -2 }}
                whileTap={{ scale: 0.92 }}
                className="w-11 h-11 rounded-xl bg-[#873FFF] hover:bg-[#9B56FF] text-white flex items-center justify-center shadow-lg transition-colors"
                aria-label="Work with us external link"
              >
                <ArrowRight className="w-4 h-4 stroke-[2.4]" />
              </motion.a>
            </motion.div>
          </div>

          {/* Right Column: NAVIGATE, CONNECT & Scroll-to-Top Button */}
          <div className="lg:col-span-5 flex flex-wrap sm:flex-nowrap justify-between items-start gap-8">
            {/* NAVIGATE Links */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SCROLL_VIEWPORT}
              transition={enter(0.85, 0.15)}
            >
              <span className="font-mono text-[10px] sm:text-[11px] uppercase text-white/50 tracking-widest block mb-4">
                NAVIGATE
              </span>
              <ul className="space-y-3 font-body text-xs sm:text-sm text-white/80">
                <motion.li whileHover={{ x: 4 }} transition={{ type: 'spring', stiffness: 400, damping: 25 }}>
                  <button
                    type="button"
                    onClick={handleCompanyClick}
                    className="hover:text-white underline underline-offset-4 decoration-white/40 hover:decoration-white transition-colors cursor-pointer"
                  >
                    Company
                  </button>
                </motion.li>
                <motion.li whileHover={{ x: 4 }} transition={{ type: 'spring', stiffness: 400, damping: 25 }}>
                  <button
                    type="button"
                    onClick={handleDownloadClick}
                    className="hover:text-white underline underline-offset-4 decoration-white/40 hover:decoration-white transition-colors cursor-pointer"
                  >
                    Downloads
                  </button>
                </motion.li>
                <motion.li whileHover={{ x: 4 }} transition={{ type: 'spring', stiffness: 400, damping: 25 }}>
                  <a href="#demo" className="hover:text-white hover:underline transition-colors">
                    Workspace
                  </a>
                </motion.li>
                <motion.li whileHover={{ x: 4 }} transition={{ type: 'spring', stiffness: 400, damping: 25 }}>
                  <a href="#how-it-works" className="hover:text-white hover:underline transition-colors">
                    How It Works
                  </a>
                </motion.li>
                <motion.li whileHover={{ x: 4 }} transition={{ type: 'spring', stiffness: 400, damping: 25 }}>
                  <a
                    href="https://github.com/Wayn-Git/Amethyst"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white hover:underline transition-colors"
                  >
                    Work with us
                  </a>
                </motion.li>
              </ul>
            </motion.div>

            {/* CONNECT Links */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SCROLL_VIEWPORT}
              transition={enter(0.85, 0.25)}
            >
              <span className="font-mono text-[10px] sm:text-[11px] uppercase text-white/50 tracking-widest block mb-4">
                CONNECT
              </span>
              <ul className="space-y-3 font-body text-xs sm:text-sm text-white/80">
                <motion.li whileHover={{ x: 4 }} transition={{ type: 'spring', stiffness: 400, damping: 25 }}>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white hover:underline transition-colors"
                  >
                    LinkedIn
                  </a>
                </motion.li>
                <motion.li whileHover={{ x: 4 }} transition={{ type: 'spring', stiffness: 400, damping: 25 }}>
                  <a
                    href="https://x.com"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white hover:underline transition-colors"
                  >
                    X
                  </a>
                </motion.li>
                <motion.li whileHover={{ x: 4 }} transition={{ type: 'spring', stiffness: 400, damping: 25 }}>
                  <a
                    href="https://github.com/Wayn-Git/Amethyst"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white hover:underline transition-colors"
                  >
                    GitHub
                  </a>
                </motion.li>
              </ul>
            </motion.div>

            {/* Scroll-to-Top Button - Architectural Rounded-xl */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={SCROLL_VIEWPORT}
              transition={enter(0.8, 0.3)}
            >
              <motion.button
                whileHover={{ scale: 1.12, y: -3, borderColor: 'rgba(135,63,255,0.6)', backgroundColor: 'rgba(255,255,255,0.2)' }}
                whileTap={{ scale: 0.92 }}
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                aria-label="Scroll to top"
                className="w-11 h-11 rounded-xl border border-white/20 bg-white/10 text-white flex items-center justify-center transition-all cursor-pointer shadow-lg"
              >
                <ArrowUp className="w-4 h-4 stroke-[2.2]" />
              </motion.button>
            </motion.div>
          </div>
        </div>

        {/* Monumental Display Wordmark: "Amethyst" letter cascade unmasking */}
        <div className="pt-28 sm:pt-36 md:pt-44 select-none overflow-hidden w-full">
          <motion.h1
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15, margin: '0px 0px -60px 0px' }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.06 * PACE,
                  delayChildren: 0.1 * PACE,
                },
              },
            }}
            className="font-heading font-medium text-[16vw] sm:text-[18vw] tracking-[-0.035em] text-white leading-none text-left select-none overflow-hidden drop-shadow-sm flex"
          >
            {'Amethyst'.split('').map((char, index) => (
              <motion.span
                key={index}
                variants={{
                  hidden: { y: '100%', opacity: 0, filter: 'blur(8px)' },
                  visible: {
                    y: '0%',
                    opacity: 1,
                    filter: 'blur(0px)',
                    transition: {
                      duration: 1.15 * PACE,
                      ease: ENTER_EASE,
                    },
                  },
                }}
                whileHover={{
                  y: -12,
                  color: '#C4B5FD',
                  transition: { duration: 0.25 },
                }}
                className="inline-block transition-colors duration-300"
              >
                {char}
              </motion.span>
            ))}
          </motion.h1>

          {/* Copyright & Legal Strip */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SCROLL_VIEWPORT}
            transition={enter(0.8, 0.4)}
            className="pt-10 sm:pt-14 pb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[10px] sm:text-xs font-mono text-white/50 tracking-wider border-t border-white/10 mt-6"
          >
            <span>© 2026 AMETHYST AI. ALL RIGHTS RESERVED.</span>
            <div className="flex items-center gap-6 text-white/40">
              <span className="hover:text-white/80 transition-colors cursor-pointer">PRIVACY POLICY</span>
              <span>·</span>
              <span className="hover:text-white/80 transition-colors cursor-pointer">TERMS OF SERVICE</span>
              <span>·</span>
              <span className="hover:text-white/80 transition-colors cursor-pointer">SECURITY DISCLOSURE</span>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
