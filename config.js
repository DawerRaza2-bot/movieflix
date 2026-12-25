// Paste your TMDB v3 API key here for local testing only.
// This key is visible in browser source. Do not use this setup in production.
window.MOVIEFLIX_CONFIG = {
  TMDB_API_KEY: "ed06c7e2fa8ae731ea3451de198a82c3",
  // Set this to the deployed Cloudflare OG Worker URL (no trailing slash).
  OG_SHARE_BASE_URL: "https://movieflix-og.YOUR-SUBDOMAIN.workers.dev",
  // Optional manual logo image URLs. Keep HOME and PAGE separate.
  // Keys are TMDB provider IDs. Empty values use the TMDB logo automatically.
  PLATFORM_LOGOS_HOME: {
    // "8": "https://your-domain.com/logos/netflix-home.png"
  },
  PLATFORM_LOGOS_PAGE: {
    // "8": "https://your-domain.com/logos/netflix-page.png"
  }
};
