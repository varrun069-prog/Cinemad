export default function Hero() {
  return (
    <section
      style={{
        minHeight: "70vh",
        display: "flex",
        alignItems: "flex-end",
        padding: "60px",
        backgroundImage:
          "linear-gradient(to top, rgba(0,0,0,0.85), rgba(0,0,0,0.2)), url(https://image.tmdb.org/t/p/original/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <div style={{ maxWidth: "600px" }}>
        <h1 style={{ fontSize: "48px", marginBottom: "10px" }}>
          Interstellar
        </h1>
        <p style={{ opacity: 0.8, marginBottom: "12px" }}>
          2014 • ⭐ 8.6 • Sci-Fi
        </p>
        <p style={{ lineHeight: 1.6, opacity: 0.75 }}>
          A team of explorers travel through a wormhole in space in an
          attempt to ensure humanity’s survival.
        </p>
      </div>
    </section>
  );
}
