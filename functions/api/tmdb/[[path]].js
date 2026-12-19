// Server side of the Merl 1 Jivit web app (/merl/). It adds the TMDB token, which
// is the TMDB_TOKEN secret in Cloudflare, so the token never reaches the browser.
const allowed = ["movie/popular", "movie/upcoming", "search/movie"];

export async function onRequestGet({ request, env, params }) {
  const path = (params.path ?? []).join("/");
  if (!allowed.includes(path)) return Response.json({ error: "Not found" }, { status: 404 });
  if (!env.TMDB_TOKEN) return Response.json({ error: "TMDB_TOKEN is not set" }, { status: 503 });

  const asked = new URL(request.url).searchParams;
  const query = new URLSearchParams({ page: String(Math.min(Math.max(parseInt(asked.get("page")) || 1, 1), 500)) });
  if (path === "search/movie") query.set("query", (asked.get("query") ?? "").slice(0, 100));

  const answer = await fetch(`https://api.themoviedb.org/3/${path}?${query}`, {
    headers: { Authorization: `Bearer ${env.TMDB_TOKEN}`, Accept: "application/json" },
    cf: { cacheTtl: 600, cacheEverything: true },
  });
  return new Response(answer.body, {
    status: answer.status,
    headers: { "Content-Type": "application/json", "Cache-Control": answer.ok ? "public, max-age=600" : "no-store" },
  });
}
