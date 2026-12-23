import type {
  DesignBook,
  EducationItem,
  FunFact,
  LanguageSkill,
  PortfolioColors,
  PortfolioProject,
  PortfolioSectionKey,
  PortfolioTool,
  SocialLink,
  TraitSpot,
} from "../types"

const UNSPLASH_BASE = "https://images.unsplash.com/photo-"

export const DEFAULT_FONT_STYLESHEET =
  "https://fonts.googleapis.com/css2?family=Caveat:wght@400;500;600;700&family=DM+Serif+Display:ital@0;1&family=Poppins:wght@300;400;500;600&display=swap"

export const DEFAULT_COLORS: Required<PortfolioColors> = {
  paper: "#ecebe7",
  night: "#2b2b2e",
  ink: "#242426",
  pen: "#7d84ef",
}

export const ORBIT_TILT = (-18 * Math.PI) / 180

export const TRAIT_SPOTS: TraitSpot[] = [
  { at: [104, 40], a: [122, 60], b: [150, 94], bend: 0.22 },
  { at: [398, 38], a: [380, 58], b: [352, 94], bend: -0.22 },
  { at: [64, 226], a: [84, 248], b: [126, 262], bend: -0.3 },
  { at: [438, 300], a: [418, 282], b: [374, 270], bend: -0.28 },
  { at: [112, 488], a: [130, 468], b: [158, 438], bend: 0.25 },
  { at: [392, 490], a: [372, 470], b: [342, 440], bend: -0.25 },
]

export const DEFAULT_PROJECTS: PortfolioProject[] = [
  {
    name: "Pirouette",
    tagline: "Learn the choreography, one count at a time.",
    kind: "UX/UI · Mobile app",
    year: "2025",
    summary:
      "My first solo project: a dance-learning app designed from scratch. Instead of another video library, I mapped [how dancers actually rehearse] — count by count, mirrored, slowed down — and built the flow around *practising between classes*.",
    challenge: "Pick, learn and practise a choreography without a teacher in the room.",
    note: "tested with my old dance crew!",
    images: [UNSPLASH_BASE + "1547153760-18fc86324498", UNSPLASH_BASE + "1508700929628-666bc8bd84ea", UNSPLASH_BASE + "1518834107812-67b0b7c58434"],
    screens: ["feed", "cover", "detail"],
    accent: "#e2455f",
    tag: "self taught",
  },
  {
    name: "Verde",
    tagline: "Tiny habits, kindly kept.",
    kind: "UX research · Design sprint",
    year: "2025",
    summary:
      "A self-care app from our bootcamp's final ten-day sprint. Interviews showed people [feel guilty when they miss a day], so Verde never counts what you skipped — it celebrates *small streaks* and suggests a softer plan.",
    challenge: "Keep people coming back without a single guilt-trip notification.",
    note: "my favourite insight came from interview #9",
    stats: [
      { value: 431, label: "people surveyed" },
      { value: 49.5, decimals: 1, suffix: "%", label: "drop a habit app in week one" },
      { value: 14, label: "in-depth interviews" },
    ],
    images: [UNSPLASH_BASE + "1544367567-0f2fcb009e0b", UNSPLASH_BASE + "1505576399279-565b52d4ac71", UNSPLASH_BASE + "1506126613408-eca07ce68773"],
    screens: ["stats", "cover", "feed"],
    accent: "#3f8f6b",
    tag: "team sprint",
  },
  {
    name: "Bookworm",
    tagline: "Your shelf, finally in order.",
    kind: "Redesign · Information architecture",
    year: "2024",
    summary:
      "A redesign of the reading tracker I open every day. Readers loved the community but [got lost in the navigation]. I rebuilt the information architecture around *the shelf, not the feed*, and gave reviews room to breathe.",
    challenge: "Make the most important features findable in two taps or fewer.",
    note: "card sorting with 12 readers",
    images: [UNSPLASH_BASE + "1544947950-fa07a98d237f", UNSPLASH_BASE + "1495446815901-a7297e633e8d", UNSPLASH_BASE + "1532012197267-da84d127e765"],
    screens: ["detail", "feed", "cover"],
    accent: "#b4612a",
    tag: "redesign",
  },
  {
    name: "Second Hem",
    tagline: "Pre-loved pieces, made to last.",
    kind: "E-commerce · Mobile app",
    year: "2024",
    summary:
      "An e-commerce app that helps people shop *second-hand and sustainable* fashion. Shoppers wanted to buy consciously but didn't trust a stranger's wardrobe — clear [condition grades and repair notes] made the difference.",
    challenge: "Build trust in second-hand clothes before anyone sees them in person.",
    stats: [
      { value: 6, label: "rounds of usability tests" },
      { value: 32, suffix: "%", label: "faster checkout" },
    ],
    images: [UNSPLASH_BASE + "1490481651871-ab68de25d43d", UNSPLASH_BASE + "1515886657613-9f3515b0c78f", UNSPLASH_BASE + "1445205170230-053b83016050"],
    screens: ["cover", "detail", "feed"],
    accent: "#6d7138",
    tag: "e-commerce",
  },
  {
    name: "Muse",
    tagline: "Every reference, one calm place.",
    kind: "Passion project · iOS",
    year: "2023",
    summary:
      "Designers save inspiration everywhere and find it nowhere. Muse makes it easy to *save, sort and share* references, then [rediscover them by colour and mood] — so nobody loses the picture they saw last Tuesday.",
    challenge: "Turn a chaotic camera roll into a moodboard you'd actually show a client.",
    note: "built the prototype in a weekend",
    images: [UNSPLASH_BASE + "1541961017774-22349e4a1262", UNSPLASH_BASE + "1579783902614-a3fb3927b6a5", UNSPLASH_BASE + "1513364776144-60967b0f800f"],
    screens: ["feed", "detail", "stats"],
    accent: "#6f5cf0",
    tag: "passion project",
  },
]

