export default function Slide05Amc() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#1a2040" }}>

      {/* Background accent */}
      <div
        style={{
          position: "absolute",
          left: "-5vw",
          top: "-5vh",
          width: "45vw",
          height: "110vh",
          background: "linear-gradient(135deg, #2a50cc 0%, #3d6ef5 100%)",
          clipPath: "polygon(0% 0%, 80% 0%, 100% 100%, 0% 100%)",
          opacity: 0.85,
        }}
      />

      {/* Shield icon background */}
      <div style={{ position: "absolute", right: "6vw", top: "50%", transform: "translateY(-50%)", opacity: 0.04 }}>
        <svg width="35vw" height="35vw" viewBox="0 0 24 24" fill="#3d6ef5" stroke="none">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        </svg>
      </div>

      {/* Left content on blue panel */}
      <div style={{ position: "absolute", left: "5vw", top: 0, bottom: 0, width: "35vw", display: "flex", flexDirection: "column", justifyContent: "center", zIndex: 2 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.8vw", marginBottom: "2.5vh" }}>
          <div style={{ width: "2.5vw", height: "0.35vh", background: "rgba(255,255,255,0.5)" }} />
          <span style={{ fontSize: "1.4vw", fontWeight: 700, letterSpacing: "0.2em", color: "rgba(255,255,255,0.7)", fontFamily: "Inter, sans-serif" }}>
            AMC SERVICES
          </span>
        </div>

        <div style={{ fontSize: "4.5vw", fontWeight: 800, color: "#ffffff", lineHeight: 1.1, marginBottom: "2vh", fontFamily: "Inter, sans-serif" }}>
          Annual Maintenance Contract
        </div>
        <div style={{ width: "5vw", height: "0.35vh", background: "rgba(255,255,255,0.4)", marginBottom: "3vh" }} />
        <div style={{ fontSize: "2.1vw", color: "rgba(255,255,255,0.75)", lineHeight: 1.55, fontFamily: "Inter, sans-serif", textWrap: "pretty" }}>
          Keep your business running without interruptions — all year round.
        </div>
      </div>

      {/* Right content */}
      <div style={{ position: "absolute", right: "5vw", left: "42vw", top: "50%", transform: "translateY(-50%)", zIndex: 2 }}>
        <div style={{ fontSize: "2.2vw", fontWeight: 700, color: "#ffffff", marginBottom: "3.5vh", fontFamily: "Inter, sans-serif" }}>
          What AMC covers:
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "2vh" }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2vw" }}>
            <div style={{ width: "1.2vw", height: "1.2vw", background: "#3d6ef5", borderRadius: "50%", marginTop: "0.3vh", flexShrink: 0 }} />
            <span style={{ fontSize: "2vw", color: "rgba(255,255,255,0.85)", fontFamily: "Inter, sans-serif" }}>Regular Preventive Maintenance Visits</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2vw" }}>
            <div style={{ width: "1.2vw", height: "1.2vw", background: "#3d6ef5", borderRadius: "50%", marginTop: "0.3vh", flexShrink: 0 }} />
            <span style={{ fontSize: "2vw", color: "rgba(255,255,255,0.85)", fontFamily: "Inter, sans-serif" }}>Priority Technical Support</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2vw" }}>
            <div style={{ width: "1.2vw", height: "1.2vw", background: "#3d6ef5", borderRadius: "50%", marginTop: "0.3vh", flexShrink: 0 }} />
            <span style={{ fontSize: "2vw", color: "rgba(255,255,255,0.85)", fontFamily: "Inter, sans-serif" }}>Network, Server &amp; Firewall Monitoring</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2vw" }}>
            <div style={{ width: "1.2vw", height: "1.2vw", background: "#3d6ef5", borderRadius: "50%", marginTop: "0.3vh", flexShrink: 0 }} />
            <span style={{ fontSize: "2vw", color: "rgba(255,255,255,0.85)", fontFamily: "Inter, sans-serif" }}>CCTV System Health Check</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2vw" }}>
            <div style={{ width: "1.2vw", height: "1.2vw", background: "#3d6ef5", borderRadius: "50%", marginTop: "0.3vh", flexShrink: 0 }} />
            <span style={{ fontSize: "2vw", color: "rgba(255,255,255,0.85)", fontFamily: "Inter, sans-serif" }}>Remote &amp; On-Site Support</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2vw" }}>
            <div style={{ width: "1.2vw", height: "1.2vw", background: "#3d6ef5", borderRadius: "50%", marginTop: "0.3vh", flexShrink: 0 }} />
            <span style={{ fontSize: "2vw", color: "rgba(255,255,255,0.85)", fontFamily: "Inter, sans-serif" }}>Reduced Downtime &amp; Cost-Effective IT Management</span>
          </div>
        </div>
      </div>
    </div>
  );
}
