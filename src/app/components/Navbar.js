export default function Navbar() {
  return (
    <nav style={{
      height: "60px",
      backgroundColor: "black",
      color: "white",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 40px",
      borderBottom: "1px solid #222"
    }}>
      <h1 style={{ color: "red", fontSize: "22px", fontWeight: "bold" }}>
        NETFLIX
      </h1>

      <div style={{ display: "flex", gap: "20px" }}>
        <span>Home</span>
        <span>Movies</span>
        <span>Plans</span>
        <span>Login</span>
      </div>
    </nav>
  );
}
