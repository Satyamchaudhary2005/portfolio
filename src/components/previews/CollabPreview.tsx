import {
  ArrowBigUp,
  Award,
  FileText,
  Flame,
  Home,
  MessageSquare,
  Search,
  Trophy,
} from "lucide-react"

import { cn } from "@/lib/utils"

const navItems = [
  { label: "Home", Icon: Home },
  { label: "Questions", Icon: MessageSquare, active: true },
  { label: "Notes", Icon: FileText },
  { label: "Leaderboard", Icon: Trophy },
  { label: "Badges", Icon: Award },
]

const doubts = [
  {
    tags: ["DSA", "MongoDB"],
    time: "12 min ago",
    title: "How do indexed queries keep 10k records under 200ms?",
    snippet:
      "I added a compound index on breed + age and the lookup time dropped from 480ms to…",
    votes: 42,
    answers: 8,
    author: "A",
  },
  {
    tags: ["React", "JavaScript"],
    time: "28 min ago",
    title: "Why does my JWT refresh loop on page reload?",
    snippet:
      "The interceptor retries before the refresh token request resolves, so every reload…",
    votes: 27,
    answers: 5,
    author: "R",
  },
  {
    tags: ["Backend", "REST"],
    time: "1 hr ago",
    title: "Best way to rate-limit a Node.js API at peak traffic?",
    snippet:
      "We expect 500+ concurrent donors during the campaign finale. Is a token bucket…",
    votes: 35,
    answers: 11,
    author: "S",
  },
]

const leaders = [
  { rank: "1", name: "Ananya", points: "1,240" },
  { rank: "2", name: "Rahul", points: "1,120" },
  { rank: "3", name: "You", points: "980", you: true },
]

