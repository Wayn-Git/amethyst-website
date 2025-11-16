import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';

/**
 * Physical Deck Slide Transition:
 * 1. Lift / Zoom-out: Active section smoothly scales down into a floating card (scale: 0.86, rounded-[26px], deep shadow).
 * 2. Slide-up: The destination card is pre-positioned below (top: 100%); track slides up seamlessly (-100%).
 * 3. Place: Incoming card smoothly un-zooms/expands from 0.86 to 1.0 into docked viewport with zero jump.
 */
export default function SectionTransition({
  currentSection,
  renderSection,
}) {
  const [animState, setAnimState] = useState('idle'); // 'idle' | 'lifting' | 'sliding' | 'placing'
  const [transitionData, setTransitionData] = useState(null);
  const prevSectionRef = useRef(currentSection);
  const scrollOffsetRef = useRef(0);

  // Synchronous transition state setup during render phase to prevent 1-frame glimpses
  if (currentSection !== prevSectionRef.current && animState === 'idle') {
    const from = prevSectionRef.current;
    const to = currentSection;
    prevSectionRef.current = currentSection;
    scrollOffsetRef.current = typeof window !== 'undefined' ? window.scrollY : 0;
    setTransitionData({ from, to });
    setAnimState('lifting');
  }

  useEffect(() => {
    if (animState === 'lifting') {
      // Phase 1: Lift / zoom-out current card (320ms)
      const liftTimer = setTimeout(() => {
        setAnimState('sliding');

        // Phase 2: Slide up track (580ms)
        const slideTimer = setTimeout(() => {
          setAnimState('placing');

          // Phase 3: Place incoming card into docked viewport (420ms)
          const placeTimer = setTimeout(() => {
            setAnimState('idle');
            setTransitionData(null);
            if (typeof window !== 'undefined') {
              window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
            }
          }, 420);

          return () => clearTimeout(placeTimer);
        }, 580);

        return () => clearTimeout(slideTimer);
      }, 320);

      return () => clearTimeout(liftTimer);
    }
  }, [animState]);

  // IDLE: Render active section naturally in normal DOM flow
  if (animState === 'idle' || !transitionData) {
    return (
      <div className="w-full min-h-screen bg-[#F7F7F5]">
        {renderSection(currentSection)}
      </div>
    );
  }

  const { from, to } = transitionData;

  // ANIMATING: Fixed fullscreen viewport with dark obsidian background (#0E131F)
  return (
    <div className="fixed inset-0 z-30 bg-[#0E131F] overflow-hidden select-none pointer-events-none">
      {/* Sliding Track containing both cards stacked vertically */}
      <motion.div
        initial={{ y: '0%' }}
        animate={{
          y: animState === 'lifting' ? '0%' : '-100%',
        }}
        transition={{
          duration: 0.58,
          ease: [0.76, 0, 0.24, 1],
        }}
        className="w-full h-full relative"
      >
        {/* TOP CARD: Outgoing Section */}
        <div className="w-full h-full absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ scale: 1, borderRadius: '0px', boxShadow: 'none' }}
            animate={{
              scale: animState === 'lifting' || animState === 'sliding' ? 0.86 : 1,
              borderRadius: animState === 'lifting' || animState === 'sliding' ? '26px' : '0px',
              boxShadow: '0 30px 90px -20px rgba(0,0,0,0.7)',
            }}
            transition={{
              duration: 0.32,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="w-full h-full overflow-hidden bg-[#F7F7F5] border border-black/10 origin-center relative ring-1 ring-black/40"
          >
            {/* Frozen scroll position */}
            <div
              style={{
                transform: `translateY(-${scrollOffsetRef.current}px)`,
                width: '100%',
              }}
            >
              {renderSection(from)}
            </div>
          </motion.div>
        </div>

        {/* BOTTOM CARD: Incoming Section (Stacked directly at top: 100%) */}
        <div className="w-full h-full absolute inset-x-0 top-full flex items-center justify-center">
          <motion.div
            initial={{ scale: 0.86, borderRadius: '26px', boxShadow: '0 30px 90px -20px rgba(0,0,0,0.7)' }}
            animate={{
              scale: animState === 'placing' ? 1 : 0.86,
              borderRadius: animState === 'placing' ? '0px' : '26px',
              boxShadow:
                animState === 'placing'
                  ? 'none'
                  : '0 30px 90px -20px rgba(0,0,0,0.7)',
            }}
            transition={{
              duration: 0.42,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="w-full h-full overflow-hidden bg-[#F7F7F5] border border-black/10 origin-center relative ring-1 ring-black/40"
          >
            <div className="w-full h-full overflow-y-auto">
              {renderSection(to)}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
