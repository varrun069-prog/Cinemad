// lib/tmdb.ts
const API_BASE = "https://api.themoviedb.org/3";

export async function fetchTMDB(endpoint: string) {
  const url = `${API_BASE}${endpoint}?api_key=${process.env.TMDB_API_KEY}`;

  const res = await fetch(url, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("TMDB fetch failed");
  }

  return res.json();
}
