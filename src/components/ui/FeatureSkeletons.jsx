import React from 'react';
import { motion } from 'framer-motion';

// Common shimmer animation style for wireframe skeletons
const ShimmerOverlay = () => (
  <div 
    className="absolute inset-0 pointer-events-none shimmer-effect opacity-40 z-10" 
    aria-hidden="true" 
  />
);

/**
 * 1. GoalProgressSkeleton
 * Clean grey wireframe showing an autonomous goal & ledger tracker.
 */
export function GoalProgressSkeleton() {
  return (
    <div className="relative w-full max-w-[440px] flex items-center justify-center select-none py-6">
      {/* Background Tilted Calendar Wireframe Skeleton */}
      <motion.div
        initial={{ opacity: 0, y: 24, rotate: -3 }}
        whileInView={{ opacity: 1, y: 0, rotate: -2 }}
        viewport={{ once: true }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="absolute -top-3 -left-2 sm:left-2 w-[280px] sm:w-[320px] rounded-card bg-neutral-200/60 border border-black/[0.05] p-5 shadow-xs blur-[0.2px]"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="h-3 w-24 rounded bg-neutral-300" />
          <div className="h-4 w-12 rounded bg-neutral-300/70" />
        </div>
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: 14 }).map((_, i) => (
            <div key={i} className="h-6 rounded bg-neutral-300/40 flex items-center justify-center">
              <span className="w-2 h-2 rounded-indicator bg-neutral-400/50" />
            </div>
          ))}
        </div>
      </motion.div>

      {/* Foreground Main Goal Ledger Card */}
      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        whileHover={{ y: -4, transition: { duration: 0.3 } }}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full rounded-card bg-white border border-black/[0.08] p-6 shadow-[0_20px_50px_rgba(18,22,33,0.06)] overflow-hidden"
      >
        <ShimmerOverlay />

        {/* Card Header with Grey Icon and Line Skeletons */}
        <div className="flex items-center justify-between pb-4 border-b border-black/[0.06] mb-5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-neutral-200 shrink-0" />
            <div className="space-y-1.5">
              <div className="h-3.5 w-32 rounded bg-neutral-300" />
              <div className="h-2 w-20 rounded bg-neutral-200" />
            </div>
          </div>
          <div className="h-5 w-16 rounded bg-neutral-200" />
        </div>

        {/* Circular Progress Gauge & Summary Metric Wireframe in Neutral Grey */}
        <div className="flex items-center gap-5 p-4 rounded-control bg-neutral-50 border border-black/[0.04] mb-5">
          <div className="relative w-12 h-12 shrink-0 flex items-center justify-center">
            <svg className="w-12 h-12 -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-neutral-200"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-neutral-400"
                strokeDasharray="68, 100"
                strokeWidth="3.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-2.5 h-2.5 rounded-indicator bg-neutral-400" />
            </div>
          </div>
          <div className="flex-1 space-y-2">
            <div className="h-3 w-3/4 rounded bg-neutral-300" />
            <div className="h-2 w-1/2 rounded bg-neutral-200" />
          </div>
        </div>

        {/* Wireframe Checklist Rows */}
        <div className="space-y-2.5">
          {[
            { w1: 'w-4/5', w2: 'w-1/3' },
            { w1: 'w-3/4', w2: 'w-1/4' },
            { w1: 'w-5/6', w2: 'w-2/5' },
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-3 rounded-lg bg-neutral-50/70 border border-black/[0.03]"
            >
              <div className="flex items-center gap-3 flex-1">
                <div className="w-4 h-4 rounded bg-neutral-300 shrink-0" />
                <div className={`h-2.5 ${item.w1} rounded bg-neutral-300`} />
              </div>
              <div className={`h-2 ${item.w2} rounded bg-neutral-200 shrink-0 ml-3`} />
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

/**
 * 2. VaultEnclaveSkeleton
 * Clean grey wireframe showing an on-device secure credential store.
 */
export function VaultEnclaveSkeleton() {
  return (
    <div className="relative w-full max-w-[440px] flex items-center justify-center select-none py-6">
      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        whileHover={{ y: -4, transition: { duration: 0.3 } }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full rounded-card bg-white border border-black/[0.08] p-6 shadow-[0_20px_50px_rgba(18,22,33,0.06)] overflow-hidden"
      >
        <ShimmerOverlay />

        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-black/[0.06] mb-5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-neutral-200 shrink-0" />
            <div className="space-y-1.5">
              <div className="h-3.5 w-36 rounded bg-neutral-300" />
              <div className="h-2 w-24 rounded bg-neutral-200" />
            </div>
          </div>
          <div className="h-5 w-20 rounded bg-neutral-200" />
        </div>

        {/* Central Credential Card Blueprint */}
        <div className="p-5 rounded-control bg-neutral-50 border border-black/[0.04] mb-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="h-3 w-28 rounded bg-neutral-300" />
            <div className="w-7 h-4 rounded bg-neutral-300" />
          </div>
          <div className="flex items-center gap-2 py-1">
            <div className="h-3 w-12 rounded bg-neutral-300/80" />
            <div className="h-3 w-12 rounded bg-neutral-300/80" />
            <div className="h-3 w-12 rounded bg-neutral-300/80" />
            <div className="h-3 w-16 rounded bg-neutral-400" />
          </div>
          <div className="flex items-center justify-between pt-1">
            <div className="h-2 w-20 rounded bg-neutral-200" />
            <div className="h-2 w-14 rounded bg-neutral-200" />
          </div>
        </div>

        {/* Security Checklist Wireframe Rows */}
        <div className="space-y-2.5">
          {[
            { w: 'w-3/4' },
            { w: 'w-2/3' },
            { w: 'w-4/5' },
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-3 rounded-lg bg-neutral-50/70 border border-black/[0.03]"
            >
              <div className="flex items-center gap-3 flex-1">
                <div className="w-4 h-4 rounded-tag bg-neutral-300 shrink-0" />
                <div className={`h-2.5 ${item.w} rounded bg-neutral-300`} />
              </div>
              <div className="h-2 w-12 rounded bg-neutral-200 shrink-0" />
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

/**
 * 3. ExecutionPolicySkeleton
 * Clean grey wireframe showing permission checkpoints and approval gates.
 */
export function ExecutionPolicySkeleton() {
  return (
    <div className="relative w-full max-w-[440px] flex items-center justify-center select-none py-6">
      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        whileHover={{ y: -4, transition: { duration: 0.3 } }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full rounded-card bg-white border border-black/[0.08] p-6 shadow-[0_20px_50px_rgba(18,22,33,0.06)] overflow-hidden"
      >
        <ShimmerOverlay />

        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-black/[0.06] mb-5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-neutral-200 shrink-0" />
            <div className="space-y-1.5">
              <div className="h-3.5 w-32 rounded bg-neutral-300" />
              <div className="h-2 w-20 rounded bg-neutral-200" />
            </div>
          </div>
          <div className="h-5 w-18 rounded bg-neutral-200" />
        </div>

        {/* Sandbox Gate Blueprint */}
        <div className="p-4 rounded-control bg-neutral-50 border border-black/[0.04] mb-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="h-3 w-36 rounded bg-neutral-300" />
            <div className="h-3 w-16 rounded bg-neutral-200" />
          </div>
          <div className="space-y-1.5">
            <div className="h-2 w-full rounded bg-neutral-200" />
            <div className="h-2 w-5/6 rounded bg-neutral-200" />
          </div>
          <div className="flex items-center gap-3 pt-2">
            <div className="h-7 w-20 rounded-lg bg-neutral-300 shrink-0" />
            <div className="h-7 w-20 rounded-lg bg-neutral-200 shrink-0" />
          </div>
        </div>

        {/* Audit Log Wireframe Rows */}
        <div className="space-y-2.5">
          {[
            { w: 'w-4/5', time: 'w-10' },
            { w: 'w-3/5', time: 'w-8' },
            { w: 'w-2/3', time: 'w-10' },
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-3 rounded-lg bg-neutral-50/70 border border-black/[0.03]"
            >
              <div className="flex items-center gap-3 flex-1">
                <div className="w-3.5 h-3.5 rounded bg-neutral-300 shrink-0" />
                <div className={`h-2.5 ${item.w} rounded bg-neutral-300`} />
              </div>
              <div className={`h-2 ${item.time} rounded bg-neutral-200 shrink-0`} />
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

/**
 * 4. CommunicationRouterSkeleton
 * Clean grey wireframe showing local message router & conversation queues.
 */
export function CommunicationRouterSkeleton() {
  return (
    <div className="relative w-full max-w-[440px] flex items-center justify-center select-none py-6">
      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        whileHover={{ y: -4, transition: { duration: 0.3 } }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full rounded-card bg-white border border-black/[0.08] p-6 shadow-[0_20px_50px_rgba(18,22,33,0.06)] overflow-hidden"
      >
        <ShimmerOverlay />

        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-black/[0.06] mb-5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-neutral-200 shrink-0" />
            <div className="space-y-1.5">
              <div className="h-3.5 w-36 rounded bg-neutral-300" />
              <div className="h-2 w-24 rounded bg-neutral-200" />
            </div>
          </div>
          <div className="h-5 w-16 rounded bg-neutral-200" />
        </div>

        {/* Message Thread Wireframe Bubble Left */}
        <div className="flex items-start gap-3 mb-4">
          <div className="w-7 h-7 rounded-control bg-neutral-300 shrink-0 mt-0.5" />
          <div className="p-3.5 rounded-card rounded-tl-sm bg-neutral-100 border border-black/[0.04] space-y-1.5 max-w-[80%]">
            <div className="h-2.5 w-36 rounded bg-neutral-300" />
            <div className="h-2.5 w-24 rounded bg-neutral-200" />
          </div>
        </div>

        {/* Message Thread Wireframe Bubble Right */}
        <div className="flex items-start justify-end gap-3 mb-5">
          <div className="p-3.5 rounded-card rounded-tr-sm bg-neutral-200/80 border border-black/[0.04] space-y-1.5 max-w-[80%]">
            <div className="h-2.5 w-40 rounded bg-neutral-400" />
            <div className="h-2.5 w-28 rounded bg-neutral-300" />
          </div>
          <div className="w-7 h-7 rounded-control bg-neutral-300 shrink-0 mt-0.5" />
        </div>

        {/* Bottom Input Area Skeleton */}
        <div className="flex items-center gap-3 p-2.5 rounded-control bg-neutral-50 border border-black/[0.05]">
          <div className="h-3 flex-1 rounded bg-neutral-200" />
          <div className="w-7 h-7 rounded-lg bg-neutral-300 shrink-0" />
        </div>
      </motion.div>
    </div>
  );
}

/**
 * 5. BrowserSandboxSkeleton
 * Clean grey wireframe showing an isolated browser runtime.
 */
export function BrowserSandboxSkeleton() {
  return (
    <div className="relative w-full max-w-[440px] flex items-center justify-center select-none py-6">
      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        whileHover={{ y: -4, transition: { duration: 0.3 } }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full rounded-card bg-white border border-black/[0.08] shadow-[0_20px_50px_rgba(18,22,33,0.06)] overflow-hidden"
      >
        <ShimmerOverlay />

        {/* Browser Top Window Bar */}
        <div className="h-10 px-4 bg-neutral-50 border-b border-black/[0.06] flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-indicator bg-neutral-300" />
            <span className="w-2.5 h-2.5 rounded-indicator bg-neutral-300" />
            <span className="w-2.5 h-2.5 rounded-indicator bg-neutral-300" />
          </div>
          <div className="h-5 w-40 rounded-tag bg-neutral-200 border border-black/[0.03]" />
          <div className="w-4 h-4 rounded bg-neutral-200" />
        </div>

        {/* Browser Page Body */}
        <div className="p-6 space-y-4">
          <div className="flex items-center gap-3 pb-3 border-b border-black/[0.04]">
            <div className="w-9 h-9 rounded-lg bg-neutral-200 shrink-0" />
            <div className="space-y-1.5 flex-1">
              <div className="h-3 w-32 rounded bg-neutral-300" />
              <div className="h-2 w-20 rounded bg-neutral-200" />
            </div>
            <div className="h-6 w-14 rounded bg-neutral-200" />
          </div>

          {/* Page Wireframe Content */}
          <div className="space-y-2">
            <div className="h-2.5 w-full rounded bg-neutral-200" />
            <div className="h-2.5 w-5/6 rounded bg-neutral-200" />
            <div className="h-2.5 w-3/4 rounded bg-neutral-200" />
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="h-16 rounded-lg bg-neutral-100 border border-black/[0.04] p-3 space-y-2">
              <div className="h-2.5 w-3/4 rounded bg-neutral-300" />
              <div className="h-2 w-1/2 rounded bg-neutral-200" />
            </div>
            <div className="h-16 rounded-lg bg-neutral-100 border border-black/[0.04] p-3 space-y-2">
              <div className="h-2.5 w-2/3 rounded bg-neutral-300" />
              <div className="h-2 w-1/2 rounded bg-neutral-200" />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
