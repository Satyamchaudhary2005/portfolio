import { Heart, Search, Zap } from "lucide-react"

import { cn } from "@/lib/utils"

const filters = ["All pets", "Dogs", "Cats", "Young", "Near me"]

type Pet = {
  name: string
  age: string
  breed: string
  bg: string
  art: "dog" | "cat"
  fur?: string
  ear?: string
  tag: string
  id: string
}

const pets: Pet[] = [
  {
    name: "Milo",
    age: "2 yrs",
    breed: "Golden Retriever · 4 km away",
    bg: "bg-[#f6d2c0]",
    art: "dog",
    fur: "#d98a52",
    ear: "#a85c2d",
    tag: "Vaccinated",
    id: "#1042",
  },
  {
    name: "Luna",
    age: "1 yr",
    breed: "Indie Cat · 2 km away",
    bg: "bg-[#f3e2bd]",
    art: "cat",
    tag: "Spayed",
    id: "#1088",
  },
  {
    name: "Coco",
    age: "3 yrs",
    breed: "Labrador · 6 km away",
    bg: "bg-[#d7e3d2]",
    art: "dog",
    fur: "#7a5a44",
    ear: "#5c4030",
    tag: "Vaccinated",
    id: "#1127",
  },
]

function DogArt({ fur, ear }: { fur: string; ear: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className="h-[134px] w-[134px] drop-shadow-[0_10px_16px_rgba(0,0,0,0.18)]"
      aria-hidden="true"
    >
      <circle cx="60" cy="64" r="46" fill="rgba(255,255,255,0.34)" />
      <ellipse cx="26" cy="48" rx="13" ry="24" fill={ear} transform="rotate(14 26 48)" />
      <ellipse cx="94" cy="48" rx="13" ry="24" fill={ear} transform="rotate(-14 94 48)" />
      <circle cx="60" cy="58" r="36" fill={fur} />
      <ellipse cx="60" cy="72" rx="21" ry="16" fill="#f8e9d8" />
      <circle cx="47" cy="52" r="4" fill="#221a15" />
      <circle cx="73" cy="52" r="4" fill="#221a15" />
      <circle cx="48.5" cy="50.5" r="1.4" fill="#ffffff" />
      <circle cx="74.5" cy="50.5" r="1.4" fill="#ffffff" />
      <ellipse cx="60" cy="66" rx="6.5" ry="4.5" fill="#221a15" />
      <path d="M60 70v5" stroke="#221a15" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M60 75c-3 4-8 4-10 1M60 75c3 4 8 4 10 1"
        stroke="#221a15"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M54 81c0 5 3 8 6 8s6-3 6-8z" fill="#e5262b" />
    </svg>
  )
}

function CatArt() {
  return (
    <svg
      viewBox="0 0 120 120"
      className="h-[134px] w-[134px] drop-shadow-[0_10px_16px_rgba(0,0,0,0.18)]"
      aria-hidden="true"
    >
      <circle cx="60" cy="64" r="46" fill="rgba(255,255,255,0.4)" />
      <path d="M28 46 34 16l24 18z" fill="#eda94b" />
      <path d="M92 46 86 16 62 34z" fill="#eda94b" />
      <path d="M34 38 37 24l13 10z" fill="#f7c8a0" />
      <path d="M86 38 83 24 70 34z" fill="#f7c8a0" />
      <circle cx="60" cy="60" r="32" fill="#f2b45c" />
      <ellipse cx="60" cy="72" rx="18" ry="13" fill="#fdf1df" />
      <path
        d="M44 56c2-4 6-5 9-3M76 56c-2-4-6-5-9-3"
        stroke="#2a2018"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M55 66h10l-5 5z" fill="#e58a8a" />
      <path
        d="M60 71c0 4-4 6-8 4M60 71c0 4 4 6 8 4"
        stroke="#2a2018"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M40 68l-12-2M40 73l-12 3M80 68l12-2M80 73l12 3"
        stroke="#2a2018"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.45"
      />
    </svg>
  )
}

