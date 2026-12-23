// import type { MarginaliaPortfolioProps } from "@/components/portfolio"
// import { PERIWINKLE_THEME } from "./themes"

// const UNSPLASH_BASE = "https://images.unsplash.com/photo-"

// /** Primary portfolio content and visual configuration for a Flutter Developer. */
// export const PORTFOLIO_DATA: MarginaliaPortfolioProps = {
//   name: "Arjun",
//   role: "Flutter Developer",
//   year: "2026",
//   location: "Bengaluru",
//   title: "Portfolio",
//   docLabel: "Curriculum Vitae",
//   portrait: UNSPLASH_BASE + "1534528741775-53994a69daeb",
//   traits: ["clean architecture", "60fps obsessed", "pixel-accurate", "curious", "pragmatic", "collaborative"],
//   greeting: "Hello.",
//   bio: "I'm a Flutter developer building cross-platform mobile apps for iOS and Android from a single, maintainable codebase. I care deeply about *responsive 60fps UI, clean architecture, and predictable state* — turning Figma specs into widgets that feel genuinely native. Outside shipping apps, you'll find me exploring custom shaders, contributing to open-source packages, and believing [good developer experience ships better products].",
//   educationIntro:
//     "Computer science foundation paired with hands-on production experience shipping cross-platform mobile apps.",
//   education: [
//     { title: "Flutter & Dart Production Engineering", place: "Mobile Architecture Track", period: "2025", circled: true },
//     { title: "Firebase & Cloud-Native Mobile Systems", place: "Google Cloud Skills", period: "2024" },
//     { title: "iOS & Android Platform Channels Workshop", place: "Mobile Guild", period: "2024" },
//     { title: "B.Tech in Computer Science & Engineering", place: "Institute of Technology", period: "2020 — 24", circled: true },
//   ],
//   cvUrl: "https://example.com/arjun-flutter-cv.pdf",
//   cvNote: "my curriculum vitae",
//   languages: [
//     { name: "English", level: "C2", value: 0.96 },
//     { name: "Hindi", level: "native", value: 1 },
//     { name: "Malayalam", level: "native", value: 1 },
//   ],
//   tools: [
//     { name: "Flutter", mark: "flutter", bg: "#0f172a", fg: "#54c5f8", note: "cross-platform UI at 60–120fps" },
//     { name: "Dart", mark: "dart", bg: "#0b192c", fg: "#2bb7f6", note: "sound null-safety, isolates & clean models" },
//     { name: "React", mark: "react", bg: "#20232a", fg: "#61dafb", note: "component-driven web apps & TypeScript" },
//     { name: "Firebase", mark: "firebase", bg: "#1a1f2b", fg: "#ffca28", note: "auth, Firestore, FCM & Crashlytics" },
//     { name: "Figma", mark: "figma", bg: "#1e1e1e", fg: "#ffffff", note: "turning design tokens into custom widgets" },
//     { name: "Git", mark: "git", bg: "#1e1e1e", fg: "#f05032", note: "clean PRs, code reviews & Codemagic CI" },
//   ],
//   toolNote: "hover a tool to see how I use it",
//   skillsIntro:
//     "Writing testable Dart and TypeScript across Flutter mobile apps and React web interfaces, with smooth custom animations and offline-first persistence.",
//   skills: [
//     "Flutter & Dart",
//     "React & TypeScript",
//     "Riverpod & BLoC",
//     "Clean Architecture",
//     "REST & GraphQL APIs",
//     "CustomPainter & Canvas",
//     "Implicit & Hero Motion",
//     "Firebase & Supabase",
//     "Offline-First (Drift / Hive)",
//     "Method & Event Channels",
//     "State & Hook Patterns",
//     "Unit & Widget Testing",
//     "CI/CD (Codemagic)",
//     "App Store & Play Store",
//   ],
//   books: [
//     { title: "Flutter Apprentice", color: "#02569B" },
//     { title: "Clean Architecture", color: "#2f3b52" },
//     { title: "Dart Apprentice", color: "#0175C2" },
//     { title: "The Pragmatic Programmer", color: "#f2efe8" },
//     { title: "Designing Data-Intensive Apps", color: "#1f1f21" },
//   ],
//   booksNote: "on my engineering desk",
//   projectsNote: "Apps I've built & shipped",
//   projects: [
//     {
//       name: "PulsePay",
//       tagline: "Instant expense splitting, zero friction.",
//       kind: "Flutter · Fintech · iOS & Android",
//       year: "2026",
//       summary:
//         "A peer-to-peer expense tracker built with Flutter and Riverpod. Engineered an [offline-first sync queue] with Drift, biometric app lock, and custom CustomPainter spending rings that stay *locked at 60fps* even on budget Android devices.",
//       challenge: "Keep ledger sync conflict-free when users split bills offline while travelling.",
//       note: "built custom sliver headers & haptic gestures",
//       stats: [
//         { value: 99.8, decimals: 1, suffix: "%", label: "crash-free sessions" },
//         { value: 4.8, decimals: 1, label: "Play Store rating" },
//       ],
//       images: [
//         UNSPLASH_BASE + "1506126613408-eca07ce68773",
//         UNSPLASH_BASE + "1505576399279-565b52d4ac71",
//         UNSPLASH_BASE + "1544367567-0f2fcb009e0b",
//       ],
//       screens: ["stats", "cover", "detail"],
//       accent: "#02569B",
//       tag: "shipped",
//     },
//     {
//       name: "Stride",
//       tagline: "Daily habits & workouts, offline-first.",
//       kind: "Flutter · BLoC · Health & Fitness",
//       year: "2025",
//       summary:
//         "A workout and habit companion powered by BLoC and local SQLite persistence. Connected native step counters via [Kotlin & Swift platform channels] and designed *gentle streak animations* that celebrate consistency without clutter.",
//       challenge: "Bridge native HealthKit and Google Fit APIs cleanly through typed Pigeon channels.",
//       note: "zero jank in the weekly progress ring",
//       stats: [
//         { value: 431, label: "beta testers" },
//         { value: 12, suffix: "ms", label: "avg frame build time" },
//         { value: 14, label: "widget test suites" },
//       ],
//       images: [
//         UNSPLASH_BASE + "1544367567-0f2fcb009e0b",
//         UNSPLASH_BASE + "1505576399279-565b52d4ac71",
//         UNSPLASH_BASE + "1506126613408-eca07ce68773",
//       ],
//       screens: ["stats", "cover", "feed"],
//       accent: "#3f8f6b",
//       tag: "platform channels",
//     },
//     {
//       name: "Leafline",
//       tagline: "Your personal library, synced everywhere.",
//       kind: "Flutter · Clean Architecture · Mobile",
//       year: "2025",
//       summary:
//         "A fast reading tracker structured around Clean Architecture and feature-first folders. Features an instant [ISBN barcode camera scanner], go_router deep linking, and *optimistic Firestore updates* so shelving a book feels instantaneous.",
//       challenge: "Render 1,000+ book covers smoothly with minimal memory footprint.",
//       note: "cached thumbnails + custom sliver grid",
//       images: [
//         UNSPLASH_BASE + "1544947950-fa07a98d237f",
//         UNSPLASH_BASE + "1495446815901-a7297e633e8d",
//         UNSPLASH_BASE + "1532012197267-da84d127e765",
//       ],
//       screens: ["detail", "feed", "cover"],
//       accent: "#b4612a",
//       tag: "clean arch",
//     },
//     {
//       name: "ThreadSwap",
//       tagline: "Curated pre-loved marketplace.",
//       kind: "Flutter · E-commerce · iOS & Android",
//       year: "2024",
//       summary:
//         "A peer-to-peer fashion marketplace with real-time Firebase chat, image compression in Dart isolates, and *one-tap Stripe checkout*. Rebuilt the listing flow around [progressive image loading] and instant search filters.",
//       challenge: "Compress and upload multi-photo listings in background isolates without blocking UI.",
//       stats: [
//         { value: 6, label: "production releases" },
//         { value: 38, suffix: "%", label: "faster checkout flow" },
//       ],
//       images: [
//         UNSPLASH_BASE + "1490481651871-ab68de25d43d",
//         UNSPLASH_BASE + "1515886657613-9f3515b0c78f",
//         UNSPLASH_BASE + "1445205170230-053b83016050",
//       ],
//       screens: ["cover", "detail", "feed"],
//       accent: "#6d7138",
//       tag: "e-commerce",
//     },
//     {
//       name: "AuraCanvas",
//       tagline: "Color palettes & moodboards on the go.",
//       kind: "Flutter · CustomPainter · iOS",
//       year: "2024",
//       summary:
//         "A lightweight reference and palette extractor built for mobile creatives. Runs k-means color quantization inside a [background Dart isolate] and exports *Flutter ThemeData snippets* ready to paste into any app.",
//       challenge: "Extract dominant palettes from 12MP photos in under 150ms on-device.",
//       note: "exports ready-to-use ThemeData code",
//       images: [
//         UNSPLASH_BASE + "1541961017774-22349e4a1262",
//         UNSPLASH_BASE + "1579783902614-a3fb3927b6a5",
//         UNSPLASH_BASE + "1513364776144-60967b0f800f",
//       ],
//       screens: ["feed", "detail", "stats"],
//       accent: "#6f5cf0",
//       tag: "open source",
//     },
//   ],
//   factsNote: "off the keyboard",
//   facts: [
//     { doodle: "coffee", text: "Filter coffee first, flutter run second" },
//     { doodle: "headphones", text: "Lo-fi & synthwave while writing widget tests" },
//     { doodle: "camera", text: "Weekend street photography on 35mm" },
//     { doodle: "mountain", text: "Always up for an early-morning trail hike" },
//     { doodle: "cat", text: "My cat inspects every hot-reload session" },
//     { doodle: "guitar", text: "Practising fingerstyle guitar between builds" },
//   ],
//   contactHeading: "Get in touch.",
//   contactNote: "my inbox is always open",
//   contactIntro:
//     "I'm currently *open to Flutter Developer roles* and [cross-platform product builds] in Bengaluru or remote. Whether you're scaling a mobile team, shipping an MVP, or want to chat Dart architecture — send a line.",
//   availability: "Available full-time · Bengaluru or remote",
//   contactTopics: ["Flutter role", "Mobile MVP", "Architecture review", "Coffee chat"],
//   thanks: "Thank you",
//   email: "arjun.flutter@example.com",
//   links: [
//     { label: "GitHub", href: "https://github.com" },
//     { label: "pub.dev", href: "https://pub.dev" },
//     { label: "LinkedIn", href: "https://www.linkedin.com" },
//   ],
//   letter:
//     "Thanks for scrolling through my work — every screen here reflects my focus on fast, thoughtful Flutter engineering.\n\nIf your team cares about smooth 60fps interactions, clean state management, and shipping reliably to both iOS and Android, I'd love to build with you.\n\nDrop a note anytime and let's talk about what you're launching next.",
//   colors: PERIWINKLE_THEME,
// }

