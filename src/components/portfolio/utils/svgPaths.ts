import type { Point2D } from "../types"
import { r1, rand } from "./math"

/** Catmull-Rom through the points, as cubic Béziers. */
export function smoothPath(pts: Point2D[]): string {
  if (pts.length < 2) return ""
  let d = "M" + r1(pts[0][0]) + " " + r1(pts[0][1])
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[i + 2] || p2
    const c1: Point2D = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2: Point2D = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += "C" + r1(c1[0]) + " " + r1(c1[1]) + " " + r1(c2[0]) + " " + r1(c2[1]) + " " + r1(p2[0]) + " " + r1(p2[1])
  }
  return d
}

/** A hand-drawn loop around a w×h box: a bit more than one turn, never closed. */
export function ovalPath(w: number, h: number, seed: number): string {
  const R = rand(seed)
  const cx = w / 2
  const cy = h / 2
  const rx = Math.max(4, w / 2 - 3)
  const ry = Math.max(4, h / 2 - 3)
  const start = -2.5 + R() * 0.6
  const sweep = Math.PI * 2 * (1.1 + R() * 0.08)
  const n = 30
  const pts: Point2D[] = []
  for (let i = 0; i <= n; i++) {
    const t = i / n
    const a = start + sweep * t
    const k = 1.04 - 0.09 * t + (R() - 0.5) * 0.03
    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k + (t - 0.5) * 2])
  }
  return smoothPath(pts)
}

/** A quick underline with a short return stroke. */
export function underlinePath(w: number, h: number, seed: number): string {
  const R = rand(seed)
  const y = h - 4
  const pts: Point2D[] = []
  const n = 8
  for (let i = 0; i <= n; i++) pts.push([2 + ((w - 4) * i) / n, y + Math.sin(i * 1.3 + R() * 2) * 1.4 - i * 0.25])
  const back = 0.35 + R() * 0.25
  const end = pts[pts.length - 1]
  return (
    smoothPath(pts) +
    "Q" +
    r1(end[0] + 3) +
    " " +
    r1(end[1] + 1.5) +
    " " +
    r1(end[0] - 6) +
    " " +
    r1(y + 2.6) +
    "L" +
    r1(w * (1 - back)) +
    " " +
    r1(y + 3.2 + R())
  )
}

/** A loose rectangle whose corners overshoot, like a box drawn in two goes. */
export function boxPath(w: number, h: number, seed: number): string {
  const R = rand(seed)
  const j = () => (R() - 0.5) * 4
  const o = 6
  return (
    "M" +
    r1(-o + j()) +
    " " +
    r1(2 + j()) +
    "L" +
    r1(w + o + j()) +
    " " +
    r1(j()) +
    "M" +
    r1(w - 2 + j()) +
    " " +
    r1(-o + j()) +
    "L" +
    r1(w + j()) +
    " " +
    r1(h + o + j()) +
    "M" +
    r1(w + o + j()) +
    " " +
    r1(h - 2 + j()) +
    "L" +
    r1(-o + j()) +
    " " +
    r1(h + j()) +
    "M" +
    r1(2 + j()) +
    " " +
    r1(h + o + j()) +
    "L" +
    r1(j()) +
    " " +
    r1(-o + j())
  )
}

/** A curved arrow from a to b, bent sideways by `bend` × its length. */
export function arrowPaths(a: Point2D, b: Point2D, bend: number, head = 9): { shaft: string; head: string } {
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  const len = Math.hypot(dx, dy) || 1
  const c: Point2D = [(a[0] + b[0]) / 2 - (dy / len) * len * bend, (a[1] + b[1]) / 2 + (dx / len) * len * bend]
  const shaft = "M" + r1(a[0]) + " " + r1(a[1]) + "Q" + r1(c[0]) + " " + r1(c[1]) + " " + r1(b[0]) + " " + r1(b[1])
  const ang = Math.atan2(b[1] - c[1], b[0] - c[0])
  const s = 0.5
  const h1: Point2D = [b[0] - Math.cos(ang - s) * head, b[1] - Math.sin(ang - s) * head]
  const h2: Point2D = [b[0] - Math.cos(ang + s) * head, b[1] - Math.sin(ang + s) * head]
  return {
    shaft,
    head: "M" + r1(h1[0]) + " " + r1(h1[1]) + "L" + r1(b[0]) + " " + r1(b[1]) + "L" + r1(h2[0]) + " " + r1(h2[1]),
  }
}

/** The two shapes a heading underline morphs between: zig-zag → swoosh. Same point count. */
export function underlineMorph(w: number, seed: number): { from: string; to: string } {
  const R = rand(seed)
  const n = 14
  const zig: Point2D[] = []
  const swoosh: Point2D[] = []
  for (let i = 0; i <= n; i++) {
    const t = i / n
    zig.push([4 + (w - 8) * t, 12 + (i % 2 ? -7 : 7) * (0.6 + R() * 0.5)])
    swoosh.push([4 + (w - 8) * t, 15 - Math.sin(t * Math.PI) * 6 - t * 4])
  }
  return { from: smoothPath(zig), to: smoothPath(swoosh) }
}

/** A four-point sparkle, as one closed path (also the morph source for the heart). */
export function sparklePath(cx: number, cy: number, r: number): string {
  const k = r * 0.22
  return (
    "M" +
    r1(cx) +
    " " +
    r1(cy - r) +
    "C" +
    r1(cx + k * 0.4) +
    " " +
    r1(cy - k) +
    " " +
    r1(cx + k) +
    " " +
    r1(cy - k * 0.4) +
    " " +
    r1(cx + r) +
    " " +
    r1(cy) +
    "C" +
    r1(cx + k) +
    " " +
    r1(cy + k * 0.4) +
    " " +
    r1(cx + k * 0.4) +
    " " +
    r1(cy + k) +
    " " +
    r1(cx) +
    " " +
    r1(cy + r) +
    "C" +
    r1(cx - k * 0.4) +
    " " +
    r1(cy + k) +
    " " +
    r1(cx - k) +
    " " +
    r1(cy + k * 0.4) +
    " " +
    r1(cx - r) +
    " " +
    r1(cy) +
    "C" +
    r1(cx - k) +
    " " +
    r1(cy - k * 0.4) +
    " " +
    r1(cx - k * 0.4) +
    " " +
    r1(cy - k) +
    " " +
    r1(cx) +
    " " +
    r1(cy - r) +
    "Z"
  )
}

export function heartPath(cx: number, cy: number, r: number): string {
  const s = r / 10
  const p = (x: number, y: number) => r1(cx + x * s) + " " + r1(cy + y * s)
  return (
    "M" +
    p(0, -3.5) +
    "C" +
    p(2, -9) +
    " " +
    p(10, -8) +
    " " +
    p(10, -2) +
    "C" +
    p(10, 3) +
    " " +
    p(4, 6.5) +
    " " +
    p(0, 10) +
    "C" +
    p(-4, 6.5) +
    " " +
    p(-10, 3) +
    " " +
    p(-10, -2) +
    "C" +
    p(-10, -8) +
    " " +
    p(-2, -9) +
    " " +
    p(0, -3.5) +
    "Z"
  )
}

/** A slightly wobbly horizontal pen line from x1 to x2. */
export function handLine(x1: number, x2: number, y: number, seed: number): string {
  const R = rand(seed)
  const n = Math.max(2, Math.round((x2 - x1) / 22))
  const pts: Point2D[] = []
  for (let i = 0; i <= n; i++) pts.push([x1 + ((x2 - x1) * i) / n, y + (R() - 0.5) * 3])
  return smoothPath(pts)
}
