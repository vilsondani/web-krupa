export default function Slide04Services2() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#f4f7fe" }}>

      {/* Top accent bar */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "0.6vh", background: "linear-gradient(90deg, #3d6ef5 0%, #1a2040 100%)" }} />

      {/* Left navy panel */}
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "28vw", background: "#1a2040", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 3.5vw" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.8vw", marginBottom: "2.5vh" }}>
          <div style={{ width: "2.5vw", height: "0.35vh", background: "#3d6ef5" }} />
          <span style={{ fontSize: "1.4vw", fontWeight: 700, letterSpacing: "0.2em", color: "#3d6ef5", fontFamily: "Inter, sans-serif" }}>
            OUR SERVICES
          </span>
        </div>
        <div style={{ fontSize: "3.8vw", fontWeight: 800, color: "#ffffff", lineHeight: 1.2, marginBottom: "2vh", fontFamily: "Inter, sans-serif" }}>
          Security &amp; Connectivity
        </div>
        <div style={{ width: "4vw", height: "0.35vh", background: "#3d6ef5", marginBottom: "3vh" }} />
        <div style={{ fontSize: "1.9vw", color: "rgba(255,255,255,0.65)", lineHeight: 1.5, fontFamily: "Inter, sans-serif", textWrap: "pretty" }}>
          Comprehensive security, access and communication systems for every business.
        </div>

        {/* Slide indicator */}
        <div style={{ marginTop: "auto", paddingTop: "4vh" }}>
          <div style={{ fontSize: "1.4vw", color: "rgba(255,255,255,0.3)", fontFamily: "Inter, sans-serif" }}>02 / 02</div>
        </div>
      </div>

      {/* Right service cards */}
      <div style={{ position: "absolute", left: "30vw", right: "5vw", top: "8vh", bottom: "6vh", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2vw" }}>

        {/* Card 1: CCTV */}
        <div style={{ background: "#ffffff", borderRadius: "1.2vw", padding: "3.5vh 2.5vw", boxShadow: "0 2px 16px rgba(61,110,245,0.07)", display: "flex", flexDirection: "column" }}>
          <div style={{ width: "4.5vw", height: "4.5vw", background: "#e8eeff", borderRadius: "1vw", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "2vh" }}>
            <svg width="50%" height="50%" viewBox="0 0 24 24" fill="none" stroke="#3d6ef5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m22 8-6 4 6 4V8Z"/><rect x="2" y="6" width="14" height="12" rx="2"/>
            </svg>
          </div>
          <div style={{ fontSize: "2.3vw", fontWeight: 700, color: "#1a2040", marginBottom: "1.2vh", fontFamily: "Inter, sans-serif" }}>CCTV Solutions</div>
          <div style={{ fontSize: "1.9vw", color: "#64748b", lineHeight: 1.5, fontFamily: "Inter, sans-serif" }}>CCTV Installation, DVR/NVR Setup &amp; Maintenance</div>
        </div>

        {/* Card 2: Access Control */}
        <div style={{ background: "#ffffff", borderRadius: "1.2vw", padding: "3.5vh 2.5vw", boxShadow: "0 2px 16px rgba(61,110,245,0.07)", display: "flex", flexDirection: "column" }}>
          <div style={{ width: "4.5vw", height: "4.5vw", background: "#e8eeff", borderRadius: "1vw", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "2vh" }}>
            <svg width="50%" height="50%" viewBox="0 0 24 24" fill="none" stroke="#3d6ef5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
          </div>
          <div style={{ fontSize: "2.3vw", fontWeight: 700, color: "#1a2040", marginBottom: "1.2vh", fontFamily: "Inter, sans-serif" }}>Access Control</div>
          <div style={{ fontSize: "1.9vw", color: "#64748b", lineHeight: 1.5, fontFamily: "Inter, sans-serif" }}>Biometric, Door Access &amp; Attendance Systems</div>
        </div>

        {/* Card 3: Communication */}
        <div style={{ background: "#ffffff", borderRadius: "1.2vw", padding: "3.5vh 2.5vw", boxShadow: "0 2px 16px rgba(61,110,245,0.07)", display: "flex", flexDirection: "column" }}>
          <div style={{ width: "4.5vw", height: "4.5vw", background: "#e8eeff", borderRadius: "1vw", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "2vh" }}>
            <svg width="50%" height="50%" viewBox="0 0 24 24" fill="none" stroke="#3d6ef5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.99 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.9 2.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
          </div>
          <div style={{ fontSize: "2.3vw", fontWeight: 700, color: "#1a2040", marginBottom: "1.2vh", fontFamily: "Inter, sans-serif" }}>Communication Systems</div>
          <div style={{ fontSize: "1.9vw", color: "#64748b", lineHeight: 1.5, fontFamily: "Inter, sans-serif" }}>EPABX / IP PBX Solutions</div>
        </div>

        {/* Card 4: Structured Cabling */}
        <div style={{ background: "#ffffff", borderRadius: "1.2vw", padding: "3.5vh 2.5vw", boxShadow: "0 2px 16px rgba(61,110,245,0.07)", display: "flex", flexDirection: "column" }}>
          <div style={{ width: "4.5vw", height: "4.5vw", background: "#e8eeff", borderRadius: "1vw", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "2vh" }}>
            <svg width="50%" height="50%" viewBox="0 0 24 24" fill="none" stroke="#3d6ef5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 9h16"/><path d="M4 15h16"/><path d="M10 3L8 21"/><path d="M14 3l2 18"/>
            </svg>
          </div>
          <div style={{ fontSize: "2.3vw", fontWeight: 700, color: "#1a2040", marginBottom: "1.2vh", fontFamily: "Inter, sans-serif" }}>Structured Cabling</div>
          <div style={{ fontSize: "1.9vw", color: "#64748b", lineHeight: 1.5, fontFamily: "Inter, sans-serif" }}>Network Cabling &amp; Rack Installation</div>
        </div>
      </div>
    </div>
  );
}
