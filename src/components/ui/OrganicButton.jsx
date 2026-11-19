import { forwardRef } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { ArrowUpRight } from "lucide-react";
import { cn } from "../../lib/utils";

/** Shared fill for all organic SVG paths — driven by `--organic-seg-surface` on each button portion. */
const fillOrganic = "fill-[var(--organic-seg-surface,var(--organic-surface))] transition-colors duration-300";

const organicButtonVariants = cva("flex w-fit flex-col select-none", {
  variants: {
    variantColor: {
      amethyst:
        "text-[var(--organic-fg)] [--organic-fg:#ffffff] [--organic-surface:#873FFF] [--organic-left-surface:#873FFF] [--organic-left-fg:#ffffff] [--organic-right-surface:#873FFF] [--organic-right-fg:#ffffff] hover:[--organic-left-surface:#873FFF] hover:[--organic-right-surface:#873FFF] drop-shadow-[0_10px_24px_rgba(135,63,255,0.4)]",
      amethystLight:
        "text-[var(--organic-fg)] [--organic-fg:#ffffff] [--organic-surface:#873FFF] [--organic-left-surface:#873FFF] [--organic-left-fg:#ffffff] [--organic-right-surface:#873FFF] [--organic-right-fg:#ffffff] hover:[--organic-left-surface:#873FFF] hover:[--organic-right-surface:#873FFF] drop-shadow-[0_10px_24px_rgba(155,86,255,0.45)]",
      amethystDark:
        "text-[var(--organic-fg)] [--organic-fg:#ffffff] [--organic-surface:#873FFF] [--organic-left-surface:#873FFF] [--organic-left-fg:#ffffff] [--organic-right-surface:#873FFF] [--organic-right-fg:#ffffff] hover:[--organic-left-surface:#873FFF] hover:[--organic-right-surface:#873FFF] drop-shadow-[0_10px_24px_rgba(124,58,237,0.4)]",
      primary:
        "text-[var(--organic-fg)] [--organic-fg:#ffffff] [--organic-surface:#181F2F] [--organic-left-surface:#181F2F] [--organic-left-fg:#ffffff] [--organic-right-surface:#121622] [--organic-right-fg:#ffffff] hover:[--organic-left-surface:#121622] hover:[--organic-right-surface:#181F2F]",
      secondary:
        "text-[var(--organic-fg)] [--organic-fg:#181F2F] [--organic-surface:#ECEEEA] [--organic-left-surface:#ECEEEA] [--organic-left-fg:#181F2F] [--organic-right-surface:#DFE2DC] [--organic-right-fg:#181F2F] hover:[--organic-left-surface:#DFE2DC] hover:[--organic-right-surface:#ECEEEA]",
      lime:
        "text-[var(--organic-fg)] [--organic-fg:#ffffff] [--organic-surface:#873FFF] [--organic-left-surface:#873FFF] [--organic-left-fg:#ffffff] [--organic-right-surface:#873FFF] [--organic-right-fg:#ffffff] hover:[--organic-left-surface:#873FFF] hover:[--organic-right-surface:#873FFF] drop-shadow-[0_10px_24px_rgba(135,63,255,0.3)]",
      integrated:
        "[--organic-surface:#181F2F] [--organic-fg:#ffffff] [--organic-left-surface:#181F2F] [--organic-left-fg:#ffffff] [--organic-right-surface:#873FFF] [--organic-right-fg:#ffffff] hover:[--organic-left-surface:#873FFF] hover:[--organic-left-fg:#ffffff] hover:[--organic-right-surface:#181F2F] hover:[--organic-right-fg:#ffffff]",
    },
    size: {
      sm: "h-9 min-h-9 [&_.organic-icon]:w-3.5 [&_.organic-icon]:h-3.5 [&_.organic-label]:text-[11px]",
      md: "h-11 min-h-11 [&_.organic-icon]:w-4 [&_.organic-icon]:h-4 [&_.organic-label]:text-xs",
      default: "h-11 min-h-11 [&_.organic-icon]:w-4 [&_.organic-icon]:h-4 [&_.organic-label]:text-xs",
      lg: "h-14 min-h-14 [&_.organic-icon]:w-5 [&_.organic-icon]:h-5 [&_.organic-label]:text-sm",
    },
    animationSpeed: {
      slow: "[--organic-duration:500ms]",
      normal: "[--organic-duration:400ms]",
      fast: "[--organic-duration:300ms]",
    },
  },
  defaultVariants: {
    size: "md",
    variantColor: "amethyst",
    animationSpeed: "normal",
  },
});

const svgShapeAttrs = {
  preserveAspectRatio: "xMidYMid meet",
};

function isExternalHref(href) {
  if (!href) return false;
  return (
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("//")
  );
}

