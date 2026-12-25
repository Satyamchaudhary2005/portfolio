import { useEffect, useState } from "react"
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react"

export function CursorFollower() {
  const prefersReduced = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [label, setLabel] = useState<string | null>(null)
  const [hovering, setHovering] = useState(false)
  const [visible, setVisible] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const springX = useSpring(x, { stiffness: 380, damping: 32, mass: 0.35 })
  const springY = useSpring(y, { stiffness: 380, damping: 32, mass: 0.35 })

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches
    if (!finePointer || prefersReduced) return

    setEnabled(true)
    document.documentElement.classList.add("has-custom-cursor")

    const onMove = (event: PointerEvent) => {
      x.set(event.clientX)
      y.set(event.clientY)
      setVisible(true)

      const target = event.target instanceof Element ? event.target : null
      const labelled = target?.closest("[data-cursor]")
      const nextLabel = labelled?.getAttribute("data-cursor")
      setLabel(nextLabel ? nextLabel : null)
      setHovering(Boolean(target?.closest("a, button, [role='button'], label")))
    }
    const onLeave = () => setVisible(false)
    const onEnter = () => setVisible(true)

    window.addEventListener("pointermove", onMove, { passive: true })
    document.documentElement.addEventListener("pointerleave", onLeave)
    document.documentElement.addEventListener("pointerenter", onEnter)

    return () => {
      document.documentElement.classList.remove("has-custom-cursor")
      window.removeEventListener("pointermove", onMove)
      document.documentElement.removeEventListener("pointerleave", onLeave)
      document.documentElement.removeEventListener("pointerenter", onEnter)
      setEnabled(false)
    }
  }, [prefersReduced, x, y])

  if (!enabled) return null

  const ringSize = label ? 78 : hovering ? 52 : 34

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[200]">
      <motion.div
        className="absolute left-0 top-0 flex items-center justify-center rounded-full border text-center font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-ink"
        style={{ x: springX, y: springY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: visible ? 1 : 0,
          backgroundColor: label ? "#ff2b2b" : "rgba(255, 43, 43, 0.07)",
          borderColor: label ? "#ff2b2b" : "rgba(255, 43, 43, 0.6)",
          scale: visible ? 1 : 0.6,
        }}
        transition={{ type: "spring", stiffness: 320, damping: 26 }}
      >
        {label}
      </motion.div>
      <motion.div
        className="absolute left-0 top-0 size-1.5 rounded-full bg-brand"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: label ? 0 : visible ? 1 : 0 }}
        transition={{ duration: 0.15 }}
      />
    </div>
  )
}
