import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { cn } from '../../lib/utils';

const PATH_IDLE =
  'M670 0H0V91C0 102.046 8.9543 111 20 111H518.641C526.216 111 533.14 106.721 536.529 99.9469L570.988 31.0531C574.377 24.2789 581.301 20 588.875 20H650C661.046 20 670 11.0457 670 0Z';

const PATH_HOVER =
  'M670 0H0V91C0 102.046 8.9543 111 20 111H518.641C526.216 111 533.14 111 536.529 111L570.988 111C574.377 111 581.301 111 588.875 111H650C661.046 111 670 102.046 670 91Z';

const SILHOUETTE_SHADOW =
  'drop-shadow(0px 1px 2px rgba(0,0,0,0.06)) drop-shadow(0px 2px 4px rgba(0,0,0,0.04))';
const SILHOUETTE_SHADOW_HOVER =
  'drop-shadow(0px 4px 8px rgba(0,0,0,0.08)) drop-shadow(0px 8px 16px rgba(0,0,0,0.06))';

export function OrganicCardSmall({
  title,
  subtitle,
  category,
  date,
  media,
  href,
  onClick,
  surfaceColor = '#FFFFFF',
  className = '',
  buttonTheme = 'lime',
}) {
  const [isHovered, setIsHovered] = useState(false);

  const Comp = href ? 'a' : 'div';

  return (
    <Comp
      href={href}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        'group/organic-card-small relative flex h-full w-full flex-col rounded-[22px] select-none',
        'cursor-pointer outline-none transition-all duration-500 ease-out',
        className
      )}
      style={{
        filter: isHovered ? SILHOUETTE_SHADOW_HOVER : SILHOUETTE_SHADOW,
      }}
    >
      {/* Top Body */}
      <div
        className="flex w-full flex-1 flex-col justify-between rounded-t-[22px] p-5 sm:p-6 text-[#181F2F]"
        style={{ backgroundColor: surfaceColor }}
      >
        <div>
          {media && (
            <div className="relative mb-4 overflow-hidden rounded-xl border border-black/5 bg-[#E5E9E7]">
              {media}
            </div>
          )}

          {(category || date) && (
            <div className="mb-2 flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-neutral-500">
              {category && <span>{category}</span>}
              {date && <span className="tabular-nums opacity-70">{date}</span>}
            </div>
          )}

          <h3 className="font-heading font-semibold text-lg sm:text-[19px] tracking-tight text-[#181F2F] group-hover/organic-card-small:text-[#873FFF] transition-colors">
            {title}
          </h3>

          {subtitle && (
            <p className="mt-1 font-body text-xs sm:text-sm text-neutral-600 leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {/* SVG Cutout Band */}
      <svg
        aria-hidden="true"
        className="-mt-px -mr-px h-[60px] sm:h-[72px] w-full shrink-0"
        preserveAspectRatio="none"
        viewBox="0 0 670 111"
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.path
          animate={{ d: isHovered ? PATH_HOVER : PATH_IDLE }}
          fill={surfaceColor}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>

      {/* Bottom Footer Action */}
      <div className="pointer-events-none absolute bottom-3 sm:bottom-4 inset-x-0 flex items-center justify-between px-4 sm:px-5">
        <span className="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-neutral-600 group-hover/organic-card-small:text-[#181F2F] transition-colors">
          Learn More
        </span>

        <div
          className={cn(
            'w-9 h-7 sm:w-10 sm:h-8 rounded-xl flex items-center justify-center transition-all duration-300',
            'group-hover/organic-card-small:scale-105 group-hover/organic-card-small:translate-x-0.5',
            buttonTheme === 'dark'
              ? 'bg-[#181F2F] text-white'
              : 'bg-[#D5F278] text-[#181F2F]'
          )}
        >
          <ArrowRight className="w-3.5 h-3.5 stroke-[2.2]" />
        </div>
      </div>
    </Comp>
  );
}

export default OrganicCardSmall;
