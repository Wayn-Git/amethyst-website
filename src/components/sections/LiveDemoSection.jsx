import React from 'react';
import { motion } from 'motion/react';
import { enter, SCROLL_VIEWPORT } from '../../lib/reveal';

export default function LiveDemoSection() {
  return (
    <section
      id="demo"
      className="relative w-full py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-canvas text-ink border-t border-black/[0.06] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Heading & Subtext */}
        <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-20">
          <motion.h2
            variants={enter}
            initial="hidden"
            whileInView="visible"
            viewport={SCROLL_VIEWPORT}
            className="font-heading font-medium text-3xl sm:text-4xl md:text-5xl text-ink tracking-tight leading-[1.12] mb-5 [text-wrap:balance]"
          >
            Full workspace runtime, zero remote handoffs.
          </motion.h2>

          <motion.p
            variants={enter}
            initial="hidden"
            whileInView="visible"
            viewport={SCROLL_VIEWPORT}
            className="font-body text-base sm:text-lg text-neutral-600 leading-relaxed max-w-2xl mx-auto"
          >
            Every mutating command, disk modification, or API invocation runs through a
            deterministic permission checkpoint. Nothing modifies your files without your explicit permission.
          </motion.p>
        </div>

        {/* ===================================================================
            ARCHITECTURAL GREY WIREFRAME SKELETON
           =================================================================== */}
        <motion.div
          aria-hidden="true"
          variants={enter}
          initial="hidden"
          whileInView="visible"
          viewport={SCROLL_VIEWPORT}
          className="relative max-w-5xl mx-auto rounded-card bg-white border border-black/[0.08] shadow-[0_12px_40px_rgba(18,22,33,0.04)] overflow-hidden select-none"
        >
          {/* Subtle Ambient Shimmer */}
          <div className="absolute inset-0 pointer-events-none shimmer-effect opacity-35 z-10" />

          {/* Clean Wireframe Header Bar */}
          <div className="h-11 px-5 bg-neutral-100/80 border-b border-black/[0.06] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-indicator bg-neutral-300" />
              <span className="w-2.5 h-2.5 rounded-indicator bg-neutral-300" />
              <span className="w-2.5 h-2.5 rounded-indicator bg-neutral-300" />
            </div>

            <div className="h-5 w-40 sm:w-52 rounded-tag bg-neutral-200/80 border border-black/[0.04]" />

            <div className="h-4 w-14 rounded-tag bg-neutral-200" />
          </div>

          {/* Canvas Skeleton Body */}
          <div className="p-6 sm:p-8 space-y-6 sm:space-y-8">
            {/* 1. Header Skeleton Row */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-black/[0.06]">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-control bg-neutral-200 shrink-0" />
                <div className="space-y-2">
                  <div className="h-4 w-48 sm:w-56 rounded bg-neutral-300" />
                  <div className="h-2.5 w-36 sm:w-64 rounded bg-neutral-200" />
                </div>
              </div>

              <div className="h-8 w-44 rounded-control bg-neutral-100 border border-black/[0.06]" />
            </div>

            {/* 2. Three Wireframe Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {[
                { titleW: 'w-32', line1W: 'w-full', line2W: 'w-4/5' },
                { titleW: 'w-28', line1W: 'w-11/12', line2W: 'w-3/4' },
                { titleW: 'w-36', line1W: 'w-full', line2W: 'w-5/6' },
              ].map((card, i) => (
                <div
                  key={i}
                  className="rounded-control border border-black/[0.06] bg-neutral-100/70 p-5 space-y-3"
                >
                  <div className="w-9 h-9 rounded-control bg-neutral-200 border border-black/[0.04]" />
                  <div className={`h-3.5 ${card.titleW} rounded bg-neutral-300`} />
                  <div className="space-y-1.5 pt-1">
                    <div className={`h-2 ${card.line1W} rounded bg-neutral-200`} />
                    <div className={`h-2 ${card.line2W} rounded bg-neutral-200`} />
                  </div>
                </div>
              ))}
            </div>

            {/* 3. Lower Wireframe Split: Task Rail + Stream Panel */}
            <div className="flex flex-col md:flex-row gap-5 pt-2">
              {/* Left Rail Skeleton */}
              <div className="w-full md:w-1/3 space-y-2.5">
                {[
                  { labelW: 'w-28', badgeW: 'w-14' },
                  { labelW: 'w-32', badgeW: 'w-12' },
                  { labelW: 'w-24', badgeW: 'w-14' },
                  { labelW: 'w-30', badgeW: 'w-12' },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-control bg-neutral-100/80 border border-black/[0.05] flex items-center justify-between"
                  >
                    <div className={`h-2.5 ${item.labelW} rounded bg-neutral-300`} />
                    <div className={`h-4 ${item.badgeW} rounded-tag bg-neutral-200`} />
                  </div>
                ))}
              </div>

              {/* Right Panel Wireframe */}
              <div className="flex-1 rounded-card bg-neutral-100 border border-black/[0.06] p-5 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-black/[0.06]">
                  <div className="h-2.5 w-32 rounded bg-neutral-300" />
                  <div className="h-2.5 w-16 rounded bg-neutral-200" />
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-3 h-3 rounded-indicator bg-neutral-300 shrink-0" />
                    <div className="h-2.5 w-3/4 rounded bg-neutral-200" />
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="w-3 h-3 rounded-indicator bg-neutral-300 shrink-0" />
                    <div className="h-2.5 w-2/3 rounded bg-neutral-200" />
                  </div>
                  <div className="p-3.5 rounded-control bg-white border border-black/[0.05] space-y-2">
                    <div className="h-2.5 w-5/6 rounded bg-neutral-300/80" />
                    <div className="h-2 w-1/2 rounded bg-neutral-200" />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div className="h-2 w-40 rounded bg-neutral-200" />
                  <div className="h-2 w-24 rounded bg-neutral-300" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