import arjunPortrait from "@/assets/ARJUN.PNG"
import type { MarginaliaPortfolioProps } from "@/components/portfolio"
import { PERIWINKLE_THEME } from "./themes"

/** Portfolio content for Arjun C. — Flutter Developer. */
export const PORTFOLIO_DATA: MarginaliaPortfolioProps = {
  name: "Arjun",
  role: "Flutter Developer",
  year: "2026",
  location: "Kozhikode, Kerala",
  title: "Portfolio",
  docLabel: "Curriculum Vitae",

  portrait: arjunPortrait,

  traits: [
    "flutter developer",
    "clean architecture",
    "problem solver",
    "performance focused",
    "collaborative",
    "continuous learner",
  ],

  greeting: "Hello.",

  bio: "I'm Arjun, a Flutter Developer focused on building cross-platform mobile applications for Android and iOS. I work with *Flutter, Dart, Firebase, REST APIs, and modern state management* to develop scalable and maintainable applications. My approach combines clean architecture, responsive UI development, and practical problem-solving. Alongside development, I also contribute to project coordination, requirement analysis, and team collaboration.",

  educationIntro:
    "Diploma in Computer Engineering with specialized Flutter training and practical experience in cross-platform application development.",

  education: [
    {
      title: "Diploma in Computer Engineering",
      place: "HHM JDT Islam Polytechnic College, Kozhikode",
      period: "2020 — 2023",
      circled: true,
    },
    {
      title: "Flutter Developer Course",
      place: "Soften Technologies, Ernakulam",
      period: "2023 — 2024",
    },
    // {
    //   title: "Higher Secondary — Computer Science",
    //   place: "GVHSS Atholi, Kozhikode",
    //   period: "2017 — 2019",
    // },
  ],

  // Built-in printable CV page (or replace with a hosted PDF URL under 106 characters).
  cvUrl: "/cv.html",
  cvNote: "my curriculum vitae",

  languages: [
    { name: "English", level: "Professional", value: 0.8 },
    { name: "Malayalam", level: "Fluent", value: 1 },
    { name: "Hindi", level: "Working", value: 0.7 },
  ],

  tools: [
    {
      name: "Flutter",
      mark: "flutter",
      bg: "#0f172a",
      fg: "#54c5f8",
      note: "Cross-platform mobile application development",
    },
    {
      name: "Dart",
      mark: "dart",
      bg: "#0b192c",
      fg: "#2bb7f6",
      note: "Null-safe, maintainable application development",
    },
    {
      name: "React",
      mark: "react",
      bg: "#20232a",
      fg: "#61dafb",
      note: "Component-driven web interfaces & TypeScript",
    },
    {
      name: "Figma",
      mark: "figma",
      bg: "#1e1e1e",
      fg: "#ffffff",
      note: "Converting UI/UX designs into Flutter interfaces",
    },
    {
      name: "Git",
      mark: "git",
      bg: "#1e1e1e",
      fg: "#f05032",
      note: "Version control and collaborative development",
    },
    {
      name: "Firebase",
      mark: "firebase",
      bg: "#1a1f2b",
      fg: "#ffca28",
      note: "Authentication, Firestore, Storage and FCM",
    },
    {
      name: "REST API",
      mark: "api",
      bg: "#0f241e",
      fg: "#34d399",
      note: "REST API integration, JWT auth & HTTP interceptors",
    },
  ],

  toolNote: "Technologies and tools I work with",

  skillsIntro:
    "Building production-oriented Flutter applications with structured architecture, efficient state management, Firebase backend services, REST API integration, and responsive interfaces.",

  skills: [
    "Flutter & Dart",
    "React & TypeScript",
    "Cross-platform Development",
    "Clean Architecture",
    "MVC & MVVM",
    "GetX",
    "Provider",
    "Riverpod",
    "Firebase Authentication",
    "Cloud Firestore",
    "Firebase Storage",
    "Firebase Cloud Messaging",
    "REST API Integration",
    "JWT Authentication",
    "HTTP Interceptors",
    "Responsive UI Development",
    "Android & iOS Deployment",
    "Unit & Widget Testing",
    "Debugging & Optimization",
    "Git & GitHub",
    "Project Coordination",
    "Requirement Analysis",
    "Sprint Planning",
  ],

  books: [],

  booksNote: "my engineering interests",

  projectsNote: "Selected applications and development work",

  projects: [
    {
      name: "YAssist",
      tagline: "Field service management, simplified.",
      kind: "Flutter · Firebase · GetX · Field Service",
      year: "2026",
      summary:
        "A cross-platform Field Service Management application developed with Flutter, Dart, Firebase, and GetX. Implemented *role-based access, real-time ticket management, engineer assignments, job tracking, and FCM notifications* for efficient service operations.",

      challenge:
        "Managing service workflows, user permissions, and real-time ticket updates across multiple company roles.",

      note: "Role-based workflows and real-time synchronization",

      images: [],
      screens: ["cover", "detail", "feed"],
      accent: "#8b5cf6",
      tag: "production",
    },

    {
      name: "Springs Next",
      tagline: "A smarter learning experience.",
      kind: "Flutter · Firebase · Education",
      year: "2025",
      summary:
        "A Flutter-based e-learning platform supporting live classes and recorded video sessions. Developed dedicated *parent and student modules*, chapter-wise examinations, mock tests, and progress tracking with Firebase and MSG91 OTP authentication.",

      challenge:
        "Delivering a structured learning experience with multiple user roles, video sessions, and examination workflows.",

      note: "Live classes, exams and student progress",

      images: [],
      screens: ["cover", "detail", "feed"],
      accent: "#3f8f6b",
      tag: "education",
    },

    {
      name: "FuyBuy",
      tagline: "A seamless mobile shopping experience.",
      kind: "Flutter · Firebase · E-commerce",
      year: "—",
      summary:
        "A Flutter-based eCommerce application built using Dart and Firebase. Implemented *Firebase Authentication, Cloud Firestore, product catalogues, inventory management, and real-time data synchronization* with GetX state management.",

      challenge:
        "Building a responsive shopping experience with synchronized product and inventory data.",

      note: "Product management and real-time data",

      images: [],
      screens: ["cover", "detail", "feed"],
      accent: "#b4612a",
      tag: "e-commerce",
    },

    {
      name: "Montra",
      tagline: "Expense management with administrative control.",
      kind: "Flutter · Firebase · Admin Web",
      year: "Personal Project",
      summary:
        "A full-stack Expense Management System developed using Flutter, Dart, and Firebase with dedicated user and admin modules. Implemented *secure authentication, expense tracking, transaction records, financial reports, and an admin dashboard* with GetX state management.",

      challenge:
        "Organizing expense records and providing administrators with centralized financial monitoring and user management.",

      note: "User expense tracking and admin dashboard",

      images: [],
      screens: ["cover", "detail", "feed"],
      accent: "#6f5cf0",
      tag: "personal project",
    },
  ],

  factsNote: "how I approach development",

  facts: [
    {
      doodle: "coffee",
      text: "Good code starts with understanding the problem.",
    },
    {
      doodle: "headphones",
      text: "Focused development and continuous improvement.",
    },
    {
      doodle: "camera",
      text: "Turning design ideas into functional interfaces.",
    },
    {
      doodle: "mountain",
      text: "Learning through practical challenges.",
    },
  ],

  contactHeading: "Let's connect.",

  contactNote: "open to meaningful conversations",

  contactIntro:
    "I'm interested in connecting with development teams, exploring challenging Flutter projects, and contributing to products that solve real-world problems. If you're looking for a Flutter Developer or would like to discuss a project, feel free to get in touch.",

  availability: "Flutter Developer · Kozhikode, Kerala",

  contactTopics: [
    "Flutter Development",
    "Mobile Applications",
    "Project Collaboration",
    "Technical Discussion",
  ],

  thanks: "Thank you",

  email: "c.arjun.official@gmail.com",

  links: [
    {
      label: "GitHub",
      href: "https://github.com/arjun-82",
    },
    {
      label: "Portfolio",
      href: "https://arjyun.netlify.app/",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/arjun-c-674395343",
    },
  ],

  letter:
    "Thanks for taking the time to explore my portfolio. Each project represents my practical experience, problem-solving approach, and interest in building reliable mobile applications.\n\nI believe good software comes from understanding requirements, writing maintainable code, and working effectively as a team.\n\nI'd be glad to connect and explore opportunities to build something meaningful together.",

  colors: PERIWINKLE_THEME,
}
