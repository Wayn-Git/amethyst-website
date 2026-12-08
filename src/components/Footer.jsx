import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ArrowUp } from 'lucide-react';
import { InViewTitle } from './ui/InViewTitle';
import OrganicButton from './ui/OrganicButton';
import LightbeamBackground from './LightbeamBackground';
import { enter, ENTER_EASE, PACE, SCROLL_VIEWPORT } from '../lib/reveal';

export default function Footer({ onNavigateHome, onNavigateDownload }) {
  const footerWrapRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: footerWrapRef,
    offset: ['start end', 'end end'],
  });

  // Smooth rising sheet entrance: glides up into place as user scrolls to page bottom
  const footerY = useTransform(scrollYProgress, [0, 0.72], [88, 0]);
  const footerScale = useTransform(scrollYProgress, [0, 0.72], [0.98, 1]);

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
    <div ref={footerWrapRef} className="relative w-full bg-canvas overflow-hidden">
      <motion.footer
        style={{ y: footerY, scale: footerScale }}
        className="w-full bg-obsidian text-white overflow-hidden relative min-h-[780px] sm:min-h-[880px] lg:min-h-[960px] pt-32 sm:pt-40 md:pt-48 px-6 sm:px-12 lg:px-20 pb-12 sm:pb-16 isolate z-10 mb-0 flex flex-col justify-between rounded-t-footer-top rounded-b-none border-t border-white/10 will-change-transform origin-bottom transform-gpu"
      >
        {/* Identical Hero WebGL Purple Lightbeam Background */}
        <div
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none select-none rounded-t-footer-top rounded-b-none overflow-hidden"
        >
          <LightbeamBackground
            scrollProgress={scrollYProgress}
            className="w-full h-full rounded-t-footer-top rounded-b-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/25 to-obsidian/55 pointer-events-none" />
        </div>

        <div className="relative z-10 w-full max-w-[1600px] mx-auto flex flex-col justify-between flex-1">
          {/* Top Grid: Mission Statement & CTA (Left) | Links & Up Button (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start pt-2 sm:pt-6">
            {/* Left Column: Headline and Button */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <InViewTitle
                text="We are building the personal AI operating system for human agency."
                variant="word"
                as="h2"
                duration={0.9}
                className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-display-xl font-normal tracking-tight max-w-2xl leading-[1.08] text-white"
              />

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={SCROLL_VIEWPORT}
                transition={enter(0.9, 0.2)}
                className="mt-8 sm:mt-10 flex items-center gap-3"
              >
                <OrganicButton
                  href="https://github.com/Wayn-Git/Amethyst"
                  label="WORK WITH US"
                  variantColor="amethyst"
                  size="md"
                  icon={<ArrowRight className="w-4 h-4 text-white group-hover/organic:translate-x-1 transition-transform" aria-hidden="true" />}
                />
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
                <span className="font-mono text-micro uppercase text-white/50 tracking-widest block mb-4">
                  NAVIGATE
                </span>
                <ul className="space-y-3 font-body text-xs sm:text-sm text-white/80">
                  <li>
                    <button
                      type="button"
                      onClick={handleCompanyClick}
                      className="inline-block hover:text-white hover:translate-x-1 underline underline-offset-4 decoration-white/40 hover:decoration-white transition-[color,transform] duration-200 cursor-pointer"
                    >
                      Company
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={handleDownloadClick}
                      className="inline-block hover:text-white hover:translate-x-1 underline underline-offset-4 decoration-white/40 hover:decoration-white transition-[color,transform] duration-200 cursor-pointer"
                    >
                      Downloads
                    </button>
                  </li>
                  <li>
                    <a
                      href="#demo"
                      className="inline-block hover:text-white hover:translate-x-1 hover:underline transition-[color,transform] duration-200"
                    >
                      Workspace
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://github.com/Wayn-Git/Amethyst"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-block hover:text-white hover:translate-x-1 hover:underline transition-[color,transform] duration-200"
                    >
                      Work with us
                    </a>
                  </li>
                </ul>
              </motion.div>

              {/* CONNECT Links */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={SCROLL_VIEWPORT}
                transition={enter(0.85, 0.25)}
              >
                <span className="font-mono text-micro uppercase text-white/50 tracking-widest block mb-4">
                  CONNECT
                </span>
                <ul className="space-y-3 font-body text-xs sm:text-sm text-white/80">
                  <li>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-block hover:text-white hover:translate-x-1 hover:underline transition-[color,transform] duration-200"
                    >
                      LinkedIn
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://x.com"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-block hover:text-white hover:translate-x-1 hover:underline transition-[color,transform] duration-200"
                    >
                      X
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://github.com/Wayn-Git/Amethyst"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-block hover:text-white hover:translate-x-1 hover:underline transition-[color,transform] duration-200"
                    >
                      GitHub
                    </a>
                  </li>
                </ul>
              </motion.div>

              {/* Scroll-to-Top Button - Architectural Rounded-xl */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={SCROLL_VIEWPORT}
                transition={enter(0.8, 0.3)}
              >
                <motion.button
                  whileHover={{ scale: 1.08, y: -2 }}
                  whileTap={{ scale: 0.94 }}
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  aria-label="Scroll to top"
                  className="w-11 h-11 rounded-control border border-white/20 bg-white/10 hover:bg-white/20 hover:border-brand/60 text-white flex items-center justify-center transition-colors duration-200 cursor-pointer"
                >
                  <ArrowUp className="w-4 h-4 stroke-[2.2]" aria-hidden="true" />
                </motion.button>
              </motion.div>
            </div>
          </div>

          {/* Monumental Display Wordmark: "Amethyst" */}
          <div className="pt-28 sm:pt-36 md:pt-44 select-none overflow-hidden w-full">
            <motion.div
              aria-hidden="true"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15, margin: '0px 0px -60px 0px' }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.045 * PACE,
                    delayChildren: 0.06 * PACE,
                  },
                },
              }}
              className="font-heading font-medium text-display-wordmark sm:text-display-wordmark tracking-[-0.035em] text-white leading-[1.08] pb-3 text-left select-none overflow-hidden flex"
            >
              {'Amethyst'.split('').map((char, index) => (
                <motion.span
                  key={index}
                  variants={{
                    hidden: { y: '100%', opacity: 0 },
                    visible: {
                      y: '0%',
                      opacity: 1,
                      transition: {
                        duration: 1.05 * PACE,
                        ease: ENTER_EASE,
                      },
                    },
                  }}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              ))}
            </motion.div>

            {/* Copyright & Legal Strip */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SCROLL_VIEWPORT}
              transition={enter(0.8, 0.4)}
              className="pt-10 sm:pt-14 pb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-micro sm:text-xs font-mono text-white/50 tracking-wider border-t border-white/10 mt-6"
            >
              <span>© 2026 AMETHYST AI. ALL RIGHTS RESERVED.</span>
              <div className="flex items-center gap-6 text-white/40">
                <a href="#privacy" className="hover:text-white/80 transition-colors">PRIVACY POLICY</a>
                <a href="#terms" className="hover:text-white/80 transition-colors">TERMS OF SERVICE</a>
                <a href="#security" className="hover:text-white/80 transition-colors">SECURITY DISCLOSURE</a>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}
