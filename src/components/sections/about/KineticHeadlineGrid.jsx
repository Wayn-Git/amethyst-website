import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import CharacterRevealText from './components/CharacterRevealText';

/**
 * KineticHeadlineGrid
 * Authentic HIFI 3-column staggered headline section with vertical hairline dividers
 * scaling down on scroll and synchronized letter-by-letter text unmasking.
 */
export default function KineticHeadlineGrid() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 85%', 'end 40%'],
  });

  // Vertical Divider Line Scales (from 0 to 1 scaling from top down)
  const lineScale1 = useTransform(scrollYProgress, [0.05, 0.45], [0, 1]);
  const lineScale2 = useTransform(scrollYProgress, [0.15, 0.55], [0, 1]);
  const lineScale3 = useTransform(scrollYProgress, [0.25, 0.65], [0, 1]);

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-black text-white px-6 sm:px-10 lg:px-16 overflow-hidden border-t border-white/10"
    >
      <div className="relative mx-auto grid min-h-[70vh] lg:min-h-screen w-full max-w-[120rem] grid-cols-1 max-lg:gap-12 max-lg:py-20 lg:grid-cols-[minmax(0,1.36fr)_minmax(14rem,0.43fr)_minmax(18rem,0.57fr)] items-stretch">
        
        {/* COLUMN 1: "Software used to follow." */}
        <div className="relative min-h-[14rem] lg:min-h-full flex flex-col justify-start pt-8 lg:pt-[20svh]">
          {/* Vertical Divider Hairline on Left (Desktop) */}
          <motion.span
            style={{ scaleY: lineScale1, originY: 0 }}
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-0 w-px bg-white/25 hidden lg:block"
          />

          <div className="flex items-start gap-6 lg:pl-10">
            {/* Mobile Accent Bar */}
            <span
              aria-hidden="true"
              className="mt-1.5 h-12 w-1 shrink-0 bg-[#D5F278] lg:hidden"
            />
            <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-[3.8rem] xl:text-[4.5rem] leading-[1.05] tracking-[-0.035em] text-white font-normal lg:whitespace-nowrap">
              <CharacterRevealText
                text="Software used to follow."
                progress={scrollYProgress}
                range={[0.08, 0.48]}
              />
            </h2>
          </div>
        </div>

        {/* COLUMN 2: "Now it" */}
        <div className="relative min-h-[12rem] lg:min-h-full flex flex-col justify-start pt-8 lg:pt-[44svh]">
          {/* Vertical Divider Hairline on Left (Desktop) */}
          <motion.span
            style={{ scaleY: lineScale2, originY: 0 }}
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-0 w-px bg-white/25 hidden lg:block"
          />

          <div className="flex items-start gap-6 lg:pl-10">
            {/* Mobile Accent Bar */}
            <span
              aria-hidden="true"
              className="mt-1.5 h-12 w-1 shrink-0 bg-[#D5F278] lg:hidden"
            />
            <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-[3.8rem] xl:text-[4.5rem] leading-[1.05] tracking-[-0.035em] text-white font-normal lg:whitespace-nowrap">
              <CharacterRevealText
                text="Now it"
                progress={scrollYProgress}
                range={[0.25, 0.65]}
              />
            </h2>
          </div>
        </div>

        {/* COLUMN 3: "leads." */}
        <div className="relative min-h-[12rem] lg:min-h-full flex flex-col justify-start pt-8 lg:pt-[66svh]">
          {/* Vertical Divider Hairline on Left (Desktop) */}
          <motion.span
            style={{ scaleY: lineScale3, originY: 0 }}
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-0 w-px bg-white/25 hidden lg:block"
          />

          <div className="flex items-start gap-6 lg:pl-10">
            {/* Mobile Accent Bar */}
            <span
              aria-hidden="true"
              className="mt-1.5 h-12 w-1 shrink-0 bg-[#D5F278] lg:hidden"
            />
            <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-[3.8rem] xl:text-[4.5rem] leading-[1.05] tracking-[-0.035em] text-white font-normal lg:whitespace-nowrap">
              <CharacterRevealText
                text="leads."
                progress={scrollYProgress}
                range={[0.40, 0.82]}
              />
            </h2>
          </div>
        </div>

      </div>
    </section>
  );
}
