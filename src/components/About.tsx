import { useRef } from "react"
import { Asterisk } from "lucide-react"
import { useInView } from "motion/react"

import { SectionLabel } from "@/components/SectionLabel"
import { MagicCard } from "@/components/ui/magic/magic-card"
import { NumberTicker } from "@/components/ui/magic/number-ticker"
import { TextEffect } from "@/components/ui/motion/text-effect"
import { stats } from "@/data/portfolio"

const principles = [
  {
    number: "01",
    title: "Full-stack fluency",
    text: "Frontend, APIs, and databases designed together — React and responsive UI on one side, Node.js, Django, and SQL on the other.",
  },
  {
    number: "02",
    title: "Performance by default",
    text: "Indexed MongoDB queries, rate-limited endpoints, and data models that stay fast as records and concurrent users grow.",
  },
  {
    number: "03",
    title: "Ship, then sharpen",
    text: "CI/CD pipelines, error monitoring, and a bias for measurable outcomes — like 35% higher engagement and 40% faster lookups.",
  },
]

function RotatingBadge() {
  return (
    <div
      aria-hidden="true"
      className="relative flex size-28 shrink-0 items-center justify-center sm:size-32"
    >
      <div className="absolute inset-[9px] rounded-full border border-white/10" />
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full animate-spin-slow">
        <defs>
          <path
            id="about-badge-circle"
            d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
          />
        </defs>
        <text
          fill="rgba(255,255,255,0.52)"
          fontSize="6.8"
          fontFamily="var(--font-mono)"
          letterSpacing="1.3"
          className="uppercase"
        >
          <textPath href="#about-badge-circle">
            Full Stack Developer • Satyam Chaudhary •&nbsp;
          </textPath>
        </text>
      </svg>
      <Asterisk className="size-8 text-brand" strokeWidth={2.75} />
    </div>
  )
}

export function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const inView = useInView(sectionRef, { once: true, margin: "0px 0px -8% 0px" })

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative scroll-mt-24 py-24 sm:py-28 lg:py-36"
    >
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionLabel index="001" label="About" />
              <h2 className="mt-5 font-display text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-5xl xl:text-6xl">
                <TextEffect
                  as="span"
                  per="word"
                  preset="fade-in-blur"
                  trigger={inView}
                  speedReveal={1.1}
                  className="block text-white"
                >
                  Clean code.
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
                  Real impact.
                </TextEffect>
              </h2>
              <div className="mt-10 flex items-center gap-5">
                <RotatingBadge />
                <p className="max-w-[220px] font-mono text-[11px] leading-relaxed text-white/45">
                  Currently pursuing B.Tech in CSE while shipping
                  production-grade software to real users.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pt-2">
            <div className="space-y-5 text-lg leading-relaxed text-white/60 sm:text-xl">
              <p>
                I&apos;m a{" "}
                <span className="font-medium text-white">Full Stack Developer</span>{" "}
                who builds scalable web applications, clean REST APIs, and
                database-driven platforms. I work end to end — from responsive
                frontends in React, HTML, and CSS to backend services in
                Node.js, Django, and SQL.
              </p>
              <p>
                I care about{" "}
                <span className="font-medium text-white">
                  production-grade, clean, maintainable code
                </span>
                : indexed queries that answer in under 200ms, APIs that hold up
                under concurrent load, and interfaces that feel effortless on
                any screen.
              </p>
            </div>

            <div className="mt-10">
              {principles.map((principle) => (
                <div
                  key={principle.number}
                  className="group grid grid-cols-[auto_1fr] gap-5 border-t border-white/10 py-6 transition-colors duration-300 hover:border-brand/50 sm:gap-7"
                >
                  <span className="pt-1 font-mono text-xs text-brand">
                    {principle.number}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                      {principle.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/55 sm:text-[15px]">
                      {principle.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-4 sm:mt-20 lg:grid-cols-4">
          {stats.map((stat) => (
            <MagicCard
              key={stat.label}
              gradientFrom="#ff2b2b"
              gradientTo="#7a1010"
              gradientColor="#5c1212"
              gradientOpacity={0.42}
              gradientSize={260}
              className="h-full rounded-3xl"
            >
              <div className="flex h-full flex-col p-6 sm:p-7">
                <div className="flex items-baseline gap-0.5 font-display font-extrabold leading-none">
                  <NumberTicker
                    value={stat.value}
                    className="font-display text-4xl font-extrabold text-white sm:text-5xl"
                  />
                  <span className="text-2xl font-extrabold text-brand sm:text-3xl">
                    {stat.suffix}
                  </span>
                </div>
                <p className="mt-4 text-sm font-semibold leading-snug text-white/90">
                  {stat.label}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-white/45">
                  {stat.detail}
                </p>
              </div>
            </MagicCard>
          ))}
        </div>
      </div>
    </section>
  )
}
