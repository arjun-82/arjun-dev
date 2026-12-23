import * as React from "react"
import { buildQrMatrix } from "../../utils"

export function QrCode({ text }: { text: string }) {
  const g = React.useMemo(() => buildQrMatrix(text), [text])
  if (!g) return null
  const n = g.length
  let d = ""
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      if (g[y][x]) d += "M" + x + " " + y + "h1v1h-1z"
    }
  }
  return (
    <svg viewBox={"-2 -2 " + (n + 4) + " " + (n + 4)} shapeRendering="crispEdges" role="img" aria-label={"QR code: " + text}>
      <path d={d} fill="#141416" />
    </svg>
  )
}
