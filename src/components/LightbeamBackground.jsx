import React, { useRef, useEffect, useState } from "react";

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

  float t = u_time * 0.38;
  vec2 mouseDelta = (u_mouse - vec2(0.5)) * vec2(aspect, 1.0) * 0.18;
  vec2 centeredP = p - mouseDelta;

  float angle = -0.384;
  mat2 rot = mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
  vec2 rotP = rot * centeredP;

  float beam1 = sin(rotP.x * 2.8 + sin(rotP.y * 3.2 + t * 1.4) * 0.65 + t * 0.85);
  float beam2 = cos(rotP.x * 4.6 - rotP.y * 2.1 - t * 1.1);
  float beam3 = sin((rotP.x + rotP.y) * 3.1 + sin(t * 0.7) * 0.8);

  float intensity1 = exp(-pow(rotP.x * 1.7 - 0.15 + sin(t * 0.6) * 0.12, 2.0) * 2.8);
  float intensity2 = exp(-pow(rotP.x * 2.4 + 0.35 + cos(t * 0.8) * 0.16, 2.0) * 4.2);
  float hotSpot = exp(-length(rotP - vec2(0.12 + sin(t * 0.5) * 0.08, -0.15)) * 3.2);

  vec3 col = vec3(0.008, 0.02, 0.07);
  col = mix(col, vec3(0.24, 0.04, 0.28), clamp(beam1 * 0.5 + 0.5, 0.0, 1.0) * 0.85);
  col = mix(col, vec3(0.29, 0.05, 0.44), clamp(beam2 * 0.5 + 0.5, 0.0, 1.0) * 0.75);
  col += vec3(0.529, 0.247, 1.0) * intensity1 * (0.85 + 0.35 * beam3);
  col += vec3(0.612, 0.365, 1.0) * intensity2 * 0.95;
  col += vec3(0.88, 0.78, 1.0) * hotSpot * 0.55;

  float vignette = smoothstep(1.3, 0.2, length(p * vec2(0.85, 1.15)));
  col *= (0.65 + 0.35 * vignette);

  float grain = (hash(uv * 1100.0 + fract(u_time * 19.0)) - 0.5) * 0.045;
  col += vec3(grain);

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export default function LightbeamBackground({
  className = "",
  style = {},
  onLoaded,
}) {
  const canvasRef = useRef(null);
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl =
      canvas.getContext("webgl", {
        alpha: false,
        antialias: false,
        powerPreference: "low-power",
      }) || canvas.getContext("experimental-webgl");

    if (!gl) {
      setHasWebGL(false);
      onLoaded?.();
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
      onLoaded?.();
      return;
    }

    const prog = gl.createProgram();
    gl.attachShader(prog, vert);
    gl.attachShader(prog, frag);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      setHasWebGL(false);
      onLoaded?.();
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

    const aPos = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "u_resolution");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");

    const targetMouse = { x: 0.5, y: 0.5 };
    const currentMouse = { x: 0.5, y: 0.5 };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        targetMouse.x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        targetMouse.y = Math.max(0, Math.min(1, 1.0 - (e.clientY - rect.top) / rect.height));
      }
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    let width = 0;
    let height = 0;
    const handleResize = () => {
      const isMobile = window.innerWidth < 768;
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
      const w = Math.floor(canvas.clientWidth * dpr);
      const h = Math.floor(canvas.clientHeight * dpr);
      if (w !== width || h !== height) {
        width = w;
        height = h;
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
        gl.uniform2f(uRes, w, h);
      }
    };
    handleResize();

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(canvas);

    let animId;
    const startTime = performance.now();
    let hasNotified = false;

    const render = (now) => {
      if (isVisible) {
        currentMouse.x += (targetMouse.x - currentMouse.x) * 0.05;
        currentMouse.y += (targetMouse.y - currentMouse.y) * 0.05;

        const elapsed = (now - startTime) * 0.001;
        gl.uniform1f(uTime, elapsed);
        gl.uniform2f(uMouse, currentMouse.x, currentMouse.y);
        gl.drawArrays(gl.TRIANGLES, 0, 6);

        if (!hasNotified) {
          hasNotified = true;
          onLoaded?.();
        }
      }
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", handleMouseMove);
      observer.disconnect();
      resizeObserver.disconnect();
      gl.deleteBuffer(posBuffer);
      gl.deleteProgram(prog);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
    };
  }, [onLoaded]);

  return (
    <div
      className={`relative w-full h-full overflow-hidden rounded-[inherit] bg-obsidian [isolation:isolate] transform-gpu ${className}`}
      style={style}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 70% 30%, #9c5dff 0%, #4b0d6f 35%, #3d0a48 65%, #020512 92%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none opacity-85 animate-pulse"
        style={{
          animationDuration: "6s",
          background:
            "linear-gradient(159deg, transparent 15%, rgba(156,93,255,0.45) 45%, rgba(61,10,72,0.85) 75%, #020512 100%)",
        }}
      />

      {hasWebGL && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none select-none rounded-[inherit] will-change-transform"
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/30 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-black/25 pointer-events-none" />
    </div>
  );
}
