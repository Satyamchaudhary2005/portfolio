"use client"

// Adapted from Magic UI's Scroll Progress (21st.dev shadcn motion directory).
// Source: https://21st.dev/@dillionverma/components/scroll-progress
import { motion, useScroll, type MotionProps } from "motion/react"

import { cn } from "@/lib/utils"

interface ScrollProgressProps extends Omit<
  React.HTMLAttributes<HTMLElement>,
  keyof MotionProps
> {
  /** Ref to the root element. */
  ref?: React.Ref<HTMLDivElement>
}

export function ScrollProgress({
  className,
  ref,
  ...props
}: ScrollProgressProps) {
  const { scrollYProgress } = useScroll()

  return (
    <motion.div
      ref={ref}
      className={cn(
        "fixed inset-x-0 top-0 z-[95] h-[3px] origin-left bg-linear-to-r from-brand via-brand-soft to-white",
        className
      )}
      style={{
        scaleX: scrollYProgress,
      }}
      {...props}
    />
  )
}
