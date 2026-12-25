import { ShieldCheck, Zap } from "lucide-react"

import { cn } from "@/lib/utils"

const bars = [38, 56, 46, 68, 58, 86, 74]
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const tiers = [
  { amount: "₹500", label: "Supporter" },
  { amount: "₹1,500", label: "Champion", active: true },
  { amount: "₹5,000", label: "Patron" },
]

export function DonationPreview() {
  return (
    <div className="flex h-[500px] w-[800px] select-none flex-col overflow-hidden bg-[#f4efe7] font-sans text-[#161412]">
      <header className="flex h-[52px] shrink-0 items-center justify-between border-b border-black/10 px-6">
        <div className="flex items-center gap-8">
          <span className="font-display text-[20px] font-extrabold tracking-tight">
            give<span className="text-[#e5262b]">.</span>
          </span>
          <nav className="flex items-center gap-5 text-[10px] font-medium text-black/50">
            <span className="font-semibold text-[#161412]">Campaigns</span>
            <span>How it works</span>
            <span>Impact</span>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[8px] font-semibold text-[#e5262b]">
            ₹8.4L disbursed
          </span>
          <span className="rounded-full bg-[#161412] px-3.5 py-1.5 text-[9px] font-semibold text-white">
            Start a campaign
          </span>
        </div>
      </header>

      <div className="grid min-h-0 flex-1 grid-cols-[1.1fr_0.9fr] gap-6 p-6">
        <div className="flex min-w-0 flex-col">
          <span className="w-fit rounded-full bg-[#e5262b]/10 px-2.5 py-1 text-[9px] font-semibold text-[#c21f24]">
            Featured campaign · Verified
          </span>
          <h4 className="mt-2.5 font-display text-[30px] font-extrabold leading-[1.02] tracking-tight">
            Clean water for
            <br />
            12 villages.
          </h4>
          <p className="mt-2 max-w-[380px] text-[10.5px] leading-relaxed text-black/55">
            Every contribution is processed securely through Razorpay and
            disbursed transparently to local partners — with a receipt in your
            inbox in seconds.
          </p>

          <div className="mt-4">
            <div className="h-[9px] overflow-hidden rounded-full bg-black/10">
              <div className="h-full w-[68%] rounded-full bg-[#e5262b]" />
            </div>
            <div className="mt-1.5 flex items-center justify-between text-[9.5px]">
              <span className="font-bold">₹6,80,000 raised</span>
              <span className="text-black/45">68% of ₹10,00,000 goal</span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2.5">
            {tiers.map((tier) => (
              <div
                key={tier.amount}
                className={cn(
                  "relative rounded-xl border bg-white px-3 py-2.5 text-center",
                  tier.active
                    ? "border-[#e5262b] bg-[#e5262b]/[0.05] shadow-[0_10px_24px_-16px_rgba(229,38,43,0.8)]"
                    : "border-black/10"
                )}
              >
                {tier.active && (
                  <span className="absolute -top-2 left-1/2 -translate-x-1/2 rounded-full bg-[#e5262b] px-1.5 py-px font-mono text-[6px] font-bold uppercase tracking-wider text-white">
                    Popular
                  </span>
                )}
                <p className="font-display text-[16px] font-bold leading-none">
                  {tier.amount}
                </p>
                <p className="mt-1 text-[8px] uppercase tracking-[0.14em] text-black/45">
                  {tier.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-[#e5262b] py-3 text-[10.5px] font-bold text-white shadow-[0_14px_30px_-14px_rgba(229,38,43,0.9)]">
            Donate with Razorpay
            <span aria-hidden="true">→</span>
          </div>

          <div className="mt-3 flex items-center gap-5 text-[8.5px] text-black/45">
            <span className="flex items-center gap-1">
              <ShieldCheck className="size-3 text-[#e5262b]" />
              256-bit encrypted payments
            </span>
            <span className="flex items-center gap-1">
              <Zap className="size-3 text-[#e5262b]" />
              Instant receipt &amp; real-time ledger
            </span>
          </div>
        </div>

        <div className="h-fit rounded-2xl border border-black/10 bg-white p-4 shadow-[0_24px_50px_-30px_rgba(0,0,0,0.45)]">
          <div className="flex items-center justify-between">
            <span className="font-display text-[13px] font-bold">
              Campaign analytics
            </span>
            <span className="rounded-full border border-black/10 px-2 py-0.5 text-[8px] text-black/45">
              Last 7 days
            </span>
          </div>

          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-display text-[28px] font-extrabold leading-none">
              ₹8.4L
            </span>
            <span className="text-[9px] text-black/45">total disbursed</span>
            <span className="ml-auto rounded-full bg-emerald-500/10 px-1.5 py-0.5 text-[8px] font-bold text-emerald-600">
              +18.2%
            </span>
          </div>

          <div className="mt-4 flex h-[74px] items-end gap-2">
            {bars.map((height, index) => (
              <div
                key={index}
                className={cn(
                  "flex-1 rounded-t-[3px]",
                  index >= 5 ? "bg-[#e5262b]" : "bg-black/[0.09]"
                )}
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
          <div className="mt-1.5 flex gap-2">
            {days.map((day) => (
              <span
                key={day}
                className="flex-1 text-center font-mono text-[6.5px] uppercase tracking-wider text-black/35"
              >
                {day}
              </span>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-black/[0.07] bg-black/[0.025] p-2.5">
              <p className="font-display text-[16px] font-bold leading-none">
                500+
              </p>
              <p className="mt-1 text-[8px] leading-snug text-black/45">
                concurrent donors at peak
              </p>
            </div>
            <div className="rounded-xl border border-black/[0.07] bg-black/[0.025] p-2.5">
              <p className="font-display text-[16px] font-bold leading-none">
                0 failed
              </p>
              <p className="mt-1 text-[8px] leading-snug text-black/45">
                rate-limited, sanitized API
              </p>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-black/[0.07] pt-2.5">
            <span className="text-[8px] text-black/45">
              3,120 donations · 14 cities
            </span>
            <span className="font-mono text-[7px] font-semibold uppercase tracking-wider text-[#e5262b]">
              Live ledger
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
