import React, {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { flushSync } from 'react-dom';
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'motion/react';

/**
 * SectionTransition — "the deck turns like a wheel"
 *
 * One master clock (progress 0 → 1, linear) drives every pixel. There are no
 * setTimeout phases and no React re-renders while it plays: each property reads
 * the clock through its own eased window, and the windows deliberately overlap,
 * so the motion never stops-and-starts between "lift", "slide" and "place".
 *
 *   Times are in seconds (see TL below). The whoosh is unchanged; the landing
 *   is what got slower and softer:
 *
 *   0.00 ─ 0.40  outgoing page lifts off the surface and recedes (scale, radius)
 *   0.08 ─ 0.95  …while it tips back on a horizontal axis, like a card rolling
 *                over the top of a wheel, and dims into the backdrop
 *   0.13 ─ 1.00  both cards travel; the seam between them leaks a little light
 *   0.95         text/entrance animations in the new section may start (phase
 *                flips to "landing", see useSectionPhase)
 *   0.25 ─ 1.90  incoming content "exhales" (inner scale 1.08 → 1)
 *   0.80 ─ 1.90  incoming card docks slowly: scale → 1, radius → 0, brightness → 1
 *
 * Details that keep it seamless:
 *  - Layers are keyed by section id, so the outgoing section is never remounted
 *    and the incoming one is never remounted at hand-off (state, GSAP, videos
 *    and observers survive). Only wrapper styles change.
 *  - A spacer keeps the document height while the stage is fixed, so the
 *    scrollbar (and therefore the layout width) never changes mid-flight.
 *  - Direction-aware: pass `order` and moving backwards plays in reverse.
 *  - Interruptible: if `currentSection` changes mid-flight, the latest target
 *    is played right after the current transition settles.
 *  - prefers-reduced-motion: swaps instantly.
 *
 * Props
 *  currentSection  id of the section that should be on screen
 *  renderSection   (id) => ReactNode
 *  order           optional array of ids in page order (direction + HUD numbers)
 *  titles          optional { [id]: 'Title' } shown in the HUD
 *  duration        seconds, default TL.total (1.9). Scales the whole timeline.
 *  accent          colour of the light in the seam, default Amethyst violet
 *  zIndex          stacking order while the stage is fixed, default 30
 *  onSettled       (id) => void — e.g. ScrollTrigger.refresh()
 */

// ─── Tokens ────────────────────────────────────────────────────────────────
const PAPER = '#F7F7F5';
const OBSIDIAN = '#0E131F';
const RECESS = 0.86; // scale of a card while it is "in the deck"
const RADIUS = 28; // px, corner radius while in the deck
const TILT = 7; // deg of rotateX at the peak
const REACH = 104; // % of height travelled; just over 100 so cards fully clear
const PERSPECTIVE = 1600; // px

// Timeline, in seconds. Scaled to a crisp 1.0s duration for punchy, responsive section switching.
const TL = {
  total: 1.0,
  recede: [0.0, 0.22],
  travel: [0.08, 0.55],
  tiltOut: [0.05, 0.5],
  tiltIn: [0.15, 0.8],
  dimOut: [0.08, 0.5],
  dimIn: [0.22, 1.0],
  exhale: [0.15, 1.0],
  dock: [0.45, 1.0], // the crisp landing
  hudIn: [0.05, 0.2],
  hudOut: [0.8, 1.0],
  reveal: 0.5, // when the new section's own entrances may begin
};

// ─── Math helpers ──────────────────────────────────────────────────────────
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const lerp = (a, b, t) => a + (b - a) * t;
const pct = (v) => `${Math.round(v * 1000) / 1000}%`; // no 1e-14% noise
const span = (p, a, b, fn) => {
  const t = clamp01((p - a) / (b - a));
  return fn ? fn(t) : t;
};

// Tiny cubic-bezier solver (same maths as CSS), so we can use designer curves
// inside a single linear clock.
function bezier(x1, y1, x2, y2) {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;
  const X = (t) => ((ax * t + bx) * t + cx) * t;
  const Y = (t) => ((ay * t + by) * t + cy) * t;
  const dX = (t) => (3 * ax * t + 2 * bx) * t + cx;

  return (x) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 6; i++) {
      const err = X(t) - x;
      if (Math.abs(err) < 1e-5) return Y(t);
      const d = dX(t);
      if (Math.abs(d) < 1e-6) break;
      t -= err / d;
    }
    let lo = 0;
    let hi = 1;
    t = x;
    for (let i = 0; i < 24; i++) {
      const v = X(t);
      if (Math.abs(v - x) < 1e-5) break;
      if (v < x) lo = t;
      else hi = t;
      t = (lo + hi) / 2;
    }
    return Y(t);
  };
}

const EASE = {
  recede: bezier(0.22, 1, 0.36, 1), // quick lift, soft landing
  travel: bezier(0.62, 0, 0.14, 1), // slow release, fast middle, long tail
  dock: bezier(0.4, 0, 0.1, 1), // gentle in, very long settle
  soft: bezier(0.45, 0, 0.2, 1),
};

