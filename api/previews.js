// Vercel Node.js Function: server-side proxy for Apple's public iTunes Search API.
export default async function handler(req, res) {
  // Support both Vercel's parsed query object and the raw Node request URL.
  const parsed = new URL(req.url || "/api/previews", "https://portfolio.invalid");
  const term = String((req.query && req.query.term) || parsed.searchParams.get("term") || "").trim();
  const requestedCountry = String((req.query && req.query.country) || parsed.searchParams.get("country") || "US").toUpperCase();
  const country = /^[A-Z]{2}$/.test(requestedCountry) ? requestedCountry : "US";
  if (!term || term.length > 160) {
    res.status(400).json({ error: "A valid search term is required." });
    return;
  }
  try {
    const url = new URL("https://itunes.apple.com/search");
    url.searchParams.set("media", "music");
    url.searchParams.set("entity", "song");
    url.searchParams.set("limit", "50");
    url.searchParams.set("term", term);
    url.searchParams.set("country", country);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);
    let upstream;
    try {
      upstream = await fetch(url.toString(), {
        signal: controller.signal,
        headers: { Accept: "application/json", "User-Agent": "ShyashaPortfolio/1.0" }
      });
    } finally { clearTimeout(timeout); }
    if (!upstream.ok) {
      res.status(502).json({ error: `Apple's music catalogue returned ${upstream.status}.` });
      return;
    }
    const data = await upstream.json();
    res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.status(200).json({ results: Array.isArray(data.results) ? data.results : [] });
  } catch (error) {
    res.status(502).json({ error: "The server could not contact Apple's music catalogue. Please retry shortly." });
  }
}
