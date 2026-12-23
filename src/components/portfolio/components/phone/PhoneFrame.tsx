import type { PhoneScreenVariant, PortfolioProject } from "../../types"
import { PhoneScreen } from "./PhoneScreen"
import "./PhoneFrame.css"

export function PhoneFrame({ project, kind, shift = 0 }: { project: PortfolioProject; kind: PhoneScreenVariant; shift?: number }) {
  return (
    <div className="mgn-phone" role="img" aria-label={project.name + " — " + kind + " screen"}>
      <div className="mgn-phone-body">
        <PhoneScreen kind={kind} project={project} shift={shift} />
        <span className="mgn-island" />
      </div>
    </div>
  )
}
