import { BLOG_POSTS, publishedBlogPosts, type BlogPost } from "@/data/blog";
import { CAFE, menu, type MenuItem } from "@/lib/site";
import { SEO_IMAGES } from "@/lib/seo-images";
import { isPageKey, type PageKey } from "@/lib/routes";

type PageDetails = { path: string; title: string; description: string; image: string; imageAlt: string };
export type ExperienceKey = "open-air" | "coffee" | "faq" | "gatherings" | "visit-guide";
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
    image: SEO_IMAGES.outdoor.src, imageAlt: SEO_IMAGES.outdoor.alt },
  { kind: "experience", key: "coffee", path: "/coffee-shop-prayagraj",
    title: "Coffee Shop in Prayagraj",
    description: "Plan a coffee break at The Rouché Café at Prayag Chaupati. Explore the coffee experience and contact the café for the current drinks menu.",
    image: SEO_IMAGES.coffee.src, imageAlt: SEO_IMAGES.coffee.alt },
  { kind: "experience", key: "faq", path: "/faq",
    title: "Frequently Asked Questions — Plan Your Café Visit",
    description: "Find answers about The Rouché Café in Prayagraj, including location, outdoor seating, reservations, current menu and how to confirm opening hours.",
    image: SEO_IMAGES.team.src, imageAlt: SEO_IMAGES.team.alt },
  { kind: "experience", key: "gatherings", path: "/cafe-gatherings-prayagraj",
    title: "Coffee Dates & Small Gatherings in Prayagraj",
    description: "Plan a coffee date, family catch-up or birthday enquiry at The Rouché Café. Explore seating, table requests and what to confirm before your group visits.",
    image: SEO_IMAGES.outdoor.src, imageAlt: SEO_IMAGES.outdoor.alt },
  { kind: "experience", key: "visit-guide", path: "/prayag-chaupati-cafe-visit",
    title: "Plan a Café Visit at Prayag Chaupati, Prayagraj",
    description: "A practical visitor guide to The Rouché Café in Prayagraj (Allahabad): finding the entrance, planning your coffee stop and confirming current hours and menu.",
    image: SEO_IMAGES.entrance.src, imageAlt: SEO_IMAGES.entrance.alt },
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
  for (const post of publishedBlogPosts(posts)) {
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
