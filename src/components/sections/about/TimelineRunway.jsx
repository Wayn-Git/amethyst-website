import React from 'react';
import { motion } from 'framer-motion';
import AnimatedCrosshair from './components/AnimatedCrosshair';
import TypeText from './components/TypeText';
import { fadeUp, EASE_OUT, VIEWPORT } from './components/motion-tokens';

const ERAS = [
  {
    years: [
      { label: '1969', position: 'first' },
      { label: '1984', position: 'second' },
    ],
    copy: "For fifty years, computing was built on the assumption that software was passive. Programs could store, calculate, or fetch — but they couldn't think. So the industry built databases, compilers, and pipelines whose only job was to push instructions from one register to another.",
  },
  {
    years: [
      { label: '2007', position: 'third' },
      { label: '2023', position: 'second' },
    ],
    copy: "We believe remote cloud APIs are the end of that model. They rent intelligence by the token — fragile, surveilled, and trapped behind corporate silos with zero true ownership.\n\nBut the world had no local-first runtime designed for intelligence that lives on your own metal.",
  },
  {
    years: [
      { label: '2026', position: 'fourth' },
    ],
    copy: "In the future, developers won't wire LLMs into separate cloud services — they will build software with sovereign agents that have local memory, native filesystem authority, and zero telemetry.\n\nThe next major operating system won't just run apps… it will think with you.\n\nThat's Amethyst.",
  },
];

const POSITIONS = {
  first: 'lg:left-0 lg:top-0',
  second: 'lg:bottom-0 lg:right-[12em]',
  third: 'lg:left-0 lg:top-[3em]',
  fourth: 'lg:bottom-0 lg:left-0',
};

/**
 * TimelineRunway
 * Exact replication of HIFI's sticky timeline architecture and floating year coordinate layout
 */
export default function TimelineRunway() {
  return (
    <section
      id="timeline-runway"
      className="bg-black px-6 text-white sm:px-10 lg:px-16 border-t border-white/10"
    >
      {/* MOBILE NATURAL STACKED LAYOUT (HIFI exact responsive behavior) */}
      <div className="mx-auto max-w-[48rem] py-14 md:py-20 lg:hidden">
        {ERAS.map((era, eraIdx) => (
          <article
            key={`mobile-${eraIdx}`}
            className="grid gap-7 py-12 first:pt-0 last:pb-0 md:gap-x-12 md:py-16 md:grid-cols-[minmax(14rem,0.75fr)_minmax(0,1fr)] border-b border-white/10 last:border-b-0"
          >
            <div>
              <div className="flex flex-wrap gap-x-8 gap-y-5 justify-start">
                {era.years.map((y, idx) => (
                  <div key={y.label} className="flex items-center gap-5">
                    <AnimatedCrosshair
                      delay={0.1 * eraIdx + 0.1 * idx}
                      className="w-10 sm:w-12"
                    />
                    <p className="font-heading text-4xl sm:text-5xl font-normal text-white">
                      <TypeText
                        text={y.label}
                        delay={0.1 * eraIdx + 0.15 * idx}
                      />
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <motion.p
                className="font-body text-base text-white/70 leading-relaxed whitespace-pre-line"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT}
                transition={{ duration: 1, ease: EASE_OUT, delay: 0.2 }}
              >
                {era.copy}
              </motion.p>
            </div>
          </article>
        ))}
      </div>

      {/* DESKTOP PINNED STICKY RUNWAY (HIFI exact layout) */}
      <div className="mx-auto hidden max-w-[90rem] lg:block">
        {ERAS.map((era, eraIdx) => (
          <div
            key={`desktop-${eraIdx}`}
            className="relative flex min-h-[50em] items-start justify-center"
          >
            {/* Coordinate Years floating across Left & Right Rails */}
            <div className="pointer-events-none absolute inset-0 block w-full">
              {era.years.map((y, idx) => (
                <div
                  key={y.label}
                  className={`flex items-center gap-[clamp(1.5rem,2.8vw,3rem)] lg:absolute ${POSITIONS[y.position]}`}
                >
                  <AnimatedCrosshair
                    delay={0.1 * eraIdx + 0.1 * idx}
                    className="w-[3.25em]"
                  />
                  <p className="font-heading text-5xl lg:text-[4.5rem] tracking-tight font-normal text-white">
                    <TypeText
                      text={y.label}
                      delay={0.1 * eraIdx + 0.15 * idx}
                    />
                  </p>
                </div>
              ))}
            </div>

            {/* Sticky Center Narrative Column */}
            <div className="relative z-10 w-full max-w-[28rem] lg:sticky lg:top-[12em] lg:max-w-[25rem]">
              <motion.p
                className="font-body text-base lg:text-[17px] leading-[1.7] whitespace-pre-line text-white/70"
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT}
                transition={{ duration: 1, ease: EASE_OUT, delay: 0.2 }}
              >
                {era.copy}
              </motion.p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
