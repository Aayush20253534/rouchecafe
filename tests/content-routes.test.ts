import assert from "node:assert/strict";
import test from "node:test";
import { contentRoutes, resolveSiteRoute } from "../src/lib/content-routes";
import { publishedBlogPosts, type BlogPost } from "../src/data/blog";
import type { MenuItem } from "../src/data/menu";

const article: BlogPost = { slug: "coffee-guide", title: "Coffee guide", excerpt: "An approved guide", category: "Coffee", image: "/images/cafe/latte.webp", datePublished: "2026-12-04", content: ["Approved article body."] };
const coffee: MenuItem = { id: "test-coffee", name: "Espresso", description: "Coffee", price: 145, category: "Coffee", image: "/images/cafe/latte.webp", veg: true };

test("canonical content inventory only includes released experiences", () => {
  assert.deepEqual(contentRoutes().map(route => route.path), ["/open-air-cafe-prayagraj", "/coffee-shop-prayagraj", "/faq", "/cafe-gatherings-prayagraj", "/prayag-chaupati-cafe-visit"]);
  assert.equal(resolveSiteRoute([])?.kind, "legacy");
  for (const key of ["about", "menu", "reservation", "gallery", "blog", "contact", "cart", "checkout"]) assert.equal(resolveSiteRoute([key])?.kind, "legacy");
  assert.equal(resolveSiteRoute(["faq"])?.kind, "experience");
  for (const slug of [["home"], ["unknown"], ["faq", "extra"], ["blog", "draft"], ["menu", "coffee"], ["celebrations"], ["__proto__"], ["about", ""]]) assert.equal(resolveSiteRoute(slug), undefined);
});

test("approved article routes validate slug, date, completeness and uniqueness", () => {
  const posts = [article, { ...article, title: "Duplicate" }, { ...article, slug: "bad/slug" }, { ...article, slug: "invalid-date", datePublished: "2026-02-30" }, { ...article, slug: "empty", content: [" "] }];
  assert.deepEqual(publishedBlogPosts(posts), [article]);
  const route = resolveSiteRoute(["blog", "coffee-guide"], { posts });
  assert.equal(route?.kind, "article");
  if (route?.kind === "article") assert.equal(route.post.title, article.title);
  assert.equal(resolveSiteRoute(["blog", "invalid-date"], { posts }), undefined);
  assert.equal(contentRoutes({ posts }).filter(route => route.kind === "article").length, 1);
});

test("nested menu category needs both menu verification and explicit category approval", () => {
  const items = [coffee, { ...coffee, id: "test-pasta", name: "Pink Sauce Pasta", category: "Italian Affair" }, { ...coffee, id: "test-toast", name: "Garlic Bread", category: "Italian Affair" }];
  assert.equal(resolveSiteRoute(["menu", "coffee"], { items, menuApproved: false, approvedCategories: ["coffee"] }), undefined);
  assert.equal(resolveSiteRoute(["menu", "coffee"], { items, menuApproved: true, approvedCategories: [] }), undefined);
  assert.equal(resolveSiteRoute(["menu", "pizza"], { items, menuApproved: true, approvedCategories: ["pizza"] }), undefined);
  const route = resolveSiteRoute(["menu", "coffee"], { items, menuApproved: true, approvedCategories: ["coffee"] });
  assert.equal(route?.kind, "menu-category");
  if (route?.kind === "menu-category") assert.deepEqual(route.items, [coffee]);
  const pasta = resolveSiteRoute(["menu", "pasta"], { items, menuApproved: true, approvedCategories: ["pasta"] });
  assert.equal(pasta?.kind, "menu-category");
  if (pasta?.kind === "menu-category") assert.deepEqual(pasta.items.map(item => item.id), ["test-pasta"]);
});
