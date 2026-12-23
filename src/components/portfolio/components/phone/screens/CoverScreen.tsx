import type * as React from "react"
import type { PortfolioProject } from "../../../types"
import { ScreenPhoto, StatusBar } from "../PhoneScreenPrimitives"

const abs = { position: "absolute" } as React.CSSProperties

export function CoverScreen({ project, accent, image }: { project: PortfolioProject; accent: string; image: string }) {
  return (
    <div className="mgn-screen">
      <ScreenPhoto src={image} />
      <div
        style={{
          ...abs,
          inset: 0,
          background: "linear-gradient(180deg,rgba(0,0,0,.3) 0%,rgba(0,0,0,0) 26%,rgba(0,0,0,.08) 48%,rgba(0,0,0,.84) 100%)",
        }}
      />
      <StatusBar light />
      <div style={{ ...abs, left: "8cqw", right: "8cqw", bottom: "9cqw", color: "#fff" }}>
        <div style={{ fontFamily: "var(--mgn-display)", fontSize: "15cqw", lineHeight: 0.95 }}>{project.name}</div>
        <div style={{ fontSize: "4.4cqw", opacity: 0.86, marginTop: "3cqw", lineHeight: 1.35 }}>
          {project.tagline || project.kind}
        </div>
        <div
          style={{
            marginTop: "7cqw",
            height: "13cqw",
            borderRadius: 99,
            background: accent,
            display: "grid",
            placeItems: "center",
            fontSize: "4.4cqw",
            fontWeight: 600,
          }}
        >
          Get started
        </div>
        <div style={{ display: "flex", gap: "1.6cqw", justifyContent: "center", marginTop: "5cqw" }}>
          {[0, 1, 2].map((k) => (
            <span
              key={k}
              style={{
                width: k ? "1.8cqw" : "6cqw",
                height: "1.8cqw",
                borderRadius: 99,
                background: k ? "rgba(255,255,255,.5)" : "#fff",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
