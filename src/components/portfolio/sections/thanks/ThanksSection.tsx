import * as React from "react"
import { PaperSheet, PenMark, SectionHeading } from "../../components/primitives"
import type { SheetInfo, SocialLink } from "../../types"
import { formatPhotoUrl } from "../../utils"
import "./ThanksSection.css"

type ThanksSectionProps = {
  info: SheetInfo
  thanks: string
  portrait: string
  name: string
  email: string
  links: SocialLink[]
  letter: string
  signature: string
  title: string
  year: string
  docLabel: string
  onTop: () => void
}

export function ThanksSection({
  info,
  thanks,
  portrait,
  name,
  email,
  links,
  letter,
  signature,
  title,
  year,
  docLabel,
  onTop,
}: ThanksSectionProps) {
  const [copied, setCopied] = React.useState(false)
  const timer = React.useRef(0)

  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = () => {
    const done = () => {
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 1800)
    }
    const mail = () => {
      window.location.href = "mailto:" + email
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(email).then(done, mail)
    else mail()
  }

  const paras = letter
    .split(/\n\s*\n/)
    .map((s) => s.trim())
    .filter(Boolean)

  return (
    <PaperSheet info={info}>
      <div className="mgn-thanks">
        <div>
          {portrait && (
            <div className="mgn-avatar" data-ink>
              <img src={formatPhotoUrl(portrait, 320)} alt={name} loading="lazy" decoding="async" />
              <PenMark kind="oval" seed={80} padX={9} padY={9} />
            </div>
          )}
          <SectionHeading text={thanks} seed={16} className="mgn-thanks-title" />
          {email && (
            <div className="mgn-touch">
              <b>Get in touch:</b>
              <button className="mgn-email" onClick={copy} aria-label={"Copy " + email}>
                {email}
                <PenMark kind="under" seed={81} padX={1} padY={7} />
                <span className="mgn-copied" data-on={copied} aria-live="polite">
                  {copied ? "copied!" : ""}
                </span>
              </button>
            </div>
          )}
          {links.length > 0 && (
            <div className="mgn-links">
              {links.map((l, i) => (
                <a key={i} href={l.href} target="_blank" rel="noreferrer">
                  {l.label}
                  <PenMark kind="under" seed={90 + i} padX={1} padY={5} />
                </a>
              ))}
            </div>
          )}
        </div>
        <div className="mgn-letter mgn-hand" data-ink>
          {paras.map((t, i) => (
            <p key={i} className="mgn-write-v">
              {t}
            </p>
          ))}
          {signature && (
            <span className="mgn-signature">
              <span className="mgn-write">{signature}</span>
              <PenMark kind="under" seed={82} padX={4} padY={9} />
            </span>
          )}
        </div>
      </div>
      <footer className="mgn-foot">
        <span>
          {title} {year}
        </span>
        <span>{docLabel}</span>
        <span>{name}</span>
        <button onClick={onTop}>
          back to top
          <svg viewBox="0 0 16 22" width="14" height="20" className="mgn-ink" aria-hidden="true">
            <path d="M8 20C6 14 10 8 8 3" />
            <path d="M3 8l5-5 5 5" />
          </svg>
        </button>
      </footer>
    </PaperSheet>
  )
}
