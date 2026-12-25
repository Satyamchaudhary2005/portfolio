import type { PreviewKey } from "@/data/portfolio"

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
