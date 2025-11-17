import React from 'react';
import { motion } from 'framer-motion';
import { enter, SCROLL_VIEWPORT } from '../../lib/reveal';

export default function LiveDemoSection() {
  return (
    <section
      id="demo"
      className="relative w-full py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#F7F7F5] text-[#181F2F] border-t border-black/[0.06] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Heading & Subtext */}
        <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-20">

          <motion.h2
            variants={enter}
            initial="hidden"
            whileInView="visible"
            viewport={SCROLL_VIEWPORT}
            className="font-heading font-normal text-3xl sm:text-5xl md:text-6xl text-[#181F2F] tracking-tight leading-[1.08] mb-5"
          >
            Full workspace runtime,{' '}
            <span className="font-light text-neutral-500 italic">zero remote handoffs.</span>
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
            COMPLETE GREY SKELETON
            Simple, clean, beautiful architectural wireframe container
           =================================================================== */}
        <motion.div
          variants={enter}
          initial="hidden"
          whileInView="visible"
          viewport={SCROLL_VIEWPORT}
          className="relative max-w-5xl mx-auto rounded-2xl bg-white border border-black/[0.08] shadow-[0_20px_50px_rgba(18,22,33,0.06)] overflow-hidden select-none"
        >
          {/* Subtle Ambient Shimmer */}
          <div className="absolute inset-0 pointer-events-none shimmer-effect opacity-40 z-10" />

          {/* Clean Window Title Bar */}
          <div className="h-11 px-4 bg-neutral-50 border-b border-black/[0.06] flex items-center justify-between">
            {/* 3 Grey Window Controls */}
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-300 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-300 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-300 inline-block" />
            </div>

            {/* Centered Search / URL Bar Skeleton */}
            <div className="h-5 w-44 sm:w-64 rounded-md bg-neutral-200/70 border border-black/[0.03]" />

            {/* Right Status Pill Skeleton */}
            <div className="h-5 w-14 rounded-full bg-neutral-200/70" />
          </div>

          {/* Skeleton Canvas Body */}
          <div className="p-6 sm:p-8 space-y-6 sm:space-y-8">
            {/* 1. Header Row Skeleton */}
            <div className="flex items-center justify-between pb-6 border-b border-black/[0.06]">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-neutral-200 shrink-0" />
                <div className="space-y-2">
                  <div className="h-4 w-36 sm:w-48 rounded-md bg-neutral-300" />
                  <div className="h-2.5 w-24 sm:w-32 rounded-md bg-neutral-200" />
                </div>
              </div>
              <div className="h-9 w-24 sm:w-28 rounded-lg bg-neutral-200 shrink-0" />
            </div>

            {/* 2. Three Cards Grid Skeleton */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              <div className="rounded-xl border border-black/[0.06] bg-neutral-50/80 p-5 space-y-3.5">
                <div className="w-9 h-9 rounded-lg bg-neutral-200" />
                <div className="h-3 w-3/4 rounded bg-neutral-300" />
                <div className="space-y-1.5">
                  <div className="h-2 w-full rounded bg-neutral-200" />
                  <div className="h-2 w-4/5 rounded bg-neutral-200" />
                </div>
              </div>

              <div className="rounded-xl border border-black/[0.06] bg-neutral-50/80 p-5 space-y-3.5">
                <div className="w-9 h-9 rounded-lg bg-neutral-200" />
                <div className="h-3 w-2/3 rounded bg-neutral-300" />
                <div className="space-y-1.5">
                  <div className="h-2 w-full rounded bg-neutral-200" />
                  <div className="h-2 w-3/5 rounded bg-neutral-200" />
                </div>
              </div>

              <div className="rounded-xl border border-black/[0.06] bg-neutral-50/80 p-5 space-y-3.5">
                <div className="w-9 h-9 rounded-lg bg-neutral-200" />
                <div className="h-3 w-4/5 rounded bg-neutral-300" />
                <div className="space-y-1.5">
                  <div className="h-2 w-full rounded bg-neutral-200" />
                  <div className="h-2 w-1/2 rounded bg-neutral-200" />
                </div>
              </div>
            </div>

            {/* 3. Lower Content Split Skeleton */}
            <div className="flex flex-col md:flex-row gap-5 pt-2">
              {/* Left Side Rail Skeleton */}
              <div className="w-full md:w-1/3 space-y-2.5">
                <div className="h-9 w-full rounded-lg bg-neutral-100 border border-black/[0.04]" />
                <div className="h-9 w-full rounded-lg bg-neutral-100 border border-black/[0.04]" />
                <div className="h-9 w-full rounded-lg bg-neutral-100 border border-black/[0.04]" />
                <div className="h-9 w-full rounded-lg bg-neutral-100 border border-black/[0.04]" />
              </div>

              {/* Right Content Area Skeleton */}
              <div className="flex-1 rounded-xl border border-black/[0.06] bg-neutral-50/60 p-5 space-y-4">
                <div className="h-20 sm:h-24 w-full rounded-lg bg-neutral-200/70" />
                <div className="space-y-2">
                  <div className="h-2.5 w-full rounded bg-neutral-200" />
                  <div className="h-2.5 w-5/6 rounded bg-neutral-200" />
                  <div className="h-2.5 w-3/4 rounded bg-neutral-200" />
                  <div className="h-2.5 w-1/2 rounded bg-neutral-200" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
