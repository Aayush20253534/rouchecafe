# Phase 23 — Monitoring and measurement

A weekly GitHub Actions **Verify live café SEO** run (Monday 04:35 UTC / 10:05 IST) performs public SEO and crawler probes, saving audit evidence for 30 days. Manual dispatch remains available. IndexNow retains its existing production notification and daily fallback schedule. No search submission is done by the weekly audit. A scheduled workflow requires GitHub Actions to be enabled and is not evidence that the first run succeeded.

## Weekly owner dashboard
Use the same seven-day period and compare the preceding seven days (with 28-day comparison for low volume). GSC: clicks, impressions, CTR, average position, indexed canonical pages, nonbranded queries and top pages. Bing Webmaster Tools: search performance and AI Performance citations/grounding queries. GBP: directions, call and website actions; Bing Places status. GA4: sessions, acquisition channel and referrals, landing pages, key events whatsapp_click, reservation_whatsapp_click, phone_click and optionally directions_click. Count a WhatsApp handoff as intent, not a sent message or reservation. Record consent coverage and note that AI referrals can be hidden or grouped as direct. Measure actual confirmed reservations separately from the café's own records.

For Core Web Vitals, inspect https://pagespeed.web.dev/ and GSC; record field LCP/INP/CLS if available, otherwise label lab data separately. A missing metric is unknown, not zero. Check real IndexNow receipts in Bing and GA4 Realtime/DebugView with consent enabled. Search Console and GA4 are linked according to the owner's confirmation, not independently inspected here. Avoid submitting real customer data to analytics. Test AI queries from fresh sessions with search enabled and record citation URLs, not just brand mentions. Record locale and exact prompt; no synthetic rankings.

## Decision rules
- Crawl failure or unintended noindex: inspect production and fix before requesting reindexing.
- Impressions with low CTR: review titles and snippets against intent, do not keyword-stuff.
- High visit intent but low enquiry clicks: review mobile CTA and experience; distinguish consent/reporting gaps.
- Missing AI citations: improve first-party evidence and legitimate third-party coverage, not fabricated mentions.
- Missing menu or event facts: request owner approval before publication.
- Review backlinks for accuracy, not raw count. Do not buy followed links.
- Use query groups, not repeated rank checks across different locations as comparable data.

Fill weekly-metrics.csv and ai-visibility-tracker.csv from actual dashboard exports/tests. Baseline values are intentionally blank. No live data, dashboards, metrics or credentials have been fabricated. Private dashboards require owner access or authorized exports. Do not commit raw visitor or booking personal data.
