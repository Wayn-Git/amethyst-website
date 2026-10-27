import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import AnimatedCrosshair from './components/AnimatedCrosshair';

function TimelineBlockDesktop({
  leftYear,
  rightYear,
  text,
}) {
  const blockRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: blockRef,
    offset: ['start 75%', 'end 25%'],
  });

  const opacity = useTransform(scrollYProgress, [0.1, 0.45, 0.85, 1], [0.15, 1, 1, 0.25]);
  const y = useTransform(scrollYProgress, [0.1, 0.45], [24, 0]);

  return (
    <div
      ref={blockRef}
      className="relative flex min-h-[46rem] items-start justify-center border-b border-white/[0.08] last:border-b-0 py-16"
    >
      {/* Floating Coordinate Years across Left & Right rails */}
      <div className="pointer-events-none absolute inset-0 block w-full">
        {/* Left Year Marker */}
        {leftYear && (
          <div className="flex items-center gap-4 lg:gap-6 lg:absolute lg:left-0 lg:top-12">
            <AnimatedCrosshair active={true} color="#D5F278" />
            <p className="font-heading font-normal text-5xl lg:text-7xl tracking-tight text-white">
              <span className="font-mono text-sm tracking-widest text-[#D5F278] mr-2 align-middle">
                ERA
              </span>
              {leftYear}
            </p>
          </div>
        )}

        {/* Right Year Marker */}
        {rightYear && (
          <div className="flex items-center gap-4 lg:gap-6 lg:absolute lg:bottom-12 lg:right-4">
            <AnimatedCrosshair active={true} color="#D5F278" />
            <p className="font-heading font-normal text-5xl lg:text-7xl tracking-tight text-white">
              <span className="font-mono text-sm tracking-widest text-[#D5F278] mr-2 align-middle">
                ERA
              </span>
              {rightYear}
            </p>
          </div>
        )}
      </div>

      {/* Center Sticky Editorial Column */}
      <motion.div
        style={{ opacity, y }}
        className="relative z-10 w-full max-w-[28rem] lg:sticky lg:top-[16em] lg:max-w-[26rem] my-auto pt-24 lg:pt-0"
      >
        <p className="font-body text-base lg:text-[17px] leading-[1.7] text-white/75 whitespace-pre-line tracking-normal">
          {text}
        </p>
      </motion.div>
    </div>
  );
}

/**
 * TimelineRunway
 * Pinned multi-epoch sticky scroll runway mapping the evolution of computing
 * and the shift to Amethyst's local AI operating system.
 */
export default function TimelineRunway() {
  const runwayRef = useRef(null);

  const eras = [
    {
      leftYear: '1969',
      rightYear: '1984',
      text: "For fifty years, computing was built on the assumption that software was passive. Programs could store, calculate, or fetch — but they couldn't think.\n\nThe industry built databases, compilers, and pipelines whose only job was to push instructions from one register to another.",
    },
    {
      leftYear: '2007',
      rightYear: '2023',
      text: "We believe remote cloud APIs are the end of that model. They rent intelligence by the token — fragile, surveilled, and trapped behind corporate silos with zero true ownership.\n\nBut the world had no local-first runtime built for intelligence that lives on your own metal.",
    },
    {
      leftYear: '2026',
      rightYear: null,
      text: "In the future, developers won't wire LLMs into separate cloud services — they will build software with sovereign agents that have local memory, native filesystem authority, and zero telemetry.\n\nThe next major operating system won't just run apps… it will think with you.\n\nThat's Amethyst.",
    },
  ];

  return (
    <section
      id="timeline-runway"
      ref={runwayRef}
      className="relative w-full bg-black px-6 sm:px-10 lg:px-16 text-white overflow-hidden border-t border-white/10"
    >
      {/* DESKTOP STICKY PINNED LAYOUT */}
      <div className="mx-auto hidden max-w-[90rem] lg:block">
        {eras.map((era, i) => (
          <TimelineBlockDesktop
            key={`era-desktop-${i}`}
            leftYear={era.leftYear}
            rightYear={era.rightYear}
            text={era.text}
            isLast={i === eras.length - 1}
          />
        ))}
      </div>

      {/* MOBILE NATURAL STACKED LAYOUT */}
      <div className="mx-auto max-w-[48rem] py-16 md:py-24 lg:hidden">
        {eras.map((era, i) => (
          <article
            key={`era-mobile-${i}`}
            className="grid gap-6 py-12 first:pt-0 last:pb-0 border-b border-white/10 last:border-b-0"
          >
            {/* Year Badges */}
            <div className="flex flex-wrap gap-6 items-center">
              {era.leftYear && (
                <div className="flex items-center gap-3">
                  <AnimatedCrosshair className="w-7 h-7 shrink-0" color="#D5F278" />
                  <span className="font-heading text-4xl sm:text-5xl text-white font-normal">
                    {era.leftYear}
                  </span>
                </div>
              )}
              {era.rightYear && (
                <div className="flex items-center gap-3">
                  <AnimatedCrosshair className="w-7 h-7 shrink-0" color="#D5F278" />
                  <span className="font-heading text-4xl sm:text-5xl text-white font-normal">
                    {era.rightYear}
                  </span>
                </div>
              )}
            </div>

            {/* Editorial Body */}
            <div>
              <p className="font-body text-base text-white/75 leading-relaxed whitespace-pre-line">
                {era.text}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
