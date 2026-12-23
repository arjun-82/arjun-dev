import * as React from "react"
import { gsap, prefersReducedMotion } from "../../hooks"
import type { PhoneScreenVariant, PortfolioProject } from "../../types"
import { PhoneFrame } from "./PhoneFrame"

export function TiltPhone({ slot, project, kind }: { slot: number; project: PortfolioProject; kind: PhoneScreenVariant }) {
  const inner = React.useRef<HTMLDivElement | null>(null)

  const move = (e: React.PointerEvent) => {
    if (!inner.current || e.pointerType === "touch" || prefersReducedMotion()) return
    const r = e.currentTarget.getBoundingClientRect()
    const dx = (e.clientX - r.left) / r.width - 0.5
    const dy = (e.clientY - r.top) / r.height - 0.5
    gsap.to(inner.current, { rotationY: dx * 22, rotationX: -dy * 16, duration: 0.6, ease: "power3.out", overwrite: "auto" })
  }

  const leave = () => {
    if (inner.current) {
      gsap.to(inner.current, { rotationY: 0, rotationX: 0, duration: 1, ease: "elastic.out(1,0.5)", overwrite: "auto" })
    }
  }

  return (
    <div className="mgn-trio-p" data-slot={slot} data-depth={[0.7, 1, 0.4][slot]}>
      <div className="mgn-tilt" ref={inner} onPointerMove={move} onPointerLeave={leave}>
        <PhoneFrame project={project} kind={kind} shift={slot} />
      </div>
    </div>
  )
}
