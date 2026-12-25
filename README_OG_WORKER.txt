MOVIEFLIX — CURRENT MOVIE OPEN GRAPH + PRIME VIDEO REGION

Only requested changes are included:
1. Detail page Share button shares a per-title Cloudflare Worker URL. The Worker fetches the current movie/series metadata from TMDB and serves its own backdrop (poster fallback), title and overview as Open Graph/Twitter metadata.
2. Prime Video starts with Pakistan (PK), tries India (IN) next, then retains the existing international fallback regions.

ONE-TIME CLOUDFLARE WORKER SETUP (required for dynamic social previews):
1. Install Wrangler if needed: npm i -g wrangler
2. From this extracted folder, log in: npx wrangler login
3. Set the TMDB secret: npx wrangler secret put TMDB_API_KEY
   Paste your TMDB v3 API key when prompted.
4. Deploy: npx wrangler deploy
5. Copy the deployed URL, for example https://movieflix-og.YOUR-SUBDOMAIN.workers.dev
6. In config.js, replace YOUR-SUBDOMAIN in OG_SHARE_BASE_URL with your actual workers.dev account subdomain. Save and push the site files to GitHub Pages.

The Worker returns crawler-readable OG metadata, then redirects people to the normal detail.html?id=...&type=... page. Social platforms may cache previews; use their share debugger/refresh tool after deployment.
