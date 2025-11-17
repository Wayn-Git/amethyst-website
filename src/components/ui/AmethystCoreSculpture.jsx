'use client';

import { useRef } from 'react';
import {
  motion,
  useScroll,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';

/**
 * AmethystCoreSculpture
 * Sequential 4-part scroll growth of the original Amethyst logo.
 * Completes all 4 stages by 56% scroll progress so the user has a long
 * hold window (56% -> 100%) to view and interact with the completed crystal.
 */
export default function AmethystCoreSculpture({
  scrollYProgress: externalScrollProgress,
  className = '',
}) {
  const containerRef = useRef(null);

  const { scrollYProgress: fallbackProgress } = useScroll({
    target: containerRef,
    offset: ['start 85%', 'end 20%'],
  });

  const activeScroll = externalScrollProgress || fallbackProgress;

  // Responsive, silky spring so scroll-scrubbing feels weighty but never lags behind the user
  const smoothScroll = useSpring(activeScroll, {
    stiffness: 95,
    damping: 24,
    mass: 0.55,
  });

  // =========================================================================
  // SHARD 1: BOTTOM V-CRADLE BASE (Scroll 0.00 -> 0.16)
  // =========================================================================
  const baseOpacity = useTransform(smoothScroll, [0, 0.15], [0.22, 1]);
  const baseScale = useTransform(smoothScroll, [0, 0.16], [0.74, 1]);
  const baseY = useTransform(smoothScroll, [0, 0.16], [30, 0]);

  // =========================================================================
  // SHARD 2: TALL CENTER OBELISK (Scroll 0.10 -> 0.30)
  // =========================================================================
  const centerOpacity = useTransform(smoothScroll, [0, 0.10, 0.29], [0.18, 0.25, 1]);
  const centerScaleY = useTransform(smoothScroll, [0, 0.10, 0.30], [0.66, 0.72, 1]);
  const centerScaleX = useTransform(smoothScroll, [0, 0.10, 0.30], [0.76, 0.82, 1]);
  const centerY = useTransform(smoothScroll, [0, 0.10, 0.30], [46, 36, 0]);

  // =========================================================================
  // SHARD 3: LEFT LAVENDER WING (Scroll 0.24 -> 0.44)
  // =========================================================================
  const leftOpacity = useTransform(smoothScroll, [0, 0.24, 0.43], [0.16, 0.24, 1]);
  const leftScale = useTransform(smoothScroll, [0, 0.24, 0.44], [0.72, 0.76, 1]);
  const leftX = useTransform(smoothScroll, [0, 0.24, 0.44], [32, 26, 0]);
  const leftY = useTransform(smoothScroll, [0, 0.24, 0.44], [26, 20, 0]);
  const leftRotate = useTransform(smoothScroll, [0, 0.24, 0.44], [8, 6, 0]);

  // =========================================================================
  // SHARD 4: RIGHT DEEP-VIOLET WING (Scroll 0.36 -> 0.56)
  // From 0.56 -> 1.00, the entire crystal holds at 100% full bloom!
  // =========================================================================
  const rightOpacity = useTransform(smoothScroll, [0, 0.36, 0.55], [0.16, 0.24, 1]);
  const rightScale = useTransform(smoothScroll, [0, 0.36, 0.56], [0.72, 0.76, 1]);
  const rightX = useTransform(smoothScroll, [0, 0.36, 0.56], [-32, -26, 0]);
  const rightY = useTransform(smoothScroll, [0, 0.36, 0.56], [26, 20, 0]);
  const rightRotate = useTransform(smoothScroll, [0, 0.36, 0.56], [-8, -6, 0]);

  // Gentle whole-crystal scale-up during the hold phase (0.56 -> 1.0)
  const completedHoldScale = useTransform(smoothScroll, [0, 0.56, 1], [0.94, 1.0, 1.05]);

  // Ambient Aura & Floor Shadow reach full intensity at 0.56 and hold
  const auraOpacity = useTransform(smoothScroll, [0, 0.35, 0.56], [0.15, 0.55, 0.95]);
  const auraScale = useTransform(smoothScroll, [0, 0.56, 1], [0.65, 1.1, 1.18]);
  const shadowScaleX = useTransform(smoothScroll, [0, 0.56], [0.55, 1.05]);
  const shadowOpacity = useTransform(smoothScroll, [0, 0.56], [0.18, 0.75]);

  // Interactive Mouse Parallax
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const springMouseX = useSpring(rawMouseX, { stiffness: 90, damping: 20 });
  const springMouseY = useSpring(rawMouseY, { stiffness: 90, damping: 20 });

  const rotateX = useTransform(springMouseY, [-0.5, 0.5], [9, -9]);
  const rotateY = useTransform(springMouseX, [-0.5, 0.5], [-11, 11]);
  const sheenX1 = useTransform(springMouseX, [-0.5, 0.5], ['5%', '60%']);
  const sheenX2 = useTransform(springMouseX, [-0.5, 0.5], ['40%', '95%']);

  const handlePointerMove = (e) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    rawMouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawMouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    rawMouseX.set(0);
    rawMouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative flex items-center justify-center select-none ${className}`}
      style={{ perspective: '1000px' }}
    >
      <motion.div
        style={{
          scale: completedHoldScale,
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative w-full max-w-[270px] sm:max-w-[300px] aspect-square flex items-center justify-center cursor-pointer will-change-transform"
      >
        {/* Scroll-Awakening Soft Violet Aura */}
        <motion.div
          style={{ scale: auraScale, opacity: auraOpacity }}
          className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-[#873FFF]/22 via-[#A855F7]/12 to-transparent blur-3xl"
        />

        {/* Original Amethyst Logo Decomposed into 4 Sequentially Growing Crystal Parts */}
        <svg
          viewBox="0 0 1024 1024"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full overflow-visible drop-shadow-[0_16px_32px_rgba(135,63,255,0.15)]"
        >
          <defs>
            {/* Authentic Center & Base Gradient */}
            <linearGradient
              id="amethyst-orig-center"
              x1="512"
              y1="26"
              x2="512"
              y2="998"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#9B55FF" />
              <stop offset="55%" stopColor="#8A44F9" />
              <stop offset="100%" stopColor="#823CF5" />
            </linearGradient>

            {/* Authentic Left Wing Gradient */}
            <linearGradient
              id="amethyst-orig-left"
              x1="150"
              y1="316"
              x2="436"
              y2="846"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#BD68EE" />
              <stop offset="55%" stopColor="#A551F4" />
              <stop offset="100%" stopColor="#8C3BF9" />
            </linearGradient>

            {/* Authentic Right Wing Gradient */}
            <linearGradient
              id="amethyst-orig-right"
              x1="874"
              y1="316"
              x2="588"
              y2="846"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#7716BD" />
              <stop offset="55%" stopColor="#6512A9" />
              <stop offset="100%" stopColor="#4A0D87" />
            </linearGradient>

            {/* Cursor-Driven Specular Glass Highlight */}
            <motion.linearGradient
              id="amethyst-sheen"
              x1={sheenX1}
              y1="0%"
              x2={sheenX2}
              y2="100%"
            >
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.04" />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.26" />
              <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </motion.linearGradient>

            {/* Subtle Top Specular Edge */}
            <linearGradient id="amethyst-rim" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.6" />
              <stop offset="50%" stopColor="#E9D5FF" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#873FFF" stopOpacity="0.1" />
            </linearGradient>
          </defs>

          {/* PART 3: LEFT WING SHARD (Grows 3rd: 0.24 -> 0.44) */}
          <motion.g
            style={{
              opacity: leftOpacity,
              scale: leftScale,
              x: leftX,
              y: leftY,
              rotate: leftRotate,
              transformOrigin: '436px 846px',
            }}
          >
            <path
              d="M 129 316 L 288 354 L 436 846 L 230 631 L 83 589 Z"
              fill="url(#amethyst-orig-left)"
              stroke="url(#amethyst-rim)"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <path
              d="M 129 316 L 288 354 L 436 846 L 230 631 L 83 589 Z"
              fill="url(#amethyst-sheen)"
            />
          </motion.g>

          {/* PART 4: RIGHT DEEP-VIOLET WING SHARD (Grows 4th: 0.36 -> 0.56) */}
          <motion.g
            style={{
              opacity: rightOpacity,
              scale: rightScale,
              x: rightX,
              y: rightY,
              rotate: rightRotate,
              transformOrigin: '588px 846px',
            }}
          >
            <path
              d="M 738 354 L 899 316 L 941 589 L 796 631 L 588 846 Z"
              fill="url(#amethyst-orig-right)"
              stroke="url(#amethyst-rim)"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <path
              d="M 738 354 L 899 316 L 941 589 L 796 631 L 588 846 Z"
              fill="url(#amethyst-sheen)"
            />
          </motion.g>

          {/* PART 2: TALL CENTER OBELISK SHARD (Grows 2nd: 0.10 -> 0.30) */}
          <motion.g
            style={{
              opacity: centerOpacity,
              scaleX: centerScaleX,
              scaleY: centerScaleY,
              y: centerY,
              transformOrigin: '512px 910px',
            }}
          >
            <path
              d="M 512 26 L 734 245 L 538 906 L 489 906 L 292 245 Z"
              fill="url(#amethyst-orig-center)"
              stroke="url(#amethyst-rim)"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <path
              d="M 512 26 L 734 245 L 538 906 L 489 906 L 292 245 Z"
              fill="url(#amethyst-sheen)"
            />
          </motion.g>

          {/* PART 1: BOTTOM V-CRADLE BASE (Grows 1st: 0.00 -> 0.16) */}
          <motion.g
            style={{
              opacity: baseOpacity,
              scale: baseScale,
              y: baseY,
              transformOrigin: '512px 998px',
            }}
          >
            <path
              d="M 87 667 L 217 666 L 444 902 L 584 902 L 811 666 L 939 666 L 515 998 Z"
              fill="url(#amethyst-orig-center)"
              stroke="url(#amethyst-rim)"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <path
              d="M 87 667 L 217 666 L 444 902 L 584 902 L 811 666 L 939 666 L 515 998 Z"
              fill="url(#amethyst-sheen)"
            />
          </motion.g>
        </svg>

        {/* Scroll-Growing Floor Shadow */}
        <motion.div
          style={{ scaleX: shadowScaleX, opacity: shadowOpacity }}
          className="pointer-events-none absolute -bottom-4 w-40 h-3.5 rounded-full bg-[#873FFF]/25 blur-xl"
        />
      </motion.div>
    </div>
  );
}