export function PetPreview() {
  return (
    <div className="flex h-[500px] w-[800px] select-none flex-col overflow-hidden bg-[#f5efe4] font-sans text-[#1b1712]">
      <header className="flex h-[52px] shrink-0 items-center justify-between border-b border-black/10 px-6">
        <div className="flex items-center gap-7">
          <span className="font-display text-[20px] font-extrabold tracking-tight">
            pawhome<span className="text-[#e5262b]">.</span>
          </span>
          <nav className="flex items-center gap-5 text-[10px] font-medium text-black/50">
            <span className="font-semibold text-[#1b1712]">Adopt</span>
            <span>Shelters</span>
            <span>Stories</span>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-medium text-black/55">Sign in</span>
          <span className="rounded-full bg-[#1b1712] px-3.5 py-1.5 text-[9px] font-semibold text-white">
            List a pet
          </span>
        </div>
      </header>

      <div className="flex min-h-0 flex-1 flex-col p-5">
        <div className="flex items-end justify-between">
          <div>
            <h4 className="font-display text-[26px] font-extrabold leading-none tracking-tight">
              Find your new best friend.
            </h4>
            <p className="mt-2 text-[10px] text-black/50">
              10,000+ pets across shelters — filtered by breed, age, and
              location, answered in under 200ms.
            </p>
          </div>
          <span className="flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3 py-1.5 text-[8.5px] font-semibold text-black/70 shadow-[0_8px_20px_-14px_rgba(0,0,0,0.4)]">
            <Zap className="size-3 text-[#e5262b]" />
            Sub-200ms indexed search
          </span>
        </div>

        <div className="mt-3.5 flex items-center gap-2">
          <div className="flex h-8 flex-1 items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 text-[9px] text-black/40">
            <Search className="size-3.5" />
            Search by breed, age or city...
          </div>
          {filters.map((filter, index) => (
            <span
              key={filter}
              className={cn(
                "rounded-full px-3 py-1.5 text-[8.5px] font-semibold",
                index === 0
                  ? "bg-[#1b1712] text-white"
                  : "border border-black/10 bg-white text-black/55"
              )}
            >
              {filter}
            </span>
          ))}
        </div>

        <div className="mt-3.5 grid grid-cols-3 gap-3.5">
          {pets.map((pet) => (
            <div
              key={pet.name}
              className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_16px_36px_-24px_rgba(0,0,0,0.45)]"
            >
              <div
                className={cn(
                  "relative flex h-[158px] items-end justify-center overflow-hidden",
                  pet.bg
                )}
              >
                <span className="absolute left-2.5 top-2.5 rounded-full bg-white/85 px-2 py-0.5 font-mono text-[6.5px] font-semibold uppercase tracking-wider text-black/55">
                  {pet.tag}
                </span>
                <span className="absolute right-2.5 top-2.5 flex size-6 items-center justify-center rounded-full bg-white/85 text-[#e5262b]">
                  <Heart className="size-3 fill-current" />
                </span>
                {pet.art === "dog" ? (
                  <DogArt fur={pet.fur ?? "#d98a52"} ear={pet.ear ?? "#a85c2d"} />
                ) : (
                  <CatArt />
                )}
              </div>
              <div className="p-3">
                <div className="flex items-center justify-between">
                  <h5 className="font-display text-[14px] font-bold leading-none">
                    {pet.name}
                  </h5>
                  <span className="rounded-full bg-black/[0.05] px-2 py-0.5 text-[8px] font-semibold text-black/55">
                    {pet.age}
                  </span>
                </div>
                <p className="mt-1.5 text-[9px] text-black/45">{pet.breed}</p>
                <div className="mt-2.5 flex items-center justify-between border-t border-black/[0.07] pt-2">
                  <span className="text-[8.5px] font-bold text-[#e5262b]">
                    Meet {pet.name} →
                  </span>
                  <span className="font-mono text-[6.5px] uppercase tracking-wider text-black/35">
                    ID {pet.id}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between pt-3 font-mono text-[7.5px] text-black/40">
          <span>Role-based access · Secure sessions · CRUD filters</span>
          <span className="font-semibold uppercase tracking-wider text-[#c21f24]">
            −40% lookup time · 10,000+ pets
          </span>
        </div>
      </div>
    </div>
  )
}
