# Phase 2 — Keyword-to-route map and Phase 3 handoff

Date: 2026-12-04. Decisions derived from [keyword research](./KEYWORD_RESEARCH.md), [competitor analysis](./COMPETITOR_ANALYSIS.md) and the [Phase 1 baseline](./SEO_AUDIT.md). These are proposed implementation priorities, not live routes or guaranteed ranking outcomes.

## Core route ownership

| URL | Unique intent / working title | Required content and visual assets | Internal links / CTA | Release |
| --- | --- | --- | --- | --- |
| / | The Rouché Café — Open-Air Café in Prayagraj | Clear entity, location, experience summary, real café hero, genuine gallery preview | Experience, coffee, contact, reservation | Existing; P0 improve |
| /about | The Story Behind The Rouché Café | Verified brand story, real team and venue photography, values without invented history | Home, gallery, experience | Existing; P1 |
| /open-air-cafe-prayagraj | Open-Air Café in Prayagraj | Real seating, greenery and lighting; visual tour; date/family/friends sections; verified weather and facility guidance | Gallery, reservation, contact, coffee | New P0 |
| /coffee-shop-prayagraj | Coffee at The Rouché Café, Prayagraj | Coffee experience, verified drink examples, accurate educational explanation, authentic or labeled illustrative photography | Menu, coffee category, reservation | New P0; no invented origin/brewing/offering |
| /contact | Visit The Rouché Café — Prayag Chaupati | Exact verified address, map, phone, hours if known, real entrance photo, practical directions | Reservation, FAQ, home | Existing P0; owns visit/location queries |
| /reservation | Request a Table at The Rouché Café | Existing WhatsApp flow, clear request vs confirmed booking, practical FAQs | Contact, experience | Existing P0 |
| /faq | Frequently Asked Questions — The Rouché Café | Direct verified answers about location, booking, seating, menu, hours, facilities; unknown answers direct to contact | Detailed canonical answer pages | New P0; no FAQ rich result promises |
| /gallery | The Rouché Café — Photos & Ambience | Authentic photos and captions, label conceptual images, accessible filters | Experience, reservation | Existing P1 |
| /menu | The Rouché Café Menu | Complete approved menu, prices/availability, dietary data and genuine dish images | Category pages, reservation, contact | Existing; noindex until menu verified |
| /blog | The Rouché Café Journal | Published editorial index, summaries, dates, article links | Articles, main experience | Existing; noindex until approved posts |
| /blog/coffee-break-in-prayagraj | Planning a Coffee Break in Prayagraj | Factual visitor tips; no unsupported distance or ranking claims; original or labeled editorial image | Contact, experience | New P1 after editorial verification |
| /blog/espresso-cappuccino-latte | Espresso, Cappuccino and Latte: What's the Difference? | Researched coffee explanation; labeled editorial imagery | Coffee, approved menu | New P2 |
| /blog/coffee-and-dessert-pairings | Coffee and Dessert Pairing Ideas | Original pairing guidance; no invented café offerings | Coffee, approved desserts | New P2 |

## Conditional route expansion

| URL | Decision | Required gate |
| --- | --- | --- |
| /aesthetic-cafe-prayagraj | Consolidate into open-air page | Separate only if distinct intent and substantial unique content evidenced |
| /cafes-near-prayag-chaupati | Consolidate into /contact | No self-serving fake directory or duplicate location page |
| /visit-us | Consolidate into /contact initially | Only separate if genuinely distinct visitor guide and clear canonical ownership |
| /date-cafe-prayagraj | Section on open-air page initially | Distinct verified experience/policies and demonstrated demand |
| /family-cafe-prayagraj | Section on open-air page initially | Verified amenities and distinct demand |
| /celebrations | Hold | Owner confirms events, capacity, booking rules and actual images |
| /menu/coffee | Hold | Approved menu, meaningful category content, distinct from coffee experience |
| /menu/pizza | Hold | Approved pizza selection, prices, photos |
| /menu/pasta | Hold | Approved pasta selection, prices, photos |
| /menu/mocktails | Hold | Approved beverage selection, prices, photos |
| /menu/desserts | Hold | Approved dessert selection, prices, photos |
| /cart and /checkout | Never index | Preserve functionality and noindex |
| /home | Permanent redirect to / | Preserve Phase 1 fix |

Do not build placeholder URLs simply to reserve keywords. No city variants, near-me doorway pages, keyword-stuffed footers or separate location pages for nonexistent branches. No independent /best-cafe page claiming superiority.

## Architecture acceptance criteria

- Preserve existing nine page paths and the cart, contact and reservation interactions.
- Current optional catch-all validates one segment only; introduce explicit route segments for new experiences, FAQ, menu categories and blog articles, or an equally safe validated registry. Test actual nested paths and unknown-route 404s.
- Use server-first static content with interactive client islands as needed. Do not require client navigation to expose the main copy.
- Establish a single canonical/indexability registry used by metadata and sitemap; previews/drafts remain excluded. Add noindex for unavailable content rather than listing empty pages.
- Unique title, description, H1, intent-specific introduction, verified facts, internal links, responsive images, accessible landmarks and a useful CTA for each released page.
- FAQ content should be readable without interaction. Valid structured data matches visible content; stable CafeOrCoffeeShop entity ID remains consistent.
- Navigation: keep current header simple; add contextual experience/coffee links and a compact Explore/Visit grouping in footer; link FAQ, not every keyword.
- Image plan: real venue and entrance photos for place claims; distinct coffee editorial visuals may be generated only with appropriate labeling; do not fabricate seating, dishes, people or past events. Use optimized WebP/AVIF, explicit dimensions, meaningful alt text and unique share cards.
- Before release, verify HTTP 200, expected canonical, index directive, sitemap inclusion, raw HTML, mobile layout, broken links, build/test/smoke and production response. New route creation belongs to Phase 3+, not this research-only phase.

## Owner and measurement gates

Confirm actual menu and pricing, opening hours, full postal address and coordinates, Instagram ownership, facilities (parking, Wi-Fi, family/date suitability, takeaway), celebrations policy and photo rights. Until confirmed, omit assertions and retain demo/noindex safeguards.

Collect GSC query exports, Keyword Planner local data, Maps and direct PAA/autocomplete evidence when available; revisit the conditional routes based on distinct intent and demand. No rankings, volumes, backlinks, GBP changes or actual indexing are claimed by this document.
