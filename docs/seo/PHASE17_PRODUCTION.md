# Phase 17 — Production verification

Observed 2026-12-04 via authenticated Vercel project inspection:
- Project rouchecafe, Next.js, GitHub Aayush20253534/rouchecafe, main.
- Both rouchecafe.com and www.rouchecafe.com are attached and verified.
- Apex domain has a configured 308 redirect to www.rouchecafe.com.
- rouchecafe-sigma.vercel.app is also attached; application redirect is configured in next.config.ts.
- NEXT_PUBLIC_SITE_URL exists for production. Encrypted value not retrieved.
- Phase 15 commit 32f2622 has a READY production deployment (dpl_7cdqfryJuTsjrtXDfaU8JfWMNGNh).
- Phase 16 commit c63bbd1 was BUILDING at inspection (dpl_AkBnWQp9aCNv5MEYMn6zpWCXtosD).
- GitHub workflow listing did not provide runs during inspection.
- Public endpoint checks through available web access and container DNS failed; no HTTP response, sitemap, image or schema result was verified from the public host. This is not evidence that the website is down.

## Release gate still open

After the latest deployment is ready, run the manually triggered Verify live café SEO GitHub Action, or run node scripts/verify-production.mjs --live from a network that resolves the public domain. The script checks public routes, redirects, robots, sitemap, share artwork, FAQ schema and noindex. Independently validate mobile rendering and form/cart flows. No fake or unobserved PASS results are recorded. No DNS, environment or Vercel deployment configuration changes were made in this phase.
