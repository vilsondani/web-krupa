export default function Slide01Title() {
  return (
    <div className="relative w-screen h-screen overflow-hidden" style={{ background: "#1a2040" }}>

      {/* Background accent shapes */}
      <div
        className="absolute"
        style={{
          right: "-5vw",
          top: "-8vh",
          width: "42vw",
          height: "110vh",
          background: "linear-gradient(135deg, #3d6ef5 0%, #2a50cc 100%)",
          clipPath: "polygon(20% 0%, 100% 0%, 100% 100%, 0% 100%)",
          opacity: 0.9,
        }}
      />
      <div
        className="absolute"
        style={{
          right: "0",
          top: "0",
          width: "18vw",
          height: "100vh",
          background: "linear-gradient(180deg, #2a50cc 0%, #1a2040 100%)",
          opacity: 0.5,
        }}
      />

      {/* Small dot pattern accent */}
      <div
        className="absolute"
        style={{
          left: "5vw",
          bottom: "6vh",
          display: "grid",
          gridTemplateColumns: "repeat(6, 1fr)",
          gap: "1.2vw",
          opacity: 0.15,
        }}
      >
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
      <div
        className="absolute flex flex-col justify-center"
        style={{ left: "7vw", top: 0, bottom: 0, width: "52vw" }}
      >
        {/* Badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.6vw",
            background: "rgba(61,110,245,0.2)",
            border: "1px solid rgba(61,110,245,0.4)",
            borderRadius: "2vw",
            padding: "0.6vh 1.4vw",
            marginBottom: "3vh",
            width: "fit-content",
          }}
        >
          <div style={{ width: "0.5vw", height: "0.5vw", borderRadius: "50%", background: "#3d6ef5" }} />
          <span style={{ color: "#7fa4f8", fontSize: "1.4vw", fontWeight: 700, letterSpacing: "0.15em", fontFamily: "Inter, sans-serif" }}>
            18+ YEARS OF EXCELLENCE
          </span>
        </div>

        {/* Logo */}
        <div style={{ marginBottom: "2vh" }}>
          <div style={{ fontSize: "7vw", fontWeight: 800, lineHeight: 1, letterSpacing: "-0.02em", fontFamily: "Inter, sans-serif" }}>
            <span style={{ color: "#ffffff" }}>Krupa</span>
            <span style={{ color: "#3d6ef5" }}>Tech</span>
          </div>
          <div style={{ fontSize: "1.5vw", fontWeight: 700, letterSpacing: "0.35em", color: "rgba(255,255,255,0.4)", marginTop: "0.3vh", fontFamily: "Inter, sans-serif" }}>
            COMPUTERS
          </div>
        </div>

        {/* Divider */}
        <div style={{ width: "6vw", height: "0.35vh", background: "#3d6ef5", marginBottom: "3.5vh" }} />

        {/* Tagline */}
        <div style={{ fontSize: "2.8vw", fontWeight: 700, color: "rgba(255,255,255,0.92)", lineHeight: 1.3, marginBottom: "1.5vh", fontFamily: "Inter, sans-serif", textWrap: "balance" }}>
          Your Trusted Partner for
        </div>
        <div style={{ fontSize: "2.8vw", fontWeight: 700, color: "#3d6ef5", lineHeight: 1.3, marginBottom: "4vh", fontFamily: "Inter, sans-serif", textWrap: "balance" }}>
          IT Infrastructure & Security
        </div>

        {/* Location + hours */}
        <div style={{ display: "flex", gap: "3vw", marginTop: "1vh" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5vw" }}>
            <div style={{ width: "0.4vw", height: "0.4vw", borderRadius: "50%", background: "#3d6ef5" }} />
            <span style={{ color: "rgba(255,255,255,0.55)", fontSize: "2vw", fontFamily: "Inter, sans-serif" }}>
              Pune, Maharashtra
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5vw" }}>
            <div style={{ width: "0.4vw", height: "0.4vw", borderRadius: "50%", background: "#3d6ef5" }} />
            <span style={{ color: "rgba(255,255,255,0.55)", fontSize: "2vw", fontFamily: "Inter, sans-serif" }}>
              Mon–Sat, 9am–7pm
            </span>
          </div>
        </div>
      </div>

      {/* Right panel stats overlay on blue shape */}
      <div
        className="absolute flex flex-col justify-center"
        style={{ right: "3vw", top: 0, bottom: 0, width: "28vw", zIndex: 2 }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "3.5vh" }}>
          <div>
            <div style={{ fontSize: "5.5vw", fontWeight: 800, color: "#ffffff", lineHeight: 1, fontFamily: "Inter, sans-serif" }}>18+</div>
            <div style={{ fontSize: "1.8vw", color: "rgba(255,255,255,0.7)", marginTop: "0.4vh", fontFamily: "Inter, sans-serif" }}>Years Experience</div>
          </div>
          <div style={{ width: "4vw", height: "0.2vh", background: "rgba(255,255,255,0.25)" }} />
          <div>
            <div style={{ fontSize: "5.5vw", fontWeight: 800, color: "#ffffff", lineHeight: 1, fontFamily: "Inter, sans-serif" }}>1000+</div>
            <div style={{ fontSize: "1.8vw", color: "rgba(255,255,255,0.7)", marginTop: "0.4vh", fontFamily: "Inter, sans-serif" }}>Happy Clients</div>
          </div>
          <div style={{ width: "4vw", height: "0.2vh", background: "rgba(255,255,255,0.25)" }} />
          <div>
            <div style={{ fontSize: "5.5vw", fontWeight: 800, color: "#ffffff", lineHeight: 1, fontFamily: "Inter, sans-serif" }}>5000+</div>
            <div style={{ fontSize: "1.8vw", color: "rgba(255,255,255,0.7)", marginTop: "0.4vh", fontFamily: "Inter, sans-serif" }}>Projects Completed</div>
          </div>
          <div style={{ width: "4vw", height: "0.2vh", background: "rgba(255,255,255,0.25)" }} />
          <div>
            <div style={{ fontSize: "5.5vw", fontWeight: 800, color: "#ffffff", lineHeight: 1, fontFamily: "Inter, sans-serif" }}>24/7</div>
            <div style={{ fontSize: "1.8vw", color: "rgba(255,255,255,0.7)", marginTop: "0.4vh", fontFamily: "Inter, sans-serif" }}>Support Available</div>
          </div>
        </div>
      </div>
    </div>
  );
}
