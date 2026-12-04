/**
 * Editorial content structure. No articles are fabricated before the client
 * supplies approved text, images, dates and claims.
 */
export type BlogCategory = "Coffee" | "Food" | "Cafe News" | "Events";
export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  image: string;
  datePublished: string;
  content: string[];
};

export const BLOG_CATEGORIES: readonly BlogCategory[] = [
  "Coffee", "Food", "Cafe News", "Events",
];

/** Approved posts only. Add real content when the café provides it. */
export const BLOG_POSTS: readonly BlogPost[] = [];

/** Only complete, uniquely addressed, approved posts become public. */
export function publishedBlogPosts(posts: readonly BlogPost[] = BLOG_POSTS): BlogPost[] {
  const seen = new Set<string>();
  return posts.filter(post => {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(post.slug) || seen.has(post.slug) ||
        !post.title.trim() || !post.excerpt.trim() || !post.image.trim() ||
        !post.content.some(p => p.trim()) || !/^\d{4}-\d{2}-\d{2}$/.test(post.datePublished)) return false;
    const parsed = new Date(post.datePublished);
    if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== post.datePublished) return false;
    seen.add(post.slug);
    return true;
  });
}

export function filterBlogPosts(category: BlogCategory | "All"): BlogPost[] {
  const approved = publishedBlogPosts();
  const posts = category === "All"
    ? approved
    : approved.filter((item) => item.category === category);
  return [...posts].sort((a, b) => b.datePublished.localeCompare(a.datePublished));
}
