# Phase 4 — Premium UI and visitor experience

Scope: the three indexable experience pages introduced in Phase 3, plus shared templates for approved future articles and menu categories. No new public URLs, approval changes, or modifications to existing transactional pages. Phase 5 will introduce dedicated optimized assets; existing photography is reused here.

## Design implementation

- Open-air café: warm cream asymmetrical photographic hero, location/experience fact strip, alternating editorial photo/text composition, occasion cards, contextual discovery and reservation links.
- Coffee: forest-green photographic hero with gold accents, editorial story, four drink-style cards (educational rather than claims of availability), menu CTA with the existing demo disclosure.
- FAQ: compact team-photo hero, three anchor-linked question groups with all answers in rendered HTML, sticky desktop category navigation, direct WhatsApp/phone support. Mobile navigation is in-flow rather than sticky.
- Article: centered editorial title, excerpt, date and cover, readable text column, journal link.
- Menu category: split hero, responsive cards for approved menu items only, full menu link.
- Shared: breadcrumbs, consistent brand tokens, responsive typography, reserved image proportions, descriptive alternative text, accessible section anchors, focus styles inherited from existing site, reduced-motion handling, contextual visit/contact panel and prominent reservation CTA.

## Layout and content safeguards

Styles are scoped to the SEO page classes. Desktop and mobile grids use minmax(0,...) and stack at 760px; compact drink cards switch to one column at 360px. FAQ answers remain visible rather than hidden behind JavaScript. No animation dependencies were added. Existing header, cart state, checkout, contact form, menu approval guard, metadata, canonical paths and sitemap policy are unchanged.

## QA status

Source and regression assertions updated in scripts/smoke-test.mjs for all three page variants, CTA and FAQ anchors. The smoke checks are not a substitute for browser rendering or accessibility testing. Vercel build verification is intentionally not a merge prerequisite for this phase per project owner instruction. No successful build, visual test or production deployment is asserted here.

After deployment, verify 320, 375, 430, 768, 1024 and 1440px widths: hero cropping, heading wrapping, CTA tap targets, contrast, no horizontal overflow, FAQ anchor offsets, keyboard navigation, real image loading, and links to existing menu/contact/reservation. Verify existing cart flows independently. Review mobile Lighthouse and real-user Core Web Vitals in performance phase.

## Phase 5 handoff

Replace reused hero/support imagery with dedicated page-specific approved assets where useful; preserve real café photos for factual place claims, label illustrative generated imagery, optimize WebP/AVIF and maintain an asset manifest. Do not invent venue architecture, customer experiences or menu presentation. Use original photographs for location and staff imagery.
