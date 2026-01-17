// app/page.tsx
import MovieRow from "@/components/MovieRow";
import { fetchTMDB } from "@/lib/tmdb";

export default async function Home() {
  const data = await fetchTMDB("/trending/movie/week");

  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold mb-6">Trending Movies</h1>
      <MovieRow movies={data.results} />
    </main>
  );
}
