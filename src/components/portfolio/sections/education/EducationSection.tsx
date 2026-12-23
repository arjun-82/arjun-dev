import { HandArrow, PaperSheet, PenMark, QrCode, SectionHeading } from "../../components/primitives"
import type { EducationItem, LanguageSkill, SheetInfo } from "../../types"
import { clamp, handLine } from "../../utils"
import "./EducationSection.css"

type EducationSectionProps = {
  info: SheetInfo
  intro: string
  education: EducationItem[]
  cvUrl: string | null
  cvNote: string
  languages: LanguageSkill[]
}

export function EducationSection({ info, intro, education, cvUrl, cvNote, languages }: EducationSectionProps) {
  const qrText =
    cvUrl && cvUrl.startsWith("/") && typeof window !== "undefined" ? `${window.location.origin}${cvUrl}` : cvUrl

  return (
    <PaperSheet info={info}>
      <div className="mgn-edu">
        <div>
          <SectionHeading text="Education" seed={11} />
          {intro && (
            <p className="mgn-p mgn-edu-intro mgn-muted" data-rise>
              {intro}
            </p>
          )}
          <ul className="mgn-edu-list" data-ink>
            {education.map((e, i) => (
              <li key={i} data-rise>
                <div>
                  <div className="mgn-edu-t">
                    {e.circled ? (
                      <span className="mgn-mk">
                        {e.title}
                        <PenMark kind="oval" seed={30 + i} padX={12} padY={7} />
                      </span>
                    ) : (
                      e.title
                    )}
                  </div>
                  <div className="mgn-edu-s">{[e.place, e.period].filter(Boolean).join(" · ")}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div>
          {cvUrl && qrText && (
            <div className="mgn-qr-wrap" data-ink>
              <a className="mgn-qr" href={cvUrl} target="_blank" rel="noreferrer" aria-label={"Open my CV: " + cvUrl}>
                <span className="mgn-qr-tag">
                  <span className="mgn-write">scan me</span>
                </span>
                <QrCode text={qrText} />
              </a>
              <div className="mgn-cvnote mgn-hand">
                <svg viewBox="0 0 90 60" className="mgn-ink" aria-hidden="true">
                  <HandArrow a={[84, 50]} b={[10, 16]} bend={-0.3} head={9} />
                </svg>
                <span className="mgn-write">{cvNote}</span>
              </div>
            </div>
          )}
          {languages.length > 0 && (
            <div className="mgn-langs" data-ink>
              <h3>Languages</h3>
              {languages.map((l, i) => (
                <div className="mgn-lang" key={i}>
                  <b>{l.name}</b>
                  <span className="mgn-muted">{l.level}</span>
                  <svg
                    viewBox="0 0 200 16"
                    preserveAspectRatio="none"
                    aria-label={l.name + ": " + Math.round(clamp(l.value, 0, 1) * 100) + "%"}
                    role="img"
                  >
                    <path d="M2 9H198" style={{ stroke: "var(--rule)", strokeWidth: 1.2, fill: "none" }} />
                    <path
                      className="mgn-draw"
                      pathLength={1}
                      d={handLine(2, 2 + 196 * clamp(l.value, 0.02, 1), 8.5, 40 + i)}
                      style={{ stroke: "var(--mgn-pen)", strokeWidth: 2.4, fill: "none", strokeLinecap: "round" }}
                    />
                  </svg>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </PaperSheet>
  )
}
