# Marginalia Portfolio

A designer's CV laid out like a printed portfolio annotated with a pen. Pale paper sheets alternate with charcoal night sheets. Headings are set big in a high-contrast serif, and the margins carry handwriting: arrows pointing at the portrait, ovals around the parts of the bio that matter, a curly arrow from the signature into the title, and doodles for fun facts.

**Requires `gsap`** (`ScrollTrigger`, `ScrollToPlugin`, and `MorphSVGPlugin`).

## Folder Architecture

- `src/App.tsx` — Root application component rendering `PortfolioPage`
- `src/pages/PortfolioPage.tsx` — Page container passing structured data to `MarginaliaPortfolio`
- `src/data/` — Content configuration (`portfolioData.ts`) and color palettes (`themes.ts`)
- `src/components/portfolio/` — Modular portfolio feature:
  - `MarginaliaPortfolio.tsx` — Sheet orchestrator and CSS cascade entrypoint
  - `components/navigation/` — Sticky top bar and contents overlay drawer
  - `components/phone/` — Phone frame, 3D tilt wrapper, and mock app screens
  - `components/primitives/` — Pen marks, arrows, doodles, book stack, QR code, and paper sheets
  - `sections/` — Independent section folders (`cover`, `hello`, `education`, `skills`, `projects`, `case-study`, `facts`, `get-in-touch`, `thanks`) with co-located `.tsx` and `.css`
  - `hooks/` — GSAP registration, scroll navigation, pointer ink trail, and ScrollTrigger orchestration
  - `utils/` — SVG path builders, inline markup parser, deterministic math helpers, and QR matrix generator
  - `constants/` — Default content, SVG doodle paths, and layout coordinates
  - `styles/` — Base tokens/typography (`PortfolioBase.css`) and container/reduced-motion rules (`PortfolioResponsive.css`)
  - `types/` — Public and internal TypeScript definitions (`portfolio.types.ts`)
