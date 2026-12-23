import type { Point2D } from "../../types"
import { arrowPaths } from "../../utils"

export function HandArrow({ a, b, bend = 0.2, head = 9 }: { a: Point2D; b: Point2D; bend?: number; head?: number }) {
  const p = arrowPaths(a, b, bend, head)
  return (
    <g>
      <path className="mgn-draw" pathLength={1} d={p.shaft} />
      <path className="mgn-draw" pathLength={1} d={p.head} />
    </g>
  )
}
