type Movie = {
  title: string;
  poster: string;
  year: number;
  rating: number;
};

export default function MovieCard({ movie }: { movie: Movie }) {
  return (
    <div
      style={{
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
      }}
      className="movie-card"
    >
      <img
        src={movie.poster}
        alt={movie.title}
        style={{ width: "100%", borderRadius: "12px" }}
      />
      <div style={{ marginTop: "8px" }}>
        <strong>{movie.title}</strong>
        <div style={{ fontSize: "13px", opacity: 0.7 }}>
          {movie.year} • ⭐ {movie.rating}
        </div>
      </div>
    </div>
  );
}
