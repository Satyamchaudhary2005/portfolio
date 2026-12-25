import { cn } from "@/lib/utils"

export function SectionLabel({
  index,
  label,
  className,
}: {
  index: string
  label: string
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-white/45",
        className
      )}
    >
      <span className="inline-flex items-center gap-1 text-brand">
        <span className="text-white/25">[</span>
        {index}
        <span className="text-white/25">]</span>
      </span>
      <span aria-hidden="true" className="h-px w-8 bg-white/15" />
      <span>{label}</span>
    </div>
  )
}
