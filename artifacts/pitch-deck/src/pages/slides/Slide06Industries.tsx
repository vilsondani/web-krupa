export default function Slide06Industries() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#f4f7fe" }}>

      {/* Top accent bar */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "0.6vh", background: "linear-gradient(90deg, #3d6ef5 0%, #1a2040 100%)" }} />

      {/* Background decorative element */}
      <div
        style={{
          position: "absolute",
          right: "-10vw",
          top: "-10vh",
          width: "35vw",
          height: "35vw",
          borderRadius: "50%",
          background: "rgba(61,110,245,0.05)",
          border: "0.3vw solid rgba(61,110,245,0.1)",
        }}
      />

      <div style={{ position: "absolute", left: "7vw", right: "7vw", top: "9vh", bottom: "6vh" }}>

        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", gap: "1vw", marginBottom: "2vh" }}>
          <div style={{ width: "3vw", height: "0.35vh", background: "#3d6ef5" }} />
          <span style={{ fontSize: "1.6vw", fontWeight: 700, letterSpacing: "0.2em", color: "#3d6ef5", fontFamily: "Inter, sans-serif" }}>
            INDUSTRIES WE SERVE
          </span>
        </div>

        <div style={{ fontSize: "4vw", fontWeight: 800, color: "#1a2040", lineHeight: 1.15, marginBottom: "5vh", fontFamily: "Inter, sans-serif" }}>
          Trusted Across 8 Sectors
        </div>

        {/* Industries grid 4x2 */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gridTemplateRows: "1fr 1fr", gap: "2vw", height: "54vh" }}>

          {/* Corporate Offices */}
          <div style={{ background: "#ffffff", borderRadius: "1.2vw", padding: "2.5vh 2vw", boxShadow: "0 2px 16px rgba(61,110,245,0.07)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
            <div style={{ width: "4.5vw", height: "4.5vw", background: "#e8eeff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.5vh" }}>
              <svg width="55%" height="55%" viewBox="0 0 24 24" fill="none" stroke="#3d6ef5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
              </svg>
            </div>
            <div style={{ fontSize: "2vw", fontWeight: 700, color: "#1a2040", fontFamily: "Inter, sans-serif" }}>Corporate Offices</div>
          </div>

          {/* Retail Stores */}
          <div style={{ background: "#ffffff", borderRadius: "1.2vw", padding: "2.5vh 2vw", boxShadow: "0 2px 16px rgba(61,110,245,0.07)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
            <div style={{ width: "4.5vw", height: "4.5vw", background: "#e8eeff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.5vh" }}>
              <svg width="55%" height="55%" viewBox="0 0 24 24" fill="none" stroke="#3d6ef5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-4 0v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2v0a2 2 0 0 1-2-2v0a2 2 0 0 1-2 2v0a2 2 0 0 1-2-2v0a2 2 0 0 1-2 2v0a2 2 0 0 1-2-2v0a2 2 0 0 1-2 2v0a2 2 0 0 1-2-2V7"/>
              </svg>
            </div>
            <div style={{ fontSize: "2vw", fontWeight: 700, color: "#1a2040", fontFamily: "Inter, sans-serif" }}>Retail Stores</div>
          </div>

          {/* Manufacturing */}
          <div style={{ background: "#ffffff", borderRadius: "1.2vw", padding: "2.5vh 2vw", boxShadow: "0 2px 16px rgba(61,110,245,0.07)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
            <div style={{ width: "4.5vw", height: "4.5vw", background: "#e8eeff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.5vh" }}>
              <svg width="55%" height="55%" viewBox="0 0 24 24" fill="none" stroke="#3d6ef5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/>
              </svg>
            </div>
            <div style={{ fontSize: "2vw", fontWeight: 700, color: "#1a2040", fontFamily: "Inter, sans-serif" }}>Manufacturing</div>
          </div>

          {/* Warehouses */}
          <div style={{ background: "#ffffff", borderRadius: "1.2vw", padding: "2.5vh 2vw", boxShadow: "0 2px 16px rgba(61,110,245,0.07)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
            <div style={{ width: "4.5vw", height: "4.5vw", background: "#e8eeff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.5vh" }}>
              <svg width="55%" height="55%" viewBox="0 0 24 24" fill="none" stroke="#3d6ef5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z"/><path d="M6 18h12"/><path d="M6 14h12"/>
              </svg>
            </div>
            <div style={{ fontSize: "2vw", fontWeight: 700, color: "#1a2040", fontFamily: "Inter, sans-serif" }}>Warehouses</div>
          </div>

          {/* Educational */}
          <div style={{ background: "#ffffff", borderRadius: "1.2vw", padding: "2.5vh 2vw", boxShadow: "0 2px 16px rgba(61,110,245,0.07)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
            <div style={{ width: "4.5vw", height: "4.5vw", background: "#e8eeff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.5vh" }}>
              <svg width="55%" height="55%" viewBox="0 0 24 24" fill="none" stroke="#3d6ef5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
              </svg>
            </div>
            <div style={{ fontSize: "2vw", fontWeight: 700, color: "#1a2040", fontFamily: "Inter, sans-serif" }}>Educational Institutions</div>
          </div>

          {/* Hotels & Restaurants */}
          <div style={{ background: "#ffffff", borderRadius: "1.2vw", padding: "2.5vh 2vw", boxShadow: "0 2px 16px rgba(61,110,245,0.07)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
            <div style={{ width: "4.5vw", height: "4.5vw", background: "#e8eeff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.5vh" }}>
              <svg width="55%" height="55%" viewBox="0 0 24 24" fill="none" stroke="#3d6ef5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>
              </svg>
            </div>
            <div style={{ fontSize: "2vw", fontWeight: 700, color: "#1a2040", fontFamily: "Inter, sans-serif" }}>Hotels &amp; Restaurants</div>
          </div>

          {/* Hospitals */}
          <div style={{ background: "#ffffff", borderRadius: "1.2vw", padding: "2.5vh 2vw", boxShadow: "0 2px 16px rgba(61,110,245,0.07)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
            <div style={{ width: "4.5vw", height: "4.5vw", background: "#e8eeff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.5vh" }}>
              <svg width="55%" height="55%" viewBox="0 0 24 24" fill="none" stroke="#3d6ef5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3"/><path d="M12 12h4"/><path d="M12 8v8"/>
              </svg>
            </div>
            <div style={{ fontSize: "2vw", fontWeight: 700, color: "#1a2040", fontFamily: "Inter, sans-serif" }}>Hospitals &amp; Clinics</div>
          </div>

          {/* Commercial Buildings */}
          <div style={{ background: "#ffffff", borderRadius: "1.2vw", padding: "2.5vh 2vw", boxShadow: "0 2px 16px rgba(61,110,245,0.07)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
            <div style={{ width: "4.5vw", height: "4.5vw", background: "#e8eeff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.5vh" }}>
              <svg width="55%" height="55%" viewBox="0 0 24 24" fill="none" stroke="#3d6ef5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>
              </svg>
            </div>
            <div style={{ fontSize: "2vw", fontWeight: 700, color: "#1a2040", fontFamily: "Inter, sans-serif" }}>Commercial Buildings</div>
          </div>
        </div>
      </div>
    </div>
  );
}
