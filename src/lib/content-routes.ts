import { BLOG_POSTS, type BlogPost } from "@/data/blog";
import { CAFE, PHOTOS, menu, type MenuItem } from "@/lib/site";
import { isPageKey, type PageKey } from "@/lib/routes";

type PageDetails = { path: string; title: string; description: string; image: string; imageAlt: string };
export type ExperienceKey = "open-air" | "coffee" | "faq";
export type ContentRoute = PageDetails & (
  { kind: "experience"; key: ExperienceKey } |
  { kind: "article"; post: BlogPost } |
  { kind: "menu-category"; items: readonly MenuItem[] }
);
export type SiteRoute = { kind: "legacy"; key: PageKey } | ContentRoute;

const EXPERIENCES: readonly ContentRoute[] = [
  { kind: "experience", key: "open-air", path: "/open-air-cafe-prayagraj",
    title: "Open-Air Café in Prayagraj — Outdoor Seating",
    description: "Explore the open-air seating and evening ambience at The Rouché Café in Prayagraj. See café photos, get directions and request a table.",
    image: PHOTOS.hero, imageAlt: "The illuminated Rouché Café exterior" },
  { kind: "experience", key: "coffee", path: "/coffee-shop-prayagraj",
    title: "Coffee Shop in Prayagraj",
    description: "Plan a coffee break at The Rouché Café at Prayag Chaupati. Explore the coffee experience and contact the café for the current drinks menu.",
    image: PHOTOS.coffee, imageAlt: "Heart-shaped latte art in a white cup" },
  { kind: "experience", key: "faq", path: "/faq",
    title: "Frequently Asked Questions — Plan Your Café Visit",
    description: "Find answers about The Rouché Café in Prayagraj, including location, outdoor seating, reservations, current menu and how to confirm opening hours.",
    image: PHOTOS.team, imageAlt: "The café team at the service counter" },
];

const MENU_GROUPS = [
  { slug: "coffee", title: "Coffee", categories: ["Coffee", "Coffee & Add-ons"] },
  { slug: "pizza", title: "Pizza", categories: ["Pizza"] },
  { slug: "pasta", title: "Pasta", categories: ["Italian Affair"] },
  { slug: "mocktails", title: "Mocktails", categories: ["Mocktails"] },
  { slug: "desserts", title: "Desserts", categories: ["Dessert"] },
] as const;

// Individual categories require explicit editorial approval as well as a verified menu.
// Keep empty until the café approves each category and its presentation.
export const APPROVED_MENU_CATEGORIES: readonly string[] = [];
export type ContentOptions = {
  posts?: readonly BlogPost[];
  menuApproved?: boolean;
  approvedCategories?: readonly string[];
  items?: readonly MenuItem[];
};
const validSlug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function contentRoutes({
  posts = BLOG_POSTS, menuApproved = !CAFE.demoMenu,
  approvedCategories = APPROVED_MENU_CATEGORIES, items = menu,
}: ContentOptions = {}): ContentRoute[] {
  const result = [...EXPERIENCES];
  const seen = new Set<string>();
  for (const post of posts) {
    if (!validSlug.test(post.slug) || seen.has(post.slug) || !post.title.trim() ||
        !post.excerpt.trim() || !post.image.trim() || !post.content.some(p => p.trim()) ||
        !/^\d{4}-\d{2}-\d{2}$/.test(post.datePublished) || Number.isNaN(Date.parse(post.datePublished))) continue;
    seen.add(post.slug);
    result.push({ kind: "article", post, path: "/blog/" + post.slug, title: post.title,
      description: post.excerpt, image: post.image, imageAlt: post.title });
  }
  if (menuApproved) for (const group of MENU_GROUPS) {
    if (!approvedCategories.includes(group.slug)) continue;
    const matched = items.filter(item => (group.categories as readonly string[]).includes(item.category)
      && (group.slug !== "pasta" || /\bpasta\b/i.test(item.name)));
    if (!matched.length) continue;
    result.push({ kind: "menu-category", items: matched, path: "/menu/" + group.slug,
      title: group.title + " Menu in Prayagraj",
      description: "Explore the " + group.title.toLowerCase() + " selection at The Rouché Café in Prayagraj, with menu details and prices. Confirm availability with the café.",
      image: matched[0].image, imageAlt: matched[0].name });
  }
  return result;
}

export function resolveSiteRoute(slug: readonly string[], options?: ContentOptions): SiteRoute | undefined {
  if (!slug.length) return { kind: "legacy", key: "home" };
  if (slug.some(segment => !validSlug.test(segment))) return undefined;
  if (slug.length === 1 && slug[0] !== "home" && isPageKey(slug[0])) return { kind: "legacy", key: slug[0] };
  return contentRoutes(options).find(route => route.path === "/" + slug.join("/"));
}
