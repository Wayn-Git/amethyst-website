'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import FilmGrainOverlay from './FilmGrainOverlay';
import ScrollFloat from '../ui/ScrollFloat';
import AmethystShaderGradient from './AmethystShaderGradient';

export const LEFT_CURTAIN_GRADIENT = `
  radial-gradient(ellipse 90% 95% at 15% 40%, rgba(255, 88, 36, 0.72) 0%, transparent 72%),
  linear-gradient(120deg, #FF5005 0%, #D9386A 55%, #9B2BA8 100%)
`;

export const RIGHT_CURTAIN_GRADIENT = `
  radial-gradient(ellipse 90% 95% at 85% 45%, rgba(135, 63, 255, 0.75) 0%, transparent 74%),
  linear-gradient(120deg, #9B30FF 0%, #873FFF 48%, #3B1696 100%)
`;

export const MASTER_FUSION_GRADIENT = `
  radial-gradient(ellipse 65% 80% at 16% 35%, rgba(255, 80, 5, 0.65) 0%, transparent 68%),
  radial-gradient(ellipse 70% 80% at 84% 65%, rgba(79, 40, 217, 0.75) 0%, transparent 72%),
  linear-gradient(90deg, #FF5005 0%, #D9386A 28%, #9B30FF 54%, #873FFF 72%, #3B1696 100%)
`;

/**
 * ScrollRulerTick
 * Bottom-left scroll ruler tick indicator.
 */
function ScrollRulerTick({ index, progress }) {
  const width = useTransform(progress, (p) => (Math.abs(p - index * 0.22) < 0.14 ? 22 : 12));
  const opacity = useTransform(progress, (p) => (Math.abs(p - index * 0.22) < 0.14 ? 1 : 0.35));
  const backgroundColor = useTransform(progress, (p) =>
    p > 0.62 ? 'rgba(255, 255, 255, 0.85)' : '#181F2F'
  );
  return (
    <motion.div
      style={{ width, opacity, backgroundColor }}
      className="h-[1.5px] rounded-indicator transition-[background-color] duration-200"
    />
  );
}

