import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import TypeText from './components/TypeText';

/**
 * KineticHeadlineGrid
 * Exact replication of HIFI company page staggered 3-column headline section
 * with scroll-driven vertical hairline dividers and precision character-by-character unmasking.
 */
export default function KineticHeadlineGrid() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 72%', 'end 38%'],
  });

  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={containerRef}
      className="bg-black px-6 text-white sm:px-10 lg:px-16"
    >
      <div className="relative mx-auto grid min-h-dvh w-full max-w-[120rem] grid-cols-1 max-lg:gap-10 max-lg:py-20 lg:grid-cols-[minmax(0,1.36fr)_minmax(14rem,0.43fr)_minmax(18rem,0.57fr)]">
        
        {/* COLUMN 1: "Software used to follow." */}
        <div className="relative min-h-[18rem] lg:min-h-dvh">
          {/* Vertical Divider Hairline on Left (Desktop) */}
          <motion.span
            className="absolute top-0 bottom-0 left-0 w-px origin-top bg-white max-lg:hidden lg:top-[15.2svh] lg:bottom-[16svh]"
            style={{ scaleY }}
            aria-hidden="true"
          />

          <div className="flex items-start gap-8 pt-8 lg:pt-[23.2svh] lg:pl-[2.45rem]">
            {/* Mobile Accent Bar */}
            <span
              className="mt-1 h-[clamp(4.4rem,8vw,7rem)] w-1 shrink-0 bg-white lg:hidden"
              aria-hidden="true"
            />
            <h2 className="font-heading text-4xl sm:text-6xl md:text-7xl lg:text-[4.2rem] xl:text-[5.2rem] leading-[1.04] tracking-[-0.035em] text-white font-normal lg:whitespace-nowrap">
              <TypeText text="Software used to follow." delay={0.1} />
            </h2>
          </div>
        </div>

        {/* COLUMN 2: "Now it" */}
        <div className="relative min-h-[18rem] lg:min-h-dvh">
          <div
            className="pointer-events-none absolute inset-0 hidden lg:block"
            aria-hidden="true"
          >
            <motion.span
              className="absolute left-0 w-px origin-top bg-white/45 lg:top-[15.2svh] lg:h-[39svh]"
              style={{ scaleY }}
            />
            <motion.span
              className="absolute right-0 w-px origin-top bg-white/35 lg:top-[15.2svh] lg:bottom-[8svh]"
              style={{ scaleY }}
            />
          </div>

          <div className="flex pt-8 lg:pt-[35.6svh] lg:pl-[2.15rem]">
            <h2 className="font-heading text-4xl sm:text-6xl md:text-7xl lg:text-[4.2rem] xl:text-[5.2rem] leading-[1.04] tracking-[-0.035em] text-white font-normal">
              <TypeText text="Now it" delay={0.35} />
            </h2>
          </div>
        </div>

        {/* COLUMN 3: "leads." */}
        <div className="relative min-h-[18rem] lg:min-h-dvh">
          <motion.span
            className="absolute right-0 w-px origin-top bg-white/25 max-lg:hidden lg:top-[15.2svh] lg:bottom-[8svh]"
            style={{ scaleY }}
            aria-hidden="true"
          />

          <div className="flex pt-8 lg:pt-[57.4svh] lg:pl-[2.15rem]">
            <h2 className="font-heading text-4xl sm:text-6xl md:text-7xl lg:text-[4.2rem] xl:text-[5.2rem] leading-[1.04] tracking-[-0.035em] text-white font-normal">
              <TypeText text="leads." delay={0.55} />
            </h2>
          </div>
        </div>

      </div>
    </section>
  );
}
