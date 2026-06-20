export default function Slide03Services1() {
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
          Hardware &amp; Networking
        </div>
        <div style={{ width: "4vw", height: "0.35vh", background: "#3d6ef5", marginBottom: "3vh" }} />
        <div style={{ fontSize: "1.9vw", color: "rgba(255,255,255,0.65)", lineHeight: 1.5, fontFamily: "Inter, sans-serif", textWrap: "pretty" }}>
          End-to-end solutions for your IT hardware and network infrastructure needs.
        </div>

        {/* Slide indicator */}
        <div style={{ marginTop: "auto", paddingTop: "4vh" }}>
          <div style={{ fontSize: "1.4vw", color: "rgba(255,255,255,0.3)", fontFamily: "Inter, sans-serif" }}>01 / 02</div>
        </div>
      </div>

      {/* Right service cards */}
      <div style={{ position: "absolute", left: "30vw", right: "5vw", top: "8vh", bottom: "6vh", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2vw" }}>

        {/* Card 1: Computer & Laptop */}
        <div style={{ background: "#ffffff", borderRadius: "1.2vw", padding: "3.5vh 2.5vw", boxShadow: "0 2px 16px rgba(61,110,245,0.07)", display: "flex", flexDirection: "column" }}>
          <div style={{ width: "4.5vw", height: "4.5vw", background: "#e8eeff", borderRadius: "1vw", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "2vh" }}>
            <svg width="50%" height="50%" viewBox="0 0 24 24" fill="none" stroke="#3d6ef5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8m-4-4v4" />
            </svg>
          </div>
          <div style={{ fontSize: "2.3vw", fontWeight: 700, color: "#1a2040", marginBottom: "1.2vh", fontFamily: "Inter, sans-serif" }}>Computer &amp; Laptop</div>
          <div style={{ fontSize: "1.9vw", color: "#64748b", lineHeight: 1.5, fontFamily: "Inter, sans-serif" }}>Sales, Repair, Upgrades &amp; Complete Support</div>
        </div>

        {/* Card 2: Printer Services */}
        <div style={{ background: "#ffffff", borderRadius: "1.2vw", padding: "3.5vh 2.5vw", boxShadow: "0 2px 16px rgba(61,110,245,0.07)", display: "flex", flexDirection: "column" }}>
          <div style={{ width: "4.5vw", height: "4.5vw", background: "#e8eeff", borderRadius: "1vw", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "2vh" }}>
            <svg width="50%" height="50%" viewBox="0 0 24 24" fill="none" stroke="#3d6ef5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>
            </svg>
          </div>
          <div style={{ fontSize: "2.3vw", fontWeight: 700, color: "#1a2040", marginBottom: "1.2vh", fontFamily: "Inter, sans-serif" }}>Printer Services</div>
          <div style={{ fontSize: "1.9vw", color: "#64748b", lineHeight: 1.5, fontFamily: "Inter, sans-serif" }}>Installation, Repair &amp; Maintenance</div>
        </div>

        {/* Card 3: Networking Solutions */}
        <div style={{ background: "#ffffff", borderRadius: "1.2vw", padding: "3.5vh 2.5vw", boxShadow: "0 2px 16px rgba(61,110,245,0.07)", display: "flex", flexDirection: "column" }}>
          <div style={{ width: "4.5vw", height: "4.5vw", background: "#e8eeff", borderRadius: "1vw", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "2vh" }}>
            <svg width="50%" height="50%" viewBox="0 0 24 24" fill="none" stroke="#3d6ef5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="9" y="2" width="6" height="4" rx="1"/><rect x="9" y="18" width="6" height="4" rx="1"/><rect x="2" y="10" width="6" height="4" rx="1"/><rect x="16" y="10" width="6" height="4" rx="1"/><path d="M12 6v4m0 4v4M8 12H6m12 0h-2"/>
            </svg>
          </div>
          <div style={{ fontSize: "2.3vw", fontWeight: 700, color: "#1a2040", marginBottom: "1.2vh", fontFamily: "Inter, sans-serif" }}>Networking Solutions</div>
          <div style={{ fontSize: "1.9vw", color: "#64748b", lineHeight: 1.5, fontFamily: "Inter, sans-serif" }}>LAN, WAN, Router, Switch, Wi-Fi &amp; Cabling</div>
        </div>

        {/* Card 4: Server & Security */}
        <div style={{ background: "#ffffff", borderRadius: "1.2vw", padding: "3.5vh 2.5vw", boxShadow: "0 2px 16px rgba(61,110,245,0.07)", display: "flex", flexDirection: "column" }}>
          <div style={{ width: "4.5vw", height: "4.5vw", background: "#e8eeff", borderRadius: "1vw", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "2vh" }}>
            <svg width="50%" height="50%" viewBox="0 0 24 24" fill="none" stroke="#3d6ef5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/>
            </svg>
          </div>
          <div style={{ fontSize: "2.3vw", fontWeight: 700, color: "#1a2040", marginBottom: "1.2vh", fontFamily: "Inter, sans-serif" }}>Server &amp; Security</div>
          <div style={{ fontSize: "1.9vw", color: "#64748b", lineHeight: 1.5, fontFamily: "Inter, sans-serif" }}>Server Installation, Firewall &amp; Network Security</div>
        </div>
      </div>
    </div>
  );
}
