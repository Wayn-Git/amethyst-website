import { useRef, useMemo } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

/**
 * Deterministic pseudo-random generator (range 0..1)
 * Guaranteed identical across renders, SSR, and client hydration.
 */
function pseudoRandom(r, c, salt = 0) {
  const n = Math.sin((r + salt) * 12.9898 + c * 78.233) * 43758.5453;
  return n - Math.floor(n);
}

// Monochromatic White & Canvas palette aligned with AGENTS.md design tokens
const COLOR_BLACK = '#000000';         // Pure Obsidian Black
const COLOR_CANVAS = '#EFECE6';        // Features Silk Canvas White (ProductStorySection exact match)
const COLOR_WHITE_PURE = '#FFFFFF';   // Crisp Brilliant White
const COLOR_WHITE_SOFT = '#F7F7F5';   // Crisp Off-White / Canvas Neutral
const COLOR_WHITE_MUTED = '#E5E2DC';  // Soft Tinted Architectural White

// Grounded stepped column heights (1 to 5 rows tall, rising from bottom row 4)
// Guaranteed: every column has a solid base anchored at row 4 (zero floating blocks)
const COLUMN_HEIGHTS = [
  2, 3, 4, 3, 1, 4, 5, 3, 2, 4,
  1, 3, 5, 4, 2, 4, 3, 1, 3, 2,
];

/**
 * Individual Seamless Pixel Tile:
 * - 0px border, 0px padding, 0px border-radius: eliminates all box outlines and grid artifacts.
 * - Same-color adjacent tiles merge into unbroken, solid polygons.
 * - Bottom-up scroll unmasking: rises smoothly from bottom canvas upwards into black sky.
 */
function PixelCell({ row, col, type, progress }) {
  const isMobileHidden = col >= 10;
  const isBlack = type === 'black';

  // Height from bottom row 4 (0 = bottom base, 4 = peak top)
  const stepFromBottom = 4 - row;

  // Staggered activation window: bottom row active immediately, higher rows grow upwards
  const { t0, t1 } = useMemo(() => {
    if (stepFromBottom === 0) {
      return { t0: 0, t1: 0.04 };
    }
    // Growth stages rising from the bottom up (1 -> 4)
    const baseCenter = 0.08 + (stepFromBottom / 4) * 0.74;
    const jitter = (pseudoRandom(row, col, 23) - 0.5) * 0.08;
    const actualCenter = Math.min(0.94, Math.max(0.10, baseCenter + jitter));
    const halfSpan = 0.075;
    return {
      t0: Math.max(0, actualCenter - halfSpan),
      t1: Math.min(1, actualCenter + halfSpan),
    };
  }, [stepFromBottom, row, col]);

  // Smooth unmasking opacity for non-black cells
  const opacity = useTransform(progress, [t0, t1], [0, 1]);

  let targetColor = COLOR_BLACK;
  if (type === 'canvas') targetColor = COLOR_CANVAS;
  else if (type === 'white') targetColor = COLOR_WHITE_PURE;
  else if (type === 'soft') targetColor = COLOR_WHITE_SOFT;
  else if (type === 'muted') targetColor = COLOR_WHITE_MUTED;

  return (
    <div
      className={`relative w-full aspect-square border-0 rounded-none p-0 m-0 bg-black overflow-hidden select-none pointer-events-auto ${
        isMobileHidden ? 'hidden md:block' : 'block'
      }`}
    >
      {!isBlack && (
        <motion.div
          className="w-full h-full border-0 rounded-none p-0 m-0 transition-opacity hover:brightness-110 duration-150"
          style={{
            backgroundColor: targetColor,
            opacity,
          }}
        />
      )}
    </div>
  );
}

/**
 * PixelMatrixTransition
 * Transform9-grade scroll-driven jagged pixel matrix transition between
 * the dark About section and the light Features (ProductStory) section.
 *
 * 5 rows, 20 columns on desktop, 10 columns on mobile.
 * Monochromatic white columns rise organically from the bottom canvas up into the black sky.
 */
export default function PixelMatrixTransition() {
  const containerRef = useRef(null);

  // Scroll runway triggering as the transition scrolls up through the viewport
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 92%', 'start 24%'],
  });

  // Generate 5x20 matrix specification where all white pixels are strictly grounded from row 4
  const grid = useMemo(() => {
    const rows = 5;
    const cols = 20;
    const result = [];

    for (let r = 0; r < rows; r++) {
      const rowCells = [];
      const stepFromBottom = 4 - r;

      for (let c = 0; c < cols; c++) {
        const colHeight = COLUMN_HEIGHTS[c] || 1;
        const isWhite = stepFromBottom < colHeight;

        let cellType = 'black';
        if (isWhite) {
          if (r === rows - 1) {
            // Bottom row is 100% Canvas Subtle for seamless anchor with Features below
            cellType = 'canvas';
          } else if (r === 0) {
            // Highest peak reaches row 0 in crisp pure white
            cellType = 'white';
          } else {
            // Organic architectural distribution across white/canvas tones
            const cr = pseudoRandom(r, c, 51);
            if (cr < 0.45) cellType = 'canvas';
            else if (cr < 0.75) cellType = 'white';
            else if (cr < 0.90) cellType = 'soft';
            else cellType = 'muted';
          }
        }

        rowCells.push({ row: r, col: c, type: cellType });
      }
      result.push(rowCells);
    }
    return result;
  }, []);

  return (
    <section
      ref={containerRef}
      id="about-to-features-transition"
      aria-label="Section Transition to Features"
      className="relative w-full bg-black overflow-hidden z-20 pointer-events-none"
      style={{
        // Prevents sub-pixel hairline seam with subsequent light section
        marginBottom: '-1px',
      }}
    >
      {/* Seamless Precision Pixel Grid: 0px gap, 0px border, flush solid blocks */}
      <div className="w-full flex flex-col p-0 m-0 border-0">
        {grid.map((rowCells, rIdx) => (
          <div
            key={`pixel-row-${rIdx}`}
            className="w-full grid grid-cols-10 md:grid-cols-20 p-0 m-0 border-0 gap-0"
          >
            {rowCells.map((cell) => (
              <PixelCell
                key={`pixel-${cell.row}-${cell.col}`}
                row={cell.row}
                col={cell.col}
                type={cell.type}
                progress={scrollYProgress}
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
