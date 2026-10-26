import React from 'react';

/**
 * High-performance hardware-accelerated SVG film grain overlay.
 * Uses inline fractal noise with true monochrome saturation (feColorMatrix saturate=0)
 * and mix-blend-overlay for silky, tactile analog 35mm film grain texture.
 */
export default function FilmGrainOverlay({
  className = '',
  opacity = 0.38,
  blendMode = 'mix-blend-overlay',
}) {
  return (
    <div
      aria-hidden="true"
      style={{
        opacity,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='filmGrain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23filmGrain)'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'repeat',
        backgroundSize: '120px 120px',
      }}
      className={`absolute inset-0 pointer-events-none will-change-transform ${blendMode} ${className}`}
    />
  );
}
