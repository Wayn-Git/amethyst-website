import { useRef, useEffect } from 'react';

// Video background replacing previous WebGL canvas shader
export default function SkyGradient({
  className = '',
  style = {},
  paused = false,
  speed,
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
    <video
      ref={videoRef}
      src="/background/Night sky (1).mp4"
      autoPlay
      loop
      muted
      playsInline
      className={`w-full h-full object-cover select-none pointer-events-none ${className}`}
      style={style}
    />
  );
}
