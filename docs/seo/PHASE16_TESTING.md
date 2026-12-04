# Phase 16 — Testing

CI runs TypeScript, all unit tests, an unconfigured build with noindex smoke checks and a canonical production-mode build. The new production smoke script validates robots, eight-page sitemap, raw HTML H1, canonical URLs, robots metadata, eight unique JPEG share assets with size caps, JSON-LD, FAQ answer count, noindex routes, llms.txt, 404s and legacy redirects.

Run npm install, npm run typecheck, npm test, npm run build, npm run smoke. Then set NEXT_PUBLIC_SITE_URL=https://www.rouchecafe.com and VERCEL_ENV=production before rebuilding and running npm run smoke:production. For the actual production host run node scripts/verify-production.mjs --live. A test being present is not proof it has passed; review actual CI and browser output. Verify mobile layout, keyboard navigation, cart persistence, and WhatsApp request confirmation manually before sign-off.
