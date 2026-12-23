import type * as React from "react"
import type { PortfolioProject } from "../../../types"
import { ScreenPhoto, StatusBar } from "../PhoneScreenPrimitives"

const abs = { position: "absolute" } as React.CSSProperties

export function DetailScreen({ project, accent, image }: { project: PortfolioProject; accent: string; image: string }) {
  return (
    <div className="mgn-screen">
      <div style={{ ...abs, left: 0, right: 0, top: 0, height: "58%" }}>
        <ScreenPhoto src={image} />
      </div>
      <StatusBar light />
      <div
        style={{
          ...abs,
          top: "15cqw",
          left: "6cqw",
          right: "6cqw",
          display: "flex",
          justifyContent: "space-between",
          zIndex: 2,
        }}
      >
        {["‹", "♡"].map((c) => (
          <span
            key={c}
            style={{
              width: "10cqw",
              height: "10cqw",
              borderRadius: "50%",
              background: "rgba(255,255,255,.92)",
              display: "grid",
              placeItems: "center",
              fontSize: "5.4cqw",
              color: "#18181a",
            }}
          >
            {c}
          </span>
        ))}
      </div>
      <div
        style={{
          ...abs,
          left: 0,
          right: 0,
          bottom: 0,
          height: "50%",
          background: "#fff",
          borderRadius: "9cqw 9cqw 0 0",
          padding: "5cqw 7cqw 0",
        }}
      >
        <div style={{ width: "12cqw", height: "1.4cqw", borderRadius: 99, background: "#ddd", margin: "0 auto 5cqw" }} />
        <div style={{ fontSize: "7.2cqw", fontWeight: 600, lineHeight: 1.1 }}>{project.name}</div>
        <div style={{ fontSize: "3.6cqw", color: "#8a8984", marginTop: "1.4cqw" }}>{project.kind || project.tagline}</div>
        <div style={{ display: "flex", alignItems: "center", gap: "2cqw", marginTop: "3.4cqw", fontSize: "4.2cqw" }}>
          <span style={{ color: accent, letterSpacing: ".1em" }}>★★★★★</span>
          <span style={{ color: "#8a8984", fontSize: "3.4cqw" }}>4.9 · 2.1k</span>
        </div>
        <div className="mgn-bars" style={{ marginTop: "4cqw" }}>
          <span />
          <span style={{ width: "88%" }} />
          <span style={{ width: "64%" }} />
        </div>
        <div
          style={{
            ...abs,
            left: "7cqw",
            right: "7cqw",
            bottom: "7cqw",
            height: "13cqw",
            borderRadius: 99,
            background: accent,
            color: "#fff",
            display: "grid",
            placeItems: "center",
            fontSize: "4.4cqw",
            fontWeight: 600,
          }}
        >
          Continue
        </div>
      </div>
    </div>
  )
}
