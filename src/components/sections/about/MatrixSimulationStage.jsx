import React from 'react';
import { motion } from 'framer-motion';
import AnimatedCrosshair from './components/AnimatedCrosshair';
import TypeText from './components/TypeText';
import { fadeUp, EASE_OUT, VIEWPORT } from './components/motion-tokens';

function BorderDivider({ variant }) {
  const isBottom = variant === 'bottom';
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute w-full"
      style={{
        height: '0.02em',
        backgroundColor: '#d9d9d9',
        ...(isBottom ? { bottom: 0, left: 0, top: 'auto' } : { top: 0, left: 0 }),
        transformOrigin: isBottom ? '100% 50%' : '0% 50%',
      }}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT}
      transition={{ duration: 1.2, ease: EASE_OUT }}
    />
  );
}

/**
 * MatrixSimulationStage
 * Exact replication of HIFI Section 4 with looping unicode matrix video,
 * animated crosshairs, border scale lines, and centered thesis statement.
 */
export default function MatrixSimulationStage() {
  return (
    <section
      id="matrix-simulation"
      className="relative overflow-hidden bg-black text-white"
      style={{ padding: '4em 2.15em' }}
    >
      {/* Background Looping Unicode Matrix Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="pointer-events-none absolute"
        src="/assets/unicode-matrix.mp4"
        style={{
          inset: '4.63em 0 0',
          width: '100%',
          maxWidth: '87.94em',
          height: '48.75em',
          objectFit: 'cover',
          left: '50%',
          transform: 'translateX(-50%)',
        }}
      />

      {/* Stage Container */}
      <div
        className="relative mx-auto flex flex-col items-center justify-center"
        style={{
          width: '100%',
          maxWidth: '82.25em',
          minHeight: '50em',
          padding: '4em',
          gap: '1.5em',
        }}
      >
        {/* Top-Left 'By 2040' in Accent Lime */}
        <div className="absolute" style={{ top: '2.63em', left: '4em' }}>
          <p className="font-heading text-2xl sm:text-3xl text-[#D5F278] font-normal">
            <TypeText text="By 2040" delay={0.2} />
          </p>
        </div>

        {/* Top-Left Corner Reticle */}
        <div className="absolute top-4 left-4 opacity-60">
          <AnimatedCrosshair delay={0.3} className="w-[2em]" />
        </div>

        {/* Bottom-Right Corner Reticle */}
        <div className="absolute right-4 bottom-4 opacity-60">
          <AnimatedCrosshair delay={0.4} className="w-[2em]" />
        </div>

        {/* Centered Cognitive Thesis Statement */}
        <motion.p
          className="font-heading text-2xl sm:text-3xl md:text-4xl text-center text-white/80 max-w-[20em] leading-snug font-normal"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          transition={{ duration: 1, ease: EASE_OUT, delay: 0.3 }}
        >
          Intelligence won't feel like an external system anymore — it will feel like cognition.
        </motion.p>

        {/* Top & Bottom Hairline Scale Dividers */}
        <BorderDivider variant="top" />
        <BorderDivider variant="bottom" />
      </div>
    </section>
  );
}
