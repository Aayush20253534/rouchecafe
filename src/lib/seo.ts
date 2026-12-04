import { CAFE } from "@/lib/site";
import { publishedBlogPosts } from "@/data/blog";
import { GALLERY_ITEMS } from "@/data/gallery";
import { VERIFIED_SOCIAL_PROFILES } from "@/lib/social";
import type { PageKey } from "@/lib/routes";

export const PUBLIC_ROUTES = ["/", "/about", "/menu", "/reservation", "/gallery", "/blog", "/contact"] as const;
export const PRIVATE_ROUTES = ["/cart", "/checkout"] as const;

const LIVE_ORIGIN = "https://www.rouchecafe.com";

const DESCRIPTIONS: Record<PageKey, string> = {
  home: "Visit The Rouché Café, an open-air café at Prayag Chaupati in Prayagraj. Browse the menu, get directions or request a table on WhatsApp.",
  about: "Discover The Rouché Café at Prayag Chaupati, Prayagraj, its open-air setting, team and atmosphere for coffee and casual dining.",
  menu: "Browse the sample food and drinks at The Rouché Café in Prayagraj. Contact the café for the current menu, prices and availability.",
  reservation: "Request a table at The Rouché Café in Prayagraj through WhatsApp. Preferred dates and times require confirmation by café staff.",
  gallery: "Explore the open-air seating, meet the team behind the counter, and see the drinks at The Rouché Café in Prayagraj.",
  blog: "The Rouché Café journal will feature confirmed café news, coffee stories and events in Prayagraj.",
  contact: "Find The Rouché Café on Sarojini Naidu Marg, Prayag Chaupati, Prayagraj, Uttar Pradesh, India. Get directions or contact us by phone or WhatsApp.",
  cart: "Review selected café menu items in your shopping cart.",
  checkout: "Review your café order enquiry before contacting the café.",
};

export function descriptionFor(route: PageKey): string { return DESCRIPTIONS[route]; }

/** Do not emit canonical URLs or sitemap entries pointing to localhost or example.com. */
export function productionBaseUrl(
  raw = process.env.NEXT_PUBLIC_SITE_URL,
  deployment = process.env.VERCEL_ENV,
): URL | null {
  if (deployment === "preview" || deployment === "development") return null;
  const origin = raw?.trim() || (deployment === "production" ? LIVE_ORIGIN : "");
  if (!origin) return null;
  try {
    const result = new URL(origin);
    const host = result.hostname.toLowerCase();
    if (result.protocol !== "https:" || result.username || result.password ||
        result.search || result.hash || result.pathname !== "/" ||
        host === "localhost" || host === "example.com" || host.endsWith(".example.com") ||
        host === "127.0.0.1" || host === "0.0.0.0" || host.endsWith(".vercel.app")) return null;
    if (!["rouchecafe.com", "www.rouchecafe.com"].includes(host) || result.port) return null;
    return new URL(LIVE_ORIGIN);
  } catch { return null; }
}

/**
 * Noindex unverified catalogue/photography/editorial content until the owner
 * provides real materials. Cart/checkout always remain private utility pages.
 */
export function shouldIndex(route: PageKey, configuredUrl: URL | null = productionBaseUrl()): boolean {
  if (!configuredUrl || route === "cart" || route === "checkout") return false;
  if (route === "menu" && CAFE.demoMenu) return false;
  if (route === "gallery" && !GALLERY_ITEMS.some((item) => !item.placeholder)) return false;
  if (route === "blog" && publishedBlogPosts().length === 0) return false;
  return true;
}

export function canonicalFor(route: PageKey, base: URL | null = productionBaseUrl()): string | undefined {
  if (!base || route === "cart" || route === "checkout") return undefined;
  const pathname = route === "home" ? "/" : "/" + route;
  return new URL(pathname, base).toString();
}

/** Truthful local business data; no unverified ratings, hours or street address. */
export function cafeStructuredData(base: URL | null = productionBaseUrl()): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    name: CAFE.name,
    description: "Open-air café and restaurant at Prayag Chaupati in Prayagraj, Uttar Pradesh.",
    ...(base ? {
      "@id": new URL("/#cafe", base).toString(),
      url: base.toString(),
      logo: new URL("/rouche-logo.webp", base).toString(),
      image: new URL("/images/cafe/exterior.webp", base).toString(),
      ...(!CAFE.demoMenu ? { hasMenu: new URL("/menu", base).toString() } : {}),
    } : {}),
    telephone: "+" + CAFE.whatsapp,
    hasMap: CAFE.mapUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: CAFE.addressLine,
      addressLocality: "Prayagraj",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
    ...(VERIFIED_SOCIAL_PROFILES.length ? { sameAs: VERIFIED_SOCIAL_PROFILES.map((profile) => profile.url) } : {}),
  };
}

export function safeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
