import { DOODLE_PATHS } from "../../constants"
import type { DoodleKind } from "../../types"
import { heartPath } from "../../utils"

export function DoodleIcon({ kind }: { kind: DoodleKind }) {
  const paths = kind === "heart" ? [heartPath(32, 32, 22)] : DOODLE_PATHS[kind] || DOODLE_PATHS.pencil
  return (
    <svg viewBox="0 0 64 64" className="mgn-ink" aria-hidden="true">
      {paths.map((d, i) => (
        <path key={i} className="mgn-draw" pathLength={1} d={d} />
      ))}
    </svg>
  )
}
