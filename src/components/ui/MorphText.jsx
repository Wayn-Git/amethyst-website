import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../../lib/utils'

export function MorphText({
  words = ['AUTONOMOUS CODING', 'LOCAL-FIRST PRIVACY', 'MCP CONNECTIVITY', 'DEEP WEB RESEARCH'],
  interval = 2800,
  className,
}) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length)
    }, interval)
    return () => clearInterval(timer)
  }, [words.length, interval])

  return (
    <div className={cn('relative inline-flex items-center justify-center overflow-hidden', className)}>
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -16, filter: 'blur(8px)' }}
          transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
          className="bg-gradient-to-r from-[#873FFF] via-[#B886FF] to-[#D5F278] bg-clip-text text-transparent font-heading font-medium tracking-tight"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  )
}

export default MorphText
