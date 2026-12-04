# Phase 14 — Analytics and measurement

Optional Vercel Web Analytics integration is disabled until the owner enables it in the project dashboard and sets NEXT_PUBLIC_ENABLE_ANALYTICS=true in production. Custom events need a supported plan and NEXT_PUBLIC_ENABLE_ANALYTICS_EVENTS=true. See https://vercel.com/docs/analytics/quickstart and https://vercel.com/docs/analytics/custom-events.

Track pageviews and categorical clicks (WhatsApp, directions, phone and table request navigation). Query strings and fragments are stripped; cart/checkout and noncanonical hosts are excluded. No contact form fields, telephone numbers, messages, booking details or user IDs are sent as event properties. Clicks are leads or intent signals, not confirmed bookings or sales. Do not track form data; review applicable privacy disclosures before enabling analytics.

GSC: submit /sitemap.xml and inspect the eight released URLs; monitor indexing, impressions, clicks, CTR, average position and Core Web Vitals. Use Google Business Profile performance for map discovery. Review conversion clicks weekly. GA4 requires a real measurement ID, property access and appropriate consent setup; none was supplied or invented. No analytics dashboard changes were made.

GA4 code is now available; see [GA4 setup](GA4_SETUP.md). Activation requires the owner’s real measurement ID and stream configuration.
