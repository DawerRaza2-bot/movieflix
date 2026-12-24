MOVIEFLIX HTML PROTOTYPE — v9

Run locally:
1. Preserve your TMDB API key in config.js.
2. Open PowerShell in this folder.
3. Run: py -m http.server 8000
4. Visit http://localhost:8000

v9 updates:
- Removed the Explore Genres section from the home page.
- Streaming platforms are loaded from TMDB's Watch Providers API for Pakistan (PK), with provider logos where TMDB supplies them.
- Selecting a platform opens its provider-filtered movie catalogue using the same PK region.
- Similar Titles on the detail page now has matching left/right slider arrows.
- Detail page uses a full-screen backdrop with no top navigation bar; only a floating theme-aware Back button remains.
- Top 10 numbers use bold iOS-style typography and contrasting theme-aware colors.
- Movie rating badges now use readable contrasting colors in both themes.

Important:
TMDB only returns providers and titles available in the selected region. If a provider has no catalogue for Pakistan in TMDB, it will not appear. Provider logos are shown when TMDB supplies logo_path. The TMDB API key in config.js is exposed in browser code; use only for local testing, not a public production deployment.

Theme modes: Dark and Light. The appearance button switches between both modes and saves the selection in localStorage. Ambient mode is not included.


V21 SEO / Google Search Console notes
- Page titles, descriptions, canonical URLs, Open Graph and Twitter Card tags are added/updated by app.js.
- JSON-LD WebSite and BreadcrumbList structured data are emitted per page; detail pages update title/description/image after TMDB data loads.
- robots.txt and sitemap.xml are included. BEFORE DEPLOYMENT replace YOUR-DOMAIN-HERE in both files with your real HTTPS domain.
- Google Search Console account verification and sitemap submission must be completed by the site owner in Search Console; the code cannot verify an account or submit on your behalf.
- TMDB API browser key remains for local prototype only; use a server-side proxy/Cloudflare Worker secret before public production.


PLATFORM LOGO URLS (config.js)
-----------------------------
PLATFORM_LOGOS_HOME controls logos in the homepage Explore Platforms slider.
PLATFORM_LOGOS_PAGE controls logos in platform page headings (for example Netflix on MovieFlix).
The keys are TMDB watch-provider IDs. Netflix uses provider ID 8. Example:

PLATFORM_LOGOS_HOME: {
  "8": "https://your-domain.com/assets/netflix-home.png"
},
PLATFORM_LOGOS_PAGE: {
  "8": "https://your-domain.com/assets/netflix-wordmark.png"
}

Use a direct, publicly reachable HTTPS image URL. The home logo and page wordmark can
be different files. Leave an entry out to use TMDB's logo automatically. Do not put
quotes around the URL beyond the normal JavaScript string quotes.

PLATFORM BADGES
---------------
IMDb rating badges remain on all cards. A platform-name badge is shown only on a
platform-specific browse page (for example Netflix results), not on global homepage
sliders, because a title may be available on multiple services and provider availability
is region-dependent.

DISCOVERY CARD HOVER
--------------------
The three artwork cards now preserve their own tilted positions while hovered/focused,
so they no longer jump into each other or lose their arrangement.


M. logo refinement: desktop 82x62px, tablet 72x54px, mobile 62x48px.
Dark theme uses white M.; light theme automatically displays black M.
Favicon files use a black M. on a light background for improved visibility.
