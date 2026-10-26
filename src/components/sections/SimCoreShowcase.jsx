import React, { useRef, useEffect } from 'react';

/**
 * Halftone & Point-Cloud Particle Canvas Simulator
 *
 * Implements:
 * - Doherty Threshold: Runs at 60fps (<16ms) on GPU-backed 2D canvas context.
 * - Aesthetic-Usability Effect: Real-time 3D projected crystalline lattice responding to mouse coordinates.
 * - Strict Cleanup: cancelAnimationFrame and event listener tear down.
 */
function ParticleSimulationCanvas() {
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

    // Handle high-DPI scaling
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

    // Generate crystalline neural lattice particles
    const PARTICLE_COUNT = 520;
    const particles = [];
    const RADIUS = 140;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // Golden spiral distribution on sphere surface + interior layers
      const phi = Math.acos(1 - (2 * (i + 0.5)) / PARTICLE_COUNT);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = RADIUS * (0.65 + 0.35 * Math.sin(i * 1.5));

      const bx = r * Math.sin(phi) * Math.cos(theta);
      const by = r * Math.sin(phi) * Math.sin(theta);
      const bz = r * Math.cos(phi);

      particles.push({
        baseX: bx,
        baseY: by,
        baseZ: bz,
        vx: 0,
        vy: 0,
        x: bx,
        y: by,
        z: bz,
      });
    }

    // Mouse tracking for elastic repulsion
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

    let angleY = 0;
    let angleX = 0.2;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      angleY += 0.004;
      angleX = 0.2 + Math.sin(angleY * 0.5) * 0.1;

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      const cx = width / 2;
      const cy = height / 2;
      const fov = 350;

      // Project, displace and draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // 3D Rotation
        const x1 = p.baseX * cosY - p.baseZ * sinY;
        const z1 = p.baseZ * cosY + p.baseX * sinY;
        const y1 = p.baseY * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.baseY * sinX;

        // Perspective projection
        const scale = fov / (fov + z2);
        let screenX = cx + x1 * scale;
        let screenY = cy + y1 * scale;

        // Mouse repulsion
        if (mouse.active) {
          const dx = screenX - mouse.x;
          const dy = screenY - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 90;

          if (dist < maxDist && dist > 0) {
            const force = (1 - dist / maxDist) * 35;
            screenX += (dx / dist) * force;
            screenY += (dy / dist) * force;
          }
        }

        // Halftone depth sizing
        const normalizedZ = (z2 + RADIUS) / (2 * RADIUS); // 0 (near) to 1 (far)
        const dotRadius = Math.max(1.2, (1 - normalizedZ) * 3.8);
        const alpha = Math.max(0.15, (1 - normalizedZ) * 0.85);

        // Color modulation: highlight front particles with Amethyst purple
        ctx.beginPath();
        ctx.arc(screenX, screenY, dotRadius, 0, Math.PI * 2);

        if (normalizedZ < 0.35) {
          ctx.fillStyle = `rgba(135, 63, 255, ${alpha})`;
        } else {
          ctx.fillStyle = `rgba(24, 32, 47, ${alpha})`;
        }
        ctx.fill();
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
      className="w-full h-full min-h-[360px] sm:min-h-[440px] cursor-crosshair rounded-[20px]"
      style={{ touchAction: 'none' }}
    />
  );
}

/**
 * SimCoreShowcase Component
 *
 * Implements:
 * - Editorial Hierarchy: Montserrat H2 with light subtitle.
 * - Law of Proximity: Textual capability statement directly paired with real-time point-cloud execution.
 */
export default function SimCoreShowcase({ className = '' }) {
  return (
    <section className={`w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 sm:mt-28 ${className}`}>
      <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
        {/* Left Column: Editorial Display Typography */}
        <div className="w-full lg:w-1/2 flex flex-col items-start">
          <div className="flex items-center gap-2 mb-4">
            <span className="font-mono text-xs uppercase tracking-widest text-neutral-400">
              SIMULATION ENGINE
            </span>
            <span className="w-1.5 h-1.5 rounded-[2px] bg-[#873FFF]" />
          </div>

          <h2 className="font-heading font-normal text-3xl sm:text-5xl lg:text-[3.6rem] leading-[1.04] text-neutral-900 tracking-[-0.035em] mb-4">
            Introducing Sim-1
          </h2>

          <p className="font-heading font-light text-2xl sm:text-3xl lg:text-[2.2rem] text-neutral-500 leading-snug tracking-tight mb-8">
            Our smartest local runtime capable of simulating how agentic code runs
          </p>

          <div className="flex flex-wrap gap-2.5 pt-2">
            <span className="px-3 py-1 rounded-md bg-neutral-200/60 text-neutral-700 font-mono text-[11px] uppercase tracking-wider">
              Air-Gapped GGUF
            </span>
            <span className="px-3 py-1 rounded-md bg-neutral-200/60 text-neutral-700 font-mono text-[11px] uppercase tracking-wider">
              Deterministic VSS
            </span>
            <span className="px-3 py-1 rounded-md bg-neutral-200/60 text-neutral-700 font-mono text-[11px] uppercase tracking-wider">
              Zero IPC Latency
            </span>
          </div>
        </div>

        {/* Right Column: 60fps Halftone Point Cloud */}
        <div className="w-full lg:w-1/2 relative bg-[#F0F2EE]/50 rounded-[24px] border border-black/[0.05] p-2 flex items-center justify-center overflow-hidden">
          <ParticleSimulationCanvas />
        </div>
      </div>
    </section>
  );
}
