import * as React from "react"
import { pad2 } from "../../utils"
import { PenMark } from "../primitives"
import "./TopNavigation.css"

type TopNavigationProps = {
  year: string
  docLabel: string
  name: string
  items: { id: string; label: string }[]
  secRef: React.RefObject<HTMLSpanElement | null>
  onJump: (id: string) => void
}

export function TopNavigation({ year, docLabel, name, items, secRef, onJump }: TopNavigationProps) {
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <>
      <div className="mgn-top">
        <div className="mgn-bar">
          <span>{year}</span>
          <button className="mgn-bar-btn" aria-expanded={open} aria-haspopup="true" onClick={() => setOpen((o) => !o)}>
            {docLabel}
            <PenMark kind="oval" seed={4} padX={2} padY={2} />
          </button>
          <span className="mgn-bar-right">
            <span className="mgn-bar-name">{name}</span>
            <span className="mgn-bar-sec" ref={secRef}>
              {items[0] ? items[0].label.toLowerCase() : ""}
            </span>
          </span>
          <span className="mgn-progress" />
        </div>
      </div>
      <div className="mgn-hold">
        <nav className="mgn-index" data-open={open} aria-hidden={!open} aria-label="Contents">
          <button className="mgn-index-close" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
            close ×
          </button>
          <ol style={{ "--rows": Math.ceil(items.length / 2) } as React.CSSProperties}>
            {items.map((it, i) => (
              <li key={it.id}>
                <button
                  tabIndex={open ? 0 : -1}
                  onClick={() => {
                    setOpen(false)
                    onJump(it.id)
                  }}
                >
                  <small>{pad2(i + 1)}</small>
                  <span className="mgn-mk">
                    {it.label}
                    <PenMark kind="under" seed={20 + i} padX={1} padY={6} />
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <div className="mgn-index-foot">
            {docLabel} — {name}
          </div>
        </nav>
      </div>
    </>
  )
}