export default function BridgingTransition({ bridgeText = 'We bridge' }) {
  const containerRef = useRef(null);
  const [isShaderReady, setIsShaderReady] = useState(false);

  useEffect(() => {
    const activate = () => setIsShaderReady(true);
    const handleScroll = () => {
      activate();
      window.removeEventListener('scroll', handleScroll);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    const timer = setTimeout(activate, 900);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // ===========================================================================
  // 1. DUAL RECTANGULAR CURTAINS SLIDE IN & COLLIDE (0.38 -> 0.58)
  // Clean 0px rectangular edges on both sides
  // ===========================================================================
  const leftCurtainX = useTransform(scrollYProgress, [0.38, 0.58], ['-54vw', '0vw']);
  const rightCurtainX = useTransform(scrollYProgress, [0.38, 0.58], ['54vw', '0vw']);

  const leftInnerX = useTransform(scrollYProgress, [0.38, 0.58], ['-8%', '2%']);
  const rightInnerX = useTransform(scrollYProgress, [0.38, 0.58], ['8%', '-2%']);

  // Single unified 3D ShaderGradient activates cleanly as curtains meet (zero corner bleed)
  const fusionGradientOpacity = useTransform(scrollYProgress, [0.54, 0.58], [0, 1]);
  const slidingCardsOpacity = useTransform(scrollYProgress, [0.57, 0.60], [1, 0]);

  // ===========================================================================
  // 2. "the two." GRAVITATIONAL DROP & HOLD (0.55 -> 0.63)
  // ===========================================================================
  const twoWrapperOpacity = useTransform(
    scrollYProgress,
    [0.55, 0.63, 0.86, 0.95],
    [0, 1, 1, 0]
  );
  const twoY = useTransform(scrollYProgress, [0.55, 0.63], ['40px', '0px']);
  const twoScale = useTransform(scrollYProgress, [0.55, 0.63], [0.94, 1.0]);

  // ===========================================================================
  // 3. FULL SCREEN PROGRESSIVE RECTANGULAR EXPANSION (0.63 -> 0.86)
  // Crisp rectangular band (0px radius) expands vertically to 100% viewport
  // ===========================================================================
  const clipPathStyle = useTransform(scrollYProgress, (p) => {
    const t = Math.min(1, Math.max(0, (p - 0.63) / 0.23));
    const easeInOut = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    const insetY = 33 * (1 - easeInOut);
    return `inset(${insetY.toFixed(2)}% 0% ${insetY.toFixed(2)}% 0%)`;
  });

  const solidTextOpacity = useTransform(scrollYProgress, [0.74, 0.82], [1, 0]);
  const strokeTextOpacity = useTransform(scrollYProgress, [0.76, 0.84], [0, 1]);

  // ===========================================================================
  // 4. OBSIDIAN TWILIGHT HANDOFF INTO ABOUT SECTION (0.85 -> 0.99)
  // ===========================================================================
  const textExitY = useTransform(scrollYProgress, [0.87, 0.96], ['0px', '-48px']);
  const obsidianOpacity = useTransform(scrollYProgress, [0.85, 0.99], [0, 1]);

  return (
    <section
      ref={containerRef}
      id="bridging-runway"
      className="relative w-full h-[350dvh] sm:h-[380dvh] bg-canvas select-none"
    >
      <motion.div
        style={{ perspective: '1200px' }}
        className="sticky top-0 h-[100dvh] w-full overflow-hidden flex items-center justify-center bg-canvas"
      >
        {/* LAYER 1: "Today" */}
        <div className="absolute z-10 flex items-center justify-center pointer-events-none will-change-transform">
          <ScrollFloat
            as="h2"
            direction="up"
            enterRange={[0.01, 0.13]}
            exitRange={[0.16, 0.27]}
            scrollProgress={scrollYProgress}
            stagger={0.012}
            distance={84}
            stretch={1.08}
            className="font-heading font-medium text-5xl sm:text-7xl md:text-8xl lg:text-display-xl tracking-tight text-ink leading-none whitespace-nowrap"
          >
            Today
          </ScrollFloat>
        </div>

        {/* LAYER 2: "We bridge" */}
        <div className="absolute z-10 flex items-center justify-center pointer-events-none will-change-transform">
          <ScrollFloat
            as="h2"
            direction="up"
            enterRange={[0.21, 0.32]}
            exitRange={[0.35, 0.45]}
            scrollProgress={scrollYProgress}
            stagger={0.010}
            distance={84}
            stretch={1.08}
            className="font-heading font-medium text-5xl sm:text-7xl md:text-8xl lg:text-display-xl tracking-tight text-ink leading-none whitespace-nowrap"
          >
            {bridgeText}
          </ScrollFloat>
        </div>

        {/* LAYER 3: PROGRESSIVE RECTANGULAR EXPANSION STAGE */}
        <motion.div
          style={{
            clipPath: clipPathStyle,
          }}
          className="absolute inset-0 w-full h-full overflow-hidden flex items-center justify-center will-change-transform pointer-events-none"
        >
          {/* SLIDING RECTANGULAR CURTAINS */}
          <motion.div
            style={{ opacity: slidingCardsOpacity }}
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            {/* LEFT RECTANGLE */}
            <motion.div
              style={{ x: leftCurtainX }}
              className="absolute top-0 bottom-0 left-0 w-[52vw] h-full overflow-hidden will-change-transform"
            >
              <motion.div
                style={{ x: leftInnerX }}
                className="absolute inset-[-6%] w-[112%] h-[112%] will-change-transform"
              >
                <div
                  className="w-full h-full"
                  style={{ background: LEFT_CURTAIN_GRADIENT }}
                />
              </motion.div>
              <FilmGrainOverlay opacity={0.28} />
            </motion.div>

            {/* RIGHT RECTANGLE */}
            <motion.div
              style={{ x: rightCurtainX }}
              className="absolute top-0 bottom-0 right-0 w-[52vw] h-full overflow-hidden will-change-transform"
            >
              <motion.div
                style={{ x: rightInnerX }}
                className="absolute inset-[-6%] w-[112%] h-[112%] will-change-transform"
              >
                <div
                  className="w-full h-full"
                  style={{ background: RIGHT_CURTAIN_GRADIENT }}
                />
              </motion.div>
              <FilmGrainOverlay opacity={0.28} />
            </motion.div>
          </motion.div>

          {/* UNIFIED 3D SHADERGRADIENT FUSION MESH (Edge-to-edge cameraZoom=2.1, zero corner gaps) */}
          <motion.div
            style={{ opacity: fusionGradientOpacity }}
            className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none will-change-transform"
          >
            <div
              className="absolute inset-0 w-full h-full"
              style={{ background: MASTER_FUSION_GRADIENT }}
            />
            {isShaderReady && (
              <div className="absolute inset-[-12%] w-[124%] h-[124%] pointer-events-none">
                <AmethystShaderGradient
                  color1="#ff5005"
                  color2="#9b30ff"
                  color3="#5e17eb"
                  bgColor1="#140626"
                  bgColor2="#090314"
                  brightness={1.12}
                  cameraZoom={1.95}
                  cDistance={2.3}
                  positionX={0}
                  rotationZ={38}
                  uStrength={3.5}
                  uFrequency={4.8}
                  uDensity={1.35}
                  uSpeed={0.32}
                  uTime={2.2}
                  grain="on"
                />
              </div>
            )}
          </motion.div>

          {/* CENTER TEXT LAYER 3: "the two." */}
          <motion.div
            style={{
              opacity: twoWrapperOpacity,
              y: twoY,
              scale: twoScale,
            }}
            className="relative z-30 flex items-center justify-center will-change-transform pointer-events-none"
          >
            <motion.div
              style={{ y: textExitY }}
              className="relative flex items-center justify-center"
            >
              <motion.span
                style={{ opacity: solidTextOpacity }}
                className="absolute font-heading font-medium text-5xl sm:text-7xl md:text-8xl lg:text-display-xl tracking-[-0.035em] text-white whitespace-nowrap"
              >
                the two.
              </motion.span>

              <motion.span
                style={{ opacity: strokeTextOpacity }}
                className="font-heading font-medium text-5xl sm:text-7xl md:text-8xl lg:text-display-xl tracking-[-0.035em] text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.95)] whitespace-nowrap"
              >
                the two.
              </motion.span>
            </motion.div>
          </motion.div>

          {/* FINAL OBSIDIAN TRANSITION LAYER */}
          <motion.div
            style={{ opacity: obsidianOpacity }}
            className="absolute inset-0 pointer-events-none bg-black"
          />
        </motion.div>

        {/* SUBTLE BOTTOM-LEFT SCROLL RULER */}
        <div
          aria-hidden="true"
          className="absolute bottom-10 left-10 sm:bottom-14 sm:left-14 z-20 flex flex-col gap-1.5 pointer-events-none"
        >
          {[0, 1, 2, 3, 4].map((i) => (
            <ScrollRulerTick key={i} index={i} progress={scrollYProgress} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
