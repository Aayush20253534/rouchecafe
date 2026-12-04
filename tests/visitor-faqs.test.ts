import assert from "node:assert/strict";
import test from "node:test";
import { VISITOR_FAQS } from "../src/lib/visitor-faqs";
import { resolveSiteRoute } from "../src/lib/content-routes";
test("visitor questions have unique IDs and direct answers with valid destinations", () => {
 assert.equal(new Set(VISITOR_FAQS.map(f=>f.id)).size,VISITOR_FAQS.length);
 for(const f of VISITOR_FAQS){assert.ok(f.question.endsWith("?"));assert.ok(f.answer.length>30);if(f.link)assert.ok(resolveSiteRoute(f.link.href.split("/").filter(Boolean)));}
});
