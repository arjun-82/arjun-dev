import * as React from "react"
import type { SheetInfo } from "../../types"

type PaperSheetProps = {
  info: SheetInfo
  className?: string
  flip?: boolean
  children: React.ReactNode
}

export function PaperSheet({ info, className, flip, children }: PaperSheetProps) {
  return (
    <section
      className={"mgn-sheet" + (className ? " " + className : "")}
      data-tone={info.tone}
      data-sheet={info.id}
      data-sec=""
      data-label={info.label}
      data-flip={flip ? "true" : undefined}
    >
      {info.tone === "night" && <div className="mgn-sheet-bg" data-morph={info.morph ? "true" : undefined} />}
      <div className="mgn-grain" aria-hidden="true" />
      {children}
    </section>
  )
}
