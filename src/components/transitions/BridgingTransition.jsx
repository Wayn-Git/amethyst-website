import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import FilmGrainOverlay from './FilmGrainOverlay';

/**
 * BridgingTransition
 * Scroll-driven kinetic bridging runway inspired by Guillaume Zhu's portfolio transition.
 * 
 * Choreography:
 * 1. "Today" centers on canvas, dissolves upward.
 * 2. Dual textured pills (warm sunrise coral-violet on left, signature amethyst-indigo on right)
 *    slide inward while "We bridge" appears in the center gap.
 * 3. Pills collide and fuse at center into a continuous rounded bar containing "the two.".
 * 4. Merged bar expands vertically to 100vh, engulfing the viewport in textured grain gradient.
 * 5. "the two." switches to outline stroke and dissolves into deep obsidian #000000 for the About section.
 */
function ScrollRulerTick({ index, progress }) {
  const width = useTransform(progress, (p) => (Math.abs(p - index) < 0.6 ? 22 : 12));
  const opacity = useTransform(progress, (p) => (Math.abs(p - index) < 0.6 ? 1 : 0.4));
  return (
    <motion.div
      style={{ width, opacity }}
      className="h-[1.5px] bg-[#181F2F] rounded-full transition-all duration-150"
    />
  );
}

