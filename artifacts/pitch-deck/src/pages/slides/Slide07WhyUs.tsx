export default function Slide07WhyUs() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#f4f7fe" }}>

      {/* Top accent bar */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "0.6vh", background: "linear-gradient(90deg, #3d6ef5 0%, #1a2040 100%)" }} />

      {/* Large background text */}
      <div style={{ position: "absolute", right: "-2vw", bottom: "-4vh", fontSize: "18vw", fontWeight: 800, color: "rgba(61,110,245,0.04)", lineHeight: 1, fontFamily: "Inter, sans-serif", userSelect: "none", pointerEvents: "none" }}>
        WHY
      </div>

      <div style={{ position: "absolute", left: "7vw", right: "7vw", top: "9vh", bottom: "5vh" }}>

        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", gap: "1vw", marginBottom: "2vh" }}>
          <div style={{ width: "3vw", height: "0.35vh", background: "#3d6ef5" }} />
          <span style={{ fontSize: "1.6vw", fontWeight: 700, letterSpacing: "0.2em", color: "#3d6ef5", fontFamily: "Inter, sans-serif" }}>
            WHY CHOOSE US
          </span>
        </div>

        <div style={{ fontSize: "4vw", fontWeight: 800, color: "#1a2040", lineHeight: 1.15, marginBottom: "5vh", fontFamily: "Inter, sans-serif" }}>
          Why KrupaTech Computers?
        </div>

        {/* 3x2 grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gridTemplateRows: "1fr 1fr", gap: "2vw", height: "52vh" }}>

          {/* Reason 1 */}
          <div style={{ background: "#ffffff", borderRadius: "1.2vw", padding: "3vh 2.5vw", boxShadow: "0 2px 16px rgba(61,110,245,0.07)", display: "flex", gap: "1.5vw", alignItems: "flex-start" }}>
            <div style={{ width: "4.5vw", height: "4.5vw", background: "#1a2040", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="55%" height="55%" viewBox="0 0 24 24" fill="none" stroke="#3d6ef5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
              </svg>
            </div>
            <div>
              <div style={{ fontSize: "2.4vw", fontWeight: 800, color: "#3d6ef5", fontFamily: "Inter, sans-serif" }}>18+ Years</div>
              <div style={{ fontSize: "1.8vw", color: "#64748b", fontFamily: "Inter, sans-serif", marginTop: "0.5vh" }}>Industry Experience</div>
            </div>
          </div>

          {/* Reason 2 */}
          <div style={{ background: "#ffffff", borderRadius: "1.2vw", padding: "3vh 2.5vw", boxShadow: "0 2px 16px rgba(61,110,245,0.07)", display: "flex", gap: "1.5vw", alignItems: "flex-start" }}>
            <div style={{ width: "4.5vw", height: "4.5vw", background: "#1a2040", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="55%" height="55%" viewBox="0 0 24 24" fill="none" stroke="#3d6ef5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
            </div>
            <div>
              <div style={{ fontSize: "2.4vw", fontWeight: 800, color: "#3d6ef5", fontFamily: "Inter, sans-serif" }}>Certified</div>
              <div style={{ fontSize: "1.8vw", color: "#64748b", fontFamily: "Inter, sans-serif", marginTop: "0.5vh" }}>Skilled IT Professionals</div>
            </div>
          </div>

          {/* Reason 3 */}
          <div style={{ background: "#ffffff", borderRadius: "1.2vw", padding: "3vh 2.5vw", boxShadow: "0 2px 16px rgba(61,110,245,0.07)", display: "flex", gap: "1.5vw", alignItems: "flex-start" }}>
            <div style={{ width: "4.5vw", height: "4.5vw", background: "#1a2040", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="55%" height="55%" viewBox="0 0 24 24" fill="none" stroke="#3d6ef5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
            </div>
            <div>
              <div style={{ fontSize: "2.4vw", fontWeight: 800, color: "#3d6ef5", fontFamily: "Inter, sans-serif" }}>Quick Response</div>
              <div style={{ fontSize: "1.8vw", color: "#64748b", fontFamily: "Inter, sans-serif", marginTop: "0.5vh" }}>Fast Issue Resolution</div>
            </div>
          </div>

          {/* Reason 4 */}
          <div style={{ background: "#ffffff", borderRadius: "1.2vw", padding: "3vh 2.5vw", boxShadow: "0 2px 16px rgba(61,110,245,0.07)", display: "flex", gap: "1.5vw", alignItems: "flex-start" }}>
            <div style={{ width: "4.5vw", height: "4.5vw", background: "#1a2040", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="55%" height="55%" viewBox="0 0 24 24" fill="none" stroke="#3d6ef5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
              </svg>
            </div>
            <div>
              <div style={{ fontSize: "2.4vw", fontWeight: 800, color: "#3d6ef5", fontFamily: "Inter, sans-serif" }}>Professional</div>
              <div style={{ fontSize: "1.8vw", color: "#64748b", fontFamily: "Inter, sans-serif", marginTop: "0.5vh" }}>Thorough Documentation</div>
            </div>
          </div>

          {/* Reason 5 */}
          <div style={{ background: "#ffffff", borderRadius: "1.2vw", padding: "3vh 2.5vw", boxShadow: "0 2px 16px rgba(61,110,245,0.07)", display: "flex", gap: "1.5vw", alignItems: "flex-start" }}>
            <div style={{ width: "4.5vw", height: "4.5vw", background: "#1a2040", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="55%" height="55%" viewBox="0 0 24 24" fill="none" stroke="#3d6ef5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </div>
            <div>
              <div style={{ fontSize: "2.4vw", fontWeight: 800, color: "#3d6ef5", fontFamily: "Inter, sans-serif" }}>Trusted by 1000+</div>
              <div style={{ fontSize: "1.8vw", color: "#64748b", fontFamily: "Inter, sans-serif", marginTop: "0.5vh" }}>Businesses in Pune</div>
            </div>
          </div>

          {/* Reason 6 */}
          <div style={{ background: "#ffffff", borderRadius: "1.2vw", padding: "3vh 2.5vw", boxShadow: "0 2px 16px rgba(61,110,245,0.07)", display: "flex", gap: "1.5vw", alignItems: "flex-start" }}>
            <div style={{ width: "4.5vw", height: "4.5vw", background: "#1a2040", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="55%" height="55%" viewBox="0 0 24 24" fill="none" stroke="#3d6ef5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
              </svg>
            </div>
            <div>
              <div style={{ fontSize: "2.4vw", fontWeight: 800, color: "#3d6ef5", fontFamily: "Inter, sans-serif" }}>End-to-End</div>
              <div style={{ fontSize: "1.8vw", color: "#64748b", fontFamily: "Inter, sans-serif", marginTop: "0.5vh" }}>Complete IT Solutions</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
