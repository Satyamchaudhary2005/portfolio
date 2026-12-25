import { Asterisk } from "lucide-react"

import { Marquee } from "@/components/ui/magic/marquee"
import { marqueeManifesto } from "@/data/portfolio"
import { cn } from "@/lib/utils"

export function ManifestoMarquee({ reverse = false }: { reverse?: boolean }) {
  const phrases = reverse
    ? [...marqueeManifesto].reverse()
    : marqueeManifesto

  return (
    <section
      aria-label="Working principles"
      className="relative overflow-hidden border-y border-white/10 bg-[#08080a] py-5 sm:py-6"
    >
      <Marquee
        reverse={reverse}
        repeat={3}
        pauseOnHover
        className="[--duration:34s] [--gap:2.75rem] p-0"
      >
        {phrases.map((phrase, index) => (
          <div
            key={phrase}
            className="flex shrink-0 items-center gap-11 font-display text-3xl font-extrabold uppercase leading-none tracking-[-0.02em] sm:text-5xl"
          >
            <span
              className={cn(
                (index + (reverse ? 1 : 0)) % 2 === 0
                  ? "text-white"
                  : "text-outline-strong"
              )}
            >
              {phrase}
            </span>
            <Asterisk
              aria-hidden="true"
              className="size-7 shrink-0 text-brand sm:size-9"
            />
          </div>
        ))}
      </Marquee>
    </section>
  )
}
