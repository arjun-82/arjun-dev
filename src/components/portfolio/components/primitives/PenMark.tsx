import * as React from "react"
import { useIsomorphicLayoutEffect } from "../../hooks"
import type { PenMarkKind } from "../../types"
import { boxPath, ovalPath, underlinePath } from "../../utils"

type PenMarkProps = {
  kind: PenMarkKind
  seed?: number
  padX?: number
  padY?: number
}

/** A pen mark sized to its parent: an oval round it, a line under it, or a sketchy box. */
export function PenMark({ kind, seed = 1, padX = 10, padY = 6 }: PenMarkProps) {
  const ref = React.useRef<SVGSVGElement | null>(null)
  const [box, setBox] = React.useState({ w: 0, h: 0 })

  useIsomorphicLayoutEffect(() => {
    const host = ref.current && ref.current.parentElement
    if (!host) return
    const measure = () => {
      const w = host.offsetWidth
      const h = host.offsetHeight
      setBox((b) => (b.w === w && b.h === h ? b : { w, h }))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(host)
    return () => ro.disconnect()
  }, [])

  const W = Math.max(1, box.w + padX * 2)
  const H = Math.max(1, box.h + padY * 2)
  const d =
    kind === "oval" ? ovalPath(W, H, seed) : kind === "under" ? underlinePath(W, H, seed) : boxPath(box.w, box.h, seed)
  const vb = kind === "box" ? -padX + " " + -padY + " " + W + " " + H : "0 0 " + W + " " + H

  return (
    <svg
      ref={ref}
      className="mgn-mark"
      aria-hidden="true"
      viewBox={vb}
      style={{ left: -padX, top: -padY, width: W, height: H }}
    >
      <path className="mgn-draw" pathLength={1} d={d} />
    </svg>
  )
}
