import { SectionLabel } from "@/components/SectionLabel"
import { TechIcon, type TechIconName } from "@/components/TechIcon"
import { MagicCard } from "@/components/ui/magic/magic-card"
import { OrbitingCircles } from "@/components/ui/magic/orbiting-circles"
import {
  coreOrbitInner,
  coreOrbitOuter,
  databases,
  skillGroups,
  toolsAndLibraries,
} from "@/data/portfolio"

const cardGradient = {
  gradientFrom: "#ff2b2b",
  gradientTo: "#ff7a5c",
  gradientColor: "#4a0d0d",
  gradientOpacity: 0.42,
  gradientSize: 320,
} as const

function OrbitChip({ name, icon }: { name: string; icon: TechIconName }) {
  return (
    <span
      role="img"
      aria-label={name}
      className="flex size-full items-center justify-center rounded-xl border border-white/10 bg-[#0c0c0f]/90 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.85)]"
    >
      <TechIcon name={icon} className="size-[18px] text-white/85" />
    </span>
  )
}

function SkillChip({ name, icon }: { name: string; icon: TechIconName }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-white/80 transition-colors duration-300 hover:border-brand/50 hover:bg-brand/10 hover:text-white">
      <TechIcon name={icon} className="size-3.5 text-brand" />
      {name}
    </span>
  )
}

const orbitSkills = [...coreOrbitOuter, ...coreOrbitInner]

export function TechStack() {
  return (
    <section
      id="stack"
      className="relative scroll-mt-24 overflow-hidden py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="grid-bg-subtle pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_60%_55%_at_50%_35%,#000,transparent_75%)]"
      />

      <div className="container-x relative">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel index="002" label="Stack" />
            <h2 className="mt-5 font-display text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">
              The stack behind
              <br />
              the <span className="text-brand">systems.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/55 sm:text-base">
            Nine tools I orbit daily, plus the databases, frameworks, and
            utilities that turn ideas into dependable products. Everything here
            is hands-on — used in real builds, not just listed.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:mt-14 sm:gap-5 lg:grid-cols-12">
          <MagicCard
            {...cardGradient}
            className="h-full rounded-3xl lg:col-span-7"
          >
            <div className="grid h-full items-center gap-6 p-6 sm:p-8 lg:grid-cols-1 xl:grid-cols-[1fr_300px] xl:gap-4">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-brand/85">
                  Core stack
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  The tools I reach for first.
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-white/55">
                  From the browser to the database — six daily drivers on the
                  outer ring, three supporting tools on the inner ring. They
                  cover everything from interface to deployment.
                </p>
                <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white/35">
                  <span>6 daily drivers</span>
                  <span aria-hidden="true" className="text-brand">
                    /
                  </span>
                  <span>3 supporting tools</span>
                  <span aria-hidden="true" className="text-brand">
                    /
                  </span>
                  <span>1 cohesive workflow</span>
                </div>
                <p className="sr-only">
                  Core stack: {orbitSkills.map((skill) => skill.name).join(", ")}.
                </p>
              </div>

              <div
                aria-hidden="true"
                className="relative mx-auto flex size-[290px] items-center justify-center sm:size-[300px]"
              >
                <div className="absolute left-1/2 top-1/2 size-[210px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/15 blur-[60px]" />
                <div className="absolute left-1/2 top-1/2 flex size-[60px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[20px] border border-white/10 bg-brand font-display text-2xl font-extrabold text-ink shadow-[0_18px_40px_-10px_rgba(255,43,43,0.7)]">
                  S
                </div>
                <OrbitingCircles radius={114} duration={32} iconSize={42}>
                  {coreOrbitOuter.map((skill) => (
                    <OrbitChip key={skill.name} name={skill.name} icon={skill.icon} />
                  ))}
                </OrbitingCircles>
                <OrbitingCircles radius={62} duration={20} reverse iconSize={36}>
                  {coreOrbitInner.map((skill) => (
                    <OrbitChip key={skill.name} name={skill.name} icon={skill.icon} />
                  ))}
                </OrbitingCircles>
              </div>
            </div>
          </MagicCard>

          <MagicCard
            {...cardGradient}
            className="h-full rounded-3xl lg:col-span-5"
          >
            <div className="flex h-full flex-col p-6 sm:p-8">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-brand/85">
                Data layer
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                Databases I work with.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/55">
                Documents for speed, relational for structure — picking the
                right store for the job.
              </p>
              <div className="mt-7 flex flex-1 flex-col justify-center">
                {databases.map((database, index) => (
                  <div
                    key={database.name}
                    className={
                      index === 0
                        ? "flex gap-4 pb-5"
                        : "flex gap-4 border-t border-white/10 py-5 last:pb-0"
                    }
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-brand">
                      <TechIcon name={database.icon} className="size-5" />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        <h4 className="text-[15px] font-semibold text-white">
                          {database.name}
                        </h4>
                        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">
                          {database.kind}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-white/50">
                        {database.note}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </MagicCard>

          {skillGroups.map((group) => (
            <MagicCard
              key={group.id}
              {...cardGradient}
              className="h-full rounded-3xl lg:col-span-4"
            >
              <div className="flex h-full flex-col p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <span className="flex size-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-brand">
                    <TechIcon name={group.icon} className="size-5" />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/30">
                    {group.kicker}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight">
                  {group.title}
                </h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <SkillChip key={skill.name} name={skill.name} icon={skill.icon} />
                  ))}
                </div>
              </div>
            </MagicCard>
          ))}

          <MagicCard
            {...cardGradient}
            className="h-full rounded-3xl lg:col-span-12"
          >
            <div className="flex flex-col gap-6 p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
              <div className="max-w-md">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-brand/85">
                  Toolbox
                </span>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  Libraries, tools &amp; daily drivers.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/55">
                  The utilities that speed up analysis, payments, bots, and
                  everyday development.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 md:max-w-2xl md:justify-end">
                {toolsAndLibraries.map((tool) => (
                  <SkillChip key={tool.name} name={tool.name} icon={tool.icon} />
                ))}
              </div>
            </div>
          </MagicCard>
        </div>
      </div>
    </section>
  )
}
