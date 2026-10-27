import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

/**
 * AtmosphericHorizon
 * Celestial curved planetary horizon dome inspired by UnitedCarriers and orbital sunrise.
 * Utilizes the high-resolution optical diffusion texture (/hero-blur.png)
 * enhanced with Amethyst violet (#873FFF) glowing ionosphere drop-shadow,
 * cyan atmospheric corona, and seamless daylight fusion.
 */
export default function AtmosphericHorizon({ className = '' }) {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Dynamic atmospheric scale & glow based on scroll elevation
  const domeScale = useTransform(scrollYProgress, [0, 0.7], [1.02, 1.18]);
  const coronaOpacity = useTransform(scrollYProgress, [0, 0.4], [0.75, 1]);
  const glowY = useTransform(scrollYProgress, [0, 0.7], [15, -10]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full pointer-events-none select-none overflow-hidden ${className}`}
      style={{
        // Responsive compact height so the blue sunrise arch is immediately visible without dead scroll
        height: 'clamp(440px, 55vh, 620px)',
        marginBottom: '-1px',
        isolation: 'isolate',
      }}
    >
      {/* 1. Ambient Planetary Corona (Deep Violet/Cyan Space Glow expanding outward) */}
      <motion.div
        style={{ opacity: coronaOpacity, y: glowY }}
        className="absolute inset-x-0 bottom-0 w-full h-[95%] pointer-events-none will-change-transform"
      >
        <div
          className="w-full h-full"
          style={{
            background:
              'radial-gradient(ellipse 85% 70% at 50% 100%, rgba(135, 63, 255, 0.55) 0%, rgba(56, 189, 248, 0.35) 42%, rgba(14, 19, 31, 0.05) 70%, transparent 85%)',
          }}
        />
      </motion.div>

      {/* 2. Authentic High-Res Optical Atmospheric Horizon Dome */}
      <motion.div
        style={{
          transformOrigin: '50% 100%',
          scale: domeScale,
          filter: 'drop-shadow(0 -12px 28px rgba(135, 63, 255, 0.75))',
        }}
        className="absolute inset-0 w-full h-full pointer-events-none will-change-transform flex items-end justify-center"
      >
        <img
          src="/hero-blur.png"
          alt=""
          loading="eager"
          decoding="async"
          className="w-full h-[120%] object-cover object-bottom block"
        />
      </motion.div>

      {/* 3. Luminous Apex Highlight (Subtle orbital rim brightness along center) */}
      <motion.div
        style={{ opacity: coronaOpacity }}
        className="absolute inset-x-0 bottom-[22%] sm:bottom-[28%] h-[110px] pointer-events-none will-change-transform"
      >
        <div
          className="w-full h-full"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 50% 100%, rgba(255, 255, 255, 0.9) 0%, rgba(135, 63, 255, 0.35) 45%, transparent 75%)',
          }}
        />
      </motion.div>

      {/* 4. Seamless Base Fusion: Smooth blend into Amethyst daylight canvas (#F5F6F4) */}
      <div
        className="absolute inset-x-0 bottom-0 h-36 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(245, 246, 244, 0) 0%, rgba(245, 246, 244, 0.85) 60%, #F5F6F4 100%)',
        }}
      />
    </div>
  );
}
