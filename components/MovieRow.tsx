type Movie = {
  id: number;
  poster_path: string | null;
};

type MovieRowProps = {
  title: string;
  movies: Movie[];
};

export default function MovieRow({ title, movies }: MovieRowProps) {
  return (
    <section className="mb-16">
      <h2 className="text-xl mb-4 font-semibold">{title}</h2>

      <div className="flex gap-4 overflow-x-scroll no-scrollbar">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="h-44 w-32 bg-zinc-800 rounded-md flex-shrink-0"
          >
            {movie.poster_path && (
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt=""
                className="h-full w-full object-cover rounded-md"
              />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
