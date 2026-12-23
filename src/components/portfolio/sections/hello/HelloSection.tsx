import * as React from "react"
import { HandArrow, MarkedText, PaperSheet, PenMark, SectionHeading } from "../../components/primitives"
import { TRAIT_SPOTS } from "../../constants"
import { gsap, prefersReducedMotion } from "../../hooks"
import type { SheetInfo } from "../../types"
import { formatPhotoUrl } from "../../utils"
import "./HelloSection.css"

type HelloSectionProps = {
  info: SheetInfo
  portrait: string
  traits: string[]
  greeting: string
  bio: string
  name: string
}

export function HelloSection({ info, portrait, traits, greeting, bio, name }: HelloSectionProps) {
  const layer = React.useRef<HTMLDivElement | null>(null)
  const pic = React.useRef<HTMLDivElement | null>(null)

  const move = (e: React.PointerEvent) => {
    if (e.pointerType === "touch" || prefersReducedMotion()) return
    const r = e.currentTarget.getBoundingClientRect()
    const dx = (e.clientX - r.left) / r.width - 0.5
    const dy = (e.clientY - r.top) / r.height - 0.5
    gsap.to(layer.current, { x: dx * 18, y: dy * 14, duration: 0.8, ease: "power3.out", overwrite: "auto" })
    gsap.to(pic.current, { x: -dx * 8, y: -dy * 6, duration: 0.8, ease: "power3.out", overwrite: "auto" })
  }

  const leave = () => {
    gsap.to([layer.current, pic.current], { x: 0, y: 0, duration: 1, ease: "power3.out", overwrite: "auto" })
  }

  const list = traits.slice(0, TRAIT_SPOTS.length)

  return (
    <PaperSheet info={info}>
      <div className="mgn-two">
        <div className="mgn-traits" data-ink onPointerMove={move} onPointerLeave={leave}>
          <div className="mgn-portrait" ref={pic}>
            <div className="mgn-portrait-img">
              {portrait && <img src={formatPhotoUrl(portrait, 720)} alt={name} loading="lazy" decoding="async" />}
            </div>
            <PenMark kind="box" seed={21} padX={10} padY={10} />
            <PenMark kind="box" seed={22} padX={16} padY={16} />
          </div>
          <div ref={layer} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            <svg
              viewBox="0 0 500 520"
              className="mgn-ink"
              aria-hidden="true"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
            >
              {list.map((_, i) => (
                <HandArrow key={i} a={TRAIT_SPOTS[i].a} b={TRAIT_SPOTS[i].b} bend={TRAIT_SPOTS[i].bend} head={8} />
              ))}
            </svg>
            {list.map((t, i) => (
              <span
                key={i}
                className="mgn-trait mgn-hand"
                style={{ left: TRAIT_SPOTS[i].at[0] / 5 + "%", top: TRAIT_SPOTS[i].at[1] / 5.2 + "%" }}
              >
                <span className="mgn-write">{t}</span>
              </span>
            ))}
          </div>
        </div>
        <div className="mgn-hello-copy">
          <SectionHeading text={greeting} seed={10} />
          <p className="mgn-p" data-ink>
            <MarkedText text={bio} seed={100} />
          </p>
        </div>
      </div>
    </PaperSheet>
  )
}
