const SITE = "https://dawerraza2-bot.github.io/movieflix/";
const IMG = "https://image.tmdb.org/t/p/w1280";
const esc = (v="") => String(v).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const match = url.pathname.match(/^\/share\/(movie|tv)\/(\d+)\/?$/);
    if (!match) return new Response("MovieFlix OG share endpoint", {headers:{"content-type":"text/plain; charset=utf-8"}});
    if (!env.TMDB_API_KEY) return new Response("Missing TMDB_API_KEY secret", {status:500});
    const [, type, id] = match;
    const api = new URL(`https://api.themoviedb.org/3/${type}/${id}`);
    api.searchParams.set("api_key", env.TMDB_API_KEY);
    api.searchParams.set("language", "en-US");
    const upstream = await fetch(api.toString(), {cf:{cacheTtl:300,cacheEverything:true}});
    if (!upstream.ok) return new Response("Title not found", {status:404});
    const d = await upstream.json();
    const title = d.title || d.name || "MovieFlix";
    const overview = (d.overview || `Discover ${title} on MovieFlix.`).slice(0, 260);
    const imagePath = d.backdrop_path || d.poster_path;
    const image = imagePath ? IMG + imagePath : SITE + "assets/movieflix-social-card.jpg";
    const destination = SITE + `detail.html?id=${encodeURIComponent(id)}&type=${type}`;
    const pageTitle = `${title} — MovieFlix`;
    const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(pageTitle)}</title><meta name="description" content="${esc(overview)}"><meta property="og:type" content="${type === "movie" ? "video.movie" : "video.tv_show"}"><meta property="og:site_name" content="MovieFlix"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(overview)}"><meta property="og:url" content="${esc(url.href)}"><meta property="og:image" content="${esc(image)}"><meta property="og:image:secure_url" content="${esc(image)}"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="720"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(overview)}"><meta name="twitter:image" content="${esc(image)}"><meta http-equiv="refresh" content="1;url=${esc(destination)}"><link rel="canonical" href="${esc(destination)}"></head><body><p>Opening <a href="${esc(destination)}">${esc(title)}</a> on MovieFlix…</p><script>location.replace(${JSON.stringify(destination)})</script></body></html>`;
    return new Response(html, {headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300"}});
  }
};
