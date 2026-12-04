import test from "node:test";
import assert from "node:assert/strict";
import { origin, canonicalURL, sitemapURLs, fingerprint, changes, hasCanonical } from "./indexnow.mjs";
test("only canonical public site URLs are accepted", () => {
  assert.equal(canonicalURL(origin + "/faq"), origin + "/faq");
  for (const url of ["https://rouchecafe.com/", "https://example.com/", origin+"/cart", origin+"/sitemap.xml", origin+"/?a=1"])
    assert.throws(() => canonicalURL(url));
});
test("sitemap must contain the canonical homepage and unique URLs", () => {
  assert.deepEqual(sitemapURLs("<urlset><url><loc>"+origin+"/</loc></url><url><loc>"+origin+"/faq</loc></url></urlset>"), [origin+"/",origin+"/faq"]);
  assert.throws(() => sitemapURLs("<urlset/>"));
});
test("runtime and styling changes do not notify, content and JSON-LD changes do", () => {
  const a = '<h1 class="one">Coffee</h1><script src="/_next/one.js"></script>';
  const b = '<h1 class="two">Coffee</h1><script src="/_next/two.js"></script>';
  assert.equal(fingerprint(a), fingerprint(b));
  assert.notEqual(fingerprint(a), fingerprint(b.replace("Coffee","Tea")));
  assert.notEqual(fingerprint(a), fingerprint(a+'<script type="application/ld+json">{"name":"Cafe"}</script>'));
});
test("snapshot diff includes added, updated and removed URLs only", () => {
  assert.deepEqual(changes({a:"1",b:"2",c:"3"},{a:"1",b:"4",d:"5"}),["b","c","d"]);
  assert.deepEqual(changes({a:"1"},{a:"1"}),[]);
});

test("canonical homepage accepts equivalent origin with or without slash", () => {
 assert.equal(hasCanonical('<link rel="canonical" href="'+origin+'"/>', origin+"/"), true);
 assert.equal(hasCanonical('<link href="'+origin+'/faq" rel="canonical"/>', origin+"/faq"), true);
 assert.equal(hasCanonical('<a href="'+origin+'/faq">FAQ</a><link rel="canonical" href="'+origin+'"/>', origin+"/faq"), false);
});
