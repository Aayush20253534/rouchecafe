# Phase 1 — Repository and search visibility audit

Audit date: 2026-12-04. Baseline main commit: [3a95f8e](https://github.com/Aayush20253534/rouchecafe/commit/3a95f8e3b398ae29e828f8701d55971c93ee422a).

Scope: existing repository and Vercel configuration; no new keyword landing pages, invented business details, or design changes. This is a source/configuration audit, not proof of indexing or rankings.

## Production configuration and the empty sitemap

Production origin: https://www.rouchecafe.com. Vercel project rouchecafe has verified www and apex domains, with the apex permanently redirected to www (308). The production NEXT_PUBLIC_SITE_URL is now configured to the exact www origin. A production deployment of the baseline commit is READY ([deployment](https://vercel.com/amplify-world/rouchecafe/BrrWrwp9NsMKhTJmu3r4WbbMufSU)).

Previously, missing/invalid NEXT_PUBLIC_SITE_URL caused productionBaseUrl() to return null; sitemap.ts then returned an empty list and robots.ts blocked all crawling. Baseline commit 3a95f8e already adds a production-only fallback, rejects preview/development and Vercel alias origins, and normalizes the apex. Preserve that work. The old sigma Vercel hostname has a permanent redirect in next.config.ts. Other deployment aliases need a live redirect/authentication check; do not redirect protected previews into production.

Direct public HTTP retrieval from the execution environment was blocked by DNS/network restrictions. A subsequent authenticated Vercel fetch of the public custom domain succeeded on 2026-12-04 at 08:26 UTC: robots.txt HTTP 200 with Allow: /, Disallow: /api/, correct Sitemap line; sitemap.xml HTTP 200, application/xml, exactly the five expected canonical URLs. The prior empty sitemap is no longer present. No Googlebot-specific or GSC inspection was performed.

## Route and index inventory

| Route | Production policy | Reason |
| --- | --- | --- |
| / | index | Primary café entity and location |
| /about | index | Brand story |
| /reservation | index | WhatsApp table request |
| /gallery | index | Four non-placeholder entries in source |
| /contact | index | Business address, phone, map and enquiries |
| /menu | noindex | demoMenu is true; prices/offerings await approval |
| /blog | noindex | No approved articles |
| /cart | noindex | Utility route |
| /checkout | noindex | Utility route |
| /home | permanent redirect to / | Legacy duplicate addressed in Phase 1 |

Expected sitemap contains exactly five canonical URLs at current content state. Noindex routes remain crawlable in production so bots can read their directives; only /api/ is disallowed. Preview/development are blocked and noindex. A robots directive does not guarantee removal from an index.

## Architecture and findings

| Area | Evidence and state | Next action |
| --- | --- | --- |
| Routing | Next.js 15 / React 19 / TS; optional catch-all route resolves one segment using PAGE_TITLES. CafeSite selects components using pathname. Nested paths currently 404. | Add explicit route groups or validated content routing in Phase 3; preserve cart and form logic. |
| Duplicate URL | Live /home returned 200 with canonical pointing to /; the catch-all accepted both / and /home. | Phase 1 permanent redirect; smoke regression test. |
| Metadata | generateMetadata supplies unique descriptions, canonical links, Googlebot directives and OG/Twitter data; most titles generic; same exterior share image. | Research keyword mapping first, then tune titles and unique share images. |
| Sitemap and robots | Shared productionBaseUrl and shouldIndex, production fallback and content guards. Existing HTTP smoke tested only unconfigured staging. | Phase 1 adds regression tests of actual production/preview generator output and strengthens staging smoke. Public custom-domain HTTP verified via Vercel; repeat after merge. |
| Rendering | Root metadata/schema server-side; CafeSite is a client component importing all page components. Cart storage loads in effects; a client component is not proof that HTML is absent. | All nine live routes returned 200 with an H1 in returned HTML; five approved routes had index,follow and self canonical, four excluded routes had noindex,nofollow. JS-disabled browser testing and bundle measurement remain outstanding. |
| Structured data | CafeOrCoffeeShop with stable #cafe ID, name, supplied address, phone, map and image. hasMenu withheld while demo. Social array empty. | Verify business facts and enrich only supported entity data; validate schema and visible content. |
| Business data | site.ts: Prayag Chaupati, Sarojini Naidu Marg, Prayagraj, Uttar Pradesh; +91 99357 54959; supplied Maps short URL. Hours explicitly unknown in footer. | Confirm current NAP, postcode, coordinates, hours, facilities, social profiles and menu with owner/GBP. |
| Content | Blog array empty, menu includes sample prices; ordering intentionally demo-restricted. Gallery contains 4 non-placeholder entries and one explicitly labelled AI illustration. | Preserve approval guards; obtain source material, audit image authenticity and rights. |
| Assets | photos.ts references local WebP files; HomePage uses separate PNG hero; Next image formats AVIF/WebP enabled. | Inspect actual images, dimensions/bytes, mobile cropping, alt text and LCP; don't misrepresent generated visuals. |
| Links | Shared navigation with footer links and reservation CTA; empty blog hidden; contact/map links present. | Maintain route-specific links once content clusters are approved; check for broken/orphan URLs on production. |
| Responsive/accessibility | Header includes skip link, aria-current, expanded state, focus management and Escape handling; layout CSS and responsive navigation exist. | Real browser/device, keyboard, contrast and screen reader QA remains outstanding. |
| Performance | Image optimization configured; client shell imports all page components. No measured field or Lighthouse results available. Live /menu returned roughly 617k characters of HTML/embedded payload (not compressed transfer size); investigate in performance phase. | Measure mobile LCP/INP/CLS and bundle size before optimization; do not invent scores. |
| CI | Website checks workflow installs dependencies, checks types, runs tests, builds and runs smoke. | Confirm PR CI; existing smoke assumes no production origin. New generator tests cover production without requiring a network. |
| Documentation | README still references older deployment/repository and temporary photography; source now uses custom origin and local photo paths. | Use current Vercel settings and source as authority; update documentation as content approvals arrive. |
| Local/global/AEO/GEO | Basic local entity and location copy exist, but no dedicated FAQ, article routes, approved social identifiers or keyword architecture. | Phase 2 research before further expansion. No ranking or citation guarantees. |

## Release verification checklist

Run npm ci, npm run typecheck, npm test, npm run build, npm run smoke. Verify CI rather than inferring success from a commit.

Repeat these checks after merge from a network that resolves the public domain:

```sh
curl -fsS https://www.rouchecafe.com/robots.txt
curl -fsS https://www.rouchecafe.com/sitemap.xml
curl -sSI https://rouchecafe.com/contact
curl -sSI https://www.rouchecafe.com/home
```

Expect robots Allow: /, Disallow: /api/, and a Sitemap line pointing to the www URL. Expect five <loc> elements at current content state (/, /about, /reservation, /gallery, /contact). Each listed route must return 200 with self canonical and no noindex; excluded routes must not be listed. /home must permanently redirect. Verify Googlebot response, X-Robots-Tag, and metadata; validate CafeOrCoffeeShop JSON-LD. Verify raw HTML, browser behavior, images, accessibility and performance separately.

Submit sitemap in Google Search Console only after live validation. GSC URL inspection and Google Business Profile access were not available for this audit; actual indexing and GBP verification remain external tasks.

## Phase 2 prerequisites

Research actual keyword intent and competitors, then decide whether to consolidate overlapping ambience/location topics. Request confirmed menu/prices, opening hours, official social URLs, postcode, map coordinates, facilities, and photo permissions. Keep draft/unverified pages excluded. No new pages were created in Phase 1.
