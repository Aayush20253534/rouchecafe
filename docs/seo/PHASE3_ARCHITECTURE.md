# Phase 3 — Search-intent routing

Based on the Phase 2 keyword map. Three distinct routes are released: /open-air-cafe-prayagraj, /coffee-shop-prayagraj and /faq. All nine existing pages retain their previous behavior. /home remains a permanent redirect. Existing approved local photography is reused; dedicated creative assets and deeper editorial refinement belong to phases 4–6.

## Implementation

- src/lib/content-routes.ts is the shared validated inventory of new public routes. The existing optional catch-all resolves exact slugs and returns 404 for unknown or unavailable paths. It now supports valid nested article/category paths without exposing draft placeholders.
- ContentPage is server-rendered and passed as children to the existing client shell. Cart hydration, local storage, header, footer and transactional flows are unchanged. The shell still imports legacy page components; reducing that bundle is a later performance task.
- Route descriptions, titles, canonical URLs, robots metadata and social images are derived from the route descriptor; the same inventory extends sitemap.ts. Existing production origin/preview guard stays in place.
- Homepage links and footer expose the experience, coffee and FAQ pages. Shared responsive styles use existing brand tokens.
- Approved articles must be present in BLOG_POSTS with a unique valid slug, real date, title, excerpt, image and nonempty content; journal cards link to canonical article pages. Drafts/empty records remain unavailable.
- Menu category routes require demoMenu=false AND explicit inclusion in APPROVED_MENU_CATEGORIES, plus matching items. Coffee/pizza/pasta/mocktails/desserts mappings are implemented; pasta restricts Italian Affair to items with pasta in the name and may require editorial refinement. Category links appear only once approved. No demo prices are promoted into new pages.
- The FAQ uses visible factual answers and directs customers to the café for unverified hours, parking, facilities, takeaway and celebrations. No FAQ rich-result claims.
- Aesthetic, date, family and location intents are consolidated into the experience/contact routes as decided in Phase 2. No unverified celebration page.

## Expected production sitemap

/, /about, /reservation, /gallery, /contact, /open-air-cafe-prayagraj, /coffee-shop-prayagraj, /faq. The current menu, empty blog, cart and checkout remain noindex; unpublished nested paths and /celebrations return 404. Preview sitemap is empty by design.

## Verification

Updated SEO unit tests, route validation tests and HTTP smoke assertions cover production inventory, preview noindex, exact nested path gating, date/slug validation, links, route rendering, old paths and legacy redirect. Run npm run typecheck, npm test, npm run build and npm run smoke; verify actual results before releasing. Inspect public sitemap and metadata after deployment and test browser behavior separately. No ranking, AI citation or indexing claims.

## Follow-up

Phase 4: page-specific premium layouts and mobile browser QA. Phase 5: unique optimized assets with provenance. Phase 6: approved long-form content and article publishing. Confirm actual menu, pricing, hours and facilities before enabling conditional routes. Preserve single-location truth and avoid doorway pages.
