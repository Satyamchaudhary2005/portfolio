import { cn } from "@/lib/utils"

export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative inline-flex size-9 shrink-0 items-center justify-center rounded-[11px] bg-brand font-display text-lg font-extrabold leading-none text-ink",
        className
      )}
    >
      S
      <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-ink" />
    </span>
  )
}
