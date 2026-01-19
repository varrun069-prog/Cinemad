import Intro from "@/components/Intro";
import Hero from "@/components/Hero";
import MovieGrid from "@/components/MovieGrid";

export default function Home() {
  return (
    <>
      <Intro />
      <Hero />

      <main style={{ padding: "40px" }}>
        <h2
          style={{
            marginBottom: "20px",
            fontSize: "22px",
            letterSpacing: "1px",
          }}
        >
          Picks From The God
        </h2>

        <MovieGrid />
      </main>
    </>
  );
}
