import MovieRow from "@/components/MovieRow";
import { fetchTMDB } from "@/lib/tmdb";

export default async function Home() {
  const trending = await fetchTMDB("/trending/movie/week");
  const popular = await fetchTMDB("/movie/popular");

  return (
    <main className="px-10 py-8">
      {/* ================= HERO ================= */}
      <section className="relative mb-24 h-[80vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />

        <div className="relative z-10 max-w-2xl pb-20">
          <h1 className="text-6xl font-extrabold tracking-tight mb-6">
            CINEMAD ORIGINAL
          </h1>

          <p className="text-zinc-300 text-lg leading-relaxed mb-8">
            Discover movies, stories, and characters worth watching.
            Curated for late-night binge sessions.
          </p>

          <div className="flex gap-4">
            <button className="bg-white text-black px-6 py-2 rounded-md font-semibold">
              ▶ Play
            </button>
            <button className="bg-zinc-700 px-6 py-2 rounded-md">
              More Info
            </button>
          </div>
        </div>
      </section>

      {/* ================= ROWS ================= */}
      <MovieRow title="Trending Now" movies={trending.results} />
      <MovieRow title="Popular" movies={popular.results} />
    </main>
  );
}
