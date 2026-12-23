import { TiltPhone } from "../../components/phone"
import { HandArrow, MarkedText, PaperSheet, PenMark, SectionHeading } from "../../components/primitives"
import type { PhoneScreenVariant, PortfolioProject, SheetInfo } from "../../types"
import { formatCount, pad2 } from "../../utils"
import "./CaseStudySection.css"

type CaseStudySectionProps = {
  info: SheetInfo
  project: PortfolioProject
  index: number
  flip: boolean
}

export function CaseStudySection({ info, project, index, flip }: CaseStudySectionProps) {
  const kinds = project.screens && project.screens.length ? project.screens : (["feed", "cover", "detail"] as PhoneScreenVariant[])
  const trio = [kinds[0], kinds[1] || kinds[0], kinds[2] || kinds[0]]
  const meta = [project.kind, project.year].filter(Boolean).join(", ")

  return (
    <PaperSheet info={info} className="mgn-case-wrap" flip={flip}>
      <div className="mgn-case">
        <div className="mgn-case-copy">
          <div className="mgn-eyebrow mgn-hand" data-ink>
            <span className="mgn-write">
              {pad2(index + 1)}
              {meta ? " — " + meta : ""}
            </span>
          </div>
          <SectionHeading text={project.name} seed={40 + index} className="mgn-case-title" />
          <p className="mgn-p" data-ink>
            <MarkedText text={project.summary} seed={200 + index * 11} />
          </p>
          {project.challenge && (
            <div className="mgn-challenge" data-ink>
              <span className="mgn-challenge-l mgn-hand mgn-mk">
                <span className="mgn-write">my challenge:</span>
                <PenMark kind="oval" seed={60 + index} padX={4} padY={4} />
              </span>
              <span className="mgn-challenge-t">{project.challenge}</span>
            </div>
          )}
          {project.stats && project.stats.length > 0 && (
            <div className="mgn-stats" data-ink>
              {project.stats.slice(0, 3).map((s, k) => (
                <div className="mgn-stat" key={k}>
                  <span className="mgn-stat-n mgn-hand mgn-mk">
                    <span className="mgn-count" data-value={s.value} data-decimals={s.decimals || 0}>
                      {formatCount(s.value, s.decimals || 0)}
                    </span>
                    {s.suffix}
                    <PenMark kind="oval" seed={70 + index * 3 + k} padX={8} padY={3} />
                  </span>
                  <span className="mgn-stat-l">{s.label}</span>
                </div>
              ))}
            </div>
          )}
          {project.href && (
            <a className="mgn-visit" href={project.href} target="_blank" rel="noreferrer">
              see the full case study
              <svg viewBox="0 0 34 16" className="mgn-ink" aria-hidden="true">
                <path d="M2 9c8-3 18-3 29-1" />
                <path d="M25 3l6 5-6 5" />
              </svg>
            </a>
          )}
        </div>
        <div className="mgn-trio">
          {trio.map((k, slot) => (
            <TiltPhone key={slot} slot={slot} project={project} kind={k} />
          ))}
          {project.note && (
            <div className="mgn-case-note mgn-hand" data-ink>
              <svg
                viewBox="0 0 60 46"
                className="mgn-ink"
                aria-hidden="true"
                style={flip ? { marginLeft: "auto", transform: "scaleX(-1)" } : undefined}
              >
                <HandArrow a={[8, 44]} b={[46, 6]} bend={-0.3} head={8} />
              </svg>
              <span className="mgn-write">{project.note}</span>
            </div>
          )}
        </div>
      </div>
    </PaperSheet>
  )
}
