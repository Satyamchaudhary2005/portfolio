import { useLayoutEffect, useRef, useState, type ReactNode } from "react"

import { cn } from "@/lib/utils"

export function ScaledFrame({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const outerRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0)

  useLayoutEffect(() => {
    const element = outerRef.current
    if (!element) return

    const update = () => setScale(element.clientWidth / 800)
    update()

    const observer = new ResizeObserver(update)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={outerRef}
      className={cn("relative h-full w-full overflow-hidden", className)}
    >
      <div
        aria-hidden="true"
        className="absolute left-0 top-0 h-[500px] w-[800px] origin-top-left"
        style={{ transform: `scale(${scale})`, opacity: scale === 0 ? 0 : 1 }}
      >
        {children}
      </div>
    </div>
  )
}
