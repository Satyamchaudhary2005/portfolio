import type { ReactNode } from "react"
import {
  BarChart3,
  CalendarDays,
  LayoutDashboard,
  Search,
  Settings,
  Trophy,
  Users,
} from "lucide-react"

import { cn } from "@/lib/utils"

const sidebarIcons = [
  LayoutDashboard,
  Trophy,
  Users,
  CalendarDays,
  BarChart3,
  Settings,
]

const kpis = [
  { label: "Registrations", value: "200+", delta: "+14 today" },
  { label: "Teams", value: "32", delta: "4 live" },
  { label: "Matches today", value: "06", delta: "On schedule" },
  { label: "Check-ins", value: "94%", delta: "Auto-verified" },
]

function MatchBox({
  teamA,
  scoreA,
  teamB,
  scoreB,
  live = false,
}: {
  teamA: string
  scoreA: number
  teamB: string
  scoreB: number
  live?: boolean
}) {
  const aWon = scoreA > scoreB
  return (
    <div
      className={cn(
        "relative rounded-lg border px-2.5 py-1.5",
        live
          ? "border-brand/60 bg-brand/[0.08]"
          : "border-white/10 bg-[#101013]"
      )}
    >
      {live && (
        <span className="absolute -top-1.5 right-1.5 rounded-full bg-brand px-1.5 py-px font-mono text-[6px] font-bold tracking-wider text-white">
          LIVE
        </span>
      )}
      <div className="flex flex-col gap-1 text-[9px] leading-none">
        <div className="flex items-center justify-between gap-2">
          <span
            className={cn(
              "flex items-center gap-1.5",
              aWon ? "font-semibold text-white" : "text-white/45"
            )}
          >
            <span
              className={cn(
                "size-1.5 rounded-full",
                aWon ? "bg-brand" : "bg-white/20"
              )}
            />
            {teamA}
          </span>
          <span
            className={cn(
              "font-mono font-bold",
              aWon ? "text-brand" : "text-white/40"
            )}
          >
            {scoreA}
          </span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span
            className={cn(
              "flex items-center gap-1.5",
              !aWon ? "font-semibold text-white" : "text-white/45"
            )}
          >
            <span
              className={cn(
                "size-1.5 rounded-full",
                !aWon ? "bg-brand" : "bg-white/20"
              )}
            />
            {teamB}
          </span>
          <span
            className={cn(
              "font-mono font-bold",
              !aWon ? "text-brand" : "text-white/40"
            )}
          >
            {scoreB}
          </span>
        </div>
      </div>
    </div>
  )
}

function BracketColumn({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <div className="flex min-h-0 flex-col">
      <span className="font-mono text-[7px] uppercase tracking-[0.18em] text-white/30">
        {title}
      </span>
      <div className="mt-1.5 flex min-h-0 flex-1 flex-col justify-around gap-2">
        {children}
      </div>
    </div>
  )
}

