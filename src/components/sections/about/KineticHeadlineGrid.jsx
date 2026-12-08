import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollFloat from '../../ui/ScrollFloat';

gsap.registerPlugin(ScrollTrigger);

/**
 * KineticHeadlineGrid
 * Staggered 3-column headline section with GSAP ScrollTrigger vertical hairline dividers
 * and weighted kinetic character heave physics powered by ScrollFloat.
 */
export default function KineticHeadlineGrid() {
  const containerRef = useRef(null);
  const linesRef = useRef([]);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // Hairline dividers scaling down with physical scroll scrub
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
            <div className="overflow-hidden">
              <ScrollFloat
                as="h2"
                effect="heave"
                splitBy="chars"
                direction="up"
                order="start"
                animationDuration={1.3}
                ease="power4.out"
                scrollStart="top 88%"
                stagger={0.024}
                distance={130}
                stretch={2.2}
                className="font-heading text-4xl sm:text-6xl md:text-7xl lg:text-display-lg xl:text-display-hero leading-[1.04] tracking-[-0.035em] text-white font-normal lg:whitespace-nowrap"
              >
                Software used to follow.
              </ScrollFloat>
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
            <div className="overflow-hidden">
              <ScrollFloat
                as="h2"
                effect="heave"
                splitBy="chars"
                direction="up"
                order="start"
                animationDuration={1.3}
                ease="power4.out"
                scrollStart="top 85%"
                stagger={0.028}
                distance={130}
                stretch={2.2}
                className="font-heading text-4xl sm:text-6xl md:text-7xl lg:text-display-lg xl:text-display-hero leading-[1.04] tracking-[-0.035em] text-white font-normal"
              >
                Now it
              </ScrollFloat>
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
            <div className="overflow-hidden">
              <ScrollFloat
                as="h2"
                effect="heave"
                splitBy="chars"
                direction="up"
                order="start"
                animationDuration={1.3}
                ease="power4.out"
                scrollStart="top 80%"
                stagger={0.032}
                distance={130}
                stretch={2.2}
                className="font-heading text-4xl sm:text-6xl md:text-7xl lg:text-display-lg xl:text-display-hero leading-[1.04] tracking-[-0.035em] text-white font-normal"
              >
                leads.
              </ScrollFloat>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
