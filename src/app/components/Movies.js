const movies = [
  "Quantum Echoes",
  "Nebula Chronicles",
  "Crimson Sunrise",
  "Cyberfall",
  "Dark Horizon",
];

export default function Movies() {
  return (
    <section style={{ padding: "40px", backgroundColor: "black" }}>
      <h2 style={{ color: "white", fontSize: "28px", marginBottom: "20px" }}>
        Trending Now
      </h2>

      <div style={{ display: "flex", gap: "20px", overflowX: "auto" }}>
        {movies.map((movie, index) => (
          <div
            key={index}
            style={{
              minWidth: "200px",
              height: "120px",
              backgroundColor: "#111",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              border: "1px solid #222",
            }}
          >
            {movie}
          </div>
        ))}
      </div>
    </section>
  );
}