export function TournaxPreview() {
  return (
    <div className="flex h-[500px] w-[800px] select-none overflow-hidden bg-[#09090b] font-sans text-white">
      <aside className="flex w-[54px] flex-col items-center gap-1.5 border-r border-white/10 bg-[#0c0c0f] py-3.5">
        <span className="mb-2 flex size-8 items-center justify-center rounded-[10px] bg-brand font-display text-[12px] font-extrabold text-white">
          TX
        </span>
        {sidebarIcons.map((Icon, index) => (
          <span
            key={index}
            className={cn(
              "flex size-8 items-center justify-center rounded-lg",
              index === 0 ? "bg-brand/15 text-brand" : "text-white/35"
            )}
          >
            <Icon className="size-[15px]" />
          </span>
        ))}
        <span className="mt-auto flex size-7 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[8px] font-bold text-white/70">
          SC
        </span>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-[46px] shrink-0 items-center justify-between border-b border-white/10 px-4">
          <div className="flex items-center gap-2 text-[10px]">
            <span className="size-1.5 rounded-full bg-brand" />
            <span className="font-mono font-semibold tracking-tight text-white/85">
              TournaX.fun
            </span>
            <span className="text-white/25">/</span>
            <span className="text-white/40">Organizer console</span>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-[190px] items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 text-[9px] text-white/30">
              <Search className="size-3" />
              Search tournaments...
            </div>
            <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 font-mono text-[8px] font-semibold text-emerald-300">
              Prod · CI/CD
            </span>
          </div>
        </header>

        <div className="flex min-h-0 flex-1 flex-col gap-3 p-4">
          <div className="flex items-end justify-between">
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-display text-[20px] font-bold leading-none tracking-tight">
                  Valorant Champions Cup
                </h4>
                <span className="flex items-center gap-1 rounded-full bg-brand px-2 py-0.5 font-mono text-[7px] font-bold tracking-wider text-white">
                  <span className="size-1 animate-pulse rounded-full bg-white" />
                  LIVE
                </span>
              </div>
              <p className="mt-1.5 text-[9px] text-white/40">
                32 teams · Double elimination · ₹1,20,000 prize pool
              </p>
            </div>
            <span className="rounded-lg bg-brand px-3 py-2 text-[9px] font-bold text-white shadow-[0_8px_20px_-8px_rgba(255,43,43,0.8)]">
              Generate fixtures
            </span>
          </div>

          <div className="grid grid-cols-4 gap-2.5">
            {kpis.map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-xl border border-white/10 bg-white/[0.025] px-3 py-2.5"
              >
                <p className="font-mono text-[7px] uppercase tracking-[0.16em] text-white/35">
                  {kpi.label}
                </p>
                <div className="mt-1.5 flex items-baseline justify-between">
                  <span className="font-display text-[17px] font-bold leading-none">
                    {kpi.value}
                  </span>
                  <span className="text-[8px] font-medium text-emerald-400">
                    {kpi.delta}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex min-h-0 flex-1 flex-col rounded-xl border border-white/10 bg-white/[0.02] p-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold text-white/85">
                Playoff bracket
              </span>
              <div className="flex items-center gap-1 text-[8px] text-white/35">
                <span className="rounded-md bg-white/[0.07] px-2 py-0.5 text-white/80">
                  Quarterfinals
                </span>
                <span className="px-2 py-0.5">Semifinals</span>
                <span className="px-2 py-0.5">Final</span>
              </div>
            </div>

            <div className="mt-2 grid min-h-0 flex-1 grid-cols-3 gap-3">
              <BracketColumn title="Quarterfinals">
                <MatchBox teamA="NOVA" scoreA={13} teamB="APEX" scoreB={9} />
                <MatchBox teamA="ROGUE" scoreA={7} teamB="ZENITH" scoreB={13} />
                <MatchBox teamA="ECHO" scoreA={13} teamB="ONYX" scoreB={11} />
                <MatchBox teamA="VYPER" scoreA={13} teamB="PULSE" scoreB={5} />
              </BracketColumn>
              <BracketColumn title="Semifinals">
                <MatchBox teamA="NOVA" scoreA={13} teamB="ZENITH" scoreB={11} />
                <MatchBox teamA="ECHO" scoreA={10} teamB="VYPER" scoreB={13} />
              </BracketColumn>
              <BracketColumn title="Final">
                <MatchBox
                  teamA="NOVA"
                  scoreA={9}
                  teamB="VYPER"
                  scoreB={7}
                  live
                />
                <div className="flex flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-white/15 bg-white/[0.015] px-3 py-2.5 text-center">
                  <Trophy className="size-4 text-brand" />
                  <span className="text-[9px] font-semibold text-white/75">
                    Champion crowned today
                  </span>
                  <span className="font-mono text-[7px] uppercase tracking-[0.16em] text-white/35">
                    Grand final · 20:00 IST
                  </span>
                </div>
              </BracketColumn>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
