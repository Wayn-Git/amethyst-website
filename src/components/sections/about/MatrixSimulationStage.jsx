import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import AnimatedCrosshair from './components/AnimatedCrosshair';
import CharacterRevealText from './components/CharacterRevealText';

/**
 * MatrixSimulationStage
 * High-performance 60fps HTML5 Canvas rendering authentic digital unicode/matrix
 * glyph simulation behind the '+ By 2040' cognitive thesis statement.
 */
export default function MatrixSimulationStage() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  // Scroll animations for top/bottom hairlines and thesis reveal
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 85%', 'end 35%'],
  });

  const borderScale = useTransform(scrollYProgress, [0.05, 0.45], [0, 1]);
  const thesisOpacity = useTransform(scrollYProgress, [0.2, 0.6], [0.1, 1]);
  const thesisY = useTransform(scrollYProgress, [0.2, 0.6], [24, 0]);

  // High-performance Canvas 2D Unicode Particle Grid
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId;
    let isVisible = true;

    // Glyphs from unicode matrix / cybernetic character sets
    const chars = '0123456789ABCDEF0101<>[]{}+=/*~_·:;|░▒▓█';
    const charArray = chars.split('');

    let width = 0;
    let height = 0;
    let dpr = 1;
    const fontSize = 14;
    let columns = 0;
    let drops = [];

    const handleResize = () => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);

      ctx.scale(dpr, dpr);
      columns = Math.floor(width / (fontSize * 1.5));
      drops = Array.from({ length: columns }, () => Math.floor(Math.random() * -50));
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // Pause canvas execution when off-screen to save battery and GPU cycles
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    let lastDraw = 0;
    const fpsInterval = 1000 / 30; // 30 FPS cap for authentic retro computer terminal pace

    const render = (now) => {
      animationFrameId = requestAnimationFrame(render);
      if (!isVisible) return;

      const elapsed = now - lastDraw;
      if (elapsed < fpsInterval) return;
      lastDraw = now - (elapsed % fpsInterval);

      // Semi-transparent fade background for trailing particle effect
      ctx.fillStyle = 'rgba(0, 0, 0, 0.12)';
      ctx.fillRect(0, 0, width, height);

      ctx.font = `${fontSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = charArray[Math.floor(Math.random() * charArray.length)];
        const x = i * (fontSize * 1.5);
        const y = drops[i] * fontSize;

        // Depth and luminance variation
        const randomLuminance = Math.random();
        if (randomLuminance > 0.94) {
          ctx.fillStyle = '#D5F278'; // Bright accent lime head glyph
        } else if (randomLuminance > 0.70) {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.45)'; // White sparkle
        } else {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.12)'; // Muted white stream
        }

        ctx.fillText(text, x, y);

        if (y > height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      observer.disconnect();
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section
      id="matrix-simulation"
      ref={containerRef}
      className="relative overflow-hidden bg-black text-white py-28 sm:py-36 lg:py-48 px-6 sm:px-12 border-t border-white/10"
    >
      {/* Top Hairline Divider */}
      <motion.div
        style={{ scaleX: borderScale, originX: 0 }}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-full h-[1px] bg-white/20"
      />

      {/* HTML5 Canvas Unicode Particle Simulator Backdrop */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-65"
      />

      {/* Vignette Gradients */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
      <div className="pointer-events-none absolute inset-0 bg-radial-gradient(circle at center, transparent 30%, black 85%)" />

      {/* Stage Container */}
      <div className="relative mx-auto flex flex-col items-center justify-center w-full max-w-5xl min-h-[30rem] sm:min-h-[38rem] z-10 px-4">
        
        {/* Top-Left Era Badge: '+ By 2040' */}
        <div className="absolute top-0 left-0 flex items-center gap-2 sm:gap-3">
          <AnimatedCrosshair className="w-6 h-6 sm:w-8 sm:h-8" color="#D5F278" />
          <p className="font-heading text-2xl sm:text-3xl lg:text-4xl text-[#D5F278] tracking-tight font-medium">
            <span className="font-mono text-xs tracking-widest mr-2 uppercase">Horizon</span>
            By 2040
          </p>
        </div>

        {/* Four Framing Corner Reticles */}
        <div className="absolute top-0 right-0 opacity-50">
          <AnimatedCrosshair className="w-6 h-6 sm:w-8 sm:h-8" color="#D5F278" />
        </div>
        <div className="absolute bottom-0 left-0 opacity-50">
          <AnimatedCrosshair className="w-6 h-6 sm:w-8 sm:h-8" color="#D5F278" />
        </div>
        <div className="absolute bottom-0 right-0 opacity-50">
          <AnimatedCrosshair className="w-6 h-6 sm:w-8 sm:h-8" color="#D5F278" />
        </div>

        {/* Central Cognitive Thesis Statement */}
        <motion.div
          style={{ opacity: thesisOpacity, y: thesisY }}
          className="text-center max-w-3xl my-auto py-16"
        >
          <h3 className="font-heading text-2xl sm:text-4xl md:text-5xl leading-[1.2] text-white/90 tracking-[-0.025em] font-normal">
            <CharacterRevealText
              text="Intelligence won't feel like an external system anymore — it will feel like cognition."
              range={[0, 1]}
            />
          </h3>
        </motion.div>

      </div>

      {/* Bottom Hairline Divider */}
      <motion.div
        style={{ scaleX: borderScale, originX: 0 }}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-full h-[1px] bg-white/20"
      />
    </section>
  );
}
