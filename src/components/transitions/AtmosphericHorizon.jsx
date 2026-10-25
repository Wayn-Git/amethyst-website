/**
 * AtmosphericHorizon
 * Celestial curved planetary horizon dome inspired by UnitedCarriers and orbital sunrise.
 * Utilizes the high-resolution optical diffusion texture (/hero-blur.png)
 * enhanced with Amethyst violet (#873FFF) glowing ionosphere drop-shadow,
 * cyan atmospheric corona, and seamless daylight fusion.
 */
export default function AtmosphericHorizon({ className = '' }) {
  return (
    <div
      className={`relative w-full pointer-events-none select-none overflow-hidden ${className}`}
      style={{
        // 143rem scale aligned with UnitedCarriers' 1430px astronomical light dome
        height: 'clamp(900px, 120vh, 1440px)',
        marginBottom: '-1px',
        isolation: 'isolate',
      }}
    >
      {/* 1. Ambient Planetary Corona (Deep Violet/Cyan Space Glow expanding outward) */}
      <div
        className="absolute inset-x-0 bottom-0 w-full h-[85%] pointer-events-none opacity-90 will-change-transform"
        style={{
          background:
            'radial-gradient(ellipse 80% 65% at 50% 100%, rgba(135, 63, 255, 0.45) 0%, rgba(56, 189, 248, 0.22) 40%, rgba(14, 19, 31, 0.08) 65%, rgba(0, 0, 0, 0) 80%)',
          transform: 'translate3d(0, 0, 0)',
        }}
      />

      {/* 2. Authentic High-Res Optical Atmospheric Horizon Dome */}
      <div
        className="absolute inset-0 w-full h-full pointer-events-none will-change-transform"
        style={{
          transformOrigin: '50% 100%',
          transform: 'scale(1.22, 0.72) translate3d(0, 0, 0)',
          filter: 'drop-shadow(0 -10px 24px rgba(135, 63, 255, 0.65))',
        }}
      >
        <img
          src="/hero-blur.png"
          alt=""
          loading="eager"
          decoding="async"
          className="w-full h-full object-cover object-bottom block"
        />
      </div>

      {/* 3. Luminous Apex Highlight (Subtle orbital rim brightness along center) */}
      <div
        className="absolute inset-x-0 bottom-[18%] sm:bottom-[22%] h-[120px] pointer-events-none opacity-60 will-change-transform"
        style={{
          background:
            'radial-gradient(ellipse 55% 45% at 50% 100%, rgba(255, 255, 255, 0.8) 0%, rgba(135, 63, 255, 0.2) 45%, transparent 75%)',
          transform: 'translate3d(0, 0, 0)',
        }}
      />

      {/* 4. Seamless Base Fusion: Smooth blend into Amethyst daylight canvas (#F7F7F5) */}
      <div
        className="absolute inset-x-0 bottom-0 h-32 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(247, 247, 245, 0) 0%, rgba(247, 247, 245, 0.8) 70%, #F7F7F5 100%)',
        }}
      />
    </div>
  );
}
