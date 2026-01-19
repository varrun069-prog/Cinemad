export default function Page() {
  return (
    <main>
      <section className="hero">
        <h1>CINEMAD</h1>
        <p>Your Movie Universe – Discover. Watch. Obsess.</p>
        <button className="button">Explore</button>
      </section>

      <section className="movie-grid">
        <div className="movie-card">
          <img src="https://via.placeholder.com/300x450" />
          <h3>Movie One</h3>
        </div>
        <div className="movie-card">
          <img src="https://via.placeholder.com/300x450" />
          <h3>Movie Two</h3>
        </div>
        <div className="movie-card">
          <img src="https://via.placeholder.com/300x450" />
          <h3>Movie Three</h3>
        </div>
      </section>
    </main>
  );
}
