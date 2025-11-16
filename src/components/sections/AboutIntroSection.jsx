import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import StatsCounter from '../ui/StatsCounter';
import ScrollTextReveal from '../ui/ScrollTextReveal';

/**
 * AboutIntroSection
 * Full-space 2-column sticky layout directly derived from UnitedCarriers reference.
 * Left: Anchored official Amethyst logo emblem + massive 4-line display typography with slow clip reveals.
 * Right: Scroll-scrubbed manifesto word illumination + slow kinetic metric tickers.
 */
export default function AboutIntroSection() {
  const headlineRef = useRef(null);
  const isHeadlineInView = useInView(headlineRef, { once: true, margin: '0px 0px -50px 0px' });

  const metrics = [
    {
      value: 0,
      unit: 'ms',
      label: 'Cloud egress latency — all processing executes in-memory on your host',
      decimals: 0,
    },
    {
      value: 100,
      unit: '%',
      label: 'Air-gapped telemetry freedom — zero tracking cookies, zero remote logging',
      decimals: 0,
    },
    {
      value: 30,
      unit: '+',
      label: 'Direct native OS integrations across filesystem, window manager, and shell',
      decimals: 0,
    },
    {
      value: 2.4,
      unit: 'x',
      label: 'Throughput acceleration via direct GPU memory mapping and zero network hops',
      decimals: 1,
    },
  ];

  const headlineLines = [
    { text: 'Autonomous', color: 'text-[#8E95A5]', weight: 'font-medium', delay: 0.12 },
    { text: 'Core.', color: 'text-[#8E95A5]', weight: 'font-medium', delay: 0.28 },
    { text: 'You Own', color: 'text-[#181F2F]', weight: 'font-bold', delay: 0.44, extraTop: true },
    { text: 'The Intelligence.', color: 'text-[#181F2F]', weight: 'font-bold', delay: 0.60 },
  ];

  return (
    <section className="relative w-full bg-[#F7F7F5] text-[#181F2F] pt-8 pb-24 sm:pb-32 md:pb-40 px-4 sm:px-8 md:px-12 lg:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 relative">
        {/* ===================================================================
            LEFT COLUMN: PINNED STICKY ANCHOR (Official Logo + Slow Headline Reveal)
            Parent column stretches full grid row height; inner div sticks at top-28
           =================================================================== */}
        <div className="lg:col-span-5 relative">
          <div className="lg:sticky lg:top-28 flex flex-col justify-start will-change-transform z-10 pb-8 sm:pb-12">
            {/* Official Website Logo Anchor (Replacing Previous Image Component) */}
            <div className="w-full flex justify-center lg:justify-start">
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 16 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="relative group cursor-pointer"
              >
                {/* Ambient Violet Aura Glow */}
                <div className="absolute -inset-3 rounded-[28px] bg-gradient-to-tr from-[#873FFF]/25 to-sky-400/15 blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                {/* Refined Circular Platform Frame */}
                <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-[26px] bg-white border border-black/[0.08] shadow-[0_16px_40px_-10px_rgba(135,63,255,0.18),0_4px_16px_-4px_rgba(0,0,0,0.06)] flex items-center justify-center p-5 sm:p-6 transition-all duration-500 group-hover:shadow-[0_24px_50px_-10px_rgba(135,63,255,0.28)] group-hover:-translate-y-1">
                  <img
                    src="/logo.svg"
                    alt="Amethyst Logo"
                    className="w-full h-full object-contain select-none drop-shadow-xs transition-transform duration-700 ease-out group-hover:scale-105 group-hover:rotate-3"
                  />
                </div>
              </motion.div>
            </div>

            {/* High-Impact Editorial Statement with Slow Staggered Line Reveal (differentanimations.md) */}
            <div ref={headlineRef} className="flex flex-col mt-6 sm:mt-8 select-none">
              {headlineLines.map((line, i) => (
                <span
                  key={i}
                  className={`overflow-hidden inline-block ${line.extraTop ? 'mt-2 sm:mt-3' : ''}`}
                >
                  <motion.span
                    initial={{ y: '115%', opacity: 0, filter: 'blur(14px)' }}
                    animate={
                      isHeadlineInView
                        ? { y: '0%', opacity: 1, filter: 'blur(0px)' }
                        : { y: '115%', opacity: 0, filter: 'blur(14px)' }
                    }
                    transition={{ duration: 1.35, delay: line.delay, ease: [0.16, 1, 0.3, 1] }}
                    className={`font-heading ${line.weight} text-3xl sm:text-5xl lg:text-[3.25rem] leading-[0.98] tracking-[-0.04em] uppercase ${line.color} inline-block will-change-transform`}
                  >
                    {line.text}
                  </motion.span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ===================================================================
            RIGHT COLUMN: SCROLLING MANIFESTO & KINETIC STATS
            Scrolls freely alongside the settled left column
           =================================================================== */}
        <div className="lg:col-span-7 flex flex-col lg:pl-6 pt-4 lg:pt-6 pr-6 sm:pr-0">
          {/* Main Editorial Manifesto Paragraph with Slow Restrained Scroll Scrubbing */}
          <ScrollTextReveal
            text="With every model running local and zero data leaving your machine, your digital life moves the way you demand: predictably, transparently, and without excuses."
            className="font-body text-xl sm:text-2xl md:text-[28px] font-medium leading-[1.4] tracking-[-0.015em]"
            offset={['start 92%', 'end 30%']}
          />

          {/* Secondary Body Paragraph with Slow Kinetic Slide and Soft Unblur */}
          <motion.p
            initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1.25, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-body text-base sm:text-lg md:text-xl font-normal text-neutral-600 leading-relaxed mt-6 sm:mt-8"
          >
            That means no telemetry pipelines between vendors. No delays lost in cloud handoffs.
            Just one unified intelligence runtime, accountable directly to you.
          </motion.p>

          {/* Capsule Action Button with Magnetic Pill Style */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 sm:mt-10"
          >
            <a
              href="#demo"
              className="inline-flex items-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full border border-black/20 hover:border-black bg-white hover:bg-[#181F2F] text-[#181F2F] hover:text-white transition-all duration-300 active:scale-[0.97] shadow-2xs cursor-pointer group"
            >
              <span className="font-mono text-xs sm:text-[13px] uppercase tracking-wider font-medium">
                Learn more about architecture
              </span>
              <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </a>
          </motion.div>

          {/* Subtitle Divider with Official Amethyst Logo Icon Badge */}
          <div className="mt-20 sm:mt-28 pt-8 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative flex items-center justify-center w-7 h-7 rounded-full border border-black/15 bg-white shadow-2xs p-1">
                <img src="/logo.svg" alt="Amethyst" className="w-3.5 h-3.5 object-contain" />
              </div>
              <span className="font-body text-xs sm:text-sm font-semibold uppercase tracking-wider text-neutral-500">
                From local execution, clarity emerges
              </span>
            </div>
          </div>

          {/* =================================================================
              KINETIC METRIC STATS TICKERS (Slow Animated Numbers & Expanding Lines)
             ================================================================= */}
          <div className="flex flex-col divide-y divide-black/[0.08] mt-6">
            {metrics.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 1.1, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="py-12 sm:py-16 flex flex-col group relative"
              >
                {/* Kinetic Expanding Accent Line */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 1.35, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-[#873FFF]/50 via-black/15 to-transparent origin-left"
                />

                <div className="flex items-baseline gap-2">
                  <span className="font-heading font-bold text-6xl sm:text-8xl lg:text-[7.5rem] tracking-[-0.04em] text-[#181F2F] leading-none group-hover:text-[#873FFF] transition-colors duration-400">
                    <StatsCounter
                      value={item.value}
                      duration={2.4}
                      decimals={item.decimals}
                    />
                  </span>
                  <span className="font-heading font-medium text-4xl sm:text-6xl text-[#873FFF]">
                    {item.unit}
                  </span>
                </div>

                <p className="font-body text-base sm:text-xl font-medium text-neutral-500 mt-4 max-w-xl group-hover:text-neutral-800 transition-colors duration-200">
                  {item.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
