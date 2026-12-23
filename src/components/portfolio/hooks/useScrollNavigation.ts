import * as React from "react"
import { gsap, prefersReducedMotion } from "./gsapSetup"

/** Smooth GSAP scroll navigation to a sheet ID or back to the top of the portfolio. */
export function useScrollNavigation(rootRef: React.RefObject<HTMLDivElement | null>) {
  const jumpToSection = React.useCallback(
    (id: string) => {
      const el = rootRef.current && (rootRef.current.querySelector('[data-sheet="' + id + '"]') as HTMLElement | null)
      if (!el) return
      const y = el.getBoundingClientRect().top + window.scrollY
      if (prefersReducedMotion()) window.scrollTo(0, y)
      else gsap.to(window, { scrollTo: { y, autoKill: true }, duration: 1.3, ease: "power3.inOut" })
    },
    [rootRef],
  )

  const scrollToTop = React.useCallback(() => {
    const root = rootRef.current
    if (!root) return
    const y = root.getBoundingClientRect().top + window.scrollY
    if (prefersReducedMotion()) window.scrollTo(0, y)
    else gsap.to(window, { scrollTo: { y, autoKill: true }, duration: 1.6, ease: "power3.inOut" })
  }, [rootRef])

  return { jumpToSection, scrollToTop }
}
