import { motion } from "motion/react"
import {
  ArrowDownRight,
  Award,
  Download,
  Github,
  Linkedin,
  Mail,
  Rocket,
  Star,
} from "lucide-react"

import { BrandMark } from "@/components/BrandMark"
import { TechIcon } from "@/components/TechIcon"
import { AnimatedShinyText } from "@/components/ui/magic/animated-shiny-text"
import { BorderBeam } from "@/components/ui/magic/border-beam"
import { Marquee } from "@/components/ui/magic/marquee"
import { OrbitingCircles } from "@/components/ui/magic/orbiting-circles"
import { Particles } from "@/components/ui/magic/particles"
import { WordRotate } from "@/components/ui/magic/word-rotate"
import {
  coreOrbitInner,
  coreOrbitOuter,
  heroCode,
  heroRotating,
  marqueeHero,
  profile,
} from "@/data/portfolio"
import { cn } from "@/lib/utils"

const toneClass: Record<string, string> = {
  brand: "text-brand-soft",
  muted: "text-white/35",
  default: "text-white/85",
  string: "text-[#ffc38b]",
  key: "text-white/55",
}

const socials = [
  { label: "GitHub", href: profile.github, Icon: Github },
  { label: "LinkedIn", href: profile.linkedin, Icon: Linkedin },
  { label: "Email", href: `mailto:${profile.email}`, Icon: Mail },
]

