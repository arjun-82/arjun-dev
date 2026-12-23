export function ScreenPhoto({ src, alt = "" }: { src: string; alt?: string }) {
  if (!src) {
    return <div className="mgn-scr-img" style={{ background: "linear-gradient(160deg,#d9d6ce,#a9a59b)" }} />
  }
  return <img className="mgn-scr-img" src={src} alt={alt} loading="lazy" decoding="async" draggable={false} />
}

export function StatusBar({ light }: { light?: boolean }) {
  return (
    <div className="mgn-status" style={{ color: light ? "#fff" : "#18181a" }}>
      <span>9:41</span>
      <i>
        <s />
        <b />
      </i>
    </div>
  )
}

export function ScreenTabbar({ accent, activeIndex = 0 }: { accent: string; activeIndex?: number }) {
  return (
    <div className="mgn-tabbar">
      {[0, 1, 2, 3].map((k) => (
        <span key={k} style={k === activeIndex ? { background: accent, width: "11cqw", borderRadius: "99px" } : undefined} />
      ))}
    </div>
  )
}
