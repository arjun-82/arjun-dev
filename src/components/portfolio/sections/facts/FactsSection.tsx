import type * as React from "react"
import { DoodleIcon, HandArrow, PaperSheet, SectionHeading } from "../../components/primitives"
import { gsap, prefersReducedMotion } from "../../hooks"
import type { FunFact, SheetInfo } from "../../types"
import "./FactsSection.css"

type FactsSectionProps = {
  info: SheetInfo
  facts: FunFact[]
  note: string
}

export function FactsSection({ info, facts, note }: FactsSectionProps) {
  const redraw = (e: React.MouseEvent) => {
    if (prefersReducedMotion()) return
    const paths = e.currentTarget.querySelectorAll(".mgn-draw")
    gsap.fromTo(paths, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.7, stagger: 0.1, ease: "power2.inOut", overwrite: true })
  }

  return (
    <PaperSheet info={info}>
      <div className="mgn-facts">
        <div className="mgn-facts-head">
          {note ? (
            <div className="mgn-facts-note mgn-hand" data-ink>
              <span className="mgn-write">{note}</span>
              <svg viewBox="0 0 70 50" className="mgn-ink" aria-hidden="true">
                <HandArrow a={[6, 4]} b={[60, 44]} bend={0.3} head={8} />
              </svg>
            </div>
          ) : (
            <span />
          )}
          <SectionHeading text="Fun Facts" seed={15} />
        </div>
        <div className="mgn-fact-grid">
          {facts.map((f, i) => (
            <button className="mgn-fact" key={i} data-ink onClick={redraw} aria-label={f.text + " (draw again)"}>
              <DoodleIcon kind={f.doodle} />
              <span className="mgn-fact-t mgn-hand">
                <span className="mgn-write">{f.text}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </PaperSheet>
  )
}
