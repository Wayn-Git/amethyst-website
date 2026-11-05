import React, { useState } from 'react';

const GRADIENT_EMBED_URL =
  'https://backgrounds.supply/gradient-lab/embed#s=eyJtIjoibGlnaHRiZWFtIiwiYyI6WyIjMDIwNTEyIiwiIzNkMGE0OCIsIiM0YjBkNmYiLCIjOWM1ZGZmIiwiIzI4MGQyOCIsIiMwMDAwMDAiLCIjMDAwMDAwIiwiIzAwMDAwMCJdLCJvIjpbWzAsMF0sWzAsMF0sWzAsMF0sWzAsMF0sWzAsMF0sWzAsMF0sWzAsMF0sWzAsMF1dLCJuIjo1LCJiIjowLjk3LCJrIjoxLjE2LCJzIjoxLjE0LCJnIjowLjAzNCwicCI6eyJ1X2FuZ2xlIjotMjEsInVfb2Zmc2V0IjotMC4wNCwidV9zb2Z0IjowLjQzLCJ1X2N1cnZlIjotMC4wNCwidV9iYW5kIjowLjI1LCJ1X2JhbmRzIjo1LjEsInVfZGVwdGgiOjAuNywidV93YXJwIjowLjM2NSwidV9mYWRlIjowLjMzLCJ1X2hvdCI6MC41NSwidV9ob3RYIjowLjU1LCJ1X2hvdFkiOi0wLjUsInVfaG90U2l6ZSI6MC40MiwidV9zZWVkIjoyOSwidV9zcGVlZCI6MC44NjV9LCJ2IjoyLCJwbCI6eyJzIjoibGluZWFyIiwidCI6WzAsMCwwLjE0OCwwLjM4NCwxXSwiYiI6MC4zOH0sImZ4Ijp7InRtIjoiYWNlcyIsImV4IjowLjM1fX0';

export default function LightbeamBackground({
  className = '',
  style = {},
  onLoaded,
}) {
  const [isLoaded, setIsLoaded] = useState(false);

  const handleLoad = () => {
    setIsLoaded(true);
    onLoaded?.();
  };

  return (
    <div
      className={`relative w-full h-full overflow-hidden rounded-[inherit] bg-[#020512] [isolation:isolate] transform-gpu ${className}`}
      style={style}
    >
      {/* Exact Match Vibrant Amethyst Lightbeam Atmosphere (Zero Initial Black Flash) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 70% 30%, #9c5dff 0%, #4b0d6f 35%, #3d0a48 65%, #020512 92%)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none opacity-85"
        style={{
          background:
            'linear-gradient(159deg, transparent 15%, rgba(156,93,255,0.45) 45%, rgba(61,10,72,0.85) 75%, #020512 100%)',
        }}
      />

      {/* Embedded High-Fidelity Lightbeam Shader (oversized to crop out bottom-right watermark) */}
      {/* Fades in smoothly over exact-matching gradient once loaded, avoiding black iframe body */}
      <iframe
        src={GRADIENT_EMBED_URL}
        title="Gradient by Backgrounds Supply"
        allow="fullscreen"
        loading="eager"
        tabIndex={-1}
        aria-hidden="true"
        onLoad={handleLoad}
        className={`absolute top-0 left-0 w-[calc(100%+140px)] h-[calc(100%+90px)] border-0 pointer-events-none select-none rounded-[inherit] transition-opacity duration-700 ease-out ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Atmospheric Vignette for Typography Contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/25 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-black/25 pointer-events-none" />
    </div>
  );
}
