import React, { useRef, useEffect } from 'react';

/**
 * STORED HERO BACKGROUND (PRESERVED - DO NOT DELETE)
 * Original Cosmic Video Background with Rich CSS Fallback
 * Retained for instant rollback and archival.
 */
export default function StoredHeroBackground({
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
    <div className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-[#351C75] via-[#211947] to-[#12172D] ${className}`}>
      {/* Dynamic Cosmic Gradient Glows */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_25%,rgba(168,85,247,0.38),transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_75%,rgba(129,140,248,0.28),transparent_65%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_65%,rgba(192,132,252,0.24),transparent_60%)] pointer-events-none" />

      {/* HTML5 Video with Mobile Inline Playback */}
      <video
        ref={videoRef}
        src="/background/Night sky (1).mp4"
        autoPlay
        loop
        muted
        playsInline
        webkit-playsinline="true"
        preload="auto"
        className="w-full h-full object-cover select-none pointer-events-none opacity-75 mix-blend-screen will-change-transform"
        style={style}
      />
    </div>
  );
}

