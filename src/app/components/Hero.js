import Image from "next/image";

export default function Hero() {
  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        height: "80vh",   // 🔑 THIS was the missing piece
      }}
    >
      {/* Hero Image */}
      <Image
        src="/hero-banner.png"
        alt="Netflix Hero"
        fill
        priority
        style={{ objectFit: "cover" }}
      />

      {/* Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(0,0,0,0.6)",
          display: "flex",
          alignItems: "center",
          paddingLeft: "60px",
          color: "white",
        }}
      >
        <div>
          <h1 style={{ fontSize: "48px", marginBottom: "20px" }}>
            Netflix Reimagined
          </h1>
          <p style={{ fontSize: "20px", maxWidth: "500px" }}>
            A modern streaming experience redesigned using AI-powered UI.
          </p>
        </div>
      </div>
    </section>
  );
}