export const PORTFOLIO_DEFAULTS = {
  name: "Aurelia Sorel",
  role: "UX/UI Designer",
  year: "2026",
  location: "Paris",
  title: "Portfolio",
  docLabel: "Curriculum Vitae",
  portrait: UNSPLASH_BASE + "1580489944761-15a19d654956",
  traits: ["creative", "detail-oriented", "sociable", "empathic", "fast learner", "motivated"],
  greeting: "Hello.",
  bio:
    "I'm a junior UX/UI designer based in Paris. I get to combine my love for technology with my passion for art and design. I enjoy using my *creativity and problem-solving skills* to build digital experiences that don't just look good but work seamlessly for the people using them. When I'm not designing, you'll find me in the city's museums and galleries looking for inspiration. I believe [continuous learning is the key], and I'm always on the lookout for a fresh challenge.",
  educationIntro:
    "Final year of my bachelor's. My classes are done, so I can work full-time between my last two exams.",
  education: [
    { title: "UX/UI Design Bootcamp", place: "Ironhack, Paris", period: "2025" },
    { title: "Google UX Design Certificate", place: "Coursera", period: "2024" },
    { title: "Erasmus — Études visuelles", place: "Université Paris 8", period: "2023", circled: true },
    { title: "B.A. Multimedia Sciences & Technologies", place: "University of Udine", period: "2021 — 26", circled: true },
  ] as EducationItem[],
  cvUrl: "https://example.com/aurelia-sorel-cv.pdf",
  cvNote: "my curriculum vitae",
  languages: [
    { name: "Italian", level: "native", value: 1 },
    { name: "French", level: "B2", value: 0.72 },
    { name: "English", level: "C1", value: 0.86 },
  ] as LanguageSkill[],
  tools: [
    { name: "Photoshop", mark: "Ps", bg: "#001e36", fg: "#31a8ff", note: "photo retouching since I was 14" },
    { name: "Illustrator", mark: "Ai", bg: "#330000", fg: "#ff9a00", note: "icons, posters, the occasional logo" },
    { name: "Figma", mark: "figma", bg: "#1e1e1e", fg: "#ffffff", note: "where I live, nine to five" },
    { name: "HTML", mark: "</>", bg: "#e44d26", fg: "#ffffff", note: "enough to talk to developers" },
    { name: "CSS", mark: "{ }", bg: "#264de4", fg: "#ffffff", note: "grid, flex & a lot of patience" },
  ] as PortfolioTool[],
  toolNote: "I'm always studying my tools",
  skillsIntro:
    "Understanding and applying visual and interaction design principles, with accessibility and inclusive design as a starting point, not a checklist.",
  skills: [
    "UX Research",
    "Information Architecture",
    "Competitor Analysis",
    "Design Systems",
    "Personas",
    "Moodboards",
    "Empathy Maps",
    "Wireframes",
    "User Journeys",
    "High-fidelity Prototypes",
    "User Flows",
    "Mock-ups",
  ],
  books: [
    { title: "The Design of Everyday Things", color: "#c9473b" },
    { title: "Don't Make Me Think", color: "#2f3b52" },
    { title: "Refactoring UI", color: "#d9a441" },
    { title: "Grid Systems", color: "#f2efe8" },
    { title: "Steal Like an Artist", color: "#1f1f21" },
  ] as DesignBook[],
  booksNote: "my books about design",
  projectsNote: "Hard skills? You'll find them all in here",
  facts: [
    { doodle: "guitar", text: "I play guitar — badly, but with feeling" },
    { doodle: "dumbbell", text: "7am lifting is my best debugging time" },
    { doodle: "plane", text: "Lived in three countries before 25" },
    { doodle: "coffee", text: "Oat flat white, no sugar, every day" },
    { doodle: "cat", text: "My cat Pixel reviews all my wireframes" },
    { doodle: "music", text: "47 concerts and counting" },
  ] as FunFact[],
  factsNote: "the things that never fit on a CV",
  contactHeading: "Get in touch.",
  contactNote: "my inbox is always open",
  contactIntro:
    "I'm currently *open to junior UX/UI roles* and [collaborative product sprints] in Paris or remote. Whether you have an opening on your team, a question about a case study, or just want to trade book notes — send a line.",
  availability: "Available full-time · Paris or remote",
  contactTopics: ["Full-time role", "Product sprint", "Portfolio feedback", "Coffee chat"],
  thanks: "Thank you",
  email: "aurelia.sorel@example.com",
  links: [
    { label: "Behance", href: "https://www.behance.net" },
    { label: "Dribbble", href: "https://dribbble.com" },
    { label: "LinkedIn", href: "https://www.linkedin.com" },
  ] as SocialLink[],
  letter:
    "While I may be a junior with limited experience, I've got a passion for design and a drive to learn and grow.\n\nI'm not afraid of new challenges, and I'm confident that my creativity and curiosity would make me a valuable addition to your team.\n\nI know it may be a leap to take a chance on me, but with the right guidance I believe I can become the best designer you've ever hired.",
  sections: ["cover", "hello", "education", "skills", "projects", "cases", "facts", "contact", "thanks"] as PortfolioSectionKey[],
}

export const SECTION_LABELS: Record<string, string> = {
  cover: "cover",
  hello: "hello",
  education: "education",
  skills: "skills",
  projects: "projects",
  cases: "case studies",
  facts: "fun facts",
  contact: "get in touch",
  thanks: "thank you",
}
