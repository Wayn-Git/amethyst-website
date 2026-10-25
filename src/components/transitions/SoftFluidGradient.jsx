import { useRef, useEffect } from 'react';

/**
 * Parses hex color string to normalized RGB float array [r, g, b]
 */
function hexToRgb(hex) {
  let c = hex.replace('#', '');
  if (c.length === 3) {
    c = c.split('').map((char) => char + char).join('');
  }
  const num = parseInt(c, 16);
  return [(num >> 16 & 255) / 255, (num >> 8 & 255) / 255, (num & 255) / 255];
}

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
uniform float u_speed;
uniform float u_blur;
uniform float u_spread;
uniform vec2 u_mouse;
uniform int u_blobCount;
uniform vec2 u_blobOffsets[8];
uniform vec3 u_colors[8];
uniform float u_grain;

// High quality pseudo-random hash for film grain
float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  vec2 uv = v_uv;
  float aspect = u_resolution.x / max(u_resolution.y, 1.0);
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

  float t = u_time * u_speed;

  // Backgrounds.supply Soft radial blending falloff: larger blur = softer falloff
  float falloff = mix(8.0, 1.2, clamp(u_blur, 0.0, 1.0));

  vec3 col = vec3(0.0);
  float total = 0.0;

  // Interactive cursor deflection (smooth organic pull toward pointer)
  vec2 mouseDelta = (u_mouse - vec2(0.5)) * vec2(aspect, 1.0) * 0.20;

  for (int i = 0; i < 8; i++) {
    if (i >= u_blobCount) break;
    float fi = float(i);
    vec2 base = u_blobOffsets[i] * vec2(aspect, 1.0) * u_spread * 1.4;

    // Organic drift combined with pointer deflection
    vec2 drift = 0.045 * vec2(
      sin(t + fi * 1.7),
      cos(t * 1.1 + fi * 2.3)
    ) + mouseDelta * (0.60 + 0.40 * sin(fi * 1.8 + t * 0.6));

    vec2 center = base + drift;
    float d = distance(p, center);
    float w = 1.0 / (d * d * falloff + 0.012);
    col += u_colors[i] * w;
    total += w;
  }
  col /= max(total, 1e-4);

  // Integrated procedural film grain (gc: 0.38)
  if (u_grain > 0.001) {
    float g = (hash(uv * 1200.0 + fract(u_time * 23.0)) - 0.5) * u_grain;
    col += vec3(g);
  }

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export default function SoftFluidGradient({
  colors = [
    '#710085', '#402a84', '#000000', '#ffffff',
    '#873FFF', '#21183E', '#000000', '#ffffff',
  ],
  offsets = [
    [-0.32, 0.12],
    [-0.15, 0.38],
    [-0.38, -0.06],
    [-0.20, -0.28],
    [0.32, 0.14],
    [0.15, 0.35],
    [0.38, -0.06],
    [0.20, -0.26],
  ],
  blur = 0.72,
  spread = 1.0,
  speed = 0.194,
  grain = 0.38,
  className = '',
  style = {},
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl =
      canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' }) ||
      canvas.getContext('experimental-webgl');

    if (!gl) return;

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
    if (!vert || !frag) return;

    const prog = gl.createProgram();
    gl.attachShader(prog, vert);
    gl.attachShader(prog, frag);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      return;
    }
    gl.useProgram(prog);

    // Quad geometry covering full clip-space
    const posBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([
        -1, -1,
         1, -1,
        -1,  1,
        -1,  1,
         1, -1,
         1,  1,
      ]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    // Uniform locations
    const uRes = gl.getUniformLocation(prog, 'u_resolution');
    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uSpeed = gl.getUniformLocation(prog, 'u_speed');
    const uBlur = gl.getUniformLocation(prog, 'u_blur');
    const uSpread = gl.getUniformLocation(prog, 'u_spread');
    const uMouse = gl.getUniformLocation(prog, 'u_mouse');
    const uGrain = gl.getUniformLocation(prog, 'u_grain');
    const uBlobCount = gl.getUniformLocation(prog, 'u_blobCount');

    gl.uniform1f(uSpeed, speed);
    gl.uniform1f(uBlur, blur);
    gl.uniform1f(uSpread, spread);
    gl.uniform1f(uGrain, grain * 0.12);
    gl.uniform1i(uBlobCount, Math.min(8, colors.length));

    // Upload up to 8 colors and offsets
    for (let i = 0; i < 8; i++) {
      const uColorLoc = gl.getUniformLocation(prog, `u_colors[${i}]`);
      const uOffsetLoc = gl.getUniformLocation(prog, `u_blobOffsets[${i}]`);
      if (i < colors.length) {
        const rgb = hexToRgb(colors[i]);
        gl.uniform3f(uColorLoc, rgb[0], rgb[1], rgb[2]);
        gl.uniform2f(uOffsetLoc, offsets[i][0], offsets[i][1]);
      } else {
        gl.uniform3f(uColorLoc, 0, 0, 0);
        gl.uniform2f(uOffsetLoc, 0, 0);
      }
    }

    // Interactive mouse damping
    const targetMouse = { x: 0.5, y: 0.5 };
    const currentMouse = { x: 0.5, y: 0.5 };

    const handleMouseMove = (e) => {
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
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    let width = 0;
    let height = 0;
    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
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

    const render = (now) => {
      if (isVisible) {
        currentMouse.x += (targetMouse.x - currentMouse.x) * 0.06;
        currentMouse.y += (targetMouse.y - currentMouse.y) * 0.06;

        const elapsed = (now - startTime) * 0.001;
        gl.uniform1f(uTime, elapsed);
        gl.uniform2f(uMouse, currentMouse.x, currentMouse.y);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
      observer.disconnect();
      resizeObserver.disconnect();
      gl.deleteBuffer(posBuffer);
      gl.deleteProgram(prog);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
    };
  }, [colors, offsets, blur, spread, speed, grain]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none select-none will-change-transform ${className}`}
      style={style}
    />
  );
}
