import { PhoneFrame } from "../../components/phone"
import { HandArrow, PaperSheet, SectionHeading } from "../../components/primitives"
import type { PortfolioProject, SheetInfo } from "../../types"
import "./ProjectsSection.css"

type ProjectsSectionProps = {
  info: SheetInfo
  projects: PortfolioProject[]
  note: string
  onOpen: (index: number) => void
}

export function ProjectsSection({ info, projects, note, onOpen }: ProjectsSectionProps) {
  return (
    <PaperSheet info={info} className="mgn-deal">
      <div className="mgn-deal-stage">
        <div className="mgn-deal-head">
          <SectionHeading text="Projects." seed={14} />
          {note && (
            <div className="mgn-deal-note mgn-hand" data-ink>
              <span className="mgn-write">{note}</span>
              <svg
                viewBox="0 0 60 50"
                className="mgn-ink"
                aria-hidden="true"
                style={{ display: "block", width: 54, height: 44, marginLeft: "auto", marginRight: "20%" }}
              >
                <HandArrow a={[40, 4]} b={[22, 46]} bend={0.3} head={8} />
              </svg>
            </div>
          )}
        </div>
        <div className="mgn-row">
          {projects.map((p, i) => (
            <div className="mgn-card" key={i}>
              {p.tag && (
                <span className="mgn-card-tag mgn-hand" aria-hidden="true">
                  <span className="mgn-card-write">{p.tag}</span>
                  <svg viewBox="0 0 24 30" className="mgn-ink">
                    <HandArrow a={[12, 2]} b={[12, 27]} bend={i % 2 ? 0.25 : -0.25} head={6} />
                  </svg>
                </span>
              )}
              <button onClick={() => onOpen(i)} aria-label={"Open the " + p.name + " case study"}>
                <PhoneFrame project={p} kind="cover" />
              </button>
              <span className="mgn-card-label mgn-hand">
                <span className="mgn-card-write">
                  {i + 1}. {p.name}
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </PaperSheet>
  )
}
