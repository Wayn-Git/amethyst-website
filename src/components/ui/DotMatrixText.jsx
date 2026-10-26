import React from 'react';
import { GLYPH_MAP } from './glyphMap.js';

export { GLYPH_MAP };

export default function DotMatrixText({
  text = '',
  activeRatio = 1,
  dotSize = 3.5,
  gap = 2.5,
  activeColor = '#18202F',
  inactiveColor = '#D8DAD5',
  className = '',
}) {
  const chars = text.toUpperCase().split('');
  const totalCols = chars.length * 6; // 5 cols + 1 spacing col per char
  const activeColsLimit = Math.floor(totalCols * Math.max(0, Math.min(1, activeRatio)));

  const charWidth = 5 * dotSize + 4 * gap;
  const charHeight = 7 * dotSize + 6 * gap;
  const charSpacing = dotSize * 2 + gap;

  return (
    <div
      className={`inline-flex items-center select-none ${className}`}
      style={{ gap: `${charSpacing}px` }}
    >
      {chars.map((char, charIdx) => {
        const glyph = GLYPH_MAP[char] || GLYPH_MAP[' '];
        const baseColOffset = charIdx * 6;

        return (
          <svg
            key={charIdx}
            width={charWidth}
            height={charHeight}
            viewBox={`0 0 ${charWidth} ${charHeight}`}
            className="flex-shrink-0"
            aria-hidden="true"
          >
            {glyph.map((row, r) =>
              row.map((bit, c) => {
                const globalCol = baseColOffset + c;
                const isActivated = bit === 1 && (activeRatio >= 1 || globalCol <= activeColsLimit);
                const cx = c * (dotSize + gap) + dotSize / 2;
                const cy = r * (dotSize + gap) + dotSize / 2;

                return (
                  <circle
                    key={`${r}-${c}`}
                    cx={cx}
                    cy={cy}
                    r={dotSize / 2}
                    fill={isActivated ? activeColor : inactiveColor}
                    opacity={bit === 1 ? (isActivated ? 1 : 0.45) : 0.12}
                    className="transition-colors duration-150"
                  />
                );
              })
            )}
          </svg>
        );
      })}
    </div>
  );
}
