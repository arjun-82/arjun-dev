import * as React from "react"
import "./styles/PortfolioBase.css"
import { TopNavigation } from "./components/navigation"
import { DEFAULT_COLORS, DEFAULT_FONT_STYLESHEET, DEFAULT_PROJECTS, PORTFOLIO_DEFAULTS, SECTION_LABELS } from "./constants"
import { usePortfolioAnimations, useScrollNavigation } from "./hooks"
import {
  CaseStudySection,
  CoverSection,
  EducationSection,
  FactsSection,
  GetInTouchSection,
  HelloSection,
  ProjectsSection,
  SkillsSection,
  ThanksSection,
} from "./sections"
import type { MarginaliaPortfolioProps, PortfolioSectionKey, SheetDescriptor, SheetTone } from "./types"
import { capitalize } from "./utils"
import "./styles/PortfolioResponsive.css"

/**
 * Marginalia Portfolio — a designer's CV laid out like a printed portfolio
 * annotated with a pen. Paper and night sheets alternate, with GSAP ScrollTrigger
 * and MorphSVG driving handwriting, doodles, phone deals, case-study parallax,
 * and section navigation.
 */
export default function MarginaliaPortfolio(props: MarginaliaPortfolioProps) {
  const {
    name = PORTFOLIO_DEFAULTS.name,
    role = PORTFOLIO_DEFAULTS.role,
    year = PORTFOLIO_DEFAULTS.year,
    location = PORTFOLIO_DEFAULTS.location,
    title = PORTFOLIO_DEFAULTS.title,
    docLabel = PORTFOLIO_DEFAULTS.docLabel,
    portrait = PORTFOLIO_DEFAULTS.portrait,
    traits = PORTFOLIO_DEFAULTS.traits,
    greeting = PORTFOLIO_DEFAULTS.greeting,
    bio = PORTFOLIO_DEFAULTS.bio,
    educationIntro = PORTFOLIO_DEFAULTS.educationIntro,
    education = PORTFOLIO_DEFAULTS.education,
    cvNote = PORTFOLIO_DEFAULTS.cvNote,
    languages = PORTFOLIO_DEFAULTS.languages,
    tools = PORTFOLIO_DEFAULTS.tools,
    toolNote = PORTFOLIO_DEFAULTS.toolNote,
    skillsIntro = PORTFOLIO_DEFAULTS.skillsIntro,
    skills = PORTFOLIO_DEFAULTS.skills,
    books = PORTFOLIO_DEFAULTS.books,
    booksNote = PORTFOLIO_DEFAULTS.booksNote,
    projectsNote = PORTFOLIO_DEFAULTS.projectsNote,
    projects = DEFAULT_PROJECTS,
    facts = PORTFOLIO_DEFAULTS.facts,
    factsNote = PORTFOLIO_DEFAULTS.factsNote,
    contactHeading = PORTFOLIO_DEFAULTS.contactHeading,
    contactNote = PORTFOLIO_DEFAULTS.contactNote,
    contactIntro = PORTFOLIO_DEFAULTS.contactIntro,
    availability = PORTFOLIO_DEFAULTS.availability,
    contactTopics = PORTFOLIO_DEFAULTS.contactTopics,
    thanks = PORTFOLIO_DEFAULTS.thanks,
    email = PORTFOLIO_DEFAULTS.email,
    links = PORTFOLIO_DEFAULTS.links,
    letter = PORTFOLIO_DEFAULTS.letter,
    sections = PORTFOLIO_DEFAULTS.sections,
    inkTrail = true,
    height = "100svh",
    className,
  } = props

  const cvUrl = props.cvUrl === undefined ? PORTFOLIO_DEFAULTS.cvUrl : props.cvUrl
  const signature = props.signature ?? name
  const colors = { ...DEFAULT_COLORS, ...props.colors }
  const fonts = props.fonts || {}
  const fontHref = fonts.href === undefined ? DEFAULT_FONT_STYLESHEET : fonts.href

  const rootRef = React.useRef<HTMLDivElement | null>(null)
  const secRef = React.useRef<HTMLSpanElement | null>(null)

  const sheets: SheetDescriptor[] = []
  let prev = ""
  const pushSheet = (kind: PortfolioSectionKey, id: string, label: string, tone: SheetTone, index = 0) => {
    sheets.push({ kind, index, info: { id, label, tone, morph: tone === "night" && prev !== "night" } })
    prev = tone
  }

  for (const s of sections) {
    if (s === "cases") {
      projects.forEach((p, i) => pushSheet("cases", "case-" + i, p.name.toLowerCase(), p.tone || (i % 2 === 0 ? "night" : "paper"), i))
    } else if (s === "projects") {
      if (projects.length) pushSheet(s, s, SECTION_LABELS[s], "night")
    } else if (s === "facts") {
      if (facts.length) pushSheet(s, s, SECTION_LABELS[s], "night")
    } else {
      pushSheet(s, s, SECTION_LABELS[s] || s, "paper")
    }
  }

  const animKey = sheets.map((s) => s.info.id + s.info.tone).join("|") + "|" + traits.length + "|" + facts.length

  const { jumpToSection, scrollToTop } = useScrollNavigation(rootRef)
  usePortfolioAnimations(rootRef, secRef, animKey)

  const style = {
    "--mgn-paper": colors.paper,
    "--mgn-night": colors.night,
    "--mgn-ink": colors.ink,
    "--mgn-pen": colors.pen,
    "--mgn-h": height,
    "--mgn-display": fonts.display || "'DM Serif Display', 'Bodoni 72', Didot, Georgia, serif",
    "--mgn-hand": fonts.hand || "Caveat, 'Bradley Hand', 'Segoe Print', 'Comic Sans MS', cursive",
    "--mgn-body": fonts.body || "Poppins, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif",
  } as React.CSSProperties

  const navItems = sheets.map((s) => ({
    id: s.info.id,
    label: s.kind === "cases" ? projects[s.index].name : capitalize(s.info.label),
  }))
  let caseCounter = 0

  return (
    <div ref={rootRef} className={"mgn-root" + (className ? " " + className : "")} style={style}>
      {fontHref && <link rel="stylesheet" href={fontHref} />}
      <TopNavigation year={year} docLabel={docLabel} name={name} items={navItems} secRef={secRef} onJump={jumpToSection} />
      {sheets.map(({ info, kind, index }) => {
        switch (kind) {
          case "cover":
            return (
              <CoverSection
                key={info.id}
                info={info}
                title={title}
                name={name}
                role={role}
                year={year}
                location={location}
                docLabel={docLabel}
                inkTrail={inkTrail}
              />
            )
          case "hello":
            return <HelloSection key={info.id} info={info} portrait={portrait} traits={traits} greeting={greeting} bio={bio} name={name} />
          case "education":
            return (
              <EducationSection
                key={info.id}
                info={info}
                intro={educationIntro}
                education={education}
                cvUrl={cvUrl}
                cvNote={cvNote}
                languages={languages}
              />
            )
          case "skills":
            return (
              <SkillsSection
                key={info.id}
                info={info}
                tools={tools}
                toolNote={toolNote}
                intro={skillsIntro}
                skills={skills}
                books={books}
                booksNote={booksNote}
              />
            )
          case "projects":
            return (
              <ProjectsSection
                key={info.id}
                info={info}
                projects={projects}
                note={projectsNote}
                onOpen={(projectIdx) => jumpToSection("case-" + projectIdx)}
              />
            )
          case "cases":
            return (
              <CaseStudySection
                key={info.id}
                info={info}
                project={projects[index]}
                index={index}
                flip={caseCounter++ % 2 === 1}
              />
            )
          case "facts":
            return <FactsSection key={info.id} info={info} facts={facts} note={factsNote} />
          case "contact":
            return (
              <GetInTouchSection
                key={info.id}
                info={info}
                heading={contactHeading}
                note={contactNote}
                intro={contactIntro}
                availability={availability}
                topics={contactTopics}
                email={email}
                location={location}
                recipientName={name}
              />
            )
          case "thanks":
            return (
              <ThanksSection
                key={info.id}
                info={info}
                thanks={thanks}
                portrait={portrait}
                name={name}
                email={email}
                links={links}
                letter={letter}
                signature={signature}
                title={title}
                year={year}
                docLabel={docLabel}
                onTop={scrollToTop}
              />
            )
          default:
            return null
        }
      })}
    </div>
  )
}
