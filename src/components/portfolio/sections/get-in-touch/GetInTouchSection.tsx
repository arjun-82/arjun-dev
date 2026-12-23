import * as React from "react"
import { DoodleIcon, HandArrow, MarkedText, PaperSheet, PenMark, SectionHeading } from "../../components/primitives"
import type { SheetInfo } from "../../types"
import "./GetInTouchSection.css"

type GetInTouchSectionProps = {
  info: SheetInfo
  heading: string
  note: string
  intro: string
  availability: string
  topics: string[]
  email: string
  location: string
  recipientName: string
}

type EnquiryResponse = {
  success?: boolean
  message?: string
  id?: string
}

const ENQUIRY_ENDPOINT = import.meta.env.VITE_ENQUIRY_URL || "/send-enquiry"

export function GetInTouchSection({
  info,
  heading,
  note,
  intro,
  availability,
  topics,
  email,
  location,
  recipientName,
}: GetInTouchSectionProps) {
  const [selectedTopic, setSelectedTopic] = React.useState(topics[0] || "")
  const [senderName, setSenderName] = React.useState("")
  const [senderEmail, setSenderEmail] = React.useState("")
  const [senderPhone, setSenderPhone] = React.useState("")
  const [message, setMessage] = React.useState("")
  const [error, setError] = React.useState("")
  const [isSending, setIsSending] = React.useState(false)
  const [submitted, setSubmitted] = React.useState(false)
  const [emailCopied, setEmailCopied] = React.useState(false)
  const [noteCopied, setNoteCopied] = React.useState(false)

  const copyEmailTimer = React.useRef(0)
  const copyNoteTimer = React.useRef(0)

  React.useEffect(() => {
    return () => {
      window.clearTimeout(copyEmailTimer.current)
      window.clearTimeout(copyNoteTimer.current)
    }
  }, [])

  const copyAddress = () => {
    if (!email) return
    const markCopied = () => {
      setEmailCopied(true)
      window.clearTimeout(copyEmailTimer.current)
      copyEmailTimer.current = window.setTimeout(() => setEmailCopied(false), 1800)
    }
    const openMail = () => {
      window.location.href = "mailto:" + email
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(email).then(markCopied, openMail)
    else openMail()
  }

  const buildMailtoHref = () => {
    const subject = selectedTopic ? `[${selectedTopic}] Hello ${recipientName}` : `Hello ${recipientName}`
    const phoneLine = senderPhone.trim() ? `\nPhone: ${senderPhone.trim()}` : ""
    const body = `${message.trim()}\n\n— ${senderName.trim()}${senderEmail.trim() ? ` (${senderEmail.trim()})` : ""}${phoneLine}`
    return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  const copyDraft = () => {
    const phoneLine = senderPhone.trim() ? `\nPhone: ${senderPhone.trim()}` : ""
    const text = `Topic: ${selectedTopic || "General"}\nFrom: ${senderName} <${senderEmail}>${phoneLine}\n\n${message}`
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(() => {
        setNoteCopied(true)
        window.clearTimeout(copyNoteTimer.current)
        copyNoteTimer.current = window.setTimeout(() => setNoteCopied(false), 1800)
      })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (isSending) return

    const trimmedName = senderName.trim()
    const trimmedEmail = senderEmail.trim()
    const trimmedPhone = senderPhone.trim()
    const trimmedMessage = message.trim()

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError("please jot down your name, email and a quick note")
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("that email looks slightly off — could you double-check it?")
      return
    }

    setError("")
    setIsSending(true)

    try {
      const response = await fetch(ENQUIRY_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          phone: trimmedPhone || undefined,
          topic: selectedTopic || undefined,
          message: trimmedMessage,
        }),
      })

      const data = (await response.json().catch(() => null)) as EnquiryResponse | null

      if (!response.ok || !data?.success) {
        setError(data?.message || "couldn't reach the mail server — try emailing directly")
        return
      }

      setSubmitted(true)
    } catch {
      setError("couldn't reach the mail server — try emailing directly")
    } finally {
      setIsSending(false)
    }
  }

  const resetForm = () => {
    setSubmitted(false)
    setMessage("")
    setError("")
  }

  return (
    <PaperSheet info={info}>
      <div className="mgn-contact">
        <div>
          <div className="mgn-contact-head">
            <SectionHeading text={heading} seed={17} />
            {note && (
              <div className="mgn-contact-note mgn-hand" data-ink>
                <svg viewBox="0 0 50 34" className="mgn-ink" aria-hidden="true">
                  <HandArrow a={[46, 8]} b={[6, 26]} bend={-0.3} head={7} />
                </svg>
                <span className="mgn-write">{note}</span>
              </div>
            )}
          </div>

          {intro && (
            <p className="mgn-p mgn-contact-intro" data-ink>
              <MarkedText text={intro} seed={310} />
            </p>
          )}

          {availability && (
            <div className="mgn-contact-status mgn-mk" data-ink>
              <span className="mgn-contact-dot" aria-hidden="true" />
              <span>{availability}</span>
              <PenMark kind="oval" seed={85} padX={8} padY={4} />
            </div>
          )}

          <div className="mgn-contact-meta" data-rise>
            {email && (
              <div className="mgn-contact-row">
                <span className="mgn-contact-k">Direct email</span>
                <button type="button" className="mgn-email" onClick={copyAddress} aria-label={"Copy " + email}>
                  {email}
                  <PenMark kind="under" seed={86} padX={1} padY={7} />
                  <span className="mgn-copied" data-on={emailCopied} aria-live="polite">
                    {emailCopied ? "copied!" : ""}
                  </span>
                </button>
              </div>
            )}
            {location && (
              <div className="mgn-contact-row">
                <span className="mgn-contact-k">Based in</span>
                <span className="mgn-contact-v">{location}</span>
              </div>
            )}
          </div>
        </div>

        <div className="mgn-contact-card" data-ink data-rise>
          <PenMark kind="box" seed={87} padX={8} padY={8} />
          <div className="mgn-contact-card-head">
            <span className="mgn-contact-card-title mgn-hand">
              <span className="mgn-write">send a quick note</span>
            </span>
            <DoodleIcon kind="plane" />
          </div>

          {submitted ? (
            <div className="mgn-sent" aria-live="polite">
              <div className="mgn-sent-title mgn-hand">
                Note sent to {recipientName}!
              </div>
              <p className="mgn-p mgn-muted">
                Thanks, {senderName}. Your enquiry has been delivered — I&apos;ll get back to you soon.
              </p>
              <div className="mgn-sent-actions">
                <button type="button" className="mgn-sent-link" onClick={copyDraft}>
                  {noteCopied ? "copied note!" : "copy a copy"}
                  <PenMark kind="under" seed={89} padX={1} padY={5} />
                </button>
                <button type="button" className="mgn-sent-reset" onClick={resetForm}>
                  write another
                </button>
              </div>
            </div>
          ) : (
            <form className="mgn-form" onSubmit={handleSubmit} noValidate>
              {topics.length > 0 && (
                <div className="mgn-topics" role="radiogroup" aria-label="Inquiry topic">
                  {topics.map((topic) => {
                    const active = selectedTopic === topic
                    return (
                      <button
                        key={topic}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        className="mgn-topic"
                        data-active={active}
                        onClick={() => setSelectedTopic(topic)}
                      >
                        {topic}
                      </button>
                    )
                  })}
                </div>
              )}

              <div className="mgn-field">
                <label htmlFor="mgn-contact-name">Your name</label>
                <input
                  id="mgn-contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Alex Mercer"
                  value={senderName}
                  onChange={(e) => {
                    setSenderName(e.target.value)
                    if (error) setError("")
                  }}
                />
              </div>

              <div className="mgn-field-row">
                <div className="mgn-field">
                  <label htmlFor="mgn-contact-email">Email address</label>
                  <input
                    id="mgn-contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="alex@studio.com"
                    value={senderEmail}
                    onChange={(e) => {
                      setSenderEmail(e.target.value)
                      if (error) setError("")
                    }}
                  />
                </div>

                <div className="mgn-field">
                  <label htmlFor="mgn-contact-phone">Phone (optional)</label>
                  <input
                    id="mgn-contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+91 98765 43210"
                    value={senderPhone}
                    onChange={(e) => setSenderPhone(e.target.value)}
                  />
                </div>
              </div>

              <div className="mgn-field">
                <label htmlFor="mgn-contact-message">Message</label>
                <textarea
                  id="mgn-contact-message"
                  name="message"
                  placeholder="Tell me a little about the team, timeline, or idea..."
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value)
                    if (error) setError("")
                  }}
                />
              </div>

              {error && (
                <div className="mgn-form-err mgn-hand" role="alert">
                  <span>{error}</span>
                  {email && senderName.trim() && senderEmail.trim() && message.trim() && (
                    <a className="mgn-form-fallback" href={buildMailtoHref()}>
                      open in mail app
                    </a>
                  )}
                </div>
              )}

              <div className="mgn-form-actions">
                <button type="submit" className="mgn-send" disabled={isSending}>
                  {isSending ? "sending..." : "send note"}
                  <svg viewBox="0 0 38 18" className="mgn-ink" aria-hidden="true">
                    <path d="M2 10c9-3 21-3 33-1" />
                    <path d="M28 4l7 5-7 5" />
                  </svg>
                </button>
                <span className="mgn-form-hint">Usually replies within 24 hours</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </PaperSheet>
  )
}
