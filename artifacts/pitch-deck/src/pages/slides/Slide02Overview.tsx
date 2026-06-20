export default function Slide02Overview() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#f4f7fe" }}>

      {/* Top accent bar */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "0.6vh", background: "linear-gradient(90deg, #3d6ef5 0%, #1a2040 100%)" }} />

      {/* Background shape */}
      <div
        style={{
          position: "absolute",
          right: "-8vw",
          bottom: "-5vh",
          width: "40vw",
          height: "50vh",
          background: "linear-gradient(135deg, #e8eeff 0%, #dde6ff 100%)",
          borderRadius: "50%",
          opacity: 0.6,
        }}
      />

      {/* Content */}
      <div
        className="absolute flex flex-col"
        style={{ left: "7vw", right: "7vw", top: "10vh", bottom: "6vh" }}
      >
        {/* Section label */}
        <div style={{ display: "flex", alignItems: "center", gap: "1vw", marginBottom: "2vh" }}>
          <div style={{ width: "3vw", height: "0.35vh", background: "#3d6ef5" }} />
          <span style={{ fontSize: "1.6vw", fontWeight: 700, letterSpacing: "0.2em", color: "#3d6ef5", fontFamily: "Inter, sans-serif" }}>
            WHO WE ARE
          </span>
        </div>

        {/* Title */}
        <div style={{ fontSize: "4.5vw", fontWeight: 800, color: "#1a2040", lineHeight: 1.15, marginBottom: "1.5vh", fontFamily: "Inter, sans-serif", textWrap: "balance" }}>
          KrupaTech Computers
        </div>
        <div style={{ fontSize: "2.4vw", fontWeight: 400, color: "#64748b", lineHeight: 1.4, marginBottom: "5vh", maxWidth: "55vw", fontFamily: "Inter, sans-serif", textWrap: "pretty" }}>
          Delivering end-to-end IT infrastructure, networking, security and support solutions to businesses across Pune for over 18 years.
        </div>

        {/* Stats grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "2vw", marginTop: "auto" }}>
          {/* Stat 1 */}
          <div style={{ background: "#ffffff", borderRadius: "1.2vw", padding: "3.5vh 2vw", borderTop: "0.4vh solid #3d6ef5", boxShadow: "0 2px 16px rgba(61,110,245,0.08)" }}>
            <div style={{ fontSize: "6vw", fontWeight: 800, color: "#3d6ef5", lineHeight: 1, fontFamily: "Inter, sans-serif" }}>18+</div>
            <div style={{ fontSize: "2vw", fontWeight: 700, color: "#1a2040", marginTop: "1vh", fontFamily: "Inter, sans-serif" }}>Years</div>
            <div style={{ fontSize: "1.8vw", color: "#64748b", fontFamily: "Inter, sans-serif" }}>of experience</div>
          </div>

          {/* Stat 2 */}
          <div style={{ background: "#ffffff", borderRadius: "1.2vw", padding: "3.5vh 2vw", borderTop: "0.4vh solid #3d6ef5", boxShadow: "0 2px 16px rgba(61,110,245,0.08)" }}>
            <div style={{ fontSize: "6vw", fontWeight: 800, color: "#3d6ef5", lineHeight: 1, fontFamily: "Inter, sans-serif" }}>1000+</div>
            <div style={{ fontSize: "2vw", fontWeight: 700, color: "#1a2040", marginTop: "1vh", fontFamily: "Inter, sans-serif" }}>Clients</div>
            <div style={{ fontSize: "1.8vw", color: "#64748b", fontFamily: "Inter, sans-serif" }}>served across industries</div>
          </div>

          {/* Stat 3 */}
          <div style={{ background: "#ffffff", borderRadius: "1.2vw", padding: "3.5vh 2vw", borderTop: "0.4vh solid #3d6ef5", boxShadow: "0 2px 16px rgba(61,110,245,0.08)" }}>
            <div style={{ fontSize: "6vw", fontWeight: 800, color: "#3d6ef5", lineHeight: 1, fontFamily: "Inter, sans-serif" }}>5000+</div>
            <div style={{ fontSize: "2vw", fontWeight: 700, color: "#1a2040", marginTop: "1vh", fontFamily: "Inter, sans-serif" }}>Projects</div>
            <div style={{ fontSize: "1.8vw", color: "#64748b", fontFamily: "Inter, sans-serif" }}>completed on time</div>
          </div>

          {/* Stat 4 */}
          <div style={{ background: "#ffffff", borderRadius: "1.2vw", padding: "3.5vh 2vw", borderTop: "0.4vh solid #3d6ef5", boxShadow: "0 2px 16px rgba(61,110,245,0.08)" }}>
            <div style={{ fontSize: "6vw", fontWeight: 800, color: "#3d6ef5", lineHeight: 1, fontFamily: "Inter, sans-serif" }}>24/7</div>
            <div style={{ fontSize: "2vw", fontWeight: 700, color: "#1a2040", marginTop: "1vh", fontFamily: "Inter, sans-serif" }}>Support</div>
            <div style={{ fontSize: "1.8vw", color: "#64748b", fontFamily: "Inter, sans-serif" }}>always available</div>
          </div>
        </div>
      </div>
    </div>
  );
}
