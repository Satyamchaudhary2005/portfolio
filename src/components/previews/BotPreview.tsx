import {
  Hash,
  Play,
  ShieldCheck,
  SkipForward,
  Terminal,
  Volume2,
} from "lucide-react"

import { cn } from "@/lib/utils"

const channels = [
  { label: "general", active: false },
  { label: "music", active: false },
  { label: "tickets", active: true, unread: "3" },
  { label: "moderation", active: false },
]

const botChannels = ["commands", "auto-mod"]

function BotAvatar() {
  return (
    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand font-display text-[9px] font-extrabold text-white">
      AR
    </span>
  )
}

function BotName({ time }: { time: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-[10px] font-bold text-white">All Rounder</span>
      <span className="rounded bg-brand px-1 py-px font-mono text-[6px] font-bold leading-none text-white">
        BOT
      </span>
      <span className="text-[8px] text-white/30">{time}</span>
    </div>
  )
}

export function BotPreview() {
  return (
    <div className="flex h-[500px] w-[800px] select-none overflow-hidden bg-[#111214] font-sans text-[#e8e8ea]">
      <aside className="flex w-[46px] shrink-0 flex-col items-center gap-2 bg-[#0a0a0c] py-3">
        <span className="flex size-8 items-center justify-center rounded-2xl bg-brand font-display text-[10px] font-extrabold text-white shadow-[0_8px_18px_-8px_rgba(255,43,43,0.9)]">
          AR
        </span>
        <span className="h-px w-6 bg-white/10" />
        {["G", "D", "M"].map((letter, index) => (
          <span
            key={letter}
            className={cn(
              "flex size-8 items-center justify-center rounded-2xl text-[9px] font-bold",
              index === 0
                ? "border border-brand/30 bg-brand/15 text-brand"
                : "bg-white/[0.06] text-white/55"
            )}
          >
            {letter}
          </span>
        ))}
      </aside>

      <aside className="flex w-[148px] shrink-0 flex-col bg-[#15161a] px-2 py-2.5">
        <div className="flex items-center justify-between px-1.5">
          <span className="font-display text-[9px] font-bold tracking-wide text-white/90">
            ALL ROUNDER
          </span>
        </div>
        <span className="mt-1 flex items-center gap-1 px-1.5 font-mono text-[6.5px] uppercase tracking-[0.14em] text-emerald-400/85">
          <span className="size-1 rounded-full bg-emerald-400" />
          Bot online · 100+ guilds
        </span>

        <span className="mt-3.5 px-1.5 font-mono text-[6.5px] uppercase tracking-[0.18em] text-white/25">
          Community
        </span>
        <div className="mt-1 flex flex-col gap-0.5">
          {channels.map((channel) => (
            <span
              key={channel.label}
              className={cn(
                "flex items-center gap-1.5 rounded-md px-1.5 py-1 text-[9.5px]",
                channel.active
                  ? "bg-white/[0.08] font-semibold text-white"
                  : "text-white/50"
              )}
            >
              <Hash className="size-3 text-white/30" />
              {channel.label}
              {channel.unread && (
                <span className="ml-auto rounded-full bg-brand px-1.5 py-px font-mono text-[6.5px] font-bold text-white">
                  {channel.unread}
                </span>
              )}
            </span>
          ))}
        </div>

        <span className="mt-3.5 px-1.5 font-mono text-[6.5px] uppercase tracking-[0.18em] text-white/25">
          Bot
        </span>
        <div className="mt-1 flex flex-col gap-0.5">
          {botChannels.map((channel) => (
            <span
              key={channel}
              className="flex items-center gap-1.5 rounded-md px-1.5 py-1 text-[9.5px] text-white/50"
            >
              <Terminal className="size-3 text-white/30" />
              {channel}
            </span>
          ))}
        </div>

        <div className="mt-auto rounded-lg border border-white/10 bg-white/[0.035] p-2">
          <p className="font-mono text-[6.5px] uppercase tracking-[0.16em] text-white/35">
            Uptime
          </p>
          <p className="mt-0.5 font-display text-[13px] font-bold leading-none text-white">
            99.9%
          </p>
          <p className="mt-1 text-[7px] text-white/40">
            rate-limit-aware queue
          </p>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-[38px] shrink-0 items-center gap-1.5 border-b border-black/50 px-4">
          <Hash className="size-3.5 text-white/35" />
          <span className="text-[10px] font-semibold text-white">tickets</span>
          <span className="text-white/20">/</span>
          <span className="text-[9px] text-white/45">
            Ticket #042 · Verified support
          </span>
          <div className="ml-auto flex items-center gap-1.5">
            <span className="rounded-full border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[7px] text-white/50">
              15+ commands
            </span>
            <span className="rounded-full border border-brand/25 bg-brand/10 px-2 py-0.5 font-mono text-[7px] text-brand-soft">
              Event-driven
            </span>
          </div>
        </header>

        <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden px-4 py-3.5">
          <div className="flex gap-2.5">
            <BotAvatar />
            <div className="min-w-0">
              <BotName time="Today at 9:41 PM" />
              <div className="mt-1.5 w-[336px] rounded-lg border-l-2 border-brand bg-white/[0.035] p-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-white">
                    Support ticket #042
                  </span>
                  <span className="rounded-full bg-emerald-400/10 px-1.5 py-0.5 font-mono text-[6.5px] font-semibold text-emerald-300">
                    OPEN
                  </span>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 text-[8px]">
                  <div className="flex gap-1.5">
                    <span className="text-white/35">Opened by</span>
                    <span className="font-medium text-white/80">Rahul S.</span>
                  </div>
                  <div className="flex gap-1.5">
                    <span className="text-white/35">Category</span>
                    <span className="font-medium text-white/80">Billing</span>
                  </div>
                  <div className="flex gap-1.5">
                    <span className="text-white/35">Priority</span>
                    <span className="font-medium text-[#ff9a8f]">High</span>
                  </div>
                  <div className="flex gap-1.5">
                    <span className="text-white/35">Assigned</span>
                    <span className="font-medium text-white/80">Moderator</span>
                  </div>
                </div>
                <div className="mt-2.5 flex items-center gap-1.5">
                  <span className="rounded bg-brand px-2 py-1 text-[8px] font-bold text-white">
                    Claim ticket
                  </span>
                  <span className="rounded bg-white/[0.06] px-2 py-1 text-[8px] font-medium text-white/70">
                    View transcript
                  </span>
                  <span className="ml-auto font-mono text-[6.5px] text-white/25">
                    Saved in MongoDB
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-2.5">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white/15 text-[9px] font-bold text-white/80">
              R
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-bold text-white/90">
                  Rahul S.
                </span>
                <span className="text-[8px] text-white/30">
                  Today at 9:42 PM
                </span>
              </div>
              <p className="mt-1 text-[9.5px] text-white/70">
                My payment went through but the role didn&apos;t update yet.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-brand/20 bg-brand/[0.06] px-2.5 py-1.5 text-[8.5px] text-white/65">
            <ShieldCheck className="size-3.5 shrink-0 text-brand" />
            Auto-mod deleted a spam link in #general and logged it to the audit
            channel.
          </div>

          <div className="flex gap-2.5">
            <BotAvatar />
            <div className="min-w-0">
              <BotName time="Today at 9:42 PM" />
              <div className="mt-1.5 flex w-[336px] items-center gap-2.5 rounded-lg border-l-2 border-brand bg-white/[0.035] p-2.5">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-brand to-[#4a0a0a] text-white">
                  <Play className="size-3.5 fill-current" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between text-[8.5px]">
                    <span className="font-semibold text-white">
                      Lo-fi beats to ship to
                    </span>
                    <span className="font-mono text-[7px] text-white/35">
                      1:42 / 4:05
                    </span>
                  </div>
                  <div className="mt-1.5 h-[3px] overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-[42%] rounded-full bg-brand" />
                  </div>
                </div>
                <SkipForward className="size-3.5 shrink-0 text-white/55" />
                <Volume2 className="size-3.5 shrink-0 text-white/55" />
              </div>
            </div>
          </div>
        </div>

        <div className="mx-4 mb-3.5 flex h-[34px] shrink-0 items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-3">
          <span className="flex items-center gap-2 font-mono text-[8.5px] text-white/35">
            <Terminal className="size-3" />
            /ticket open · /play · /mod log
          </span>
          <span className="rounded bg-brand px-2 py-1 text-[7.5px] font-bold text-white">
            Send
          </span>
        </div>
      </div>
    </div>
  )
}
