import { useEffect, useRef } from 'react';

/**
 * AmethystCoreSculpture
 * A living, generative 3D Amethyst crystalline polyhedron rendered on canvas.
 * Replaces boxy software UI widgets with an organic, museum-grade physical art piece
 * that breathes, reacts to cursor parallax, and rotates with scroll momentum.
 */
export default function AmethystCoreSculpture({ className = '' }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId;
    let width = 0;
    let height = 0;
    let time = 0;

    // Handle high-DPI Retina screens
    const resize = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener('resize', resize);

    // Mouse parallax tracking
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const y = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      mouseRef.current.targetX = Math.max(-1, Math.min(1, x)) * 0.45;
      mouseRef.current.targetY = Math.max(-1, Math.min(1, y)) * 0.45;
    };

    const handleMouseLeave = () => {
      mouseRef.current.targetX = 0;
      mouseRef.current.targetY = 0;
    };

    const container = containerRef.current;
    if (container) {
      window.addEventListener('mousemove', handleMouseMove);
      container.addEventListener('mouseleave', handleMouseLeave);
    }

    // 3D Geometry: Hexagonal Bipyramid (Natural Faceted Amethyst Crystal)
    const baseRadius = 68;
    const apexHeight = 92;
    const numSides = 6;

    // Build equatorial vertices with staggered heights for natural facets
    const baseVertices = [];
    for (let i = 0; i < numSides; i++) {
      const angle = (i * Math.PI * 2) / numSides;
      const yOffset = i % 2 === 0 ? 12 : -12;
      baseVertices.push({
        x: Math.cos(angle) * baseRadius,
        y: yOffset,
        z: Math.sin(angle) * baseRadius,
      });
    }

    const topApex = { x: 0, y: -apexHeight, z: 0 };
    const bottomApex = { x: 0, y: apexHeight, z: 0 };

    // Build triangular faces: [v1, v2, v3, baseColor, isTop]
    const faces = [];
    for (let i = 0; i < numSides; i++) {
      const next = (i + 1) % numSides;
      // Top pyramid faces
      faces.push({
        verts: [topApex, baseVertices[i], baseVertices[next]],
        hue: 268 + (i % 3) * 12,
        lightness: 54 + (i % 2) * 12,
      });
      // Bottom pyramid faces
      faces.push({
        verts: [bottomApex, baseVertices[next], baseVertices[i]],
        hue: 265 + (i % 3) * 10,
        lightness: 42 + (i % 2) * 10,
      });
    }

    // Orbiting Stardust Particles
    const particles = Array.from({ length: 22 }, (_, idx) => ({
      angle: (idx / 22) * Math.PI * 2,
      radius: 95 + (idx % 4) * 16,
      speed: 0.008 + (idx % 3) * 0.004,
      yOffset: ((idx - 11) / 11) * 65,
      size: 1.5 + (idx % 3) * 0.8,
      alpha: 0.35 + (idx % 3) * 0.25,
      tilt: 0.35 + (idx % 2) * 0.2,
    }));

    // Main 60fps render loop
    const render = () => {
      time += 0.016;

      // Smooth mouse lerp
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.06;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.06;

      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2 - 6;

      // Breathing scale pulse
      const breathe = 1 + Math.sin(time * 1.8) * 0.035;

      // Rotation angles
      const rotY = time * 0.55 + mouseRef.current.x * 1.2;
      const rotX = 0.28 + mouseRef.current.y * 0.8 + Math.sin(time * 0.8) * 0.06;

      // 3D Point Rotation & Projection
      const project = (p) => {
        // Rotate X
        let y1 = p.y * Math.cos(rotX) - p.z * Math.sin(rotX);
        let z1 = p.y * Math.sin(rotX) + p.z * Math.cos(rotX);

        // Rotate Y
        let x2 = p.x * Math.cos(rotY) + z1 * Math.sin(rotY);
        let z2 = -p.x * Math.sin(rotY) + z1 * Math.cos(rotY);

        // Perspective
        const fov = 380;
        const scale = fov / (fov + z2);

        return {
          x: centerX + x2 * breathe * scale,
          y: centerY + y1 * breathe * scale,
          z: z2,
          scale,
        };
      };

      // 1. Ambient Internal Glow Core (Behind faces)
      const coreGrad = ctx.createRadialGradient(
        centerX,
        centerY,
        4,
        centerX,
        centerY,
        baseRadius * 1.4 * breathe
      );
      coreGrad.addColorStop(0, 'rgba(196, 124, 249, 0.55)');
      coreGrad.addColorStop(0.4, 'rgba(135, 63, 255, 0.35)');
      coreGrad.addColorStop(0.8, 'rgba(56, 189, 248, 0.12)');
      coreGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.save();
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(centerX, centerY, baseRadius * 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 2. Project and sort faces by average Z-depth (Painter Algorithm)
      const projectedFaces = faces.map((face) => {
        const p1 = project(face.verts[0]);
        const p2 = project(face.verts[1]);
        const p3 = project(face.verts[2]);
        const avgZ = (p1.z + p2.z + p3.z) / 3;

        // Calculate surface normal for dynamic lighting
        const v1x = p2.x - p1.x;
        const v1y = p2.y - p1.y;
        const v2x = p3.x - p1.x;
        const v2y = p3.y - p1.y;
        const normalZ = v1x * v2y - v1y * v2x;

        return {
          p1,
          p2,
          p3,
          avgZ,
          normalZ,
          hue: face.hue,
          lightness: face.lightness,
        };
      });

      // Sort back-to-front
      projectedFaces.sort((a, b) => a.avgZ - b.avgZ);

      // Render Crystal Facets
      projectedFaces.forEach((f) => {
        // Specular highlight factor based on face angle
        const isFacing = f.normalZ > 0;
        const lighting = isFacing
          ? Math.min(1, Math.max(0.2, (f.normalZ / 3500) * 0.85 + 0.35))
          : 0.25;

        const alpha = isFacing ? 0.72 : 0.38;
        const fillGrad = ctx.createLinearGradient(f.p1.x, f.p1.y, (f.p2.x + f.p3.x) / 2, (f.p2.y + f.p3.y) / 2);

        const l = Math.min(85, Math.floor(f.lightness * lighting));
        fillGrad.addColorStop(0, `hsla(${f.hue}, 88%, ${l + 12}%, ${alpha})`);
        fillGrad.addColorStop(0.6, `hsla(${f.hue - 10}, 84%, ${l}%, ${alpha})`);
        fillGrad.addColorStop(1, `hsla(215, 88%, ${l - 8}%, ${alpha * 0.85})`);

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(f.p1.x, f.p1.y);
        ctx.lineTo(f.p2.x, f.p2.y);
        ctx.lineTo(f.p3.x, f.p3.y);
        ctx.closePath();

        ctx.fillStyle = fillGrad;
        ctx.fill();

        // Facet Rim Edges
        ctx.strokeStyle = isFacing
          ? `hsla(280, 100%, 88%, ${alpha * 0.65})`
          : `hsla(260, 80%, 65%, ${alpha * 0.3})`;
        ctx.lineWidth = isFacing ? 1.2 : 0.7;
        ctx.stroke();
        ctx.restore();
      });

      // 3. Orbiting Stardust Particles
      particles.forEach((pt) => {
        pt.angle += pt.speed;
        const px = Math.cos(pt.angle) * pt.radius;
        const pz = Math.sin(pt.angle) * pt.radius;
        const py = pt.yOffset + Math.sin(time * 2 + pt.angle) * 8;

        const proj = project({ x: px, y: py, z: pz });

        ctx.save();
        ctx.beginPath();
        ctx.arc(proj.x, proj.y, pt.size * proj.scale, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(213, 160, 255, ${pt.alpha})`;
        ctx.shadowColor = '#873FFF';
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.restore();
      });

      // 4. Subtle Orbital Trajectory Ring
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(centerX, centerY + 18, baseRadius * 1.6, 26, -0.15, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(135, 63, 255, 0.15)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 8]);
      ctx.stroke();
      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      if (container) {
        container.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative w-full max-w-[420px] aspect-[16/11] flex items-center justify-center select-none ${className}`}
    >
      {/* 3D Canvas rendering the Living Amethyst Core */}
      <canvas ref={canvasRef} className="relative z-10 w-full h-full block" />

      {/* Organic Physical Drop Shadow on Canvas Surface (#F7F7F5) */}
      <div
        className="absolute bottom-2 inset-x-12 h-6 rounded-full pointer-events-none opacity-60"
        style={{
          background:
            'radial-gradient(ellipse 65% 50% at 50% 50%, rgba(135, 63, 255, 0.28) 0%, rgba(135, 63, 255, 0.08) 50%, transparent 80%)',
          filter: 'blur(14px)',
        }}
      />
    </div>
  );
}
