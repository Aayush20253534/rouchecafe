# Phase 15 — Performance

Legacy pages other than the home page load through Next dynamic imports with SSR retained; route-specific client code is split without making the main content client-only. Known routes are enumerated for static rendering. Unknown paths still use the validated resolver. Remove the unnecessary powered-by response header. Existing responsive AVIF/WebP, image dimensions, optimized SEO crops and lazy secondary images remain.

Do not claim measured improvements without a production comparison. On mobile and desktop, measure LCP, INP and CLS using PageSpeed Insights and Search Console field data. Targets at the 75th percentile: LCP <= 2.5s, INP <= 200ms, CLS <= 0.1. Verify hydration, cart persistence, menu navigation and first-load HTML after code splitting. Lighthouse lab scores are not a substitute for field metrics.
