import { useEffect, useRef } from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, motion } from "motion/react"
import { ArrowUpRight, X } from "lucide-react"

import { ProjectVisual } from "@/components/previews"
import type { Project } from "@/data/portfolio"

export function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null
  onClose: () => void
}) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!project) return

    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== "Tab") return
      const dialog = dialogRef.current
      if (!dialog) return
      const focusable = dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const activeElement = document.activeElement

      if (event.shiftKey) {
        if (activeElement === first || !dialog.contains(activeElement)) {
          event.preventDefault()
          last.focus()
        }
      } else if (activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKeyDown)
      previouslyFocused?.focus()
    }
  }, [project, onClose])

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div
            aria-hidden="true"
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          <div
            ref={dialogRef}
            className="relative z-10 flex max-h-[88vh] w-full max-w-3xl flex-col"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="absolute right-3 top-3 z-30 inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-ink/85 text-white/80 backdrop-blur transition-colors duration-300 hover:border-brand hover:bg-brand hover:text-ink"
            >
              <X className="size-5" />
            </button>

            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="max-h-[88vh] overflow-y-auto overscroll-contain rounded-3xl border border-white/10 bg-[#0c0c0e] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-ink">
                <ProjectVisual project={project} />
                {project.liveUrl && (
                  <span className="pointer-events-none absolute right-16 top-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-ink/80 px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-emerald-300 backdrop-blur">
                    <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                    Live
                  </span>
                )}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0c0c0e] to-transparent" />
              </div>

              <div className="p-6 sm:p-9">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-[0.2em]">
                  <span className="text-brand">[{project.index}]</span>
                  <span className="text-white/45">{project.category}</span>
                  <span className="text-white/25">{project.timeframe}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-3 font-display text-3xl font-extrabold leading-[0.95] tracking-tight sm:text-5xl"
                >
                  {project.title}
                </h3>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/60 sm:text-lg">
                  {project.tagline}
                </p>

                <div className="mt-8 grid gap-8 sm:grid-cols-[1.25fr_0.75fr]">
                  <div>
                    <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/35">
                      The build
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed text-white/65 sm:text-[15px]">
                      {project.summary}
                    </p>

                    <h4 className="mt-7 font-mono text-[10px] uppercase tracking-[0.22em] text-white/35">
                      What I shipped
                    </h4>
                    <ul className="mt-3 space-y-3">
                      {project.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex gap-3 text-sm leading-relaxed text-white/65"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[7px] size-1.5 shrink-0 rounded-sm bg-brand"
                          />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col gap-6">
                    <div>
                      <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/35">
                        Outcome
                      </h4>
                      <div className="mt-3 flex flex-col gap-2.5">
                        {project.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="rounded-2xl border border-white/10 bg-white/[0.025] p-4"
                          >
                            <p className="font-display text-2xl font-extrabold leading-none text-brand">
                              {metric.value}
                            </p>
                            <p className="mt-1.5 text-xs leading-snug text-white/50">
                              {metric.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/35">
                        Stack
                      </h4>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-white/65"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary mt-1 w-full"
                      >
                        {project.liveLabel ?? "View live"}
                        <ArrowUpRight className="size-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}