export function CollabPreview() {
  return (
    <div className="flex h-[500px] w-[800px] select-none flex-col overflow-hidden bg-[#f5f1e8] font-sans text-[#171512]">
      <header className="flex h-[50px] shrink-0 items-center gap-3 border-b border-black/10 bg-white/60 px-5">
        <span className="flex size-7 items-center justify-center rounded-lg bg-[#e5262b] font-display text-[9px] font-extrabold text-white">
          CL
        </span>
        <span className="font-display text-[16px] font-extrabold tracking-tight">
          Collab Learn
        </span>
        <div className="ml-3 flex h-8 w-[300px] items-center gap-2 rounded-full border border-black/10 bg-white px-3 text-[9px] text-black/40">
          <Search className="size-3.5" />
          Search 5,000+ doubts, notes, peers...
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span className="flex items-center gap-1 rounded-full bg-[#e5262b]/10 px-2.5 py-1.5 text-[8.5px] font-bold text-[#c21f24]">
            <Flame className="size-3" />
            1,240 pts
          </span>
          <span className="flex size-7 items-center justify-center rounded-full bg-[#171512] text-[8px] font-bold text-white">
            SC
          </span>
        </div>
      </header>

      <div className="grid min-h-0 flex-1 grid-cols-[124px_1fr_172px] gap-4 p-4">
        <aside className="flex min-h-0 flex-col">
          <span className="px-2 font-mono text-[7px] uppercase tracking-[0.18em] text-black/35">
            Community
          </span>
          <nav className="mt-2 flex flex-col gap-1">
            {navItems.map(({ label, Icon, active }) => (
              <span
                key={label}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[10px] font-medium",
                  active
                    ? "bg-[#e5262b]/10 font-semibold text-[#c21f24]"
                    : "text-black/55"
                )}
              >
                <Icon className="size-3.5" />
                {label}
              </span>
            ))}
          </nav>
          <div className="mt-auto rounded-xl bg-[#171512] p-3 text-white">
            <p className="font-mono text-[7px] uppercase tracking-[0.16em] text-white/45">
              Daily streak
            </p>
            <p className="mt-1 font-display text-[18px] font-extrabold leading-none">
              7 days
            </p>
            <div className="mt-2 flex items-center gap-1.5 text-[8px] text-white/55">
              <Award className="size-3 text-[#ff6157]" />
              Helper badge unlocked
            </div>
          </div>
        </aside>

        <div className="flex min-h-0 min-w-0 flex-col">
          <div className="flex items-center justify-between">
            <h4 className="font-display text-[16px] font-bold tracking-tight">
              Latest doubts
            </h4>
            <span className="font-mono text-[7.5px] uppercase tracking-[0.14em] text-black/40">
              Newest · Full-text search
            </span>
          </div>

          <div className="mt-2.5 flex flex-col gap-2.5">
            {doubts.map((doubt) => (
              <div
                key={doubt.title}
                className="rounded-xl border border-black/10 bg-white p-3 shadow-[0_10px_24px_-22px_rgba(0,0,0,0.5)]"
              >
                <div className="flex items-center gap-1.5 text-[7.5px]">
                  {doubt.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-black/[0.055] px-2 py-0.5 font-semibold uppercase tracking-wider text-black/55"
                    >
                      {tag}
                    </span>
                  ))}
                  <span className="ml-1 text-black/35">· {doubt.time}</span>
                </div>
                <h5 className="mt-1.5 text-[11.5px] font-semibold leading-snug">
                  {doubt.title}
                </h5>
                <p className="mt-1 truncate text-[9px] text-black/45">
                  {doubt.snippet}
                </p>
                <div className="mt-2 flex items-center gap-1.5">
                  <span className="flex items-center gap-1 rounded-full border border-black/10 px-2 py-0.5 text-[8.5px] font-bold">
                    <ArrowBigUp className="size-3 text-[#e5262b]" />
                    {doubt.votes}
                  </span>
                  <span className="rounded-full bg-[#171512] px-2.5 py-0.5 text-[8.5px] font-semibold text-white">
                    {doubt.answers} answers
                  </span>
                  <span className="ml-auto flex size-4 items-center justify-center rounded-full bg-[#e5262b]/10 text-[7px] font-bold text-[#c21f24]">
                    {doubt.author}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-auto flex items-center gap-2 pt-2 font-mono text-[7.5px] text-black/40">
            <span className="font-semibold uppercase tracking-wider text-[#c21f24]">
              Trending
            </span>
            <span>#indexing</span>
            <span>#jwt</span>
            <span>#rate-limiting</span>
            <span className="ml-auto">AI-ready content tags</span>
          </div>
        </div>

        <aside className="flex flex-col gap-2.5">
          <div className="rounded-2xl border border-black/10 bg-white p-3">
            <div className="flex items-center justify-between">
              <span className="font-display text-[12px] font-bold">
                Leaderboard
              </span>
              <span className="text-[7.5px] text-black/40">This week</span>
            </div>
            <div className="mt-2.5 flex flex-col gap-1.5">
              {leaders.map((leader) => (
                <div
                  key={leader.name}
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-1.5 py-1 text-[9px]",
                    leader.you
                      ? "border border-[#e5262b]/20 bg-[#e5262b]/[0.06]"
                      : ""
                  )}
                >
                  <span
                    className={cn(
                      "w-3 font-mono text-[8px] font-bold",
                      leader.rank === "1" ? "text-[#e5262b]" : "text-black/40"
                    )}
                  >
                    {leader.rank}
                  </span>
                  <span className="flex size-5 items-center justify-center rounded-full bg-black/[0.07] text-[7px] font-bold text-black/60">
                    {leader.name.charAt(0)}
                  </span>
                  <span
                    className={cn(
                      "font-medium",
                      leader.you && "font-bold text-[#c21f24]"
                    )}
                  >
                    {leader.name}
                  </span>
                  <span className="ml-auto font-mono text-[8px] font-semibold text-black/55">
                    {leader.points}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-2.5 flex gap-1.5 border-t border-black/[0.07] pt-2">
              <span className="rounded-full bg-[#e5262b]/10 px-2 py-0.5 text-[7px] font-semibold text-[#c21f24]">
                Top 5
              </span>
              <span className="rounded-full bg-black/[0.05] px-2 py-0.5 text-[7px] font-semibold text-black/55">
                Helper
              </span>
              <span className="rounded-full bg-black/[0.05] px-2 py-0.5 text-[7px] font-semibold text-black/55">
                7-day streak
              </span>
            </div>
          </div>

          <div className="rounded-2xl bg-[#171512] p-3.5 text-white">
            <p className="font-display text-[24px] font-extrabold leading-none text-[#ff6157]">
              +35%
            </p>
            <p className="mt-1.5 text-[8.5px] text-white/55">
              user engagement from points, badges &amp; leaderboards
            </p>
          </div>

          <div className="rounded-2xl border border-black/10 bg-white p-3">
            <p className="text-[9.5px] font-bold">Peer moderation</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {["Flag", "Upvote", "Reputation"].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-black/10 px-2 py-0.5 text-[7.5px] font-medium text-black/55"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
