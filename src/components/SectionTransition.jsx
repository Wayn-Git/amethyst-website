import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useCallback,
} from 'react';

/**
 * SectionTransition — Maria Vasilyeva Stepped Column Curtain
 *
 * Replaces the old 3D deck wheel slide with a full-screen stepped column curtain wipe,
 * inspired by Maria Vasilyeva's portfolio.
 *
 * Sequence:
 *   1. COVER (~630ms):
 *      11 vertical obsidian columns slide up from the bottom (translateY: 100% -> 0%).
 *      Each column is staggered with an engineered noise profile so the leading top
 *      edge forms a stepped, jagged cityscape silhouette.
 *      A glowing Amethyst purple accent line leads the charge at the top of each column.
 *
 *   2. BLACKOUT (~50ms):
 *      Viewport is 100% covered in Deep Obsidian (#0E131F).
 *      The outgoing section unmounts and the target section mounts cleanly.
 *      Window scroll resets to (0, 0) instantly while masked.
 *
 *   3. REVEAL (~630ms):
 *      The columns continue sliding upward off the top of the viewport (translateY: 0% -> -100%),
 *      uncovering the new page from bottom to top.
 *      The Amethyst purple accent line trails at the bottom edge of each exiting column.
 *
 *   4. SETTLE:
 *      Overlay unmounts. Lifecycle hooks and observers on the new page fire cleanly.
 */

// ─── Tokens & Configuration ────────────────────────────────────────────────
const BLACK = '#000000';
const COLUMN_DURATION = 420; // ms for each column's travel
const MAX_STAGGER = 90; // ms maximum stagger offset between columns
const BLACKOUT_HOLD = 50; // ms to pause at 100% coverage before reveal

// Stagger profiles (normalized 0..1) ensuring adjacent columns always have distinct heights
const STAGGER_PROFILES = {
  11: [0.15, 0.65, 0.35, 0.85, 0.50, 0.20, 0.90, 0.40, 0.80, 0.30, 0.60],
  8: [0.20, 0.70, 0.35, 0.85, 0.50, 0.95, 0.30, 0.65],
  6: [0.20, 0.80, 0.35, 0.90, 0.45, 0.70],
};

function getColumnCount() {
  if (typeof window === 'undefined') return 11;
  const w = window.innerWidth;
  if (w < 640) return 6;
  if (w < 1024) return 8;
  return 11;
}

// ─── Phase Context: lets sections coordinate entrance animations ────────────
// 'idle'    resting on screen
// 'leaving' outgoing page while columns rise
// 'landing' new page mounted behind/underneath uncovering columns
const PhaseContext = createContext('idle');
export const useSectionPhase = () => useContext(PhaseContext);
export const useLanded = () => useContext(PhaseContext) !== 'leaving';

