import React, { Fragment, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { motionTokens } from './motion-tokens';
import { useLanded } from '../SectionTransition';
import { PACE, ENTER_EASE, SCROLL_VIEWPORT } from '../../lib/reveal';
import styles from './in-view-title.module.css';

const subscribeHydration = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

const enter = ENTER_EASE;
const standard = [...motionTokens.ease.standard];
const TRACK_EM = 0.06;

function reveal(instant, visible, delay, settle = 1.6) {
  if (instant) return { duration: 0 };
  if (!visible) return { duration: motionTokens.duration.exit, ease: standard };
  const track = (d, ease = enter) => ({
    duration: d * PACE,
    delay: delay * PACE,
    ease,
  });
  return {
    y: track(settle),
    x: track(settle),
    '--wipe': track(settle, standard),
    filter: track(settle * 0.8),
    opacity: track(settle * 0.6, standard),
  };
}

export function InViewTitle({
  text,
  variant = 'blur',
  as = 'h2',
  lines,
  className = '',
  id,
  once = true,
  duration = 1.6,
  initialInView = false,
}) {
  const ref = useRef(null);
  const landed = useLanded();
  const inView = useInView(ref, SCROLL_VIEWPORT);
  const [passed, setPassed] = useState(initialInView);

  useEffect(() => {
    if (initialInView) {
      setPassed(true);
      return;
    }
    const checkVisibility = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      if (rect.top < vh - 60 && rect.bottom > 60) {
        setPassed(true);
      }
    };
    checkVisibility();
    window.addEventListener('scroll', checkVisibility, { passive: true });
    return () => {
      window.removeEventListener('scroll', checkVisibility);
    };
  }, [initialInView]);

  const prefersReduced = useReducedMotion();
  const hydrated = useSyncExternalStore(subscribeHydration, clientSnapshot, serverSnapshot);
  const reduced = hydrated && prefersReduced;
  const rawVisible = reduced || (landed && (inView || passed));
  const hasRevealedRef = useRef(false);
  if (rawVisible && once) {
    hasRevealedRef.current = true;
  }
  const visible = once && hasRevealedRef.current ? true : rawVisible;
  const instant = Boolean(reduced);
  const Tag = as;
  const wrapperClass = [styles.wrap, hydrated ? '' : styles.pending, className].filter(Boolean).join(' ');
  const words = text ? text.split(/\s+/).filter(Boolean) : [];
  const step = Math.min(0.09, 0.9 / Math.max(words.length, 1));

  if (variant === 'word') {
    return (
      <div ref={ref} className={wrapperClass}>
        <Tag id={id} aria-label={text}>
          {words.map((word, index) => (
            <Fragment key={`${word}-${index}`}>
              <span className={styles.clip} aria-hidden="true">
                <motion.span
                  className={styles.part}
                  initial={false}
                  animate={visible ? { y: '0em', opacity: 1 } : { y: '0.9em', opacity: 0 }}
                  transition={reveal(instant, visible, index * step)}
                >
                  {word}
                </motion.span>
              </span>
              {index < words.length - 1 ? ' ' : null}
            </Fragment>
          ))}
        </Tag>
      </div>
    );
  }

  if (variant === 'line') {
    const titleLines = lines?.length ? lines : (text ? text.split('\n') : []);
    return (
      <div ref={ref} className={wrapperClass}>
        <Tag id={id} aria-label={text}>
          {titleLines.map((line, index) => (
            <span className={styles.lineClip} aria-hidden="true" key={`${line}-${index}`}>
              <motion.span
                className={styles.part}
                initial={false}
                animate={visible ? { y: '0%', opacity: 1 } : { y: '112%', opacity: 0 }}
                transition={reveal(instant, visible, index * 0.14, duration * 1.05)}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </Tag>
      </div>
    );
  }

  if (variant === 'blur') {
    return (
      <div ref={ref} className={wrapperClass}>
        <Tag id={id} aria-label={text}>
          {words.map((word, index) => (
            <Fragment key={`${word}-${index}`}>
              <motion.span
                className={`${styles.blurWord} ${styles.part}`}
                aria-hidden="true"
                initial={false}
                animate={
                  visible
                    ? { opacity: 1, y: '0em', filter: 'blur(0px)' }
                    : { opacity: 0, y: '0.2em', filter: `blur(${motionTokens.blur.text}px)` }
                }
                transition={reveal(instant, visible, index * step, duration)}
              >
                {word}
              </motion.span>
              {index < words.length - 1 ? ' ' : null}
            </Fragment>
          ))}
        </Tag>
      </div>
    );
  }

  if (variant === 'tracking') {
    return (
      <div ref={ref} className={wrapperClass}>
        <Tag id={id} aria-label={text}>
          {words.map((word, index) => {
            const letters = Array.from(word);
            const center = (letters.length - 1) / 2;
            const delay = index * motionTokens.stagger.char * 2;
            return (
              <Fragment key={`${word}-${index}`}>
                <motion.span
                  className={`${styles.trackWord} ${styles.part}`}
                  aria-hidden="true"
                  initial={false}
                  animate={
                    visible
                      ? { opacity: 1, filter: 'blur(0px)' }
                      : { opacity: 0, filter: `blur(${motionTokens.blur.soft}px)` }
                  }
                  transition={reveal(instant, visible, delay, duration)}
                >
                  {letters.map((letter, letterIndex) => (
                    <motion.span
                      key={letterIndex}
                      className={styles.part}
                      initial={false}
                      animate={{
                        x: visible ? '0em' : `${(center - letterIndex) * TRACK_EM}em`,
                      }}
                      transition={reveal(instant, visible, delay, duration * 1.1)}
                    >
                      {letter}
                    </motion.span>
                  ))}
                </motion.span>
                {index < words.length - 1 ? ' ' : null}
              </Fragment>
            );
          })}
        </Tag>
      </div>
    );
  }

  // variant === "wipe"
  return (
    <div ref={ref} className={wrapperClass}>
      <motion.div
        className={`${styles.wipe} ${styles.part}`}
        initial={false}
        animate={visible ? { '--wipe': '0%', x: '0em' } : { '--wipe': '100%', x: '-0.12em' }}
        transition={reveal(instant, visible, 0, duration)}
      >
        <Tag id={id}>{text}</Tag>
      </motion.div>
    </div>
  );
}

export default InViewTitle;
