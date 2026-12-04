import assert from "node:assert/strict";
import test from "node:test";
import {
  canonicalFor, cafeStructuredData, descriptionFor,
  productionBaseUrl, safeJsonLd, shouldIndex, PUBLIC_ROUTES,
} from "../src/lib/seo";
import { isPageKey, PAGE_TITLES } from "../src/lib/routes";
import { CAFE } from "../src/lib/site";

test("production base URL rejects localhost and placeholders", () => {
  assert.equal(productionBaseUrl("http://localhost:3000"), null);
  assert.equal(productionBaseUrl("https://example.com"), null);
  assert.equal(productionBaseUrl("https://rouche.example.com"), null);
  assert.equal(productionBaseUrl("https://www.rouchecafe.com/path"), null);
  assert.equal(productionBaseUrl("https://user:password@rouchecafe.com"), null);
  assert.equal(productionBaseUrl("https://rouchecafe.vercel.app"), null);
  assert.equal(productionBaseUrl("https://other-domain.org"), null);
  assert.equal(productionBaseUrl("https://www.rouchecafe.com:8443"), null);
  assert.equal(productionBaseUrl("https://www.rouchecafe.com", "preview"), null);
  assert.equal(productionBaseUrl("", "production")?.origin, "https://www.rouchecafe.com");
  assert.equal(productionBaseUrl("https://rouchecafe.com")?.origin, "https://www.rouchecafe.com");
});

test("only approved public routes are indexable", () => {
  const base = productionBaseUrl("https://www.rouchecafe.com");
  assert.ok(base);
  assert.equal(shouldIndex("home", base), true);
  assert.equal(shouldIndex("about", base), true);
  assert.equal(shouldIndex("reservation", base), true);
  assert.equal(shouldIndex("contact", base), true);
  assert.equal(shouldIndex("cart", base), false);
  assert.equal(shouldIndex("checkout", base), false);
  assert.equal(shouldIndex("menu", base), false);
  assert.equal(shouldIndex("gallery", base), true);
  assert.equal(shouldIndex("blog", base), false);
  assert.equal(shouldIndex("home", null), false);
});

test("canonical URLs respect the production host", () => {
  const base = productionBaseUrl("https://www.rouchecafe.com");
  assert.equal(canonicalFor("home", base), "https://www.rouchecafe.com/");
  assert.equal(canonicalFor("contact", base), "https://www.rouchecafe.com/contact");
  assert.equal(canonicalFor("cart", base), undefined);
  assert.equal(canonicalFor("home", null), undefined);
});

test("public routes have titles and meaningful descriptions", () => {
  for (const path of PUBLIC_ROUTES) {
    const key = path === "/" ? "home" : path.slice(1);
    assert.ok(isPageKey(key));
    assert.ok(PAGE_TITLES[key as keyof typeof PAGE_TITLES]);
    assert.ok(descriptionFor(key as keyof typeof PAGE_TITLES).length > 75);
  }
});

test("structured data publishes the supplied location without inventing ratings, fees or hours", () => {
  const schema = cafeStructuredData(productionBaseUrl("https://www.rouchecafe.com"));
  assert.equal(schema["@type"], "CafeOrCoffeeShop");
  assert.equal(schema["telephone"], "+" + CAFE.whatsapp);
  assert.equal(schema["hasMap"], CAFE.mapUrl);
  assert.equal(schema["url"], "https://www.rouchecafe.com/");
  assert.equal(schema["aggregateRating"], undefined);
  assert.equal(schema["openingHours"], undefined);
  assert.equal(schema["priceRange"], undefined);
  assert.equal((schema["address"] as Record<string, unknown>)["streetAddress"], CAFE.addressLine);
  assert.equal((schema["address"] as Record<string, unknown>)["postalCode"], undefined);
  assert.equal(schema["hasMenu"], undefined);
  assert.ok(!safeJsonLd({ x: "</script><script>alert(1)</script>" }).includes("</script>"));
});


test("production sitemap and robots agree on the approved canonical routes", async () => {
  const priorUrl = process.env.NEXT_PUBLIC_SITE_URL;
  const priorDeployment = process.env.VERCEL_ENV;
  try {
    delete process.env.NEXT_PUBLIC_SITE_URL;
    process.env.VERCEL_ENV = "production";
    const { default: sitemap } = await import("../src/app/sitemap");
    const { default: robots } = await import("../src/app/robots");
    const origin = "https://www.rouchecafe.com";
    assert.deepEqual(sitemap().map((entry) => entry.url), [
      origin + "/", origin + "/about", origin + "/reservation",
      origin + "/gallery", origin + "/contact",
      origin + "/open-air-cafe-prayagraj", origin + "/coffee-shop-prayagraj", origin + "/faq", origin + "/cafe-gatherings-prayagraj", origin + "/prayag-chaupati-cafe-visit",
    ]);
    assert.equal(robots().sitemap, origin + "/sitemap.xml");
    assert.deepEqual(robots().rules, [{ userAgent: "*", allow: "/", disallow: "/api/" }]);

    process.env.NEXT_PUBLIC_SITE_URL = origin;
    assert.equal(sitemap().length, 10);
    process.env.VERCEL_ENV = "preview";
    assert.deepEqual(sitemap(), []);
    assert.deepEqual(robots().rules, [{ userAgent: "*", disallow: "/" }]);
    assert.equal(robots().sitemap, undefined);
  } finally {
    if (priorUrl === undefined) delete process.env.NEXT_PUBLIC_SITE_URL;
    else process.env.NEXT_PUBLIC_SITE_URL = priorUrl;
    if (priorDeployment === undefined) delete process.env.VERCEL_ENV;
    else process.env.VERCEL_ENV = priorDeployment;
  }
});
