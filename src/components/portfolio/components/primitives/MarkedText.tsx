import * as React from "react"
import { parseTextMarks } from "../../utils"
import { PenMark } from "./PenMark"

/** Text with *underlined* and [circled] phrases. */
export function MarkedText({ text, seed = 1 }: { text: string; seed?: number }) {
  return (
    <>
      {parseTextMarks(text).map((m, i) =>
        m.mark ? (
          <span key={i} className="mgn-mk">
            {m.text}
            <PenMark kind={m.mark} seed={seed + i} padX={m.mark === "oval" ? 9 : 1} padY={m.mark === "oval" ? 4 : 7} />
          </span>
        ) : (
          <React.Fragment key={i}>{m.text}</React.Fragment>
        ),
      )}
    </>
  )
}
