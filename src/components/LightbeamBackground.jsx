import React, { useRef, useEffect, useState } from 'react';

const VERT_SHADER = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = (a_pos + 1.0) * 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG_SHADER = `
precision highp float;
varying vec2 v_uv;
uniform vec2 u_resolution;
uniform float u_time;
uniform float u_scroll;
uniform vec2 u_mouse;

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  vec2 uv = v_uv;
  float aspect = u_resolution.x / max(u_resolution.y, 1.0);
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

  float t = u_time * 0.28;
  float s = u_scroll;

  // Scroll-driven diagonal drift + gentle pointer deflection
  vec2 mouseDelta = (u_mouse - vec2(0.5)) * vec2(aspect, 1.0) * 0.14;
  vec2 scrollShift = vec2(-s * 0.28, s * 0.36);
  vec2 centeredP = p - mouseDelta - scrollShift;

  // Diagonal lightbeam projection (-34 deg)
  float angle = -0.59 + s * 0.22;
  mat2 rot = mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
  vec2 rotP = rot * centeredP;

  // Soft undulating diagonal waves
  float wave1 = sin(rotP.x * 2.2 + sin(rotP.y * 2.5 + t * 1.15 + s * 2.0) * 0.55 + t * 0.7 + s * 1.3);
  float wave2 = cos(rotP.x * 3.4 - rotP.y * 1.8 - t * 0.9 + s * 1.6);
  float shimmer = sin((rotP.x + rotP.y * 0.7) * 2.6 + sin(t * 0.65 + s * 1.4) * 0.7);

  // Diagonal amethyst beams (zero vertical pink/white hotspot blowout)
  float beamPrimary = exp(-pow(rotP.y * 2.1 + 0.08 + sin(rotP.x * 1.2 + t * 0.55) * 0.14, 2.0) * 2.8);
  float beamSecondary = exp(-pow(rotP.y * 3.0 - 0.28 + cos(rotP.x * 1.5 - t * 0.7) * 0.12, 2.0) * 3.8);
  float coreGlow = exp(-pow(rotP.y * 3.6 + 0.04, 2.0) * 5.2) * exp(-pow(rotP.x * 0.75, 2.0));

  // Deep obsidian base (#050711) -> Royal Indigo (#1D1147) -> Deep Violet (#3B167D) -> Amethyst (#873FFF)
  vec3 obsidian = vec3(0.020, 0.027, 0.067);
  vec3 indigoDeep = vec3(0.114, 0.067, 0.278);
  vec3 violetRich = vec3(0.231, 0.086, 0.490);
  vec3 amethyst = vec3(0.529, 0.247, 1.000);
  vec3 lavenderSoft = vec3(0.660, 0.470, 1.000);

  vec3 col = obsidian;
  col = mix(col, indigoDeep, clamp(wave1 * 0.5 + 0.5, 0.0, 1.0) * 0.72);
  col = mix(col, violetRich, clamp(wave2 * 0.5 + 0.5, 0.0, 1.0) * 0.52);

  col += amethyst * beamPrimary * (0.58 + 0.22 * shimmer);
  col += mix(indigoDeep, amethyst, 0.65) * beamSecondary * 0.55;
  col += lavenderSoft * coreGlow * 0.24;

  // Deep radial vignette keeping corners dark obsidian
  float vignette = smoothstep(1.38, 0.18, length(p * vec2(0.82, 1.08)));
  col *= (0.48 + 0.52 * vignette);

  // Subtle film grain
  float grain = (hash(uv * 1050.0 + fract(u_time * 15.0)) - 0.5) * 0.032;
  col += vec3(grain);

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export default function LightbeamBackground({
  className = '',
  style = {},
  scrollProgress = null,
  onLoaded,
}) {
  const canvasRef = useRef(null);
  const scrollProgressRef = useRef(scrollProgress);
  const onLoadedRef = useRef(onLoaded);
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    scrollProgressRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    onLoadedRef.current = onLoaded;
  }, [onLoaded]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl =
      canvas.getContext('webgl', {
        alpha: false,
        antialias: false,
        preserveDrawingBuffer: true,
        powerPreference: 'high-performance',
      }) || canvas.getContext('experimental-webgl');

    if (!gl) {
      setHasWebGL(false);
      onLoadedRef.current?.();
      return;
    }

    function createShader(glCtx, type, source) {
      const shader = glCtx.createShader(type);
      glCtx.shaderSource(shader, source);
      glCtx.compileShader(shader);
      if (!glCtx.getShaderParameter(shader, glCtx.COMPILE_STATUS)) {
        glCtx.deleteShader(shader);
        return null;
      }
      return shader;
    }

    const vert = createShader(gl, gl.VERTEX_SHADER, VERT_SHADER);
    const frag = createShader(gl, gl.FRAGMENT_SHADER, FRAG_SHADER);
    if (!vert || !frag) {
      setHasWebGL(false);
      onLoadedRef.current?.();
      return;
    }

    const prog = gl.createProgram();
    gl.attachShader(prog, vert);
    gl.attachShader(prog, frag);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      setHasWebGL(false);
      onLoadedRef.current?.();
      return;
    }
    gl.useProgram(prog);

    const posBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, 'u_resolution');
    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uScroll = gl.getUniformLocation(prog, 'u_scroll');
    const uMouse = gl.getUniformLocation(prog, 'u_mouse');

    const targetMouse = { x: 0.5, y: 0.5 };
    const currentMouse = { x: 0.5, y: 0.5 };
    let currentScroll = 0;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;
    const handleMotionChange = (e) => {
      reducedMotion = e.matches;
    };
    motionQuery.addEventListener('change', handleMotionChange);

    const handleMouseMove = (e) => {
      if (reducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        targetMouse.x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        targetMouse.y = Math.max(0, Math.min(1, 1.0 - (e.clientY - rect.top) / rect.height));
      }
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting;
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    let width = 0;
    let height = 0;
    const startTime = performance.now();

    const drawFrame = (elapsedSeconds) => {
      gl.uniform1f(uTime, elapsedSeconds);
      gl.uniform1f(uScroll, currentScroll);
      gl.uniform2f(uMouse, currentMouse.x, currentMouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const handleResize = () => {
      const isMobile = window.innerWidth < 768;
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
      const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (w !== width || h !== height) {
        width = w;
        height = h;
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
        gl.uniform2f(uRes, w, h);
        drawFrame(reducedMotion ? 0 : (performance.now() - startTime) * 0.001);
      }
    };

    let animId;
    let hasNotified = false;

    handleResize();
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(canvas);

    const render = (now) => {
      if (isVisible) {
        const targetScroll = scrollProgressRef.current
          ? scrollProgressRef.current.get()
          : 0;
        currentScroll += (targetScroll - currentScroll) * 0.14;

        if (!reducedMotion) {
          currentMouse.x += (targetMouse.x - currentMouse.x) * 0.05;
          currentMouse.y += (targetMouse.y - currentMouse.y) * 0.05;
        }

        const elapsed = reducedMotion ? 0 : (now - startTime) * 0.001;
        drawFrame(elapsed);

        if (!hasNotified) {
          hasNotified = true;
          onLoadedRef.current?.();
        }
      }
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
      motionQuery.removeEventListener('change', handleMotionChange);
      observer.disconnect();
      resizeObserver.disconnect();
      gl.deleteBuffer(posBuffer);
      gl.deleteProgram(prog);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
    };
  }, []);

  return (
    <div
      className={`relative w-full h-full overflow-hidden rounded-[inherit] bg-obsidian [isolation:isolate] transform-gpu ${className}`}
      style={style}
    >
      {/* Matching Deep Amethyst Fallback Base (Zero Flash) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 55% 45%, #873FFF 0%, #3B167D 38%, #1D1147 68%, #050711 95%)',
        }}
      />

      {hasWebGL && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none select-none rounded-[inherit] will-change-transform"
        />
      )}

      {/* Atmospheric Vignette for Typography Contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/25 pointer-events-none"
      />
    </div>
  );
}
