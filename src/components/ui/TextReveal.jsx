import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { cn } from '../../lib/utils';

/**
 * TextReveal component matching IntegratedBio's exact editorial word-by-word reveal:
 * - Each word is contained in a crisp overflow-hidden inline block.
 * - Solid curtain rectangular block overlay sits flush (inset-0) on top of each word.
 * - Curtain and text animate together in unified upward harmony:
 *   Curtain slides upward (-102%) like a sleek shutter unmasking the word,
 *   while the text glides into position without any separation or baseline drift.
 * - Colors: Dark Charcoal (#181F2F / #222F30) for normal words,
 *   Sage Mist (#C9CBBE) for highlighted accent words.
 */
export function TextReveal({
  text,
  children,
  className = '',
  wordClassName = '',
  overlayColor = '#181F2F', // Default solid dark curtain block (#181F2F / #222F30)
  accentOverlayColor = '#C9CBBE', // Sage mist / light cream for accent words (#C9CBBE)
  accentIndices = [], // Array of word indices that use accent color
  delay = 0.15,
  stagger = 0.045,
  duration = 0.75,
  as: Component = 'div',
  once = true,
  inViewMargin = '0px 0px -40px 0px',
  ...props
}) {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, {
    once,
    margin: inViewMargin,
  });

  const content = text || (typeof children === 'string' ? children : null);

  if (content) {
    const words = content.split(/\s+/).filter(Boolean);

    return (
      <Component
        ref={containerRef}
        className={cn('inline-flex flex-wrap items-baseline', className)}
        {...props}
      >
        {words.map((word, i) => {
          const isAccent =
            accentIndices.includes(i) ||
            (Array.isArray(overlayColor) && overlayColor[i % overlayColor.length]);
          const currentOverlay = isAccent
            ? typeof isAccent === 'string'
              ? isAccent
              : accentOverlayColor
            : Array.isArray(overlayColor)
            ? overlayColor[i % overlayColor.length]
            : overlayColor;

          return (
            <span
              key={`${word}-${i}`}
              className={cn(
                'relative inline-block overflow-hidden mr-[0.28em] py-[0.04em] align-baseline select-text',
                wordClassName
              )}
            >
              {/* Word text: reveals smoothly in lockstep with the curtain unmask */}
              <motion.span
                initial={{ y: '20%', opacity: 0 }}
                animate={
                  isInView
                    ? { y: '0%', opacity: 1 }
                    : { y: '20%', opacity: 0 }
                }
                transition={{
                  duration,
                  delay: delay + i * stagger,
                  ease: [0.16, 1, 0.3, 1], // Expo-out curve from IntegratedBio
                }}
                className="inline-block relative z-0"
              >
                {word}
              </motion.span>

              {/* Curtain Overlay Block: slides upward out of the container to reveal the text */}
              <motion.span
                aria-hidden="true"
                initial={{ y: '0%' }}
                animate={
                  isInView
                    ? { y: '-102%', transitionEnd: { display: 'none' } }
                    : { y: '0%', display: 'block' }
                }
                transition={{
                  duration,
                  delay: delay + i * stagger,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{
                  backgroundColor: currentOverlay,
                }}
                className="absolute inset-0 z-10 pointer-events-none rounded-none"
              />
            </span>
          );
        })}
      </Component>
    );
  }

  return (
    <Component
      ref={containerRef}
      className={cn('inline-flex flex-wrap items-baseline', className)}
      {...props}
    >
      {children}
    </Component>
  );
}

/**
 * WordReveal: For individual words or phrases inside display titles (like "About Amethyst OS")
 */
export function WordReveal({
  children,
  className = '',
  overlayColor = '#181F2F', // Default solid dark block (#181F2F), or sage (#C9CBBE)
  delay = 0.15,
  duration = 0.8,
  inViewMargin = '0px 0px -40px 0px',
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: inViewMargin });

  return (
    <span
      ref={ref}
      className={cn(
        'relative inline-block overflow-hidden mr-[0.24em] py-[0.04em] align-baseline select-text',
        className
      )}
    >
      <motion.span
        initial={{ y: '25%', opacity: 0 }}
        animate={
          isInView
            ? { y: '0%', opacity: 1 }
            : { y: '25%', opacity: 0 }
        }
        transition={{
          duration,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="inline-block relative z-0"
      >
        {children}
      </motion.span>
      <motion.span
        aria-hidden="true"
        initial={{ y: '0%' }}
        animate={
          isInView
            ? { y: '-102%', transitionEnd: { display: 'none' } }
            : { y: '0%', display: 'block' }
        }
        transition={{
          duration,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
        style={{
          backgroundColor: overlayColor,
        }}
        className="absolute inset-0 z-10 pointer-events-none rounded-none"
      />
    </span>
  );
}

export default TextReveal;
