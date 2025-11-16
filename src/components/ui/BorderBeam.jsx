import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

export function BorderBeam({
  className,
  size = 60,
  delay = 0,
  duration = 6,
  colorFrom = '#873FFF',
  colorTo = '#D5F278',
  reverse = false,
  initialOffset = 0,
  borderWidth = 1.5,
}) {
  return (
    <div
      className="pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden"
      style={{
        padding: `${borderWidth}px`,
      }}
    >
      <div className="relative w-full h-full rounded-[inherit] overflow-hidden">
        <motion.div
          className={cn(
            'absolute aspect-square',
            className
          )}
          style={{
            width: size,
            offsetPath: `rect(0 100% 100% 0 round ${size / 2}px)`,
            background: `linear-gradient(to right, ${colorFrom}, ${colorTo}, transparent)`,
            filter: 'blur(4px)',
          }}
          initial={{ offsetDistance: `${initialOffset}%` }}
          animate={{
            offsetDistance: reverse
              ? [`${100 - initialOffset}%`, `${-initialOffset}%`]
              : [`${initialOffset}%`, `${100 + initialOffset}%`],
          }}
          transition={{
            repeat: Infinity,
            ease: 'linear',
            duration,
            delay: -delay,
          }}
        />
      </div>
    </div>
  )
}

export default BorderBeam
