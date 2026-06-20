export default function Slide08Testimonial() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#1a2040" }}>

      {/* Background diagonal accent */}
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          bottom: 0,
          width: "40vw",
          background: "rgba(61,110,245,0.08)",
          clipPath: "polygon(20% 0%, 100% 0%, 100% 100%, 0% 100%)",
        }}
      />

      {/* Large quote mark background */}
      <div style={{ position: "absolute", left: "5vw", top: "8vh", fontSize: "30vw", fontWeight: 800, color: "rgba(61,110,245,0.07)", lineHeight: 1, fontFamily: "Georgia, serif", userSelect: "none" }}>
        "
      </div>

      {/* Content centered */}
      <div style={{ position: "absolute", left: "10vw", right: "10vw", top: 0, bottom: 0, display: "flex", flexDirection: "column", justifyContent: "center", zIndex: 2 }}>

        <div style={{ display: "flex", alignItems: "center", gap: "1vw", marginBottom: "4vh" }}>
          <div style={{ width: "3vw", height: "0.35vh", background: "#3d6ef5" }} />
          <span style={{ fontSize: "1.6vw", fontWeight: 700, letterSpacing: "0.2em", color: "#3d6ef5", fontFamily: "Inter, sans-serif" }}>
            CLIENT TESTIMONIAL
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "flex-start", gap: "8vw" }}>

          {/* Quote */}
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: "2.9vw", fontWeight: 400, color: "rgba(255,255,255,0.9)", lineHeight: 1.55, fontFamily: "Inter, sans-serif", textWrap: "pretty", marginBottom: "4vh", fontStyle: "italic" }}>
              "KrupaTech Computers has been our trusted IT partner for over 5 years. Their support is fast, reliable and always professional. Downtime is no longer a concern for our business."
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "1.5vw" }}>
              <div style={{ width: "0.4vw", height: "4vh", background: "#3d6ef5" }} />
              <div>
                <div style={{ fontSize: "2.1vw", fontWeight: 700, color: "#ffffff", fontFamily: "Inter, sans-serif" }}>Business Owner</div>
                <div style={{ fontSize: "1.8vw", color: "rgba(255,255,255,0.55)", fontFamily: "Inter, sans-serif" }}>Pune, Maharashtra</div>
              </div>
            </div>
          </div>

          {/* Satisfaction badge */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: "18vw", height: "18vw", borderRadius: "50%", border: "0.5vw solid #3d6ef5", background: "rgba(61,110,245,0.1)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
              <div style={{ fontSize: "8vw", fontWeight: 800, color: "#3d6ef5", lineHeight: 1, fontFamily: "Inter, sans-serif" }}>100%</div>
              <div style={{ fontSize: "1.6vw", fontWeight: 700, letterSpacing: "0.2em", color: "rgba(255,255,255,0.6)", marginTop: "0.8vh", fontFamily: "Inter, sans-serif" }}>CLIENT</div>
              <div style={{ fontSize: "1.6vw", fontWeight: 700, letterSpacing: "0.2em", color: "rgba(255,255,255,0.6)", fontFamily: "Inter, sans-serif" }}>SATISFACTION</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
