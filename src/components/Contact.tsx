import { useEffect, useRef, useState, type FormEvent } from "react"
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from "lucide-react"
import { useInView } from "motion/react"

import { SectionLabel } from "@/components/SectionLabel"
import { InteractiveGridPattern } from "@/components/ui/magic/interactive-grid-pattern"
import { TextEffect } from "@/components/ui/motion/text-effect"
import { profile } from "@/data/portfolio"

const contactLinks = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    Icon: Mail,
  },
  {
    label: "Phone",
    value: profile.phone,
    href: profile.phoneHref,
    Icon: Phone,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/satyam-chaudhary-b3218237a",
    href: profile.linkedin,
    Icon: Linkedin,
    external: true,
  },
  {
    label: "GitHub",
    value: "github.com/Satyamchaudhary2005",
    href: profile.github,
    Icon: Github,
    external: true,
  },
]

const fieldClass =
  "mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/25 transition-colors duration-300 focus:border-brand/70 focus:bg-white/[0.05]"

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const inView = useInView(sectionRef, { once: true, margin: "0px 0px -8% 0px" })

  const [copied, setCopied] = useState(false)
  const timer = useRef<number | null>(null)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [status, setStatus] = useState("")

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current)
    },
    []
  )

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      if (timer.current !== null) window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const subject = encodeURIComponent(
      `Portfolio inquiry from ${name.trim() || "someone"}`
    )
    const body = encodeURIComponent(
      `${message}\n\n— ${name.trim()}\n${email.trim()}`
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setStatus(
      "Opening your email app with the message ready — if nothing happens, email me directly."
    )
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative scroll-mt-24 py-24 sm:py-28 lg:py-32"
    >
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-surface sm:rounded-[2.5rem]">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_85%_0%,rgba(255,43,43,0.2),transparent_65%)]"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-32 -left-24 size-[380px] rounded-full bg-brand/15 blur-[120px]"
          />
          <InteractiveGridPattern
            aria-hidden="true"
            width={44}
            height={44}
            squares={[42, 26]}
            preserveAspectRatio="none"
            className="border-0 opacity-70 [mask-image:radial-gradient(ellipse_75%_75%_at_50%_45%,#000,transparent_85%)]"
            squaresClassName="stroke-white/[0.06] hover:fill-brand/25"
          />

          <div className="relative z-10 p-5 sm:p-10 lg:p-14 xl:p-16">
            <SectionLabel index="005" label="Contact" />

            <h2 className="mt-6 font-display font-extrabold uppercase leading-[0.88] tracking-[-0.03em]">
              <TextEffect
                as="span"
                per="word"
                preset="fade-in-blur"
                trigger={inView}
                speedReveal={1.2}
                className="block text-[clamp(2.25rem,10vw,2.75rem)] text-white sm:text-[clamp(2.35rem,7.2vw,6.5rem)]"
              >
                Let&apos;s build
              </TextEffect>
              <TextEffect
                as="span"
                per="word"
                preset="fade-in-blur"
                trigger={inView}
                delay={0.2}
                speedReveal={1.2}
                className="block text-[clamp(1.35rem,6.9vw,2.5rem)] text-brand sm:text-[clamp(2.35rem,7.2vw,6.5rem)]"
              >
                something real.
              </TextEffect>
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-relaxed text-white/60 sm:text-base">
              Have a role, a product idea, or a problem worth solving? I&apos;m
              open to full-stack opportunities and freelance builds — tell me
              what you&apos;re working on.
            </p>

            <div className="mt-10 grid items-start gap-8 lg:mt-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
              <div>
                <div className="flex flex-col gap-2.5">
                  {contactLinks.map(({ label, value, href, Icon, external }) => (
                    <a
                      key={label}
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-ink/55 px-4 py-3.5 backdrop-blur transition-all duration-300 hover:border-brand/50 hover:bg-brand/[0.06]"
                    >
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-brand transition-colors duration-300 group-hover:border-brand/40 group-hover:bg-brand group-hover:text-ink">
                        <Icon className="size-[18px]" />
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/35">
                          {label}
                        </span>
                        <span className="mt-0.5 break-all text-sm font-medium leading-snug text-white/90">
                          {value}
                        </span>
                      </span>
                      <ArrowUpRight className="size-4 shrink-0 text-white/25 transition-colors duration-300 group-hover:text-brand" />
                    </a>
                  ))}
                </div>

                <div className="mt-3.5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="btn-ghost flex-1 sm:flex-none"
                  >
                    {copied ? (
                      <Check className="size-4 text-emerald-400" />
                    ) : (
                      <Copy className="size-4" />
                    )}
                    {copied ? "Copied" : "Copy email"}
                  </button>
                  <a
                    href={profile.resume}
                    download="Satyam-Chaudhary.pdf"
                    className="btn-ghost flex-1 sm:flex-none"
                  >
                    <Download className="size-4" />
                    Résumé
                  </a>
                  <span role="status" aria-live="polite" className="sr-only">
                    {copied ? "Email address copied to clipboard" : ""}
                  </span>
                </div>
              </div>

              <form
                onSubmit={handleSubmit}
                className="rounded-3xl border border-white/10 bg-ink/65 p-6 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:p-8"
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display text-xl font-bold tracking-tight">
                    Send a message
                  </h3>
                  <span className="flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-emerald-400/85">
                    <span className="size-1.5 rounded-full bg-emerald-400" />
                    Available
                  </span>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your name"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@company.com"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      className={fieldClass}
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-message"
                    className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell me about the role, product, or problem..."
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    className={`${fieldClass} resize-none`}
                  />
                </div>

                <button type="submit" className="btn-primary mt-5 w-full">
                  Send message
                  <Send className="size-4" />
                </button>

                <p
                  role="status"
                  aria-live="polite"
                  className={
                    status
                      ? "mt-3 text-center font-mono text-[10px] leading-relaxed tracking-wide text-brand-soft"
                      : "mt-3 text-center text-[11px] leading-relaxed text-white/35"
                  }
                >
                  {status ||
                    "No data is stored — this opens your mail app with the message pre-filled."}
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
