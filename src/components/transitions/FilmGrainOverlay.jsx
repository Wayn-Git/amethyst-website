import React from 'react';

/**
 * High-performance hardware-accelerated SVG film grain overlay.
 * Uses an inline fractal noise data URI with mix-blend-overlay
 * for organic film texture with zero CPU redraw penalty.
 */
export default function FilmGrainOverlay({
  className = '',
  opacity = 0.28,
  blendMode = 'mix-blend-overlay',
}) {
  return (
    <div
      aria-hidden="true"
      style={{
        opacity,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'repeat',
        backgroundSize: '160px 160px',
      }}
      className={`absolute inset-0 pointer-events-none will-change-transform ${blendMode} ${className}`}
    />
  );
}
