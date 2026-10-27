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

// Brand color palette aligned with AGENTS.md design tokens & transform9 reference
const COLOR_BLACK = '#000000';         // Pure Obsidian Black
const COLOR_PURPLE = '#873FFF';        // Amethyst Brand Purple
const COLOR_LIME = '#D5F278';          // Accent Lime
const COLOR_BLUE = '#0F47E8';          // Electric Royal Blue
const COLOR_CANVAS = '#F2F4F7';        // Features Silk Canvas White (ProductStorySection)

/**
 * Individual Seamless Pixel Tile:
 * - 0px border, 0px padding, 0px border-radius: eliminates all box outlines and grid artifacts.
 * - Same-color adjacent tiles merge into unbroken, solid polygons.
 * - Staggered scroll-driven unmasking creates an organic digital fracture wave.
 */
function PixelCell({ row, col, type, progress }) {
  const isMobileHidden = col >= 10;

  // Staggered activation window across 5 rows (0 to 4)
  const { t0, t1 } = useMemo(() => {
    const rowProgress = row / 4;
    const center = 0.12 + rowProgress * 0.74;
    const jitter = (pseudoRandom(row, col, 17) - 0.5) * 0.12;
    const actualCenter = Math.min(0.95, Math.max(0.05, center + jitter));
    const halfSpan = 0.075;
    return {
      t0: Math.max(0, actualCenter - halfSpan),
      t1: Math.min(1, actualCenter + halfSpan),
    };
  }, [row, col]);

  const isBlack = type === 'black';

  // Smooth unmasking opacity for non-black cells
  const opacity = useTransform(progress, [t0, t1], [0, 1]);

  let targetColor = COLOR_BLACK;
  if (type === 'white') targetColor = COLOR_CANVAS;
  else if (type === 'purple') targetColor = COLOR_PURPLE;
  else if (type === 'lime') targetColor = COLOR_LIME;
  else if (type === 'blue') targetColor = COLOR_BLUE;

  return (
    <div
      className={`relative w-full aspect-square border-0 rounded-none p-0 m-0 bg-black overflow-hidden select-none pointer-events-auto ${
        isMobileHidden ? 'hidden md:block' : 'block'
      }`}
    >
      {!isBlack && (
        <motion.div
          className="w-full h-full border-0 rounded-none p-0 m-0 transition-opacity hover:brightness-125 duration-150"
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
 * Borderless, seamless blocks that merge flush into black above and white below.
 */
export default function PixelMatrixTransition() {
  const containerRef = useRef(null);

  // Compact scroll runway tailored for 5-row transition
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 90%', 'start 32%'],
  });

  // Generate 5x20 matrix specification with organic stepped jagged frontier
  const grid = useMemo(() => {
    const rows = 5;
    const cols = 20;
    const result = [];

    // Stepped frontier heights per column
    const frontiers = [];
    for (let c = 0; c < cols; c++) {
      const f = 2.0 + Math.sin(c * 0.75) * 1.0 + (pseudoRandom(0, c, 33) - 0.5) * 1.2;
      frontiers.push(Math.max(0.8, Math.min(3.4, f)));
    }

    for (let r = 0; r < rows; r++) {
      const rowCells = [];
      for (let c = 0; c < cols; c++) {
        const f = frontiers[c];
        const dist = r - f;
        const rand = pseudoRandom(r, c, 77);

        let cellType = 'black';
        if (r === rows - 1) {
          // Bottom row is 100% Canvas White for seamless anchor with Features
          cellType = 'white';
        } else if (r === 0) {
          // Top row is mostly black with rare solitary accent spark
          if (rand < 0.08) {
            cellType = rand < 0.04 ? 'lime' : 'purple';
          } else {
            cellType = 'black';
          }
        } else if (dist < -0.8) {
          if (rand < 0.32) {
            const cr = pseudoRandom(r, c, 12);
            if (cr < 0.38) cellType = 'white';
            else if (cr < 0.65) cellType = 'lime';
            else if (cr < 0.85) cellType = 'purple';
            else cellType = 'blue';
          } else {
            cellType = 'black';
          }
        } else if (dist <= 0.8) {
          const cr = pseudoRandom(r, c, 99);
          if (cr < 0.38) cellType = 'white';
          else if (cr < 0.58) cellType = 'black';
          else if (cr < 0.75) cellType = 'lime';
          else if (cr < 0.88) cellType = 'blue';
          else cellType = 'purple';
        } else {
          if (rand < 0.28) {
            const cr = pseudoRandom(r, c, 45);
            if (cr < 0.45) cellType = 'black';
            else if (cr < 0.70) cellType = 'lime';
            else if (cr < 0.85) cellType = 'blue';
            else cellType = 'purple';
          } else {
            cellType = 'white';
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
