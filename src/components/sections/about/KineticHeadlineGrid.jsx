import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * KineticHeadlineGrid
 * Staggered 3-column headline section with GSAP ScrollTrigger vertical hairline dividers
 * and heavy masked typography unmasking physics.
 */
export default function KineticHeadlineGrid() {
  const containerRef = useRef(null);
  const col1Ref = useRef(null);
  const col2Ref = useRef(null);
  const col3Ref = useRef(null);
  const linesRef = useRef([]);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Hairline dividers scaling down with physical scroll scrub
      gsap.fromTo(
        linesRef.current.filter(Boolean),
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
            end: 'bottom 40%',
            scrub: 1.2,
          },
        }
      );

      // 2. Heavy kinetic text unmasking physics
      const cols = [
        { el: col1Ref.current, delay: 0 },
        { el: col2Ref.current, delay: 0.18 },
        { el: col3Ref.current, delay: 0.36 },
      ];

      cols.forEach(({ el, delay }) => {
        if (!el) return;
        gsap.fromTo(
          el,
          {
            yPercent: 120,
            rotateX: 20,
            opacity: 0,
            filter: 'blur(14px)',
          },
          {
            yPercent: 0,
            rotateX: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 1.3,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
            delay,
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="bg-black px-6 text-white sm:px-10 lg:px-16"
    >
      <div className="relative mx-auto grid min-h-dvh w-full max-w-[120rem] grid-cols-1 max-lg:gap-10 max-lg:py-20 lg:grid-cols-[minmax(0,1.36fr)_minmax(14rem,0.43fr)_minmax(18rem,0.57fr)]">
        
        {/* COLUMN 1: "Software used to follow." */}
        <div className="relative min-h-[18rem] lg:min-h-dvh">
          {/* Vertical Divider Hairline on Left (Desktop) */}
          <span
            ref={(el) => (linesRef.current[0] = el)}
            className="absolute top-0 bottom-0 left-0 w-px origin-top bg-white max-lg:hidden lg:top-[15.2svh] lg:bottom-[16svh]"
            aria-hidden="true"
          />

          <div className="flex items-start gap-8 pt-8 lg:pt-[23.2svh] lg:pl-[2.45rem]">
            {/* Mobile Accent Bar */}
            <span
              className="mt-1 h-[clamp(4.4rem,8vw,7rem)] w-1 shrink-0 bg-white lg:hidden"
              aria-hidden="true"
            />
            <div className="overflow-hidden" style={{ perspective: '1000px' }}>
              <h2
                ref={col1Ref}
                className="font-heading text-4xl sm:text-6xl md:text-7xl lg:text-[4.2rem] xl:text-[5.2rem] leading-[1.04] tracking-[-0.035em] text-white font-normal lg:whitespace-nowrap will-change-transform"
              >
                Software used to follow.
              </h2>
            </div>
          </div>
        </div>

        {/* COLUMN 2: "Now it" */}
        <div className="relative min-h-[18rem] lg:min-h-dvh">
          <div
            className="pointer-events-none absolute inset-0 hidden lg:block"
            aria-hidden="true"
          >
            <span
              ref={(el) => (linesRef.current[1] = el)}
              className="absolute left-0 w-px origin-top bg-white/45 lg:top-[15.2svh] lg:h-[39svh]"
            />
            <span
              ref={(el) => (linesRef.current[2] = el)}
              className="absolute right-0 w-px origin-top bg-white/35 lg:top-[15.2svh] lg:bottom-[8svh]"
            />
          </div>

          <div className="flex pt-8 lg:pt-[35.6svh] lg:pl-[2.15rem]">
            <div className="overflow-hidden" style={{ perspective: '1000px' }}>
              <h2
                ref={col2Ref}
                className="font-heading text-4xl sm:text-6xl md:text-7xl lg:text-[4.2rem] xl:text-[5.2rem] leading-[1.04] tracking-[-0.035em] text-white font-normal will-change-transform"
              >
                Now it
              </h2>
            </div>
          </div>
        </div>

        {/* COLUMN 3: "leads." */}
        <div className="relative min-h-[18rem] lg:min-h-dvh">
          <span
            ref={(el) => (linesRef.current[3] = el)}
            className="absolute right-0 w-px origin-top bg-white/25 max-lg:hidden lg:top-[15.2svh] lg:bottom-[8svh]"
            aria-hidden="true"
          />

          <div className="flex pt-8 lg:pt-[57.4svh] lg:pl-[2.15rem]">
            <div className="overflow-hidden" style={{ perspective: '1000px' }}>
              <h2
                ref={col3Ref}
                className="font-heading text-4xl sm:text-6xl md:text-7xl lg:text-[4.2rem] xl:text-[5.2rem] leading-[1.04] tracking-[-0.035em] text-white font-normal will-change-transform"
              >
                leads.
              </h2>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
