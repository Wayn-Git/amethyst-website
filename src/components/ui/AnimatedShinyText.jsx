import { cn } from '../../lib/utils'

export function AnimatedShinyText({
  children,
  className,
  shimmerWidth = 120,
  ...props
}) {
  return (
    <span
      style={{
        '--shiny-width': `${shimmerWidth}px`,
      }}
      className={cn(
        'inline-flex items-center justify-center font-medium transition-colors',
        'bg-clip-text text-transparent',
        'bg-[linear-gradient(110deg,#181F2F,45%,#873FFF,55%,#181F2F)] [background-size:200%_100%]',
        'animate-[shiny-text_4s_ease-in-out_infinite]',
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}

export default AnimatedShinyText
