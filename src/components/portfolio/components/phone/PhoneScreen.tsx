import type { PhoneScreenVariant, PortfolioProject } from "../../types"
import { formatPhotoUrl } from "../../utils"
import { CoverScreen, DetailScreen, FeedScreen, StatsScreen } from "./screens"

export function PhoneScreen({ kind, project, shift }: { kind: PhoneScreenVariant; project: PortfolioProject; shift: number }) {
  const accent = project.accent || "#7d84ef"
  const n = Math.max(1, project.images.length)
  const getImage = (offset: number) => formatPhotoUrl(project.images[(shift + offset) % n] || "", 520)

  switch (kind) {
    case "cover":
      return <CoverScreen project={project} accent={accent} image={getImage(0)} />
    case "detail":
      return <DetailScreen project={project} accent={accent} image={getImage(0)} />
    case "stats":
      return <StatsScreen accent={accent} getImage={getImage} />
    case "feed":
    default:
      return <FeedScreen project={project} accent={accent} getImage={getImage} />
  }
}
