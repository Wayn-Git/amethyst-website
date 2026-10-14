import React, { useEffect, useRef, useState } from 'react';

/**
 * Guaranteed single-fire section container.
 * Prevents the "double animation on transition complete" bug by:
 * 1. Keeping a stable DOM tree (never swapping parent wrappers when transition ends).
 * 2. Locking the reveal state in a ref (`hasAnimatedRef`) so subsequent state updates
 *    from App.jsx or parent transition callbacks cannot re-trigger the entrance animation.
 */
export default function StageSection({
  id,
  isActive,
  isTransitioning,
  onEnterStage,
  className = '',
  children,
}) {
  const sectionRef = useRef(null);
  const hasAnimatedRef = useRef(false);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // 1. Trigger entrance animation ONLY ONCE per mount lifecycle
          if (!hasAnimatedRef.current) {
            hasAnimatedRef.current = true;
            setIsRevealed(true);
          }
          // 2. Notify parent navigation / HUD only when not mid-programmatic transition
          if (!isTransitioning) {
            onEnterStage?.(id);
          }
        }
      },
      {
        threshold: 0.22,
        rootMargin: '-8% 0px -8% 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [id, isTransitioning, onEnterStage]);

  // Also reveal immediately if navigated to directly via state/HUD
  useEffect(() => {
    if (isActive && !hasAnimatedRef.current) {
      hasAnimatedRef.current = true;
      setIsRevealed(true);
    }
  }, [isActive]);

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`section-spacious relative w-full ${className}`}
    >
      <div
        className={`mx-auto max-w-[1360px] transition-none ${
          isRevealed ? 'animate-stage-enter' : 'opacity-0 translate-y-9 blur-sm'
        }`}
      >
        {children}
      </div>
    </section>
  );
}
