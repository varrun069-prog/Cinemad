import Intro from "@/components/Intro";
import MovieGrid from "@/components/MovieGrid";

export default function Home() {
  return (
    <>
      <Intro />

      <main style={{ padding: "40px" }}>
        <h2 style={{ marginBottom: "20px" }}>
          Picks From The God
        </h2>
        <MovieGrid />
      </main>
    </>
  );
}
