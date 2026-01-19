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
        cursor: "pointer",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
      }}
      onMouseEnter={(e) =>
        ((e.currentTarget.style.transform = "translateY(-6px)"),
        (e.currentTarget.style.boxShadow =
          "0 20px 40px rgba(0,0,0,0.5)"))
      }
      onMouseLeave={(e) =>
        ((e.currentTarget.style.transform = "translateY(0)"),
        (e.currentTarget.style.boxShadow = "none"))
      }
    >
      <img
        src={movie.poster}
        alt={movie.title}
        style={{
          width: "100%",
          borderRadius: "14px",
        }}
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
