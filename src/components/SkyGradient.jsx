import React, { useRef, useEffect } from 'react';

// Responsive Cosmic Video Background with Rich CSS Fallback for Mobile
export default function SkyGradient({
  className = '',
  style = {},
  paused = false,
}) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (paused) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
  }, [paused]);

  return (
    <div className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-[#1E1145] via-[#0E131F] to-[#07090E] ${className}`}>
      {/* Dynamic Cosmic Gradient Glows (Instant Render on All Phones) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(135,63,255,0.22),transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(88,101,242,0.18),transparent_60%)] pointer-events-none" />

      {/* Optimized HTML5 Video with Full iOS/Android Mobile Inline Playback */}
      <video
        ref={videoRef}
        src="/background/Night sky (1).mp4"
        autoPlay
        loop
        muted
        playsInline
        webkit-playsinline="true"
        preload="auto"
        className="w-full h-full object-cover select-none pointer-events-none opacity-85 will-change-transform"
        style={style}
      />
    </div>
  );
}
