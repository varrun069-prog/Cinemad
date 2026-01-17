import { headers } from "next/headers";

export async function fetchTMDB(endpoint: string) {
  const headersList = await headers();
  const host = headersList.get("host");

  if (!host) {
    throw new Error("Host not found");
  }

  const protocol =
    process.env.NODE_ENV === "development" ? "http" : "https";

  const url = `${protocol}://${host}/api/tmdb?endpoint=${endpoint}`;

  const res = await fetch(url, { cache: "no-store" });

  if (!res.ok) {
    throw new Error("Proxy TMDB fetch failed");
  }

  return res.json();
}
