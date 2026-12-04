# Phase 12 — Technical SEO

Only the canonical www.rouchecafe.com origin (or its apex alias) may produce public metadata. Other configured domains, ports, preview and development environments fail closed. The apex and existing Vercel alias redirect permanently to the www host; /home redirects to /. Confirm actual domain-level redirects in Phase 17 since Vercel domain settings may take precedence.

Keep robots and sitemap derived from productionBaseUrl and the released route inventory. Cart, checkout, draft blog and unverified menu retain noindex; don't block these URLs in robots.txt before search engines can see the noindex. Unknown routes return 404. Do not change DNS, email records, verification TXT records or deployment settings without a verified need. The environment value should be https://www.rouchecafe.com in production, not in preview. Vercel configuration itself was not changed.
