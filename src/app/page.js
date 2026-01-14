import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Movies from "./components/Movies";

export default function Page() {
  return (
    <>
      <Navbar />
      <Hero />
      <Movies />

      {/* Footer */}
      <footer
        style={{
          backgroundColor: "black",
          color: "gray",
          padding: "20px",
          textAlign: "center",
          fontSize: "14px",
        }}
      >
        Data provided by TMDB
      </footer>
    </>
  );
}
