import test from "node:test";
import assert from "node:assert/strict";
import { relatedLinks } from "../src/lib/related-links";
import { resolveSiteRoute } from "../src/lib/content-routes";
test("related links reach released pages without self-links or private routes",()=>{
 for(const path of ["/about","/reservation","/gallery","/contact","/coffee-shop-prayagraj","/menu","/blog/example","/menu/coffee"]){
  for(const link of relatedLinks(path)){assert.notEqual(link.href,path);assert.ok(resolveSiteRoute(link.href.split("/").filter(Boolean)));assert.doesNotMatch(link.href,/cart|checkout/);}
 }
 assert.deepEqual(relatedLinks("/cart"),[]);assert.deepEqual(relatedLinks("/checkout"),[]);
});