export default function BridgingTransition() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // ---------------------------------------------------------------------------
  // 1. Text 1: "Today" (0.00 -> 0.18)
  // ---------------------------------------------------------------------------
  const todayOpacity = useTransform(scrollYProgress, [0.00, 0.14, 0.20], [1, 0.8, 0]);
  const todayY = useTransform(scrollYProgress, [0.00, 0.20], ['0px', '-40px']);

  // ---------------------------------------------------------------------------
  // 2. Text 2: "We bridge" (0.15 -> 0.48)
  // ---------------------------------------------------------------------------
  const bridgeOpacity = useTransform(scrollYProgress, [0.15, 0.24, 0.38, 0.48], [0, 1, 1, 0]);
  const bridgeY = useTransform(scrollYProgress, [0.15, 0.24, 0.38, 0.48], ['36px', '0px', '0px', '-32px']);

  // ---------------------------------------------------------------------------
  // 3. Dual Sliding Pills Inward Movement (0.18 -> 0.54)
  // ---------------------------------------------------------------------------
  // Left pill moves from -52vw to 0vw; right pill moves from 52vw to 0vw
  const leftPillX = useTransform(scrollYProgress, [0.18, 0.52], ['-52vw', '0vw']);
  const rightPillX = useTransform(scrollYProgress, [0.18, 0.52], ['52vw', '0vw']);

  // Inner corner radius of each pill collapses from 28px to 0px at point of contact
  const innerRadius = useTransform(scrollYProgress, [0.46, 0.54], [28, 0]);

  // ---------------------------------------------------------------------------
  // 4. Text 3: "the two." (0.50 -> 0.98)
  // ---------------------------------------------------------------------------
  const twoOpacity = useTransform(scrollYProgress, [0.50, 0.58], [0, 1]);
  const twoScale = useTransform(scrollYProgress, [0.50, 0.58], [0.94, 1.0]);

  // Strokification: Solid white fades out, hollow stroke fades in (0.80 -> 0.90)
  const solidTextOpacity = useTransform(scrollYProgress, [0.80, 0.88], [1, 0]);
  const strokeTextOpacity = useTransform(scrollYProgress, [0.80, 0.88, 0.93, 0.98], [0, 1, 1, 0]);

  // ---------------------------------------------------------------------------
  // 5. Vertical Bloom / Expansion (0.56 -> 0.84)
  // ---------------------------------------------------------------------------
  // Top/bottom insets shrink from 38% (pill height ~180px) down to 0% (full bleed 100vh)
  const clipInsetY = useTransform(scrollYProgress, [0.56, 0.84], [38, 0]);
  const outerRadius = useTransform(scrollYProgress, [0.56, 0.84], [28, 0]);

  // Combined clip-path string for the expanding bar container
  const clipPathStyle = useTransform(
    [clipInsetY, outerRadius],
    ([inset, radius]) => `inset(${inset}% 0% ${inset}% 0% round ${radius}px)`
  );

  // ---------------------------------------------------------------------------
  // 6. Final Obsidian Dark Handoff (0.86 -> 1.00)
  // ---------------------------------------------------------------------------
  const obsidianHandoffOpacity = useTransform(scrollYProgress, [0.86, 0.98], [0, 1]);

  // Subtle bottom-left scroll ruler tick progress
  const tickProgress = useTransform(scrollYProgress, [0, 1], [0, 4]);

  return (
    <section
      ref={containerRef}
      id="bridging-runway"
      className="relative w-full h-[250vh] sm:h-[270vh] bg-[#F7F7F5] select-none"
    >
      {/* Pinned Viewport Stage */}
      <div className="sticky top-0 h-screen h-[100dvh] w-full overflow-hidden flex items-center justify-center">
        {/* Background Base */}
        <div className="absolute inset-0 bg-[#F7F7F5] pointer-events-none" />

        {/* ===================================================================
            CENTER TEXT LAYER 1: "Today"
            Glides up and dissolves as scroll begins
           =================================================================== */}
        <motion.div
          style={{ opacity: todayOpacity, y: todayY }}
          className="absolute z-10 flex items-center justify-center pointer-events-none will-change-transform"
        >
          <span className="font-heading font-medium text-5xl sm:text-7xl md:text-8xl lg:text-[6.5rem] tracking-[-0.03em] text-[#181F2F]">
            Today
          </span>
        </motion.div>

        {/* ===================================================================
            CENTER TEXT LAYER 2: "We bridge"
            Enters in the gap between the two incoming sliding pills
           =================================================================== */}
        <motion.div
          style={{ opacity: bridgeOpacity, y: bridgeY }}
          className="absolute z-10 flex items-center justify-center pointer-events-none will-change-transform"
        >
          <span className="font-heading font-medium text-5xl sm:text-7xl md:text-8xl lg:text-[6.5rem] tracking-[-0.03em] text-[#181F2F]">
            We bridge
          </span>
        </motion.div>

        {/* ===================================================================
            EXPANDING PILL & DUAL GRADIENT STAGE
            Hardware-accelerated clipPath container holding the dual pills
           =================================================================== */}
        <motion.div
          style={{ clipPath: clipPathStyle }}
          className="absolute inset-0 w-full h-full overflow-hidden flex items-center justify-center will-change-transform pointer-events-none"
        >
          {/* LEFT PILL: Sunrise Coral to Twilight Amethyst */}
          <motion.div
            style={{
              x: leftPillX,
              borderTopRightRadius: innerRadius,
              borderBottomRightRadius: innerRadius,
            }}
            className="absolute top-0 bottom-0 left-0 w-[calc(50vw+1.5px)] h-full overflow-hidden will-change-transform"
          >
            <div
              className="absolute inset-0 w-full h-full"
              style={{
                background:
                  'linear-gradient(135deg, #E84E36 0%, #FF5E3A 40%, #9B30FF 100%)',
              }}
            />
            {/* Film Grain Texture Overlay */}
            <FilmGrainOverlay opacity={0.32} />
            {/* Subtle Top Specular Lighting */}
            <div className="absolute inset-x-0 top-0 h-[1px] bg-white/25 pointer-events-none" />
          </motion.div>

          {/* RIGHT PILL: Twilight Amethyst to Deep Indigo */}
          <motion.div
            style={{
              x: rightPillX,
              borderTopLeftRadius: innerRadius,
              borderBottomLeftRadius: innerRadius,
            }}
            className="absolute top-0 bottom-0 right-0 w-[calc(50vw+1.5px)] h-full overflow-hidden will-change-transform"
          >
            <div
              className="absolute inset-0 w-full h-full"
              style={{
                background:
                  'linear-gradient(135deg, #9B30FF 0%, #873FFF 50%, #4F28D9 100%)',
              }}
            />
            {/* Film Grain Texture Overlay */}
            <FilmGrainOverlay opacity={0.32} />
            {/* Subtle Top Specular Lighting */}
            <div className="absolute inset-x-0 top-0 h-[1px] bg-white/25 pointer-events-none" />
          </motion.div>

          {/* =================================================================
              CENTER TEXT LAYER 3: "the two."
              Unmasks centered within the merged pills, then blossoms into full screen
             ================================================================= */}
          <motion.div
            style={{ opacity: twoOpacity, scale: twoScale }}
            className="relative z-30 flex items-center justify-center will-change-transform"
          >
            {/* Solid White Fill Text */}
            <motion.span
              style={{ opacity: solidTextOpacity }}
              className="absolute font-heading font-medium text-5xl sm:text-7xl md:text-8xl lg:text-[6.5rem] tracking-[-0.03em] text-white drop-shadow-sm whitespace-nowrap"
            >
              the two.
            </motion.span>

            {/* Hollow Stroke Outline Text */}
            <motion.span
              style={{ opacity: strokeTextOpacity }}
              className="font-heading font-medium text-5xl sm:text-7xl md:text-8xl lg:text-[6.5rem] tracking-[-0.03em] text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.75)] whitespace-nowrap"
            >
              the two.
            </motion.span>
          </motion.div>

          {/* =================================================================
              FINAL OBSIDIAN FADE LAYER
              Seamlessly fades gradient into deep obsidian #000000 at bottom
             ================================================================= */}
          <motion.div
            style={{ opacity: obsidianHandoffOpacity }}
            className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-[#07090E]/60 to-[#000000]"
          />
        </motion.div>

        {/* ===================================================================
            SUBTLE BOTTOM-LEFT SCROLL RULER (Guillaume Zhu Micro-Detail)
           =================================================================== */}
        <div className="absolute bottom-8 left-8 sm:bottom-12 sm:left-12 z-20 flex flex-col gap-1.5 opacity-35 pointer-events-none">
          {[0, 1, 2, 3, 4].map((i) => (
            <ScrollRulerTick key={i} index={i} progress={tickProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}
