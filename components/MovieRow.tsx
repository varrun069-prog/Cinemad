// components/MovieRow.tsx
type Movie = {
  id: number;
  title: string;
  poster_path: string;
};

export default function MovieRow({ movies }: { movies: Movie[] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
      {movies.map((movie) => (
        <div key={movie.id} className="cursor-pointer">
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            className="rounded-lg hover:scale-105 transition"
          />
          <p className="mt-2 text-sm">{movie.title}</p>
        </div>
      ))}
    </div>
  );
}
