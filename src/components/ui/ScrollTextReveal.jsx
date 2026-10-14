'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  const color = useTransform(progress, range, ['#9BA2B0', '#121621']);

  return (
    <span className="relative inline-block mr-[0.26em] my-[0.04em] select-none">
      <motion.span style={{ opacity, color }} className="inline-block">
        {children}
      </motion.span>
    </span>
  );
}

export default function ScrollTextReveal({
  text,
  className = '',
  offset = ['start 88%', 'end 38%'],
}) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset,
  });

  const words = text.split(' ');

  return (
    <p ref={containerRef} className={`flex flex-wrap ${className}`}>
      {words.map((word, i) => {
        const step = 1 / words.length;
        const start = Math.max(0, i * step - step * 0.4);
        const end = Math.min(1, start + step * 1.8);
        return (
          <Word key={`${word}-${i}`} progress={scrollYProgress} range={[start, end]}>
            {word}
          </Word>
        );
      })}
    </p>
  );
}