/**
 * Pure function of the master clock. Returns every animated value.
 * p: 0..1   d: +1 (going forward / down the page) or -1 (going back)
 */
function frame(p, d) {
  const t = p * TL.total;
  const at = ([a, b], fn) => span(t, a, b, fn);

  const recede = at(TL.recede, EASE.recede);
  const q = at(TL.travel, EASE.travel); // travel
  const dock = at(TL.dock, EASE.dock);
  const exhale = at(TL.exhale, EASE.dock);
  const dimOut = at(TL.dimOut, EASE.soft);
  const dimIn = at(TL.dimIn, EASE.dock);
  const tiltOut = at(TL.tiltOut, EASE.soft);
  const tiltIn = at(TL.tiltIn, EASE.dock);
  const seam = Math.max(0, Math.sin(Math.PI * at(TL.travel)));

  return {
    // outgoing card
    fy: pct(-d * q * REACH),
    fs: lerp(1, RECESS, recede),
    fr: d * TILT * tiltOut,
    frad: RADIUS * recede,
    fdim: 0.6 * dimOut,
    // incoming card
    ty: pct(d * (1 - q) * REACH),
    ts: lerp(RECESS, 1, dock),
    tr: -d * TILT * (1 - tiltIn),
    trad: RADIUS * (1 - dock),
    tdim: 0.5 * (1 - dimIn),
    tin: lerp(1.08, 1, exhale),
    // light in the seam between the cards (follows the gap as it sweeps up)
    sy: pct(d * (1 - 2 * q) * REACH * 0.5),
    so: 0.42 * Math.pow(seam, 1.4),
    // wayfinding
    hud: Math.min(at(TL.hudIn), 1 - at(TL.hudOut)),
  };
}

function usePick(source, key) {
  return useTransform(source, (o) => o[key]);
}

const useIsoLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

// Resting styles. Empty object => no transform inline style, so fixed/sticky children work at rest.
const IDLE_CARD = {};
const IDLE_INNER = {};

// ─── Phase: lets a section time its own entrances ──────────────────────────
// 'idle'    resting on screen (also what you get with no transition running)
// 'moving'  being carried in; still arriving, hold your entrance animations
// 'landing' travel is over and the card is docking; play your entrances now
// 'leaving' the outgoing page
const PhaseContext = createContext('idle');
export const useSectionPhase = () => useContext(PhaseContext);
// Convenience: false only while the section is still being carried in.
// True on a direct page load (no transition), while landing, and at rest.
export const useLanded = () => useContext(PhaseContext) !== 'moving';

// ─── One page of the deck ──────────────────────────────────────────────────
function Layer({ role, phase, scrollY, styles, children }) {
  const isFrom = role === 'from';
  const isTo = role === 'to';
  const moving = role !== 'idle';
  const cardStyle = isFrom ? styles.from : isTo ? styles.to : IDLE_CARD;

  return (
    <motion.div
      className={
        moving
          ? "absolute inset-0 isolate overflow-hidden origin-center bg-[#F7F7F5] ring-1 ring-white/10 shadow-[0_50px_140px_-30px_rgba(0,0,0,0.85)]"
          : "relative w-full min-h-screen bg-[#F7F7F5]"
      }
      style={{
        ...cardStyle,
        zIndex: isTo ? 2 : 1,
        willChange: moving ? 'transform' : undefined,
        backfaceVisibility: moving ? 'hidden' : undefined,
      }}
    >
      {/* The outgoing page keeps showing exactly what was on screen. */}
      <div
        style={
          isFrom
            ? { transform: `translate3d(0, ${-scrollY}px, 0)` }
            : undefined
        }
      >
        <motion.div style={isTo ? { scale: styles.toInner } : IDLE_INNER}>
          <PhaseContext.Provider value={phase}>{children}</PhaseContext.Provider>
        </motion.div>
      </div>

      {moving && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[999]"
          style={{
            background: OBSIDIAN,
            opacity: isFrom ? styles.fromDim : styles.toDim,
          }}
        />
      )}
    </motion.div>
  );
}

