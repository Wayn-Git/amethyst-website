import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  const color = useTransform(progress, range, ['#9CA3AF', '#181F2F']);
  const y = useTransform(progress, range, ['5px', '0px']);
  const filter = useTransform(progress, range, ['blur(3.5px)', 'blur(0px)']);

  return (
    <span className="relative inline-block mr-[0.28em] will-change-transform">
      <motion.span
        style={{ opacity, color, y, filter }}
        className="inline-block will-change-[opacity,color,transform,filter]"
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function ScrollTextReveal({
  text,
  className = '',
  offset = ['start 92%', 'end 30%'],
}) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset,
  });

  const words = text.split(' ');

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = Math.min(1, (i + 1.2) / words.length);
        return (
          <Word key={i} progress={scrollYProgress} range={[start, end]}>
            {word}
          </Word>
        );
      })}
    </p>
  );
}
