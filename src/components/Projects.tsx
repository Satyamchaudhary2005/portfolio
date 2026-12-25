import { useCallback, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowRight, ArrowUpRight, Globe, Lock } from "lucide-react"

import { ProjectModal } from "@/components/ProjectModal"
import { ProjectVisual } from "@/components/previews"
import { SectionLabel } from "@/components/SectionLabel"
import { BorderBeam } from "@/components/ui/magic/border-beam"
import { projects } from "@/data/portfolio"
import { cn } from "@/lib/utils"

function LiveBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "pointer-events-none inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-ink/80 px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-emerald-300 backdrop-blur",
        className
      )}
    >
      <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
      Live
    </span>
  )
}

export function Projects() {
  const [active, setActive] = useState(0)
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const closeModal = useCallback(() => setOpenIndex(null), [])

  const activeProject = projects[active]
  const openProject = openIndex === null ? null : projects[openIndex]

  return (
    <section
      id="work"
      className="relative scroll-mt-24 py-24 sm:py-28 lg:py-36"
    >
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel index="003" label="Work" />
            <h2 className="mt-5 font-display text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">
              Work that ships<span className="text-brand">.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/55 sm:text-base">
            Five production-minded builds — a live SaaS platform, a
            payments-backed crowdfunding site, a gamified learning community, a
            Discord bot, and a search-first adoption marketplace. Four are
            deployed and running live right now: preview each build, then open
            it for the full story and a working demo link.
          </p>
        </div>

        <div className="mt-12 hidden lg:mt-16 lg:grid lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="lg:sticky lg:top-24">
              <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">
                <span>Product preview</span>
                <span>
                  <span className="text-brand">{activeProject.index}</span> / 0
                  {projects.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setOpenIndex(active)}
                data-cursor="VIEW"
                aria-label={`Open ${activeProject.title} case study`}
                className="block w-full text-left"
              >
                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-surface p-2 shadow-[0_36px_90px_-30px_rgba(0,0,0,0.9)]">
                  <BorderBeam
                    size={120}
                    duration={9}
                    colorFrom="#ff2b2b"
                    colorTo="#ff9a6a"
                  />
                  <div className="flex items-center gap-2 px-2 pb-2.5 pt-1">
                    <span className="size-2.5 rounded-full bg-brand" />
                    <span className="size-2.5 rounded-full bg-white/20" />
                    <span className="size-2.5 rounded-full bg-white/20" />
                    <span className="mx-auto flex min-w-0 max-w-[280px] items-center gap-1.5 truncate rounded-md border border-white/5 bg-white/[0.04] px-3 py-1 font-mono text-[10px] text-white/45">
                      {activeProject.liveUrl ? (
                        <span className="relative flex size-2 shrink-0">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                          <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                        </span>
                      ) : (
                        <Lock className="size-2.5 shrink-0" />
                      )}
                      <span className="truncate">{activeProject.windowLabel}</span>
                    </span>
                    <span aria-hidden="true" className="w-9" />
                  </div>

                  <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/5 bg-ink">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={activeProject.id}
                        className="absolute inset-0"
                        initial={{ opacity: 0, scale: 1.02 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.99 }}
                        transition={{ duration: 0.28, ease: "easeOut" }}
                      >
                        <ProjectVisual project={activeProject} />
                      </motion.div>
                    </AnimatePresence>
                    {activeProject.liveUrl && <LiveBadge className="absolute right-3 top-3 z-10" />}
                  </div>
                </div>
              </button>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary px-5 py-2.5 text-[11px]"
                  >
                    <Globe className="size-3.5" />
                    {activeProject.liveLabel}
                  </a>
                )}
                <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/30">
                  Click preview for case study
                  <ArrowUpRight className="size-3.5" />
                </span>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-4 border-t border-white/10 pt-5">
                {activeProject.metrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-display text-2xl font-extrabold leading-none tracking-tight text-white sm:text-[28px]">
                      {metric.value}
                    </p>
                    <p className="mt-2 text-[11px] leading-snug text-white/40">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {activeProject.highlights.map((highlight) => (
                  <span
                    key={highlight}
                    className="rounded-full border border-brand/25 bg-brand/[0.08] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-brand-soft"
                  >
                    {highlight}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:col-span-5">
            {projects.map((project, index) => {
              const isActive = index === active
              return (
                <button
                  key={project.id}
                  type="button"
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  onClick={() => setOpenIndex(index)}
                  data-cursor="VIEW"
                  aria-label={`Open ${project.title} case study`}
                  className={cn(
                    "group relative w-full border-t border-white/10 py-7 text-left transition-opacity duration-300 last:border-b sm:py-8",
                    isActive ? "opacity-100" : "opacity-50 hover:opacity-80"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute left-0 top-0 h-full w-[2px] origin-top bg-brand transition-transform duration-500",
                      isActive ? "scale-y-100" : "scale-y-0"
                    )}
                  />
                  <div className="flex items-center justify-between gap-4 pl-5 sm:pl-6">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.2em]">
                      <span
                        className={cn(
                          "transition-colors",
                          isActive ? "text-brand" : "text-white/40"
                        )}
                      >
                        [{project.index}]
                      </span>
                      <span className="text-white/40">{project.category}</span>
                      {project.liveUrl && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-[9px] font-semibold tracking-[0.16em] text-emerald-300">
                          <span className="size-1.5 rounded-full bg-emerald-400" />
                          Live
                        </span>
                      )}
                    </div>
                    <span
                      className={cn(
                        "flex size-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                        isActive
                          ? "border-brand bg-brand text-ink"
                          : "border-white/15 text-white/50 group-hover:border-white/40"
                      )}
                    >
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                  <h3 className="mt-3 pl-5 font-display text-3xl font-extrabold leading-none tracking-tight text-white sm:pl-6 sm:text-4xl xl:text-[42px]">
                    {project.title}
                  </h3>
                  <p className="mt-3 max-w-md pl-5 text-sm leading-relaxed text-white/55 sm:pl-6">
                    {project.tagline}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 pl-5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/35 sm:pl-6">
                    {project.stack.slice(0, 4).map((tech, techIndex) => (
                      <span key={tech} className="flex items-center gap-2">
                        {techIndex > 0 && (
                          <span aria-hidden="true" className="text-brand/60">
                            /
                          </span>
                        )}
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 4 && (
                      <span className="flex items-center gap-2">
                        <span aria-hidden="true" className="text-brand/60">
                          /
                        </span>
                        +{project.stack.length - 4} more
                      </span>
                    )}
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-12 space-y-6 lg:hidden">
          {projects.map((project, index) => (
            <article
              key={project.id}
              className="overflow-hidden rounded-3xl border border-white/10 bg-surface"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                data-cursor="VIEW"
                aria-label={`Open ${project.title} case study`}
                className="relative block aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-ink text-left"
              >
                <ProjectVisual project={project} />
                {project.liveUrl && <LiveBadge className="absolute right-3 top-3 z-10" />}
              </button>
              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.2em]">
                  <span className="text-brand">[{project.index}]</span>
                  <span className="text-white/40">{project.category}</span>
                </div>
                <h3 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">
                  {project.tagline}
                </p>
                <div className="mt-5 grid grid-cols-3 gap-3 border-t border-white/10 pt-4">
                  {project.metrics.map((metric) => (
                    <div key={metric.label}>
                      <p className="font-display text-lg font-extrabold leading-none text-brand sm:text-xl">
                        {metric.value}
                      </p>
                      <p className="mt-1.5 text-[10px] leading-snug text-white/40">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(index)}
                    className="inline-flex items-center gap-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:text-brand"
                  >
                    Open case study
                    <span className="flex size-7 items-center justify-center rounded-full bg-brand text-ink">
                      <ArrowRight className="size-3.5" />
                    </span>
                  </button>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-300 transition-colors hover:text-emerald-200"
                    >
                      <Globe className="size-3.5" />
                      Visit live
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal project={openProject} onClose={closeModal} />
    </section>
  )
}
