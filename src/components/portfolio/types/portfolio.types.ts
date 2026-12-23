/** Supported mock screen layouts inside a phone frame. */
export type PhoneScreenVariant = "cover" | "feed" | "detail" | "stats"

/** Available hand-drawn doodle icons for Fun Facts and decorations. */
export type DoodleKind =
  | "guitar"
  | "dumbbell"
  | "music"
  | "plane"
  | "coffee"
  | "camera"
  | "plant"
  | "book"
  | "headphones"
  | "globe"
  | "cat"
  | "pencil"
  | "mountain"
  | "heart"

export type ProjectStat = {
  value: number
  decimals?: number
  suffix?: string
  label: string
}

export type PortfolioProject = {
  name: string
  /** One line for the phone cover screen. */
  tagline?: string
  /** e.g. "UX/UI · Mobile app". */
  kind?: string
  year?: string
  /** A paragraph. *phrase* gets a pen underline, [phrase] a pen oval. */
  summary: string
  /** A handwritten callout next to the summary. */
  challenge?: string
  /** A handwritten aside beside the phones. */
  note?: string
  /** Up to three numbers that count up and get circled. */
  stats?: ProjectStat[]
  /** Photos used inside the phone screens, in order. */
  images: string[]
  /** Which mock screens the three phones show. */
  screens?: PhoneScreenVariant[]
  /** The app's own UI colour inside the screens. */
  accent?: string
  /** Sheet colour; defaults alternate night / paper. */
  tone?: "paper" | "night"
  /** A handwritten tag written above its phone on the Projects sheet. */
  tag?: string
  href?: string
}

export type PortfolioTool = {
  name: string
  mark: string
  bg: string
  fg: string
  note?: string
}

export type EducationItem = {
  title: string
  place?: string
  period?: string
  circled?: boolean
}

export type LanguageSkill = {
  name: string
  level: string
  value: number
}

export type FunFact = {
  doodle: DoodleKind
  text: string
}

export type SocialLink = {
  label: string
  href: string
}

export type DesignBook = {
  title: string
  color: string
}

export type PortfolioSectionKey =
  | "cover"
  | "hello"
  | "education"
  | "skills"
  | "projects"
  | "cases"
  | "facts"
  | "contact"
  | "thanks"

export type PortfolioColors = {
  paper?: string
  night?: string
  ink?: string
  pen?: string
}

export type PortfolioFonts = {
  href?: string | null
  display?: string
  hand?: string
  body?: string
}

export type MarginaliaPortfolioProps = {
  name?: string
  role?: string
  year?: string
  location?: string
  /** The giant cover word. */
  title?: string
  /** Middle of the top bar. */
  docLabel?: string
  /** Portrait photo URL; shown in greyscale, colour on hover. */
  portrait?: string
  /** Handwritten words around the portrait, each with an arrow pointing in. */
  traits?: string[]
  greeting?: string
  /** *phrase* gets a pen underline, [phrase] a pen oval. */
  bio?: string
  educationIntro?: string
  education?: EducationItem[]
  /** What the QR code opens; null hides the code. */
  cvUrl?: string | null
  cvNote?: string
  languages?: LanguageSkill[]
  tools?: PortfolioTool[]
  toolNote?: string
  skillsIntro?: string
  skills?: string[]
  books?: DesignBook[]
  booksNote?: string
  projectsNote?: string
  projects?: PortfolioProject[]
  facts?: FunFact[]
  /** A handwritten line beside the Fun Facts heading. */
  factsNote?: string
  contactHeading?: string
  contactNote?: string
  /** *phrase* gets a pen underline, [phrase] a pen oval. */
  contactIntro?: string
  availability?: string
  contactTopics?: string[]
  thanks?: string
  email?: string
  links?: SocialLink[]
  /** The closing letter; blank lines split paragraphs. */
  letter?: string
  signature?: string
  /** Which sheets to show, in order. */
  sections?: PortfolioSectionKey[]
  colors?: PortfolioColors
  /** href: a stylesheet for the faces below (null loads nothing). */
  fonts?: PortfolioFonts
  /** The ink trail on the cover. */
  inkTrail?: boolean
  /** One "screen" of the portfolio — every sheet is at least this tall. */
  height?: string
  className?: string
}

/* ---------------------------------------------------------------- internal */

export type Point2D = [number, number]

export type TextMarkRun = {
  text: string
  mark: "" | "under" | "oval"
}

export type PenMarkKind = "oval" | "under" | "box"

export type SheetTone = "paper" | "night"

export type SheetInfo = {
  id: string
  label: string
  tone: SheetTone
  morph: boolean
}

export type SheetDescriptor = {
  info: SheetInfo
  kind: PortfolioSectionKey
  index: number
}

export type TraitSpot = {
  at: Point2D
  a: Point2D
  b: Point2D
  bend: number
}
