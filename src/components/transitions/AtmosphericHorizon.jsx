import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

/**
 * AtmosphericHorizon
 * Celestial curved planetary horizon dome inspired by UnitedCarriers and orbital sunrise.
 * Utilizes the high-resolution optical diffusion texture (/hero-blur.png)
 * enhanced with Amethyst violet (#873FFF) glowing ionosphere drop-shadow,
 * cyan atmospheric corona, and seamless daylight fusion.
 */
export default function AtmosphericHorizon({ className = '', theme = 'light' }) {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Subtle atmospheric scale & glow as user scrolls past hero
  const domeScale = useTransform(scrollYProgress, [0, 0.6], [1.02, 1.14]);
  const coronaOpacity = useTransform(scrollYProgress, [0, 0.35], [0.8, 1]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full pointer-events-none select-none overflow-hidden ${className}`}
      style={{
        // 58vh astronomical sunrise dome creates seamless optical bridge between hero and about
        height: 'clamp(460px, 58vh, 620px)',
        marginBottom: '-1px',
        isolation: 'isolate',
      }}
    >
      {/* 1. Ambient Planetary Corona (Deep Violet/Cyan Space Glow expanding outward) */}
      <motion.div
        style={{ opacity: coronaOpacity }}
        className="absolute inset-x-0 bottom-0 w-full h-full pointer-events-none will-change-transform"
      >
        <div
          className="w-full h-full"
          style={{
            background:
              'radial-gradient(ellipse 80% 65% at 50% 100%, rgba(135, 63, 255, 0.45) 0%, rgba(56, 189, 248, 0.3) 40%, rgba(14, 19, 31, 0.05) 65%, transparent 80%)',
          }}
        />
      </motion.div>

      {/* 2. Authentic High-Res Optical Atmospheric Horizon Dome */}
      <motion.div
        style={{
          transformOrigin: '50% 100%',
          scale: domeScale,
          transform: 'scale(1.15, 0.9) translate3d(0, 0, 0)',
          filter: 'drop-shadow(0 -10px 24px rgba(135, 63, 255, 0.7)) drop-shadow(0 -2px 10px rgba(56, 189, 248, 0.55))',
        }}
        className="absolute inset-0 w-full h-full pointer-events-none will-change-transform flex items-end justify-center"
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
        className="absolute inset-x-0 bottom-[16%] sm:bottom-[20%] h-[90px] pointer-events-none will-change-transform"
      >
        <div
          className="w-full h-full"
          style={{
            background:
              'radial-gradient(ellipse 55% 45% at 50% 100%, rgba(255, 255, 255, 0.9) 0%, rgba(135, 63, 255, 0.3) 45%, transparent 75%)',
          }}
        />
      </motion.div>

      {/* 4. Seamless Base Fusion: Smooth blend into Amethyst canvas (light or dark) */}
      <div
        className="absolute inset-x-0 bottom-0 h-28 pointer-events-none"
        style={{
          background:
            theme === 'dark'
              ? 'linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.85) 60%, #000000 100%)'
              : 'linear-gradient(to bottom, rgba(245, 246, 244, 0) 0%, rgba(245, 246, 244, 0.85) 60%, #F7F7F5 100%)',
        }}
      />
    </div>
  );
}
