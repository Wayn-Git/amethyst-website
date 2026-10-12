import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, ArrowRight } from 'lucide-react'
import { cn } from '../../lib/utils'

export function GenerateButton({
  className,
  text = 'Build Your First Agent',
  activeText = 'Initializing Amethyst…',
  onClick,
  ...props
}) {
  const [isActive, setIsActive] = useState(false)

  const handleClick = (e) => {
    setIsActive(true)
    onClick?.(e)
    setTimeout(() => setIsActive(false), 2400)
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={cn(
        'group relative inline-flex items-center justify-center gap-3',
        'px-8 py-4 rounded-full font-mono text-xs sm:text-sm font-semibold tracking-wider uppercase select-none cursor-pointer',
        'bg-[#181F2F] text-white border border-white/10 shadow-[0_12px_40px_-12px_rgba(135,63,255,0.45)]',
        'hover:border-[#873FFF]/50 hover:shadow-[0_16px_50px_-8px_rgba(135,63,255,0.7)]',
        'active:scale-[0.97] transition-all duration-300 ease-out overflow-hidden',
        className
      )}
      {...props}
    >
      {/* Background ambient radiance */}
      <span className="absolute inset-0 bg-gradient-to-r from-[#873FFF]/20 via-transparent to-[#D5F278]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Sparkle icon */}
      <motion.span
        animate={isActive ? { rotate: [0, 90, 180, 270, 360], scale: [1, 1.3, 1] } : {}}
        transition={{ duration: 1.2, repeat: isActive ? Infinity : 0, ease: 'linear' }}
        className="relative text-[#D5F278] flex-shrink-0"
      >
        <Sparkles className="w-4 h-4" />
      </motion.span>

      {/* Text label */}
      <span className="relative flex items-center gap-2">
        <span>{isActive ? activeText : text}</span>
        <ArrowRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
      </span>

      {/* Top specular highlight hairline */}
      <span className="absolute top-0 inset-x-4 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent" />
    </button>
  )
}

export default GenerateButton