export const OrganicButton = forwardRef(
  (
    {
      asChild = false,
      label,
      className,
      icon = (
        <ArrowUpRight className="organic-icon stroke-[2.2] transition-transform duration-200 group-hover/organic:translate-x-0.5 group-hover/organic:-translate-y-0.5 group-hover/organic:rotate-12" />
      ),
      size = "md",
      variantColor = "amethyst",
      animationSpeed = "normal",
      href,
      target,
      rel,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : href ? "a" : "button";

    const minWBySize = {
      sm: "min-w-[7.5rem]",
      md: "min-w-[8.5rem]",
      default: "min-w-[8.5rem]",
      lg: "min-w-[11rem]",
    };
    const minW = minWBySize[size] || minWBySize.md;

    const resolvedTarget = href ? (target ?? (isExternalHref(href) ? "_blank" : "_self")) : undefined;
    const resolvedRel = href ? (rel ?? (isExternalHref(href) ? "noopener noreferrer" : undefined)) : undefined;

    return (
      <div
        className={cn(
          organicButtonVariants({
            variantColor,
            size,
            animationSpeed,
          })
        )}
      >
        <Comp
          className={cn(
            "group/organic inline-flex h-full min-h-0 w-full min-w-0 max-w-full focus:outline-none active:scale-[0.97] transition-all duration-200 cursor-pointer",
            minW,
            className
          )}
          href={href}
          type={Comp === "button" ? (props.type || "button") : undefined}
          ref={ref}
          rel={resolvedRel}
          target={resolvedTarget}
          {...props}
        >
          <div className="flex h-full min-h-0 min-w-0 flex-1 flex-row items-stretch">
            {/* Left Portion: Left Cap + Label + Descending Wall */}
            <div className="flex h-full min-h-0 min-w-0 flex-1 items-stretch [--organic-seg-surface:var(--organic-left-surface,var(--organic-surface))] text-[var(--organic-left-fg,var(--organic-fg))]">
              <RoundedFlatRight />

              <div
                className={cn(
                  "flex h-full min-h-0 min-w-0 flex-1 items-center justify-start overflow-visible whitespace-nowrap bg-[var(--organic-seg-surface,var(--organic-surface))] pr-2 transition-colors duration-300"
                )}
              >
                <span className="flex items-center justify-start pl-2 transition-[padding] duration-[var(--organic-duration,400ms)] ease-in-out">
                  <span className="organic-label shrink-0 font-mono font-medium tracking-wider leading-none uppercase">
                    {label}
                  </span>
                </span>
              </div>

              <DescendingWall />
            </div>

            {/* Right Portion: Ascending Wall + Icon + Right Cap */}
            <div className="-ml-px flex h-full min-h-0 w-max shrink-0 items-stretch [--organic-seg-surface:var(--organic-right-surface,var(--organic-surface))] text-[var(--organic-right-fg,var(--organic-fg))]">
              <AscendingWall />
              <div
                className={cn(
                  "flex h-full shrink-0 items-center justify-center overflow-visible whitespace-nowrap bg-[var(--organic-seg-surface,var(--organic-surface))] transition-colors duration-300"
                )}
              >
                <span className="flex items-center px-1 transition-[padding] duration-[var(--organic-duration,400ms)] ease-in-out group-hover/organic:px-2.5">
                  {icon}
                </span>
              </div>

              <FlatRoundedRight />
            </div>
          </div>
        </Comp>
      </div>
    );
  }
);

OrganicButton.displayName = "OrganicButton";

function AscendingWall() {
  return (
    <svg
      aria-hidden="true"
      className="-mr-px h-full w-auto shrink-0"
      fill="none"
      viewBox="0 0 18 40"
      xmlns="http://www.w3.org/2000/svg"
      {...svgShapeAttrs}
    >
      <path
        className={fillOrganic}
        d="M7.101 40H18V0H16C13.594 0 11.4403 1.49249 10.5955 3.74532L0.546698 30.5421C-1.1694 35.1184 2.21356 40 7.101 40Z"
      />
    </svg>
  );
}

function FlatRoundedRight() {
  return (
    <svg
      aria-hidden="true"
      className="-ml-px h-full w-auto shrink-0"
      fill="none"
      viewBox="0 0 10 40"
      xmlns="http://www.w3.org/2000/svg"
      {...svgShapeAttrs}
    >
      <path
        className={fillOrganic}
        d="M0 40V0H4C7.31371 0 10 2.68629 10 6V34C10 37.3137 7.31371 40 4 40H0Z"
      />
    </svg>
  );
}

function DescendingWall() {
  return (
    <svg
      aria-hidden="true"
      className="-ml-px h-full w-auto shrink-0"
      fill="none"
      viewBox="0 0 18 40"
      xmlns="http://www.w3.org/2000/svg"
      {...svgShapeAttrs}
    >
      <path
        className={fillOrganic}
        d="M10.899 0H0V40H2C4.40603 40 6.55968 38.5075 7.4045 36.2547L17.4533 9.45786C19.1694 4.88161 15.7864 0 10.899 0Z"
      />
    </svg>
  );
}

function RoundedFlatRight() {
  return (
    <svg
      aria-hidden="true"
      className="-mr-px h-full w-auto shrink-0"
      fill="none"
      viewBox="0 0 10 40"
      xmlns="http://www.w3.org/2000/svg"
      {...svgShapeAttrs}
    >
      <path
        className={fillOrganic}
        d="M10 40V0H6C2.68629 0 0 2.68629 0 6V34C0 37.3137 2.68629 40 6 40H10Z"
      />
    </svg>
  );
}

export default OrganicButton;
