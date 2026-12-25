import { useRef } from "react"
import {
  BadgeCheck,
  GraduationCap,
  Languages as LanguagesIcon,
  Trophy,
} from "lucide-react"
import { useInView } from "motion/react"

import { SectionLabel } from "@/components/SectionLabel"
import { MagicCard } from "@/components/ui/magic/magic-card"
import { TextEffect } from "@/components/ui/motion/text-effect"
import {
  achievements,
  certifications,
  education,
  journey,
  languages,
} from "@/data/portfolio"
import { cn } from "@/lib/utils"

const cardGradient = {
  gradientFrom: "#ff2b2b",
  gradientTo: "#ff7a5c",
  gradientColor: "#4a0d0d",
  gradientOpacity: 0.42,
  gradientSize: 320,
} as const

const languageLevels: Record<string, number> = {
  English: 4,
  Hindi: 5,
  Maithili: 5,
}

export function Journey() {
  const sectionRef = useRef<HTMLElement>(null)
  const inView = useInView(sectionRef, { once: true, margin: "0px 0px -8% 0px" })

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative scroll-mt-24 py-24 sm:py-28 lg:py-36"
    >
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionLabel index="004" label="Journey" />
              <h2 className="mt-5 font-display text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-5xl xl:text-6xl">
                <TextEffect
                  as="span"
                  per="word"
                  preset="fade-in-blur"
                  trigger={inView}
                  speedReveal={1.1}
                  className="block text-white"
                >
                  From first build
                </TextEffect>
                <TextEffect
                  as="span"
                  per="word"
                  preset="fade-in-blur"
                  trigger={inView}
                  delay={0.16}
                  speedReveal={1.1}
                  className="block text-brand"
                >
                  to live SaaS.
                </TextEffect>
              </h2>
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/55 sm:text-base">
                Hackathons, certifications, and shipped products — every step
                added a layer of range, from first prototypes to a live SaaS
                platform with CI/CD and error monitoring.
              </p>
              <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-surface/70 px-4 py-3">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping-slow rounded-full bg-brand opacity-70" />
                  <span className="relative inline-flex size-2 rounded-full bg-brand" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
                  Still shipping · Open to roles
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="flex flex-col gap-14 sm:gap-16">
              {journey.map((group, groupIndex) => (
                <div
                  key={group.year}
                  className="grid grid-cols-[auto_1fr] gap-3.5 sm:gap-7 lg:gap-8"
                >
                  <div className="pt-0.5">
                    <span
                      className={cn(
                        "font-display text-2xl font-extrabold leading-none tracking-tight tabular-nums sm:text-4xl lg:text-5xl",
                        groupIndex === 0 ? "text-brand" : "text-outline-strong"
                      )}
                    >
                      {group.year}
                    </span>
                  </div>

                  <div className="relative border-l border-white/10 pb-1 pl-5 sm:pl-7">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute -left-[5px] top-1.5 size-[9px] rounded-full",
                        groupIndex === 0 ? "preview-dot bg-brand" : "bg-white/30"
                      )}
                    />
                    <h3 className="font-display text-xl font-bold tracking-tight sm:text-2xl">
                      {group.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/55">
                      {group.description}
                    </p>

                    <div className="mt-5 flex flex-col gap-3">
                      {group.items.map((item) => (
                        <div
                          key={item.title}
                          className="rounded-2xl border border-white/10 bg-surface/80 p-4 transition-colors duration-300 hover:border-brand/40 sm:p-5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                            <h4 className="text-[15px] font-semibold text-white/95">
                              {item.title}
                            </h4>
                            <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/35">
                              {item.meta}
                            </span>
                          </div>
                          <p className="mt-2 text-[13px] leading-relaxed text-white/55">
                            {item.text}
                          </p>
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {item.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full border border-white/10 bg-white/[0.02] px-2.5 py-0.5 font-mono text-[9.5px] tracking-wide text-white/50"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-4 sm:mt-20 md:grid-cols-3">
          <MagicCard {...cardGradient} className="h-full rounded-3xl">
            <div className="flex h-full flex-col p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-brand">
                  <GraduationCap className="size-5" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-brand/85">
                  Education
                </span>
              </div>
              <div className="mt-6 flex flex-col gap-5">
                {education.map((item) => (
                  <div key={item.degree}>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-sm font-semibold leading-snug text-white">
                        {item.degree}
                      </h3>
                      <span
                        className={cn(
                          "shrink-0 rounded-full border px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-wider",
                          item.status === "Pursuing"
                            ? "border-brand/40 bg-brand/10 text-brand-soft"
                            : "border-white/10 text-white/40"
                        )}
                      >
                        {item.status}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-white/45">{item.school}</p>
                  </div>
                ))}
              </div>
            </div>
          </MagicCard>

          <MagicCard {...cardGradient} className="h-full rounded-3xl">
            <div className="flex h-full flex-col p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-brand">
                  <BadgeCheck className="size-5" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-brand/85">
                  Credentials
                </span>
              </div>

              <h3 className="mt-6 font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/35">
                Certifications
              </h3>
              <ul className="mt-2.5 flex flex-col gap-2">
                {certifications.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[13px] leading-snug text-white/80"
                  >
                    <BadgeCheck className="mt-0.5 size-4 shrink-0 text-brand" />
                    {item}
                  </li>
                ))}
              </ul>

              <h3 className="mt-5 font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/35">
                Achievements
              </h3>
              <ul className="mt-2.5 flex flex-col gap-2">
                {achievements.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[13px] leading-snug text-white/80"
                  >
                    <Trophy className="mt-0.5 size-4 shrink-0 text-brand" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </MagicCard>

          <MagicCard {...cardGradient} className="h-full rounded-3xl">
            <div className="flex h-full flex-col p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-brand">
                  <LanguagesIcon className="size-5" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-brand/85">
                  Languages
                </span>
              </div>
              <div className="mt-6 flex flex-1 flex-col justify-center gap-5">
                {languages.map((item) => {
                  const level = languageLevels[item.language] ?? 3
                  return (
                    <div key={item.language}>
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="text-[15px] font-semibold text-white">
                          {item.language}
                        </h3>
                        <span className="text-right text-[10px] leading-tight text-white/40">
                          {item.level}
                        </span>
                      </div>
                      <div
                        aria-hidden="true"
                        className="mt-2 flex gap-1"
                      >
                        {Array.from({ length: 5 }, (_, index) => (
                          <span
                            key={index}
                            className={cn(
                              "h-1 flex-1 rounded-full",
                              index < level ? "bg-brand" : "bg-white/10"
                            )}
                          />
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </MagicCard>
        </div>
      </div>
    </section>
  )
}
