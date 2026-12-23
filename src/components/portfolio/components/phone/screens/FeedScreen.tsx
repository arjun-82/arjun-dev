import type * as React from "react"
import type { PortfolioProject } from "../../../types"
import { ScreenPhoto, ScreenTabbar, StatusBar } from "../PhoneScreenPrimitives"

const abs = { position: "absolute" } as React.CSSProperties

export function FeedScreen({ project, accent, getImage }: { project: PortfolioProject; accent: string; getImage: (offset: number) => string }) {
  return (
    <div className="mgn-screen">
      <StatusBar />
      <div style={{ ...abs, left: "7cqw", right: "7cqw", top: "15cqw" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: "3.8cqw", color: "#8a8984" }}>Good morning</div>
            <div style={{ fontSize: "7.4cqw", fontWeight: 600, marginTop: ".6cqw" }}>{project.name}</div>
          </div>
          <span style={{ width: "10cqw", height: "10cqw", borderRadius: "50%", background: accent, opacity: 0.9 }} />
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "2.4cqw",
            height: "11cqw",
            borderRadius: 99,
            background: "#ebe9e3",
            marginTop: "5cqw",
            padding: "0 4cqw",
            fontSize: "3.6cqw",
            color: "#8a8984",
          }}
        >
          <span style={{ width: "3.6cqw", height: "3.6cqw", borderRadius: "50%", border: ".6cqw solid #8a8984" }} />
          Search
        </div>
        <div style={{ display: "flex", gap: "2cqw", marginTop: "4cqw" }}>
          {["For you", "New", "Saved"].map((c, k) => (
            <span key={c} className="mgn-chip" style={k ? undefined : { background: accent, color: "#fff" }}>
              {c}
            </span>
          ))}
        </div>
        <div style={{ position: "relative", height: "66cqw", borderRadius: "7cqw", overflow: "hidden", marginTop: "4.6cqw" }}>
          <ScreenPhoto src={getImage(0)} />
          <div style={{ ...abs, inset: 0, background: "linear-gradient(180deg,rgba(0,0,0,0) 45%,rgba(0,0,0,.7))" }} />
          <div style={{ ...abs, left: "5cqw", right: "5cqw", bottom: "4.6cqw", color: "#fff" }}>
            <div style={{ fontSize: "5.4cqw", fontWeight: 600 }}>
              {project.tagline ? project.tagline.split(/[,.]/)[0] : project.name}
            </div>
            <div style={{ fontSize: "3.4cqw", opacity: 0.8, marginTop: "1cqw" }}>Picked for you</div>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3cqw", marginTop: "3cqw" }}>
          {[1, 2].map((k) => (
            <div key={k} style={{ position: "relative", height: "34cqw", borderRadius: "5cqw", overflow: "hidden" }}>
              <ScreenPhoto src={getImage(k)} />
            </div>
          ))}
        </div>
      </div>
      <ScreenTabbar accent={accent} />
    </div>
  )
}
