# The Rouché Café — SEO operations handbook

Canonical origin: https://www.rouchecafe.com. Repository: Aayush20253534/rouchecafe. Vercel project: rouchecafe. This handbook is the maintenance entry point for phases 1–18.

## Indexing inventory

Submit https://www.rouchecafe.com/sitemap.xml in the rouchecafe.com Search Console property. Inspect the following ten canonical URLs individually after the latest deployment passes live verification:

- https://www.rouchecafe.com/
- https://www.rouchecafe.com/about
- https://www.rouchecafe.com/reservation
- https://www.rouchecafe.com/gallery
- https://www.rouchecafe.com/contact
- https://www.rouchecafe.com/open-air-cafe-prayagraj
- https://www.rouchecafe.com/coffee-shop-prayagraj
- https://www.rouchecafe.com/faq
- https://www.rouchecafe.com/cafe-gatherings-prayagraj
- https://www.rouchecafe.com/prayag-chaupati-cafe-visit

Do not request indexing for /cart, /checkout, demo /menu or the unpublished /blog. /home permanently redirects. Conditional routes remain 404 until meaningful verified content is published. Do not submit llms.txt or share images as separate landing pages.

## Maintenance map

- [Phase 1 audit](SEO_AUDIT.md), [keyword research](KEYWORD_RESEARCH.md), [competitors](COMPETITOR_ANALYSIS.md), [keyword route map](KEYWORD_ROUTE_MAP.md)
- [Route architecture](PHASE3_ARCHITECTURE.md), [premium UI](PHASE4_UI.md), [image assets](PHASE5_IMAGES.md), [content drafts](PHASE6_CONTENT.md)
- [Local SEO](PHASE7_LOCAL.md), [organic SEO](PHASE8_ORGANIC.md), [AEO](PHASE9_AEO.md), [GEO](PHASE10_GEO.md)
- [Structured data](PHASE11_SCHEMA.md), [technical SEO](PHASE12_TECHNICAL.md), [internal links](PHASE13_LINKS.md)
- [Analytics](PHASE14_ANALYTICS.md), [performance](PHASE15_PERFORMANCE.md), [testing](PHASE16_TESTING.md), [production evidence](PHASE17_PRODUCTION.md)

## Content and assets

Keep CAFE and official social details consistent with the verified business profile. For articles, obtain editorial approval, approved photograph, actual publication date, slug and substantive original content before adding BLOG_POSTS. Verify the article route, metadata, sitemap and related links. Only set demoMenu false after the owner approves menu, pricing, photos and fulfilment; approve categories individually. For a new experience, require unique search intent, genuine content, real facts, distinct assets and validated links. Do not create thin city variants.

Run npm run images:seo to regenerate the five crops and ten route-specific share cards. Keep generated files outside Git and preserve original photographs. Review rights and label AI illustrations. Update source mapping and tests when introducing a new share card.

## Release procedure

1. Create one phase/feature branch. Run npm install, npm run typecheck, npm test and npm run build followed by npm run smoke in unconfigured mode.
2. Set NEXT_PUBLIC_SITE_URL=https://www.rouchecafe.com and VERCEL_ENV=production; rebuild and run npm run smoke:production. Review GitHub checks before normal releases.
3. Merge according to the owner's release instruction. Vercel Git integration builds main. Confirm the expected commit and READY state without assuming that merge equals deployment.
4. Run node scripts/verify-production.mjs --live or dispatch the Verify live café SEO workflow. Record actual results, not just intended configuration.
5. Inspect mobile and desktop, navigation, contrast, keyboard focus, image crops, contact, reservation and cart. Confirm no personal data is sent to analytics. Validate JSON-LD and Core Web Vitals.
6. Submit sitemap and inspect canonical URLs in Google Search Console. Indexing and search rankings are controlled by search engines and are not guaranteed.

## Owner checklist and monitoring

- Confirm current menu and prices, hours, postal code, coordinates, facilities, events policy, photo rights and article approvals.
- Verify and optimize Google Business Profile and consistent directory listings; no fake reviews or backlinks.
- Enable optional Web Analytics only after privacy review and dashboard configuration. GA4 is not connected; requires an approved property and consent setup.
- Review GSC weekly (indexed pages, impressions, clicks, CTR, query groups and Core Web Vitals). Review conversion click counts, not fabricated confirmed bookings. Add genuinely useful content based on evidence.
- Preserve existing email/DNS settings and Search Console verification. Never remove Workspace MX, SPF, DKIM, DMARC or verification records during SEO work.

## Current sign-off

Phases 1–16 are implemented in main. Phase 17 records observed deployment configuration and provides a repeatable live verification command/workflow; complete public HTTP, browser and CI sign-off remains outstanding. Phase 18 is this documentation handoff. Unverified owner-dependent information remains intentionally unpublished.

For GA4 activation and key events see [GA4 setup](GA4_SETUP.md).

## Phases 19–23

[Technical audit](PHASE19_AUDIT.md), [keyword expansion](PHASE20_EXPANSION.md), [off-page SEO](PHASE21_OFFPAGE.md), [AEO/GEO](PHASE22_AEO_GEO.md), [measurement](PHASE23_MONITORING.md). The weekly public audit archives actual HTTP results. Private dashboard data and acquired backlinks are not available from repository code; review with the owner.
