import { cn } from '../../lib/utils'

export function CandyButton({
  className,
  children,
  variant = 'purple', // 'purple' | 'lime' | 'dark'
  ...props
}) {
  const variantStyles = {
    purple:
      'border-[#873FFF]/40 bg-[radial-gradient(95%_65%_at_50%_75%,#6820D8_0%,#873FFF_100%)] text-white shadow-[0px_4px_30px_-8px_rgba(135,63,255,0.65),inset_0px_1px_6px_-2px_rgba(255,255,255,0.8)] hover:shadow-[0px_6px_36px_-6px_rgba(135,63,255,0.85)]',
    lime:
      'border-[#D5F278]/60 bg-[radial-gradient(95%_65%_at_50%_75%,#B8DA46_0%,#D5F278_100%)] text-[#181F2F] shadow-[0px_4px_30px_-8px_rgba(213,242,120,0.65),inset_0px_1px_6px_-2px_rgba(255,255,255,0.9)] hover:shadow-[0px_6px_36px_-6px_rgba(213,242,120,0.85)]',
    dark:
      'border-white/10 bg-[radial-gradient(95%_65%_at_50%_75%,#121622_0%,#18202F_100%)] text-white shadow-[0px_4px_30px_-8px_rgba(0,0,0,0.6),inset_0px_1px_6px_-2px_rgba(255,255,255,0.25)] hover:shadow-[0px_6px_36px_-6px_rgba(0,0,0,0.8)]',
  }

  return (
    <button
      className={cn(
        'relative inline-flex items-center justify-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider',
        'px-6 py-3 rounded-full cursor-pointer transition-all duration-200 ease-out select-none',
        'border active:scale-[0.96] active:translate-y-[1px]',
        'after:absolute after:top-[1px] after:right-[15%] after:w-[70%] after:h-[1px]',
        'after:bg-gradient-to-r after:from-transparent after:via-white/40 after:to-transparent',
        'hover:brightness-105',
        variantStyles[variant] || variantStyles.purple,
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}

export default CandyButton
