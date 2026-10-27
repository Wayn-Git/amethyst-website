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
  const domeScale = useTransform(scrollYProgress, [0, 0.6], [1.1, 1.25]);
  const coronaOpacity = useTransform(scrollYProgress, [0, 0.45], [0.65, 1]);
  const glowY = useTransform(scrollYProgress, [0, 0.6], [20, 0]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full pointer-events-none select-none overflow-hidden ${className}`}
      style={{
        // 143rem scale aligned with UnitedCarriers' 1430px astronomical light dome
        height: 'clamp(850px, 115vh, 1360px)',
        marginBottom: '-1px',
        isolation: 'isolate',
      }}
    >
      {/* 1. Ambient Planetary Corona (Deep Violet/Cyan Space Glow expanding outward) */}
      <motion.div
        style={{ opacity: coronaOpacity, y: glowY }}
        className="absolute inset-x-0 bottom-0 w-full h-[85%] pointer-events-none will-change-transform"
      >
        <div
          className="w-full h-full"
          style={{
            background:
              'radial-gradient(ellipse 80% 65% at 50% 100%, rgba(135, 63, 255, 0.48) 0%, rgba(56, 189, 248, 0.28) 40%, rgba(14, 19, 31, 0.08) 65%, rgba(0, 0, 0, 0) 80%)',
          }}
        />
      </motion.div>

      {/* 2. Authentic High-Res Optical Atmospheric Horizon Dome */}
      <motion.div
        style={{
          transformOrigin: '50% 100%',
          scale: domeScale,
          filter: 'drop-shadow(0 -10px 24px rgba(135, 63, 255, 0.65))',
        }}
        className="absolute inset-0 w-full h-full pointer-events-none will-change-transform"
      >
        <img
          src="/hero-blur.png"
          alt=""
          loading="eager"
          decoding="async"
          className="w-full h-full object-cover object-bottom block"
        />
      </motion.div>

      {/* 3. Luminous Apex Highlight (Subtle orbital rim brightness along center) */}
      <motion.div
        style={{ opacity: coronaOpacity }}
        className="absolute inset-x-0 bottom-[18%] sm:bottom-[22%] h-[130px] pointer-events-none will-change-transform"
      >
        <div
          className="w-full h-full"
          style={{
            background:
              'radial-gradient(ellipse 55% 45% at 50% 100%, rgba(255, 255, 255, 0.85) 0%, rgba(135, 63, 255, 0.25) 45%, transparent 75%)',
          }}
        />
      </motion.div>

      {/* 4. Seamless Base Fusion: Smooth blend into Amethyst daylight canvas (#F5F6F4 / #F7F7F5) */}
      <div
        className="absolute inset-x-0 bottom-0 h-40 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(245, 246, 244, 0) 0%, rgba(245, 246, 244, 0.75) 60%, #F5F6F4 100%)',
        }}
      />
    </div>
  );
}
