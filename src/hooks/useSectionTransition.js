import { useState, useRef, useCallback } from 'react';

/**
 * Navigation Transition Controller Hook.
 * Locks out secondary observer/transition callbacks while a programmatic
 * section transition is in-flight, preventing double-triggering of entrance animations.
 */
export function useSectionTransition(initialSection = 'overview') {
  const [activeSection, setActiveSection] = useState(initialSection);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const transitionTimerRef = useRef(null);

  const navigateToSection = useCallback((targetId) => {
    if (!targetId) return;

    // Clear any in-flight timer so rapid clicks never stack transitions
    if (transitionTimerRef.current) {
      clearTimeout(transitionTimerRef.current);
    }

    setIsTransitioning(true);
    setActiveSection(targetId);

    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // Release the transition lock ONLY after the 1150ms cinematic glide finishes
    transitionTimerRef.current = setTimeout(() => {
      setIsTransitioning(false);
    }, 1150);
  }, []);

  const handleObserverEnter = useCallback(
    (observedId) => {
      // Ignore IntersectionObserver callbacks while a programmatic transition is in flight
      if (isTransitioning) return;
      setActiveSection((prev) => (prev === observedId ? prev : observedId));
    },
    [isTransitioning]
  );

  return {
    activeSection,
    isTransitioning,
    navigateToSection,
    handleObserverEnter,
  };
}

export default useSectionTransition;
