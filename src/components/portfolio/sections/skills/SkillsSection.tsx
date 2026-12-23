import * as React from "react"
import { BookStack, DoodleIcon, HandArrow, PaperSheet, PenMark, SectionHeading, ToolLogo } from "../../components/primitives"
import type { DesignBook, PortfolioTool, SheetInfo } from "../../types"
import "./SkillsSection.css"

type SkillsSectionProps = {
  info: SheetInfo
  tools: PortfolioTool[]
  toolNote: string
  intro: string
  skills: string[]
  books: DesignBook[]
  booksNote: string
}

export function SkillsSection({ info, tools, toolNote, intro, skills, books, booksNote }: SkillsSectionProps) {
  const [on, setOn] = React.useState(-1)
  const note = on >= 0 && tools[on] ? tools[on].name + (tools[on].note ? " — " + tools[on].note : "") : toolNote

  return (
    <PaperSheet info={info}>
      <div className="mgn-skills">
        <div className="mgn-skills-top">
          <div>
            <SectionHeading text="Skills" seed={12} />
            <div className="mgn-tools" data-ink onPointerLeave={() => setOn(-1)}>
              {tools.map((t, i) => (
                <button
                  key={i}
                  className="mgn-tool"
                  style={{ background: t.bg, color: t.fg }}
                  data-on={on === i}
                  aria-label={t.name}
                  onPointerEnter={() => setOn(i)}
                  onFocus={() => setOn(i)}
                  onBlur={() => setOn(-1)}
                  onClick={() => setOn(i)}
                >
                  <ToolLogo mark={t.mark} />
                </button>
              ))}
              <PenMark kind="oval" seed={13} padX={6} padY={6} />
            </div>
            <div className="mgn-tool-note mgn-hand" aria-live="polite">
              <span key={on} className="mgn-note-swap">
                {note}
              </span>
            </div>
          </div>
          {books.length > 0 && (
            <div className="mgn-books" data-ink>
              <BookStack books={books} />
              <div className="mgn-books-note mgn-hand">
                <span className="mgn-write">{booksNote}</span>
                <svg
                  viewBox="0 0 60 50"
                  className="mgn-ink"
                  aria-hidden="true"
                  style={{ display: "block", width: 54, height: 44, marginLeft: "auto" }}
                >
                  <HandArrow a={[44, 4]} b={[18, 44]} bend={-0.35} head={8} />
                </svg>
              </div>
            </div>
          )}
        </div>
        <div className="mgn-skills-low">
          <div>
            <p className="mgn-p mgn-muted" data-rise>
              {intro}
            </p>
            <div className="mgn-more mgn-hand" data-ink>
              <DoodleIcon kind="pencil" />
              <span className="mgn-write">there's plenty more in my toolkit</span>
            </div>
          </div>
          <ul className="mgn-skill-list" data-rise>
            {skills.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </PaperSheet>
  )
}
