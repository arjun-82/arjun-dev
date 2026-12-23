import * as React from "react"
import { PaperSheet, PenMark } from "../../components/primitives"
import { ORBIT_TILT } from "../../constants"
import { gsap, prefersReducedMotion, useInkTrail } from "../../hooks"
import type { SheetInfo } from "../../types"
import { heartPath, orbitPoint, sparklePath } from "../../utils"
import "./CoverSection.css"

type CoverSectionProps = {
  info: SheetInfo
  title: string
  name: string
  role: string
  year: string
  location: string
  docLabel: string
  inkTrail: boolean
}

export function CoverSection({ info, title, name, role, year, location, docLabel, inkTrail }: CoverSectionProps) {
  const chars = Array.from(title)
  let orbitAt = title.toLowerCase().lastIndexOf("o")
  if (orbitAt < 0) orbitAt = chars.length - 1

  const sparkle = React.useMemo(() => sparklePath(0, 0, 13), [])
  const heart = React.useMemo(() => heartPath(0, 0, 13), [])
  const starRef = React.useRef<SVGPathElement | null>(null)
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null)
  const start = orbitPoint(0.15, 92, 30, ORBIT_TILT)

  useInkTrail(canvasRef, inkTrail)

  const morphStar = (toHeart: boolean) => {
    if (!starRef.current) return
    gsap.to(starRef.current, {
      morphSVG: toHeart ? heart : sparkle,
      duration: prefersReducedMotion() ? 0 : 0.6,
      ease: "back.out(2)",
      overwrite: "auto",
    })
  }

  return (
    <PaperSheet info={info} className="mgn-cover">
      <canvas ref={canvasRef} className="mgn-canvas" aria-hidden="true" />
      <div className="mgn-cover-in">
        <h1 className="mgn-display mgn-title" aria-label={title + " — " + name + ", " + role}>
          {chars.map((c, i) => (
            <span key={i} className="mgn-l" aria-hidden="true">
              <span className="mgn-lc">
                <span className="mgn-li">{c === " " ? "\u00a0" : c}</span>
              </span>
              {i === orbitAt && (
                <span className="mgn-orbit">
                  <svg
                    className="mgn-orbit-back mgn-ink"
                    viewBox="-100 -100 200 200"
                    style={{ width: "1.32em", height: "1.32em", left: "-.66em", top: "-.66em" }}
                  >
                    <g transform="rotate(-18)">
                      <path className="mgn-draw" pathLength={1} d="M-92 0A92 30 0 0 1 92 0" />
                    </g>
                  </svg>
                  <svg
                    className="mgn-ink"
                    viewBox="-100 -100 200 200"
                    style={{ width: "1.32em", height: "1.32em", left: "-.66em", top: "-.66em", zIndex: 2 }}
                  >
                    <g transform="rotate(-18)">
                      <path className="mgn-draw" pathLength={1} d="M92 0A92 30 0 0 1 -92 0" />
                    </g>
                    <g className="mgn-star-g" transform={"translate(" + start.x.toFixed(2) + " " + start.y.toFixed(2) + ")"}>
                      <g className="mgn-star-s">
                        <path ref={starRef} d={sparkle} style={{ fill: "var(--mgn-pen)", stroke: "none" }} />
                      </g>
                    </g>
                  </svg>
                </span>
              )}
            </span>
          ))}
          <span className="mgn-sig mgn-hand" onPointerEnter={() => morphStar(true)} onPointerLeave={() => morphStar(false)}>
            <svg className="mgn-sig-arrow mgn-ink" viewBox="0 0 150 110" aria-hidden="true">
              <path className="mgn-draw" pathLength={1} d="M146 14C128 34 104 30 101 17C98 4 120 2 117 24C114 48 70 74 24 96" />
              <path className="mgn-draw" pathLength={1} d="M30 80L22 97L41 99" />
            </svg>
            <span className="mgn-write">{name}</span>
          </span>
        </h1>
        <div className="mgn-pill-wrap">
          <span className="mgn-pill">
            {role}
            <PenMark kind="oval" seed={9} padX={12} padY={9} />
          </span>
        </div>
      </div>
      <div className="mgn-cover-meta">
        <span>
          {location} — {year}
        </span>
        <span className="mgn-hint" aria-hidden="true">
          scroll
          <svg viewBox="0 0 22 40" className="mgn-ink">
            <path d="M11 2c-6 6 6 10 0 16s6 10 0 18" />
            <path d="M5 31l6 7 6-7" />
          </svg>
        </span>
        <span>{docLabel}</span>
      </div>
    </PaperSheet>
  )
}
