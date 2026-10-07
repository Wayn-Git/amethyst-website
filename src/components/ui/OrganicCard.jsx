import React, { createContext, useContext, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { cn } from '../../lib/utils';

const PATH_IDLE =
  'M670 0H0V91C0 102.046 8.9543 111 20 111H518.641C526.216 111 533.14 106.721 536.529 99.9469L570.988 31.0531C574.377 24.2789 581.301 20 588.875 20H650C661.046 20 670 11.0457 670 0Z';

const PATH_HOVER =
  'M670 0H0V91C0 102.046 8.9543 111 20 111H470C477.575 111 484.499 106.721 487.888 99.9469L522.347 31.0531C525.736 24.2789 532.66 20 540.234 20H650C661.046 20 670 11.0457 670 0Z';

const OrganicCardContext = createContext({
  backgroundColor: '#FFFFFF',
  isHovered: false,
});

export function useOrganicCardContext() {
  return useContext(OrganicCardContext);
}

export function OrganicCard({
  children,
  backgroundColor = '#FFFFFF',
  className,
  onClick,
  ...props
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <OrganicCardContext.Provider value={{ backgroundColor, isHovered }}>
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={onClick}
        className={cn(
          'group/organic-card relative flex h-full w-full flex-col overflow-hidden rounded-[22px] select-none',
          'transition-all duration-500 ease-out',
          onClick && 'cursor-pointer',
          className
        )}
        style={{
          filter: isHovered
            ? 'drop-shadow(0px 12px 24px rgba(0,0,0,0.08)) drop-shadow(0px 3px 6px rgba(0,0,0,0.05))'
            : 'drop-shadow(0px 2px 6px rgba(0,0,0,0.04))',
        }}
        {...props}
      >
        {children}
      </div>
    </OrganicCardContext.Provider>
  );
}

export function OrganicCardBody({ className, style, children, ...props }) {
  const { backgroundColor } = useOrganicCardContext();

  return (
    <div
      className={cn(
        'flex w-full flex-1 flex-col justify-between rounded-t-[22px] p-5 sm:p-6 text-[#181F2F]',
        className
      )}
      style={{ backgroundColor, ...style }}
      {...props}
    >
      {children}
    </div>
  );
}

export function OrganicCardBand({ className, ...props }) {
  const { backgroundColor, isHovered } = useOrganicCardContext();

  return (
    <svg
      className={cn('-mt-px -mr-px w-full h-[72px] sm:h-[84px] shrink-0', className)}
      preserveAspectRatio="none"
      viewBox="0 0 670 111"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <title>Organic Card Notch Band</title>
      <motion.path
        animate={{ d: isHovered ? PATH_HOVER : PATH_IDLE }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        fill={backgroundColor}
      />
    </svg>
  );
}

export function OrganicCardFooter({ className, children, ...props }) {
  return (
    <div
      className={cn(
        'absolute bottom-3 sm:bottom-4 inset-x-0 flex items-center justify-between px-4 sm:px-5 pointer-events-none',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function OrganicCardFooterLabel({
  className,
  children = 'View Profile',
  ...props
}) {
  return (
    <span
      className={cn(
        'font-mono text-xs uppercase tracking-wider text-neutral-600 group-hover/organic-card:text-[#181F2F] transition-colors',
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

export function OrganicCardFooterIcon({
  className,
  buttonTheme = 'lime',
  children,
  ...props
}) {
  const isDark = buttonTheme === 'dark';

  return (
    <div
      className={cn(
        'w-10 h-8 sm:w-11 sm:h-9 rounded-xl flex items-center justify-center transition-all duration-300',
        'group-hover/organic-card:scale-105 group-hover/organic-card:translate-x-1 shadow-sm',
        isDark
          ? 'bg-[#181F2F] text-white group-hover/organic-card:bg-[#873FFF]'
          : 'bg-[#D5F278] text-[#181F2F] group-hover/organic-card:bg-[#c6e667]',
        className
      )}
      {...props}
    >
      {children || <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.2]" />}
    </div>
  );
}

export default OrganicCard;
