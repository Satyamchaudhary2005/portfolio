// Adapted from Magic UI's Animated Shiny Text (21st.dev shadcn motion directory).
// Source: https://21st.dev/@dillionverma/components/animated-shiny-text
import {
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type FC,
} from "react"

import { cn } from "@/lib/utils"

export interface AnimatedShinyTextProps extends ComponentPropsWithoutRef<"span"> {
  /** The width of the shimmer in pixels. */
  shimmerWidth?: number
}

export const AnimatedShinyText: FC<AnimatedShinyTextProps> = ({
  children,
  className,
  shimmerWidth = 100,
  ...props
}) => {
  return (
    <span
      style={
        {
          "--shiny-width": `${shimmerWidth}px`,
        } as CSSProperties
      }
      className={cn(
        "text-white/65",

        // Shine effect
        "animate-shiny-text bg-size-[var(--shiny-width)_100%] bg-clip-text bg-position-[0_0] bg-no-repeat [transition:background-position_1s_cubic-bezier(.6,.6,0,1)_infinite] motion-reduce:animate-none motion-reduce:bg-none motion-reduce:text-white/80",

        // Shine gradient
        "bg-linear-to-r from-transparent via-white via-50% to-transparent",

        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}
