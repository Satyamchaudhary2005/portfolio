import { useEffect, useState } from "react"
import { ArrowUpRight, Github, Linkedin, Mail, Menu, X } from "lucide-react"

import { BrandMark } from "@/components/BrandMark"
import { navItems, profile } from "@/data/portfolio"
import { useActiveSection } from "@/hooks/useActiveSection"
import { cn } from "@/lib/utils"

const SECTION_IDS = ["home", ...navItems.map((item) => item.id)]

const socials = [
  { label: "GitHub", href: profile.github, Icon: Github },
  { label: "LinkedIn", href: profile.linkedin, Icon: Linkedin },
  { label: "Email", href: `mailto:${profile.email}`, Icon: Mail },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(SECTION_IDS)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [open])

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[80] transition-all duration-300",
          scrolled || open
            ? "border-b border-white/10 bg-ink/80 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="container-x flex h-[72px] items-center justify-between gap-4">
          <a
            href="#home"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3"
            aria-label="Satyam Chaudhary — back to top"
          >
            <BrandMark />
            <span className="flex flex-col leading-none">
              <span className="font-display text-[15px] font-bold tracking-tight text-white">
                Satyam Chaudhary
              </span>
              <span className="mt-1 hidden font-mono text-[9px] uppercase tracking-[0.24em] text-white/35 sm:block">
                Full Stack Developer
              </span>
            </span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1 backdrop-blur lg:flex"
          >
            {navItems.map((item) => {
              const isActive = active === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "rounded-full px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors duration-300",
                    isActive
                      ? "bg-brand text-ink"
                      : "text-white/55 hover:text-white"
                  )}
                >
                  <span
                    className={cn(
                      "mr-1.5 text-[9px] tabular-nums",
                      isActive ? "text-ink/60" : "text-white/30"
                    )}
                  >
                    {item.index}
                  </span>
                  {item.label}
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden items-center gap-1.5 rounded-full bg-white px-4 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors duration-300 hover:bg-brand lg:inline-flex"
            >
              Let&apos;s talk
              <ArrowUpRight className="size-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white transition-colors hover:border-brand/60 hover:text-brand lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-[75] flex flex-col overflow-y-auto bg-ink/95 px-5 pb-10 pt-[104px] backdrop-blur-2xl lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {navItems.map((item) => {
              const isActive = active === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="group flex items-end justify-between border-b border-white/10 py-5"
                >
                  <span className="flex flex-col gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand">
                      [{item.index}]
                    </span>
                    <span
                      className={cn(
                        "font-display text-4xl font-extrabold uppercase leading-none tracking-tight transition-colors sm:text-5xl",
                        isActive ? "text-brand" : "text-white"
                      )}
                    >
                      {item.label}
                    </span>
                  </span>
                  <ArrowUpRight
                    className={cn(
                      "mb-1 size-6 transition-colors",
                      isActive ? "text-brand" : "text-white/30"
                    )}
                  />
                </a>
              )
            })}
          </nav>

          <div className="mt-8 flex flex-col gap-4">
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="btn-primary w-full"
            >
              Let&apos;s build something
              <ArrowUpRight className="size-4" />
            </a>
            <div className="flex items-center gap-2">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  className="inline-flex size-11 items-center justify-center rounded-full border border-white/10 text-white/70 transition-colors hover:border-brand hover:bg-brand hover:text-ink"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
            <a
              href={`mailto:${profile.email}`}
              className="break-all font-mono text-[10px] uppercase tracking-[0.16em] text-white/45"
            >
              {profile.email}
            </a>
          </div>
        </div>
      )}
    </>
  )
}
