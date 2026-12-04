import assert from "node:assert/strict";
import test from "node:test";
import { SEO_IMAGES, seoImageDimensions, shareImageFor } from "../src/lib/seo-images";
import { contentRoutes } from "../src/lib/content-routes";
test("all released routes have unique social artwork", () => {
  const paths = ["/", "/about", "/contact", "/reservation", "/gallery", ...contentRoutes().map(r=>r.path)];
  const shares = paths.map(shareImageFor);
  assert.ok(shares.every(s=>s?.width===1200 && s?.height===630));
  assert.equal(new Set(shares.map(s=>s?.src)).size, paths.length);
  assert.equal(shareImageFor("/cart"), undefined);
});
test("generated crops expose stable dimensions and descriptive alt text", () => {
  for (const image of Object.values(SEO_IMAGES)) {
    assert.equal(seoImageDimensions(image.src)?.width, image.width);
    assert.ok(image.alt.length > 10);
  }
});