function OrbitChip({
  name,
  icon,
}: {
  name: string
  icon: (typeof coreOrbitOuter)[number]["icon"]
}) {
  return (
    <span
      role="img"
      aria-label={name}
      className="flex size-full items-center justify-center rounded-2xl border border-white/10 bg-[#0c0c0f]/90 shadow-[0_10px_30px_-8px_rgba(0,0,0,0.85)] backdrop-blur"
    >
      <TechIcon name={icon} className="size-5 text-white/85" />
    </span>
  )
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-svh flex-col overflow-hidden pt-24 lg:pt-28"
    >
      <div aria-hidden="true" className="hero-grid absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_52%_at_76%_48%,rgba(255,43,43,0.17),transparent_66%)]"
      />
      <div
        aria-hidden="true"
        className="absolute -left-44 top-1/3 -z-10 size-[420px] rounded-full bg-brand/10 blur-[130px]"
      />
      <Particles
        className="absolute inset-0 -z-10"
        quantity={50}
        staticity={44}
        ease={60}
        size={0.5}
        color="#ff2b2b"
      />

      <div className="container-x relative z-10 flex flex-1 flex-col pb-12 pt-4 sm:pt-6 lg:pb-14">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex items-center justify-between gap-4"
        >
          <span className="inline-flex items-center gap-2.5 rounded-full border border-brand/25 bg-brand/[0.08] px-3.5 py-1.5 backdrop-blur">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping-slow rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
            </span>
            <AnimatedShinyText
              shimmerWidth={150}
              className="font-mono text-[10px] uppercase tracking-[0.22em]"
            >
              Open to opportunities
            </AnimatedShinyText>
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.34em] text-white/45">
            Hey, I&apos;m
          </span>
        </motion.div>

        <h1 className="mt-5 font-display font-extrabold uppercase leading-[0.86] tracking-[-0.035em] sm:mt-6">
          <span className="block overflow-hidden pb-1">
            <motion.span
              className="block whitespace-nowrap text-[clamp(2.4rem,13vw,7.2rem)] text-white lg:text-[clamp(3.5rem,8vw,7.2rem)]"
              initial={{ y: "112%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.95, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              Satyam
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-1">
            <motion.span
              className="block whitespace-nowrap text-[clamp(1.5rem,7.8vw,7.2rem)] text-brand lg:text-[clamp(3.5rem,8vw,7.2rem)]"
              initial={{ y: "112%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.95, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            >
              Chaudhary
            </motion.span>
          </span>
        </h1>

        <div className="mt-6 grid flex-1 items-center gap-8 sm:mt-8 lg:grid-cols-[minmax(0,1fr)_500px] lg:gap-6 xl:grid-cols-[minmax(0,1fr)_540px]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.42, ease: "easeOut" }}
              className="flex flex-wrap items-center gap-x-3 gap-y-1 border-y border-white/10 py-3"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/45">
                Full Stack Developer
              </span>
              <span aria-hidden="true" className="text-brand">
                /
              </span>
              <WordRotate
                words={heroRotating}
                duration={2600}
                className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl"
                motionProps={{
                  initial: { opacity: 0, y: 16 },
                  animate: { opacity: 1, y: 0 },
                  exit: { opacity: 0, y: -16 },
                  transition: { duration: 0.35, ease: "easeOut" },
                }}
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.52, ease: "easeOut" }}
              className="mt-5 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg"
            >
              I build{" "}
              <span className="font-medium text-white">
                scalable web applications, clean REST APIs, and database-driven
                platforms
              </span>{" "}
              — turning ideas into fast, reliable products with JavaScript,
              Node.js, Python, and MongoDB.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.62, ease: "easeOut" }}
              className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <a href="#work" className="btn-primary">
                Explore my work
                <ArrowDownRight className="size-4" />
              </a>
              <a
                href={profile.resume}
                download="Satyam-Chaudhary.pdf"
                className="btn-ghost"
              >
                <Download className="size-4" />
                Download résumé
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.72, ease: "easeOut" }}
              className="mt-7 flex items-center gap-2"
            >
              <span className="mr-2 font-mono text-[10px] uppercase tracking-[0.22em] text-white/30">
                Find me
              </span>
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    href.startsWith("http") ? "noopener noreferrer" : undefined
                  }
                  aria-label={label}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.02] text-white/65 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:text-ink"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto h-[380px] w-[300px] sm:h-[470px] sm:w-[450px] lg:h-[500px] lg:w-[500px] xl:h-[560px] xl:w-[540px]"
            aria-hidden="true"
          >
            <div className="absolute left-1/2 top-1/2 flex h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 scale-[0.67] items-center justify-center sm:scale-[0.84] lg:scale-[0.9] xl:scale-100">
              <div className="absolute left-[12%] top-[22%] size-[320px] rounded-full bg-brand/20 blur-[90px]" />
              <div className="halftone-disc absolute left-1/2 top-1/2 size-[372px] -translate-x-1/2 -translate-y-1/2 rounded-full" />
              <div className="absolute left-1/2 top-1/2 size-[430px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/10" />

              <div className="absolute left-1/2 top-1/2 z-10 flex size-[104px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[30px] border border-white/10 bg-[#0b0b0e] shadow-[0_24px_60px_-12px_rgba(0,0,0,0.9)]">
                <BrandMark className="size-14 rounded-2xl text-3xl" />
              </div>

              <OrbitingCircles radius={186} duration={40} iconSize={48}>
                {coreOrbitOuter.map((skill) => (
                  <OrbitChip
                    key={skill.name}
                    name={skill.name}
                    icon={skill.icon}
                  />
                ))}
              </OrbitingCircles>

              <OrbitingCircles radius={112} duration={26} reverse iconSize={44}>
                {coreOrbitInner.map((skill) => (
                  <OrbitChip
                    key={skill.name}
                    name={skill.name}
                    icon={skill.icon}
                  />
                ))}
              </OrbitingCircles>

              <div className="absolute left-[-10px] top-[58px] z-20 flex animate-float-delayed items-center gap-2.5 rounded-2xl border border-white/10 bg-[#0b0b0e]/90 px-3.5 py-2.5 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.85)] backdrop-blur-xl">
                <span className="flex size-8 items-center justify-center rounded-lg bg-brand/15 text-brand">
                  <Rocket className="size-4" />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/40">
                    Shipped
                  </span>
                  <span className="text-xs font-semibold text-white">
                    5+ projects in production
                  </span>
                </span>
              </div>

              <div className="absolute right-[-8px] top-[40px] z-20 flex animate-float items-center gap-2.5 rounded-2xl border border-white/10 bg-[#0b0b0e]/90 px-3.5 py-2.5 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.85)] backdrop-blur-xl">
                <span className="flex size-8 items-center justify-center rounded-lg bg-brand/15 text-brand">
                  <Award className="size-4" />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/40">
                    Open source
                  </span>
                  <span className="text-xs font-semibold text-white">
                    GSSoC &apos;25 Contributor
                  </span>
                </span>
              </div>

              <div className="absolute bottom-0 left-0 z-30 w-[360px] -rotate-[2.5deg]">
                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0d]/95 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.95)] backdrop-blur-xl">
                  <BorderBeam
                    size={90}
                    duration={7}
                    colorFrom="#ff2b2b"
                    colorTo="#ff8a5c"
                  />
                  <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
                    <span className="size-2.5 rounded-full bg-brand" />
                    <span className="size-2.5 rounded-full bg-white/20" />
                    <span className="size-2.5 rounded-full bg-white/20" />
                    <span className="mx-auto font-mono text-[9px] uppercase tracking-[0.2em] text-white/35">
                      satyam@dev — zsh
                    </span>
                  </div>
                  <div className="px-4 py-3.5 font-mono text-[11px] leading-[1.75]">
                    {heroCode.map((line, lineIndex) => (
                      <div key={lineIndex} className="flex whitespace-pre">
                        {line.content.map((segment, segmentIndex) => (
                          <span
                            key={segmentIndex}
                            className={cn(toneClass[segment.tone])}
                          >
                            {segment.text}
                          </span>
                        ))}
                        {lineIndex === heroCode.length - 1 && (
                          <span className="ml-1.5 inline-block h-[13px] w-[7px] animate-blink self-center bg-brand" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="relative z-10 -mx-2 mb-8 -rotate-[1.2deg] sm:mb-10">
        <div className="border-y border-black/25 bg-brand py-3 shadow-[0_20px_50px_-20px_rgba(255,43,43,0.6)] sm:py-3.5">
          <Marquee
            repeat={4}
            pauseOnHover
            className="[--duration:26s] [--gap:1.75rem] p-0 text-ink"
          >
            {marqueeHero.map((item) => (
              <div
                key={item}
                className="flex shrink-0 items-center gap-7 font-display text-lg font-extrabold uppercase leading-none tracking-tight sm:text-2xl"
              >
                <span>{item}</span>
                <Star className="size-4 shrink-0 fill-ink" />
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  )
}
