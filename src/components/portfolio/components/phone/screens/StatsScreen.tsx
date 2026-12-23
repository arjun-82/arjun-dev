import type * as React from "react"
import { ScreenPhoto, ScreenTabbar, StatusBar } from "../PhoneScreenPrimitives"

const abs = { position: "absolute" } as React.CSSProperties

export function StatsScreen({ accent, getImage }: { accent: string; getImage: (offset: number) => string }) {
  const pct = 68
  const circumference = 2 * Math.PI * 40
  const bars = [42, 66, 50, 92, 72, 34, 80]

  return (
    <div className="mgn-screen">
      <StatusBar />
      <div style={{ ...abs, left: "7cqw", right: "7cqw", top: "15cqw" }}>
        <div style={{ fontSize: "3.8cqw", color: "#8a8984" }}>This week</div>
        <div style={{ fontSize: "7.4cqw", fontWeight: 600, marginTop: ".6cqw" }}>Your progress</div>
        <div style={{ position: "relative", width: "52cqw", height: "52cqw", margin: "6cqw auto 0" }}>
          <svg viewBox="0 0 100 100" style={{ width: "100%", height: "100%", transform: "rotate(-90deg)" }}>
            <circle cx="50" cy="50" r="40" fill="none" stroke="#e6e4de" strokeWidth="10" />
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke={accent}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={(circumference * pct) / 100 + " " + circumference}
            />
          </svg>
          <div style={{ ...abs, inset: 0, display: "grid", placeContent: "center", textAlign: "center" }}>
            <div style={{ fontSize: "10cqw", fontWeight: 600 }}>{pct}%</div>
            <div style={{ fontSize: "3.4cqw", color: "#8a8984" }}>of your goal</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: "2.6cqw", height: "22cqw", marginTop: "7cqw" }}>
          {bars.map((h, k) => (
            <span
              key={k}
              style={{ flex: 1, height: h + "%", borderRadius: "2cqw", background: accent, opacity: k === 3 ? 1 : 0.3 }}
            />
          ))}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "3cqw",
            color: "#8a8984",
            marginTop: "1.6cqw",
            padding: "0 1cqw",
          }}
        >
          {["M", "T", "W", "T", "F", "S", "S"].map((d, k) => (
            <span key={k}>{d}</span>
          ))}
        </div>
        {[0, 1].map((k) => (
          <div key={k} style={{ display: "flex", gap: "3cqw", alignItems: "center", marginTop: "5cqw" }}>
            <div style={{ position: "relative", width: "12cqw", height: "12cqw", borderRadius: "3cqw", overflow: "hidden", flex: "none" }}>
              <ScreenPhoto src={getImage(k + 1)} />
            </div>
            <div className="mgn-bars" style={{ flex: 1 }}>
              <span style={{ width: k ? "62%" : "78%", background: "#cfccc5" }} />
              <span style={{ width: "44%" }} />
            </div>
          </div>
        ))}
      </div>
      <ScreenTabbar accent={accent} activeIndex={2} />
    </div>
  )
}
