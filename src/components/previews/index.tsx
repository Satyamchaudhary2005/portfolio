import type { PreviewKey, Project } from "@/data/portfolio"

import { ScaledFrame } from "@/components/ScaledFrame"

import { BotPreview } from "./BotPreview"
import { CollabPreview } from "./CollabPreview"
import { DonationPreview } from "./DonationPreview"
import { PetPreview } from "./PetPreview"
import { TournaxPreview } from "./TournaxPreview"

export function ProjectPreview({ previewKey }: { previewKey: PreviewKey }) {
  switch (previewKey) {
    case "tournax":
      return <TournaxPreview />
    case "donation":
      return <DonationPreview />
    case "collab":
      return <CollabPreview />
    case "bot":
      return <BotPreview />
    case "pets":
      return <PetPreview />
  }
}

export function ProjectVisual({ project }: { project: Project }) {
  if (project.screenshot) {
    return (
      <img
        src={project.screenshot}
        alt={`${project.title} screenshot`}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="h-full w-full object-cover"
      />
    )
  }

  return (
    <ScaledFrame>
      <ProjectPreview previewKey={project.previewKey} />
    </ScaledFrame>
  )
}