export default function SectionTransition({
  currentSection,
  renderSection,
  onTransitionChange,
  onSettled,
}) {
  const [shown, setShown] = useState(currentSection);
  const [phase, setPhase] = useState('idle'); // 'idle' | 'covering' | 'blackout' | 'revealing'
  const [columnCount, setColumnCount] = useState(getColumnCount);

  const pendingTargetRef = useRef(null);
  const timeoutsRef = useRef([]);

  const clearAllTimeouts = useCallback(() => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
  }, []);

  // Update responsive column count on window resize
  useEffect(() => {
    const handleResize = () => {
      const nextCount = getColumnCount();
      setColumnCount((prev) => (prev !== nextCount ? nextCount : prev));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Clean up timers on unmount
  useEffect(() => {
    return () => clearAllTimeouts();
  }, [clearAllTimeouts]);

  const animatingRef = useRef(false);

  // Main transition trigger when currentSection changes
  useEffect(() => {
    if (currentSection === shown) return;

    // If already in motion, queue the newest target
    if (animatingRef.current) {
      pendingTargetRef.current = currentSection;
      return;
    }

    // Check for prefers-reduced-motion
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setShown(currentSection);
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      onSettled?.(currentSection);
      return;
    }

    // Begin Cover phase
    animatingRef.current = true;
    clearAllTimeouts();
    const totalCoverTime = COLUMN_DURATION + MAX_STAGGER;
    setPhase('covering');
    onTransitionChange?.(true);

    // Timer 1: Reached 100% Blackout
    const tBlackout = setTimeout(() => {
      setPhase('blackout');
      setShown(currentSection);

      // Reset scroll position while screen is completely masked
      if (typeof window !== 'undefined') {
        if (window.__lenis) {
          window.__lenis.scrollTo(0, { immediate: true });
        }
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }

      // Timer 2: Start Revealing new section
      const tReveal = setTimeout(() => {
        setPhase('revealing');

        const totalRevealTime = COLUMN_DURATION + MAX_STAGGER;

        // Timer 3: Settle transition
        const tSettle = setTimeout(() => {
          setPhase('idle');
          animatingRef.current = false;
          onTransitionChange?.(false);
          onSettled?.(currentSection);

          // Handle any target that arrived while animating
          if (pendingTargetRef.current && pendingTargetRef.current !== currentSection) {
            const next = pendingTargetRef.current;
            pendingTargetRef.current = null;
            setShown(next);
          }
        }, totalRevealTime);

        timeoutsRef.current.push(tSettle);
      }, BLACKOUT_HOLD);

      timeoutsRef.current.push(tReveal);
    }, totalCoverTime);

    timeoutsRef.current.push(tBlackout);
  }, [currentSection, shown, clearAllTimeouts, onTransitionChange, onSettled]);

  // Prepare column definitions based on current count
  const profile = STAGGER_PROFILES[columnCount] || STAGGER_PROFILES[11];
  const columns = Array.from({ length: columnCount }, (_, i) => {
    const rawStagger = profile[i % profile.length];
    const coverDelay = Math.round(rawStagger * MAX_STAGGER);
    // Reverse reveal stagger profile so uncover motion cascades dynamically
    const revealStagger = profile[profile.length - 1 - (i % profile.length)];
    const revealDelay = Math.round(revealStagger * MAX_STAGGER);

    return {
      index: i,
      coverDelay,
      revealDelay,
    };
  });

  const isAnimating = phase !== 'idle';
  const sectionPhase = phase === 'idle' ? 'idle' : phase === 'covering' ? 'leaving' : 'landing';

  return (
    <>
      {/* Dynamic Keyframes for hardware-accelerated column curtain wipe */}
      <style>{`
        @keyframes amCurtainCover {
          0% {
            transform: translate3d(0, 100.2%, 0);
          }
          100% {
            transform: translate3d(0, 0%, 0);
          }
        }
        @keyframes amCurtainReveal {
          0% {
            transform: translate3d(0, 0%, 0);
          }
          100% {
            transform: translate3d(0, -100.2%, 0);
          }
        }
      `}</style>

      {/* Primary Section Page Container */}
      <PhaseContext.Provider value={sectionPhase}>
        <div
          className="relative w-full min-h-screen"
          data-transition-phase={phase}
          data-current-section={shown}
        >
          {renderSection(shown)}
        </div>
      </PhaseContext.Provider>

      {/* Maria Vasilyeva Stepped Column Curtain Overlay */}
      {isAnimating && (
        <div
          id="am-column-curtain"
          aria-hidden="true"
          className="fixed inset-0 z-[9999] pointer-events-auto overflow-hidden select-none"
          style={{
            display: 'flex',
            width: '100vw',
            height: '100vh',
            backgroundColor: phase === 'blackout' ? BLACK : 'transparent',
          }}
        >
          {columns.map((col) => {
            let animName = 'none';
            let animDelay = 0;
            let fallbackTransform = 'translate3d(0, 100.2%, 0)';

            if (phase === 'covering') {
              animName = 'amCurtainCover';
              animDelay = col.coverDelay;
              fallbackTransform = 'translate3d(0, 100.2%, 0)';
            } else if (phase === 'blackout') {
              animName = 'none';
              animDelay = 0;
              fallbackTransform = 'translate3d(0, 0%, 0)';
            } else if (phase === 'revealing') {
              animName = 'amCurtainReveal';
              animDelay = col.revealDelay;
              fallbackTransform = 'translate3d(0, 0%, 0)';
            }

            return (
              <div
                key={col.index}
                data-column-index={col.index}
                className="relative h-full flex-1 will-change-transform"
                style={{
                  backgroundColor: BLACK,
                  transform: animName === 'none' ? fallbackTransform : undefined,
                  animationName: animName,
                  animationDuration: `${COLUMN_DURATION}ms`,
                  animationDelay: `${animDelay}ms`,
                  animationTimingFunction: 'cubic-bezier(0.85, 0, 0.15, 1)',
                  animationFillMode: 'both',
                  boxShadow: '0 0 0 1px #000000',
                }}
              />
            );
          })}
        </div>
      )}
    </>
  );
}
