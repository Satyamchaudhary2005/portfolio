import { ArrowUp, Github, Linkedin, Mail } from "lucide-react"

import { BrandMark } from "@/components/BrandMark"
import { navItems, profile } from "@/data/portfolio"

const socials = [
  { label: "GitHub", href: profile.github, Icon: Github },
  { label: "LinkedIn", href: profile.linkedin, Icon: Linkedin },
  { label: "Email", href: `mailto:${profile.email}`, Icon: Mail },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink">
      <div className="container-x relative z-10 pt-14 sm:pt-16">
        <div className="grid gap-10 md:grid-cols-[1.3fr_0.8fr_0.9fr]">
          <div>
            <a href="#home" className="flex items-center gap-3" aria-label="Satyam Chaudhary — back to top">
              <BrandMark />
              <span className="font-display text-lg font-bold tracking-tight">
                Satyam Chaudhary
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/50">
              Full Stack Developer building scalable web applications, clean
              REST APIs, and database-driven products that ship.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-white/10 text-white/65 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:text-ink"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/35">
              Sections
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="group inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white"
                  >
                    <span className="font-mono text-[9px] text-brand/70">
                      {item.index}
                    </span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/35">
              Elsewhere
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm text-white/60">
              <li>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="break-all transition-colors hover:text-white"
                >
                  {profile.email}
                </a>
              </li>
              <li>
                <a
                  href={profile.resume}
                  download="Satyam-Chaudhary.pdf"
                  className="transition-colors hover:text-white"
                >
                  Résumé (PDF)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 py-6 sm:flex-row sm:items-center">
          <p className="text-xs text-white/40">
            © 2026 Satyam Chaudhary. All rights reserved.
          </p>
          <p className="max-w-md text-xs leading-relaxed text-white/35">
            Built with React, Tailwind CSS &amp; motion elements from the
            21st.dev community.
          </p>
          <a
            href="#home"
            aria-label="Back to top"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-white/65 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:text-ink"
          >
            <ArrowUp className="size-4" />
          </a>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none relative z-0 select-none overflow-hidden"
      >
        <p className="translate-y-[18%] text-center font-display text-[19vw] font-extrabold uppercase leading-[0.75] tracking-[-0.05em] text-white/[0.045]">
          Satyam
        </p>
      </div>
    </footer>
  )
}
