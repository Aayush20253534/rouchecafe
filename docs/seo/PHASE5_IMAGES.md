# Phase 5 — Image assets and social cards

Build and dev generate five optimized WebP crops and ten 1200 × 630 JPEG share cards from existing assets using Sharp. Generated output is ignored by Git; `npm run images:seo` regenerates it. Each output is validated for format, dimensions and a 450 KB cap.

| Generated crop | Original | Dimensions | Purpose |
|---|---|---|---|
| rouche-cafe-open-air-seating-prayagraj.webp | exterior.webp | 1200 × 960 | Outdoor experience |
| rouche-cafe-coffee-latte-prayagraj.webp | latte.webp | 960 × 1200 | Coffee experience |
| rouche-cafe-visitor-team.webp | team.webp | 1000 × 750 | FAQ and editorial |
| rouche-cafe-entrance-prayag-chaupati.webp | contact-entrance.webp | 960 × 1200 | Visit imagery |
| rouche-cafe-refreshments.webp | shake.webp | 960 × 1152 | Coffee editorial |

The repository classifies exterior, team, latte and shake as real photographs. Owner confirmation of source rights is still needed. Patio remains a labeled AI illustration; no generated venue scenes, people, dishes or events are introduced. Menu and blog publication gates remain intact. Social cards use branded layouts and existing images, with unique text for each route. Future article/category shares fall back to their approved image.

Next Image provides responsive AVIF/WebP derivatives, exact dimensions for these crops, lazy secondary images and eager hero images. Confirm mobile crop quality and actual generated image responses on deployment.
