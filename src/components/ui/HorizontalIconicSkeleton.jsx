import { motion } from 'framer-motion';
import { Image, Layers, CornerDownRight } from 'lucide-react';

export default function HorizontalIconicSkeleton({
  icon: IconComponent = Image,
  title = 'Product Screenshot Preview',
  subtitle = 'Horizontal iconic skeleton placeholder',
  badge = 'PREVIEW SKELETON',
  aspectRatio = 'aspect-[16/10]',
  className = '',
  children,
}) {
  return (
    <div
      className={`relative w-full ${aspectRatio} rounded-card overflow-hidden bg-obsidian border border-white/[0.12] shadow-[0_8px_24px_rgba(0,0,0,0.3),inset_0_1px_0_0_rgba(255,255,255,0.1)] flex flex-col justify-between p-3.5 sm:p-4 select-none group transition-all duration-300 hover:border-white/20 ${className}`}
      style={{
        backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px)',
        backgroundSize: '16px 16px',
      }}
    >
      {/* Corner Technical Crosshairs */}
      <span className="absolute top-2 left-2 text-micro font-mono text-white/20 pointer-events-none">+</span>
      <span className="absolute top-2 right-2 text-micro font-mono text-white/20 pointer-events-none">+</span>
      <span className="absolute bottom-2 left-2 text-micro font-mono text-white/20 pointer-events-none">+</span>
      <span className="absolute bottom-2 right-2 text-micro font-mono text-white/20 pointer-events-none">+</span>

      {/* Subtle Shimmering Sweep Animation */}
      <motion.div
        animate={{
          x: ['-100%', '200%'],
        }}
        transition={{
          duration: 3.2,
          repeat: Infinity,
          ease: 'easeInOut',
          repeatDelay: 1.2,
        }}
        className="absolute inset-y-0 w-2/3 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent pointer-events-none skew-x-12"
      />

      {/* Top Bar: Skeleton Icon, Title & Badge */}
      <div className="relative z-10 flex items-center justify-between pb-2 border-b border-white/[0.06]">
        <div className="flex items-center gap-2.5">
          {/* macOS Style Traffic Dots */}
          <div className="flex items-center gap-1.5 mr-1">
            <span className="w-2 h-2 rounded-indicator bg-white/20 border border-white/10" />
            <span className="w-2 h-2 rounded-indicator bg-white/15 border border-white/10" />
            <span className="w-2 h-2 rounded-indicator bg-white/15 border border-white/10" />
          </div>

          <div className="w-6 h-6 rounded-lg bg-white/[0.08] border border-white/10 flex items-center justify-center text-white/80 shadow-xs">
            <IconComponent className="w-3.5 h-3.5 text-lime" />
          </div>
          <span className="font-heading font-medium text-micro sm:text-xs text-white/90 tracking-tight">
            {title}
          </span>
        </div>

        {badge && (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-tag bg-white/[0.06] border border-white/10 text-micro font-mono uppercase tracking-widest text-lime">
            <span className="w-1.5 h-1.5 rounded-indicator bg-lime animate-pulse" />
            <span>{badge}</span>
          </span>
        )}
      </div>

      {/* Center Custom Content or Default Wireframe Skeleton */}
      <div className="relative z-10 my-auto py-2 flex flex-col items-center justify-center w-full">
        {children ? (
          children
        ) : (
          <div className="w-full space-y-2.5 px-2">
            {/* Visual Placeholder Wireframe Bars */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-control bg-white/[0.04] border border-white/10 flex items-center justify-center shrink-0 shadow-inner">
                <Layers className="w-5 h-5 text-white/40" />
              </div>
              <div className="flex-1 space-y-2">
                <div className="h-3 w-4/5 rounded-tag bg-white/15" />
                <div className="h-2 w-3/5 rounded-tag bg-white/10" />
                <div className="flex items-center gap-1.5 pt-0.5">
                  <div className="h-1.5 w-6 rounded-indicator bg-lime/50" />
                  <div className="h-1.5 w-6 rounded-indicator bg-status-info/50" />
                  <div className="h-1.5 w-6 rounded-indicator bg-white/15" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Subtitle / Instruction Prompt */}
      <div className="relative z-10 flex items-center justify-between text-micro font-mono text-white/45 pt-2 border-t border-white/[0.06]">
        <div className="flex items-center gap-1.5 truncate">
          <CornerDownRight className="w-3 h-3 text-lime/70 shrink-0" />
          <span className="truncate">{subtitle}</span>
        </div>
        <span className="text-micro uppercase tracking-wider text-lime/60 bg-lime/10 px-1.5 py-0.5 rounded border border-lime/20 shrink-0 ml-2">
          RESERVED SLOT
        </span>
      </div>
    </div>
  );
}

