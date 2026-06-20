export default function Slide10Contact() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#1a2040" }}>

      {/* Background shape */}
      <div
        style={{
          position: "absolute",
          right: "-5vw",
          top: "-8vh",
          width: "42vw",
          height: "110vh",
          background: "linear-gradient(135deg, #3d6ef5 0%, #2a50cc 100%)",
          clipPath: "polygon(20% 0%, 100% 0%, 100% 100%, 0% 100%)",
          opacity: 0.85,
        }}
      />

      {/* Dot pattern */}
      <div style={{ position: "absolute", left: "5vw", bottom: "5vh", opacity: 0.12, display: "grid", gridTemplateColumns: "repeat(8, 1fr)", gap: "1.2vw" }}>
        <div style={{ width: "0.5vw", height: "0.5vw", borderRadius: "50%", background: "#3d6ef5" }} />
        <div style={{ width: "0.5vw", height: "0.5vw", borderRadius: "50%", background: "#3d6ef5" }} />
        <div style={{ width: "0.5vw", height: "0.5vw", borderRadius: "50%", background: "#3d6ef5" }} />
        <div style={{ width: "0.5vw", height: "0.5vw", borderRadius: "50%", background: "#3d6ef5" }} />
        <div style={{ width: "0.5vw", height: "0.5vw", borderRadius: "50%", background: "#3d6ef5" }} />
        <div style={{ width: "0.5vw", height: "0.5vw", borderRadius: "50%", background: "#3d6ef5" }} />
        <div style={{ width: "0.5vw", height: "0.5vw", borderRadius: "50%", background: "#3d6ef5" }} />
        <div style={{ width: "0.5vw", height: "0.5vw", borderRadius: "50%", background: "#3d6ef5" }} />
        <div style={{ width: "0.5vw", height: "0.5vw", borderRadius: "50%", background: "#3d6ef5" }} />
        <div style={{ width: "0.5vw", height: "0.5vw", borderRadius: "50%", background: "#3d6ef5" }} />
        <div style={{ width: "0.5vw", height: "0.5vw", borderRadius: "50%", background: "#3d6ef5" }} />
        <div style={{ width: "0.5vw", height: "0.5vw", borderRadius: "50%", background: "#3d6ef5" }} />
        <div style={{ width: "0.5vw", height: "0.5vw", borderRadius: "50%", background: "#3d6ef5" }} />
        <div style={{ width: "0.5vw", height: "0.5vw", borderRadius: "50%", background: "#3d6ef5" }} />
        <div style={{ width: "0.5vw", height: "0.5vw", borderRadius: "50%", background: "#3d6ef5" }} />
        <div style={{ width: "0.5vw", height: "0.5vw", borderRadius: "50%", background: "#3d6ef5" }} />
      </div>

      {/* Left content */}
      <div style={{ position: "absolute", left: "7vw", top: 0, bottom: 0, width: "48vw", display: "flex", flexDirection: "column", justifyContent: "center", zIndex: 2 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1vw", marginBottom: "2.5vh" }}>
          <div style={{ width: "3vw", height: "0.35vh", background: "#3d6ef5" }} />
          <span style={{ fontSize: "1.6vw", fontWeight: 700, letterSpacing: "0.2em", color: "#3d6ef5", fontFamily: "Inter, sans-serif" }}>
            GET IN TOUCH
          </span>
        </div>

        <div style={{ fontSize: "6vw", fontWeight: 800, color: "#ffffff", lineHeight: 1.1, marginBottom: "1.5vh", fontFamily: "Inter, sans-serif" }}>
          <span style={{ color: "#ffffff" }}>Krupa</span>
          <span style={{ color: "#3d6ef5" }}>Tech</span>
        </div>
        <div style={{ fontSize: "1.5vw", fontWeight: 700, letterSpacing: "0.35em", color: "rgba(255,255,255,0.35)", marginBottom: "3.5vh", fontFamily: "Inter, sans-serif" }}>
          COMPUTERS
        </div>

        <div style={{ width: "5vw", height: "0.35vh", background: "#3d6ef5", marginBottom: "4vh" }} />

        <div style={{ display: "flex", flexDirection: "column", gap: "2.5vh" }}>
          {/* Phone */}
          <div style={{ display: "flex", alignItems: "center", gap: "1.5vw" }}>
            <div style={{ width: "3.5vw", height: "3.5vw", background: "rgba(61,110,245,0.2)", border: "1px solid rgba(61,110,245,0.35)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="55%" height="55%" viewBox="0 0 24 24" fill="none" stroke="#3d6ef5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.99 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.9 2.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            </div>
            <div>
              <div style={{ fontSize: "2.3vw", fontWeight: 700, color: "#ffffff", fontFamily: "Inter, sans-serif" }}>73044 10123</div>
              <div style={{ fontSize: "1.7vw", color: "rgba(255,255,255,0.5)", fontFamily: "Inter, sans-serif" }}>Call or WhatsApp</div>
            </div>
          </div>

          {/* Email */}
          <div style={{ display: "flex", alignItems: "center", gap: "1.5vw" }}>
            <div style={{ width: "3.5vw", height: "3.5vw", background: "rgba(61,110,245,0.2)", border: "1px solid rgba(61,110,245,0.35)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="55%" height="55%" viewBox="0 0 24 24" fill="none" stroke="#3d6ef5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
              </svg>
            </div>
            <div>
              <div style={{ fontSize: "2.3vw", fontWeight: 700, color: "#ffffff", fontFamily: "Inter, sans-serif" }}>info@krupatechcomputers.com</div>
              <div style={{ fontSize: "1.7vw", color: "rgba(255,255,255,0.5)", fontFamily: "Inter, sans-serif" }}>Email us anytime</div>
            </div>
          </div>

          {/* Location */}
          <div style={{ display: "flex", alignItems: "center", gap: "1.5vw" }}>
            <div style={{ width: "3.5vw", height: "3.5vw", background: "rgba(61,110,245,0.2)", border: "1px solid rgba(61,110,245,0.35)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="55%" height="55%" viewBox="0 0 24 24" fill="none" stroke="#3d6ef5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <div>
              <div style={{ fontSize: "2.3vw", fontWeight: 700, color: "#ffffff", fontFamily: "Inter, sans-serif" }}>Pune, Maharashtra, India</div>
              <div style={{ fontSize: "1.7vw", color: "rgba(255,255,255,0.5)", fontFamily: "Inter, sans-serif" }}>Mon–Sat: 9:00 AM – 7:00 PM</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right panel overlay text */}
      <div style={{ position: "absolute", right: "4vw", top: 0, bottom: 0, width: "30vw", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", zIndex: 2 }}>
        <div style={{ fontSize: "2.5vw", fontWeight: 800, color: "#ffffff", textAlign: "center", lineHeight: 1.3, fontFamily: "Inter, sans-serif" }}>
          Ready to upgrade your IT infrastructure?
        </div>
        <div style={{ width: "4vw", height: "0.35vh", background: "rgba(255,255,255,0.4)", margin: "3vh auto" }} />
        <div style={{ fontSize: "1.9vw", color: "rgba(255,255,255,0.75)", textAlign: "center", fontFamily: "Inter, sans-serif", textWrap: "pretty" }}>
          Reach out for a free AMC consultation and let's discuss how we can support your business.
        </div>
      </div>
    </div>
  );
}
