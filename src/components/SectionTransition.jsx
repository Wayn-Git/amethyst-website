import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';

/**
 * Physical Deck Slide Transition:
 * 1. Zoom-out: Active section smoothly scales down (1 -> 0.88, rounded 24px, deep shadow).
 * 2. Slide: Track moves up (-100%) bringing destination card from bottom (top 100%).
 * 3. Settle: Destination card expands smoothly (0.88 -> 1.0, rounded 0px) into docked viewport.
 * 
 * Crucial: The destination card mounts once and stays mounted. Zero unmount/remount cycle,
 * preventing entrance animations from replaying a second time.
 */
export default function SectionTransition({
  currentSection,
  renderSection,
}) {
  const [outgoingSection, setOutgoingSection] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const prevSectionRef = useRef(currentSection);
  const scrollOffsetRef = useRef(0);

  useEffect(() => {
    if (prevSectionRef.current !== currentSection) {
      const from = prevSectionRef.current;
      prevSectionRef.current = currentSection;
      scrollOffsetRef.current = typeof window !== 'undefined' ? window.scrollY : 0;

      setOutgoingSection(from);
      setIsTransitioning(true);

      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }
    }
  }, [currentSection]);

  const handleAnimationComplete = () => {
    setOutgoingSection(null);
    setIsTransitioning(false);
  };

  // When idle (not actively transitioning between pages), render active section in normal DOM flow
  // with ZERO overflow-hidden and ZERO transforms, ensuring position: sticky runway works natively on PC.
  if (!isTransitioning && !outgoingSection) {
    return (
      <div className="w-full min-h-screen bg-[#F7F7F5]">
        {renderSection(currentSection)}
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-[#0E131F] relative overflow-hidden">
      {/* 1. OUTGOING SECTION (Fixed card overlay, zooms out and slides up) */}
      {outgoingSection && (
        <motion.div
          key={`outgoing-${outgoingSection}`}
          initial={{
            y: '0%',
            scale: 1,
            borderRadius: '0px',
            boxShadow: '0 0 0 0 rgba(0,0,0,0)',
          }}
          animate={{
            y: ['0%', '0%', '-100%'],
            scale: [1, 0.88, 0.88],
            borderRadius: ['0px', '24px', '24px'],
            boxShadow: [
              '0 0 0 0 rgba(0,0,0,0)',
              '0 30px 90px -20px rgba(0,0,0,0.7)',
              '0 30px 90px -20px rgba(0,0,0,0.7)',
            ],
          }}
          transition={{
            duration: 0.92,
            times: [0, 0.32, 1],
            ease: [0.76, 0, 0.24, 1],
          }}
          className="fixed inset-0 z-30 overflow-hidden bg-[#F7F7F5] origin-center pointer-events-none ring-1 ring-black/40"
        >
          <div
            style={{
              transform: `translateY(-${scrollOffsetRef.current}px)`,
              width: '100%',
            }}
          >
            {renderSection(outgoingSection)}
          </div>
        </motion.div>
      )}

      {/* 2. INCOMING DESTINATION SECTION (Single-mount: slides in from bottom, settles, and STAYS mounted) */}
      <motion.div
        key={`dest-${currentSection}`}
        initial={
          isTransitioning
            ? {
                y: '100%',
                scale: 0.88,
                borderRadius: '24px',
                boxShadow: '0 30px 90px -20px rgba(0,0,0,0.7)',
              }
            : false
        }
        animate={
          isTransitioning
            ? {
                y: ['100%', '0%', '0%'],
                scale: [0.88, 0.88, 1],
                borderRadius: ['24px', '24px', '0px'],
                boxShadow: [
                  '0 30px 90px -20px rgba(0,0,0,0.7)',
                  '0 30px 90px -20px rgba(0,0,0,0.7)',
                  '0 0 0 0 rgba(0,0,0,0)',
                ],
              }
            : {
                y: '0%',
                scale: 1,
                borderRadius: '0px',
                boxShadow: '0 0 0 0 rgba(0,0,0,0)',
              }
        }
        transition={
          isTransitioning
            ? {
                duration: 0.92,
                times: [0, 0.68, 1],
                ease: [0.76, 0, 0.24, 1],
              }
            : { duration: 0 }
        }
        onAnimationComplete={handleAnimationComplete}
        className="w-full min-h-screen bg-[#F7F7F5] origin-center relative overflow-x-hidden"
        style={!isTransitioning ? { transform: 'none' } : undefined}
      >
        {renderSection(currentSection)}
      </motion.div>
    </div>
  );
}
