import React, { useRef, useEffect } from 'react';

/**
 * Halftone & ASCII Point-Cloud Code Simulation Canvas
 * Matches the bottom-right simulation cloud from the PlayerZero screenshot.
 */
function AsciiSimulationCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const handleResize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = window.devicePixelRatio || 1;
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // ASCII and halftone density glyphs matching screenshot
    const GLYPHS = ['·', '+', 'x', '*', '#', '%', '0', '1', ':', ' '];

    // Generate topological point grid
    const COLS = 48;
    const ROWS = 36;
    const points = [];

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        // Normalized grid coordinates centered at origin
        const u = (c / (COLS - 1)) * 2 - 1;
        const v = (r / (ROWS - 1)) * 2 - 1;

        // Island / organic mask: stronger in center and right, fading toward edges
        const distFromCenter = Math.sqrt(u * u + v * v);
        const inShape = distFromCenter < 1.15;

        if (inShape) {
          points.push({
            u,
            v,
            baseElevation: Math.sin(u * 3) * Math.cos(v * 3) + Math.sin(u * 7 + v * 5) * 0.3,
            char: GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
          });
        }
      }
    }

    const mouse = { x: -1000, y: -1000, active: false };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
      mouse.x = -1000;
      mouse.y = -1000;
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    let time = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      time += 0.015;
      const cx = width * 0.52;
      const cy = height * 0.5;
      const spanX = width * 0.44;
      const spanY = height * 0.42;

      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (let i = 0; i < points.length; i++) {
        const pt = points[i];

        // Dynamic wave elevation
        const wave = Math.sin(pt.u * 4 + time) * Math.cos(pt.v * 4 + time * 0.8);
        const elevation = pt.baseElevation * 0.6 + wave * 0.4;

        let screenX = cx + pt.u * spanX + elevation * 12;
        let screenY = cy + pt.v * spanY - elevation * 16;

        // Interactive mouse gravity / dispersion
        if (mouse.active) {
          const dx = screenX - mouse.x;
          const dy = screenY - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 90;

          if (dist < maxDist && dist > 0) {
            const force = (1 - dist / maxDist) * 24;
            screenX += (dx / dist) * force;
            screenY += (dy / dist) * force;
          }
        }

        // Density selection based on elevation
        const normalizedElev = Math.max(0, Math.min(1, (elevation + 1) / 2));
        const glyphIdx = Math.floor(normalizedElev * (GLYPHS.length - 2));
        const char = GLYPHS[glyphIdx];

        // Gray color based on depth
        const alpha = 0.2 + normalizedElev * 0.65;
        ctx.fillStyle = `rgba(24, 32, 47, ${alpha})`;

        ctx.fillText(char, screenX, screenY);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full min-h-[380px] sm:min-h-[460px] cursor-crosshair"
      style={{ touchAction: 'none' }}
    />
  );
}

/**
 * Introducing Sim-1 Section
 * Matches the headline and halftone code execution simulation from the screenshot.
 */
export default function SimCoreShowcase({ className = '' }) {
  return (
    <section className={`w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-24 pb-16 sm:pb-24 ${className}`}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Left Column: Editorial Display Typography */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          <h2 className="font-heading tracking-tight leading-[1.08] text-neutral-900">
            <span className="block text-4xl sm:text-5xl lg:text-display-md font-normal mb-3 sm:mb-4">
              Introducing Sim-1
            </span>
            <span className="block text-3xl sm:text-4xl lg:text-display-sm font-normal text-neutral-400 mb-1">
              Our smartest models capable
            </span>
            <span className="block text-3xl sm:text-4xl lg:text-display-sm font-normal text-neutral-900">
              of simulating how code runs
            </span>
          </h2>
        </div>

        {/* Right Column: ASCII Halftone Simulation Cloud */}
        <div className="lg:col-span-6 relative flex items-center justify-center overflow-hidden">
          <AsciiSimulationCanvas />
        </div>
      </div>
    </section>
  );
}
