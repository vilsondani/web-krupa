export default function Slide09RemoteSupport() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#f4f7fe" }}>

      {/* Top accent bar */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "0.6vh", background: "linear-gradient(90deg, #3d6ef5 0%, #1a2040 100%)" }} />

      {/* Blue circle decoration */}
      <div
        style={{
          position: "absolute",
          left: "-8vw",
          bottom: "-8vh",
          width: "30vw",
          height: "30vw",
          borderRadius: "50%",
          background: "rgba(61,110,245,0.06)",
          border: "0.3vw solid rgba(61,110,245,0.12)",
        }}
      />

      <div style={{ position: "absolute", left: "7vw", right: "7vw", top: "9vh", bottom: "5vh", display: "flex", gap: "6vw", alignItems: "center" }}>

        {/* Left content */}
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1vw", marginBottom: "2vh" }}>
            <div style={{ width: "3vw", height: "0.35vh", background: "#3d6ef5" }} />
            <span style={{ fontSize: "1.6vw", fontWeight: 700, letterSpacing: "0.2em", color: "#3d6ef5", fontFamily: "Inter, sans-serif" }}>
              SUPPORT
            </span>
          </div>

          <div style={{ fontSize: "4.2vw", fontWeight: 800, color: "#1a2040", lineHeight: 1.15, marginBottom: "2.5vh", fontFamily: "Inter, sans-serif" }}>
            Remote IT Support
          </div>
          <div style={{ width: "5vw", height: "0.35vh", background: "#3d6ef5", marginBottom: "3.5vh" }} />
          <div style={{ fontSize: "2.3vw", color: "#64748b", lineHeight: 1.55, fontFamily: "Inter, sans-serif", textWrap: "pretty", marginBottom: "4vh" }}>
            Fast remote assistance and troubleshooting for your team — without waiting for an on-site visit.
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "2.5vh" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "1.5vw" }}>
              <div style={{ width: "3vw", height: "3vw", background: "#e8eeff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <div style={{ width: "1vw", height: "1vw", background: "#3d6ef5", borderRadius: "50%" }} />
              </div>
              <span style={{ fontSize: "2.1vw", color: "#1a2040", fontWeight: 700, fontFamily: "Inter, sans-serif" }}>Instant remote diagnosis</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "1.5vw" }}>
              <div style={{ width: "3vw", height: "3vw", background: "#e8eeff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <div style={{ width: "1vw", height: "1vw", background: "#3d6ef5", borderRadius: "50%" }} />
              </div>
              <span style={{ fontSize: "2.1vw", color: "#1a2040", fontWeight: 700, fontFamily: "Inter, sans-serif" }}>Software &amp; configuration fixes</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "1.5vw" }}>
              <div style={{ width: "3vw", height: "3vw", background: "#e8eeff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <div style={{ width: "1vw", height: "1vw", background: "#3d6ef5", borderRadius: "50%" }} />
              </div>
              <span style={{ fontSize: "2.1vw", color: "#1a2040", fontWeight: 700, fontFamily: "Inter, sans-serif" }}>Network troubleshooting</span>
            </div>
          </div>
        </div>

        {/* Right: large stat */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "4vh" }}>
          <div style={{ background: "#1a2040", borderRadius: "2vw", padding: "5vh 4vw", textAlign: "center", width: "22vw" }}>
            <div style={{ fontSize: "9vw", fontWeight: 800, color: "#3d6ef5", lineHeight: 1, fontFamily: "Inter, sans-serif" }}>24/7</div>
            <div style={{ fontSize: "2vw", fontWeight: 700, color: "#ffffff", marginTop: "1.5vh", fontFamily: "Inter, sans-serif" }}>Support</div>
            <div style={{ fontSize: "1.8vw", color: "rgba(255,255,255,0.55)", fontFamily: "Inter, sans-serif" }}>always available</div>
          </div>
          <div style={{ background: "#ffffff", borderRadius: "1.2vw", padding: "3.5vh 3vw", textAlign: "center", width: "22vw", boxShadow: "0 2px 16px rgba(61,110,245,0.08)", borderTop: "0.4vh solid #3d6ef5" }}>
            <div style={{ fontSize: "5vw", fontWeight: 800, color: "#3d6ef5", lineHeight: 1, fontFamily: "Inter, sans-serif" }}>Faster</div>
            <div style={{ fontSize: "2vw", fontWeight: 700, color: "#1a2040", marginTop: "1vh", fontFamily: "Inter, sans-serif" }}>Issue Resolution</div>
            <div style={{ fontSize: "1.8vw", color: "#64748b", fontFamily: "Inter, sans-serif" }}>compared to on-site only</div>
          </div>
        </div>
      </div>
    </div>
  );
}
