import React from 'react';

/**
 * Responsive SVG Circuit Traces Component
 *
 * Implements Law of Uniform Connectedness: Continuous bezier splines bind
 * peripheral subsystem rails directly to the central Amethyst core.
 */
export default function CircuitTraces({
  scrollProgress = 0, // 0 to 1
  className = '',
}) {
  // Normalize activation threshold: 0.2 to 0.75 of scroll depth
  const activation = Math.max(0, Math.min(1, (scrollProgress - 0.15) / 0.55));

  const traces = [
    {
      id: 'top-left',
      d: 'M 520 250 C 440 250, 360 80, 260 80',
      terminal: { cx: 260, cy: 80 },
      rail: { x1: 100, y1: 80, x2: 360, y2: 80 },
      railDots: [{ cx: 120, cy: 80 }, { cx: 260, cy: 80 }],
    },
    {
      id: 'top-right',
      d: 'M 680 250 C 760 250, 840 80, 940 80',
      terminal: { cx: 940, cy: 80 },
      rail: { x1: 840, y1: 80, x2: 1100, y2: 80 },
      railDots: [{ cx: 940, cy: 80 }, { cx: 1080, cy: 80 }],
    },
    {
      id: 'bottom-left',
      d: 'M 520 350 C 420 350, 300 520, 180 520',
      terminal: { cx: 180, cy: 520 },
      rail: { x1: 60, y1: 520, x2: 380, y2: 520 },
      railDots: [{ cx: 180, cy: 520 }, { cx: 340, cy: 520 }],
    },
    {
      id: 'bottom-mid-right',
      d: 'M 640 350 C 640 430, 680 520, 720 520',
      terminal: { cx: 720, cy: 520 },
      rail: { x1: 660, y1: 520, x2: 860, y2: 520 },
      railDots: [{ cx: 720, cy: 520 }],
    },
    {
      id: 'bottom-far-right',
      d: 'M 680 350 C 780 350, 900 520, 1020 520',
      terminal: { cx: 1020, cy: 520 },
      rail: { x1: 940, y1: 520, x2: 1140, y2: 520 },
      railDots: [{ cx: 1020, cy: 520 }],
    },
  ];

  return (
    <svg
      viewBox="0 0 1200 600"
      preserveAspectRatio="xMidYMid meet"
      className={`w-full h-full pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <defs>
        {/* Luminous purple pulse gradient along traces */}
        <linearGradient id="purplePulse" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#873FFF" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#181F2F" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#873FFF" stopOpacity="0.9" />
        </linearGradient>

        {/* Soft glow filter for active nodes */}
        <filter id="nodeGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* 1. Subtle horizontal rail guides */}
      {traces.map((trace) => (
        <g key={`rail-${trace.id}`}>
          <line
            x1={trace.rail.x1}
            y1={trace.rail.y1}
            x2={trace.rail.x2}
            y2={trace.rail.y2}
            stroke="#D0D3CD"
            strokeWidth="1.25"
            strokeDasharray="4 4"
            opacity="0.65"
          />
          {trace.railDots.map((dot, dIdx) => (
            <circle
              key={dIdx}
              cx={dot.cx}
              cy={dot.cy}
              r="3.5"
              fill={activation > 0.4 ? '#181F2F' : '#A0A49E'}
              className="transition-colors duration-300"
            />
          ))}
        </g>
      ))}

      {/* 2. Inactive Base Splines */}
      {traces.map((trace) => (
        <path
          key={`base-${trace.id}`}
          d={trace.d}
          fill="none"
          stroke="#D8DAD5"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      ))}

      {/* 3. Active Illuminated Splines (Driven by scrollProgress) */}
      {traces.map((trace) => (
        <path
          key={`active-${trace.id}`}
          d={trace.d}
          fill="none"
          stroke="url(#purplePulse)"
          strokeWidth="2"
          strokeLinecap="round"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset={1 - activation}
          opacity={activation > 0.05 ? 1 : 0}
          style={{
            transition: 'stroke-dashoffset 0.1s linear',
          }}
        />
      ))}

      {/* 4. Terminal Connection Rings */}
      {traces.map((trace) => {
        const isTriggered = activation >= 0.85;
        return (
          <g key={`terminal-${trace.id}`} filter={isTriggered ? 'url(#nodeGlow)' : undefined}>
            <circle
              cx={trace.terminal.cx}
              cy={trace.terminal.cy}
              r="6"
              fill="none"
              stroke={isTriggered ? '#873FFF' : '#A0A49E'}
              strokeWidth="1.5"
              className="transition-colors duration-300"
            />
            <circle
              cx={trace.terminal.cx}
              cy={trace.terminal.cy}
              r="2.5"
              fill={isTriggered ? '#873FFF' : '#181F2F'}
              className="transition-colors duration-300"
            />
          </g>
        );
      })}
    </svg>
  );
}
