/** Build-generated assets, with exact intrinsic dimensions for stable rendering. */
export const SEO_IMAGES = {
  outdoor: { src: "/images/seo/rouche-cafe-open-air-seating-prayagraj.webp", width: 1200, height: 960, alt: "Illuminated Rouché Café sign above its open-air seating" },
  coffee: { src: "/images/seo/rouche-cafe-coffee-latte-prayagraj.webp", width: 960, height: 1200, alt: "Heart-shaped latte art in a white coffee cup" },
  team: { src: "/images/seo/rouche-cafe-visitor-team.webp", width: 1000, height: 750, alt: "The café team behind the service counter" },
  entrance: { src: "/images/seo/rouche-cafe-entrance-prayag-chaupati.webp", width: 960, height: 1200, alt: "Entrance to The Rouché Café" },
  refreshments: { src: "/images/seo/rouche-cafe-refreshments.webp", width: 960, height: 1152, alt: "A shake being poured into a chocolate-lined glass" },
} as const;

export function seoImageDimensions(src: string): { width: number; height: number } | undefined {
  return Object.values(SEO_IMAGES).find(image => image.src === src);
}

const SHARE_SLUGS: Readonly<Record<string, string>> = {
  "/": "home", "/about": "about", "/reservation": "reservation", "/gallery": "gallery", "/contact": "contact",
  "/open-air-cafe-prayagraj": "open-air", "/coffee-shop-prayagraj": "coffee", "/faq": "faq", "/cafe-gatherings-prayagraj": "gatherings", "/prayag-chaupati-cafe-visit": "visit-guide", "/menu": "menu", "/blog": "blog",
};

export function shareImageFor(path: string) {
  const slug = SHARE_SLUGS[path];
  return slug ? { src: "/images/seo/share-" + slug + ".jpg", width: 1200, height: 630, alt: "The Rouché Café — " + (slug === "home" ? "Coffee and food in Prayagraj" : slug.replaceAll("-", " ")) } : undefined;
}