// ─── Component ─────────────────────────────────────────────────────────────
export default function SectionTransition({
  currentSection,
  renderSection,
  order,
  titles,
  duration = TL.total,
  accent = '#8B7CF6',
  zIndex = 30,
  onSettled,
  onTransitionChange,
}) {
  const reduceMotion = useReducedMotion();
  const [shown, setShown] = useState(currentSection); // what is committed
  const [run, setRun] = useState(null); // { from, to, scrollY, height } | null
  const [landed, setLanded] = useState(false); // travel finished, now docking

  const stageRef = useRef(null);
  const settledRef = useRef(onSettled);
  useEffect(() => {
    settledRef.current = onSettled;
  });

  useEffect(() => {
    onTransitionChange?.(run !== null);
  }, [run, onTransitionChange]);

  // Master clock + direction, and every value derived from them.
  const progress = useMotionValue(0);
  const dir = useMotionValue(1);
  const f = useTransform([progress, dir], ([p, d]) => frame(p, d));

  const fy = usePick(f, 'fy');
  const fs = usePick(f, 'fs');
  const fr = usePick(f, 'fr');
  const frad = usePick(f, 'frad');
  const fdim = usePick(f, 'fdim');
  const ty = usePick(f, 'ty');
  const ts = usePick(f, 'ts');
  const tr = usePick(f, 'tr');
  const trad = usePick(f, 'trad');
  const tdim = usePick(f, 'tdim');
  const tin = usePick(f, 'tin');
  const sy = usePick(f, 'sy');
  const so = usePick(f, 'so');
  const hud = usePick(f, 'hud');

  const styles = {
    from: { y: fy, scale: fs, rotateX: fr, borderRadius: frad },
    to: { y: ty, scale: ts, rotateX: tr, borderRadius: trad },
    fromDim: fdim,
    toDim: tdim,
    toInner: tin,
  };

  // 1) A new target arrived → snapshot the page and start a run. Runs in a
  //    layout effect so the swap to the fixed stage happens before first paint.
  useIsoLayoutEffect(() => {
    if (run || currentSection === shown) return;

    if (reduceMotion) {
      setShown(currentSection);
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      settledRef.current?.(currentSection);
      return;
    }

    const a = order ? order.indexOf(shown) : -1;
    const b = order ? order.indexOf(currentSection) : -1;
    dir.set(a > -1 && b > -1 && b < a ? -1 : 1);
    progress.set(0);
    setLanded(false);

    setRun({
      from: shown,
      to: currentSection,
      scrollY: window.scrollY,
      height: stageRef.current ? stageRef.current.offsetHeight : 0,
    });
  }, [currentSection, shown, run, order, reduceMotion, dir, progress]);

  // 2) Play the clock. On completion, hand off synchronously (flushSync) so
  //    there is never a frame between "animation over" and "page in flow".
  useEffect(() => {
    if (!run) return undefined;
    // One re-render, once, when the card has finished travelling.
    let revealed = false;
    const stopWatching = progress.on('change', (v) => {
      if (!revealed && v >= TL.reveal / TL.total) {
        revealed = true;
        setLanded(true);
      }
    });
    const controls = animate(progress, 1, {
      duration,
      ease: 'linear',
      onComplete: () => {
        flushSync(() => {
          setShown(run.to);
          setRun(null);
          setLanded(false);
        });
        progress.set(0);
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        settledRef.current?.(run.to);
      },
    });
    return () => {
      stopWatching();
      controls.stop();
    };
  }, [run, duration, progress]);

  const running = run !== null;
  const ids = running ? [run.from, run.to] : [shown];

  const num = (id) => {
    const i = order ? order.indexOf(id) : -1;
    return i > -1 ? String(i + 1).padStart(2, '0') : null;
  };
  const showHud = running && (order || titles);

  return (
    <>
      {/* Keeps the scrollbar (and layout width) identical while the stage is fixed. */}
      {running ? (
        <div key="spacer" aria-hidden style={{ height: run.height }} />
      ) : null}

      <div
        key="stage"
        ref={stageRef}
        aria-busy={running}
        data-transition={!running ? 'idle' : landed ? 'landing' : 'moving'}
        inert={running ? true : undefined}
        className={
          running
            ? 'fixed inset-0 overflow-hidden select-none'
            : 'relative w-full min-h-screen'
        }
        style={{
          background: running ? OBSIDIAN : PAPER,
          perspective: running ? PERSPECTIVE : undefined,
          zIndex: running ? zIndex : undefined,
        }}
      >
        {/* Light leaking through the gap between the two pages */}
        {running && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              y: sy,
              opacity: so,
              background: `radial-gradient(60% 15% at 50% 50%, ${accent} 0%, transparent 72%)`,
            }}
          />
        )}

        {ids.map((id) => (
          <Layer
            key={id}
            role={running ? (id === run.from ? 'from' : 'to') : 'idle'}
            phase={
              !running ? 'idle' : id === run.from ? 'leaving' : landed ? 'landing' : 'moving'
            }
            scrollY={running ? run.scrollY : 0}
            styles={styles}
          >
            {renderSection(id)}
          </Layer>
        ))}

        {/* Wayfinding: blends against whatever is behind it, light or dark */}
        {showHud && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-[calc(3.5vh-8px)] z-[1000] flex justify-center text-[12px] tracking-wide text-white mix-blend-difference tabular-nums"
            style={{ opacity: hud }}
          >
            <div className="flex items-center gap-3">
              {num(run.from) && <span>{num(run.from)}</span>}
              <span className="relative block h-px w-20 overflow-hidden bg-white/30">
                <motion.span
                  className="absolute inset-0 bg-white"
                  style={{ scaleX: progress, originX: 0 }}
                />
              </span>
              {num(run.to) && <span>{num(run.to)}</span>}
              {titles?.[run.to] && (
                <span className="ml-2 opacity-70">{titles[run.to]}</span>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </>
  );
}