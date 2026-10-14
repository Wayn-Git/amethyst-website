'use client';

import { useRef } from 'react';
import {
  motion,
  useInView,
  useScroll,
  useMotionValue,
  useSpring,
} from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import StatsCounter from '../ui/StatsCounter';
import ScrollTextReveal from '../ui/ScrollTextReveal';
import AmethystCoreSculpture from '../ui/AmethystCoreSculpture';

/**
 * Architectural CTA Button (Crisp rounded-lg 8px corners)
 */
function ArchitecturalButton({ href, children }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 150, damping: 18, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 150, damping: 18, mass: 0.5 });

  const handlePointerMove = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.14);
    y.set((e.clientY - centerY) * 0.18);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ x: springX, y: springY }}
      className="group relative inline-flex items-center gap-3 rounded-xl border border-black/20 hover:border-[#181F2F] bg-white hover:bg-[#181F2F] px-6 sm:px-7 py-3 sm:py-3.5 text-[#181F2F] hover:text-white shadow-2xs transition-colors duration-300 active:scale-[0.98] cursor-pointer"
    >
      {children}
    </motion.a>
  );
}

export default function AboutIntroSection() {
  const sectionRef = useRef(null);
  const headlineRef = useRef(null);
  const isHeadlineInView = useInView(headlineRef, {
    once: true,
    margin: '0px 0px -50px 0px',
  });

  // Calibrated scroll window: starts when the section settles into view ('start 45%')
  // and tracks all the way until the bottom of the tall section reaches 'end 85%'
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 45%', 'end 85%'],
  });

  const metrics = [
    {
      value: 0,
      unit: 'ms',
      label: 'Cloud egress latency — all processing executes in-memory on your host',
      decimals: 0,
    },
    {
      value: 100,
      unit: '%',
      label: 'Air-gapped telemetry freedom — zero tracking cookies, zero remote logging',
      decimals: 0,
    },
    {
      value: 30,
      unit: '+',
      label: 'Direct native OS integrations across filesystem, window manager, and shell',
      decimals: 0,
    },
    {
      value: 2.4,
      unit: 'x',
      label: 'Throughput acceleration via direct GPU memory mapping and zero network hops',
      decimals: 1,
    },
  ];

  const headlineLines = [
    { text: 'Autonomous', color: 'text-[#8E95A5]', weight: 'font-medium', delay: 0.12 },
    { text: 'Core.', color: 'text-[#8E95A5]', weight: 'font-medium', delay: 0.26 },
    { text: 'You Own', color: 'text-[#181F2F]', weight: 'font-bold', delay: 0.40, extraTop: true },
    { text: 'The Intelligence.', color: 'text-[#181F2F]', weight: 'font-bold', delay: 0.54 },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#F7F7F5] text-[#181F2F] pt-20 sm:pt-28 pb-36 sm:pb-48 md:pb-60 px-4 sm:px-8 md:px-12 lg:px-16"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start relative">
        {/* ===================================================================
            LEFT COLUMN: VERTICALLY CENTERED STICKY ANCHOR
            Uses min-h-[calc(100dvh-3rem)] + justify-center + pt-10 so the crystal
            and headline sit comfortably centered in the viewport, never jammed at the top.
           =================================================================== */}
        <div className="lg:col-span-5 lg:sticky lg:top-8 lg:min-h-[calc(100dvh-2rem)] self-start flex flex-col justify-center z-10 py-8 lg:pt-14">
          {/* Original Amethyst Logo — Parts Grow Sequentially One by One on Scroll */}
          <div className="relative w-full max-w-[280px] sm:max-w-[300px] mb-4 sm:mb-6 -ml-2 select-none">
            <AmethystCoreSculpture
              scrollYProgress={scrollYProgress}
              className="w-full"
            />
          </div>

          {/* Original High-Impact Editorial Statement */}
          <div ref={headlineRef} className="flex flex-col mt-1 select-none">
            {headlineLines.map((line, i) => (
              <span
                key={i}
                className={`overflow-hidden inline-block ${
                  line.extraTop ? 'mt-2 sm:mt-3' : ''
                }`}
              >
                <motion.span
                  initial={{ y: '115%', opacity: 0, filter: 'blur(14px)' }}
                  animate={
                    isHeadlineInView
                      ? { y: '0%', opacity: 1, filter: 'blur(0px)' }
                      : { y: '115%', opacity: 0, filter: 'blur(14px)' }
                  }
                  transition={{
                    duration: 1.35,
                    delay: line.delay,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`font-heading ${line.weight} text-3xl sm:text-5xl lg:text-[3.15rem] leading-[0.98] tracking-[-0.04em] uppercase ${line.color} inline-block will-change-transform`}
                >
                  {line.text}
                </motion.span>
              </span>
            ))}
          </div>

          {/* Editorial Sub-Caption */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isHeadlineInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 1.2, delay: 0.68, ease: [0.16, 1, 0.3, 1] }}
            className="font-body text-sm sm:text-[15px] text-neutral-500 leading-relaxed mt-4 sm:mt-5 max-w-sm"
          >
            A sovereign intelligence engine running 100% in-memory on your physical machine.
          </motion.p>
        </div>

        {/* ===================================================================
            RIGHT COLUMN: EXTENDED SCROLL RUNWAY (MANIFESTO + SPACIOUS METRICS)
            Extra top & vertical padding gives the user plenty of scroll time
            to watch all 4 crystal parts assemble and hold on the left.
           =================================================================== */}
        <div className="lg:col-span-7 flex flex-col lg:pl-8 pt-6 lg:pt-28 pr-6 sm:pr-0">
          {/* Main Editorial Manifesto Paragraph */}
          <ScrollTextReveal
            text="With every model running local and zero data leaving your machine, your digital life moves the way you demand: predictably, transparently, and without excuses."
            className="font-body text-xl sm:text-2xl md:text-[28px] font-medium leading-[1.4] tracking-[-0.015em]"
            offset={['start 88%', 'end 35%']}
          />

          {/* Secondary Body Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1.25, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-body text-base sm:text-lg md:text-xl font-normal text-neutral-600 leading-relaxed mt-6 sm:mt-8"
          >
            That means no telemetry pipelines between vendors. No delays lost in cloud handoffs.
            Just one unified intelligence runtime, accountable directly to you.
          </motion.p>

          {/* Crisp Rounded-LG Action Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 sm:mt-10"
          >
            <ArchitecturalButton href="#demo">
              <span className="font-mono text-xs sm:text-[13px] uppercase tracking-wider font-medium">
                Learn more about architecture
              </span>
              <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </ArchitecturalButton>
          </motion.div>

          {/* =================================================================
              EXTENDED KINETIC METRIC STATS RUNWAY
              Generous py-20 sm:py-28 spacing gives a long, unhurried scroll track
             ================================================================= */}
          <div className="flex flex-col divide-y divide-black/[0.08] mt-24 sm:mt-36">
            {metrics.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 1.1, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="py-20 sm:py-28 flex flex-col group relative"
              >
                {/* Kinetic Expanding Accent Line */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 1.35, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-[#873FFF]/50 via-black/15 to-transparent origin-left"
                />

                <div className="flex items-baseline gap-2">
                  <span className="font-heading font-bold text-6xl sm:text-8xl lg:text-[7.5rem] tracking-[-0.04em] text-[#181F2F] leading-none group-hover:text-[#873FFF] transition-colors duration-400">
                    <StatsCounter
                      value={item.value}
                      duration={2.4}
                      decimals={item.decimals}
                    />
                  </span>
                  <span className="font-heading font-medium text-4xl sm:text-6xl text-[#873FFF]">
                    {item.unit}
                  </span>
                </div>

                <p className="font-body text-base sm:text-xl font-medium text-neutral-500 mt-4 max-w-xl group-hover:text-neutral-800 transition-colors duration-200">
                  {item.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}