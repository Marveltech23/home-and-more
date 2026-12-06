/* global process */
// Temporary "site offline" switch (Vercel Routing Middleware).
//
// While active, EVERY request to the site gets a real HTTP 404 response
// with a plain "Page not found" page, so the storefront and admin are hidden.
//
// It switches itself off automatically at OFFLINE_UNTIL (7 days after it was added).
//
// To bring the site back early (any of these, fastest first):
//   1. Vercel dashboard → Deployments → pick the deployment before this one
//      → "..." → "Instant Rollback". Takes seconds, no code change.
//   2. Vercel dashboard → Settings → Environment Variables → add
//      SITE_OFFLINE = false (Production) → then Redeploy. About 1–2 minutes.
//   3. Delete this file (or `git revert` the commit that added it) and push.
//      Vercel rebuilds in about 1–2 minutes.

// 7 days from 2026-12-06 22:30 UTC (23:30 Lagos time).
const OFFLINE_UNTIL = new Date('2026-12-13T22:30:00Z');

const NOT_FOUND_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>404 Not Found</title>
<style>
  html,body{height:100%;margin:0}
  body{display:flex;align-items:center;justify-content:center;
       font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;
       background:#fff;color:#111}
  main{text-align:center}
  h1{font-size:4rem;margin:0}
  p{color:#555}
</style>
</head>
<body>
<main>
  <h1>404</h1>
  <p>This page could not be found.</p>
</main>
</body>
</html>`;

export const config = {
  // Run on every path.
  matcher: '/:path*',
};

export default function middleware() {
  const forcedOff = process.env.SITE_OFFLINE === 'false';
  const expired = Date.now() >= OFFLINE_UNTIL.getTime();

  if (forcedOff || expired) {
    // Returning nothing lets the request continue to the normal site.
    return;
  }

  return new Response(NOT_FOUND_HTML, {
    status: 404,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      // Never cache the 404, so the real site shows the moment it is switched back.
      'Cache-Control': 'no-store, no-cache, must-revalidate',
      'X-Robots-Tag': 'noindex',
    },
  });
}
