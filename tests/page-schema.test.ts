import test from "node:test";
import assert from "node:assert/strict";
import { pageStructuredData } from "../src/lib/page-schema";
import { resolveSiteRoute } from "../src/lib/content-routes";
import { VISITOR_FAQS } from "../src/lib/visitor-faqs";
const base=new URL("https://www.rouchecafe.com");
test("FAQ schema matches visible registry and uses canonical entity IDs",()=>{
 const faq=resolveSiteRoute(["faq"]);assert.ok(faq);
 const schema=pageStructuredData(faq,base);assert.ok(schema);
 const node=schema["@graph"].find(x=>x["@type"]==="FAQPage");assert.ok(node);
 const questions=node.mainEntity as {name:string;acceptedAnswer:{text:string}}[];
 assert.deepEqual(questions.map(q=>q.name),VISITOR_FAQS.map(f=>f.question));
 assert.ok(questions.every((q,i)=>q.acceptedAnswer.text.startsWith(VISITOR_FAQS[i].answer)));
 assert.ok(schema["@graph"].some(x=>x["@type"]==="BreadcrumbList"));
});
test("no page schema for private, unpublished or preview routes",()=>{
 for(const key of ["cart","checkout","menu","blog"]){const route=resolveSiteRoute([key]);assert.ok(route);assert.equal(pageStructuredData(route,base),null);}
 const home=resolveSiteRoute([]);assert.ok(home);assert.equal(pageStructuredData(home,null),null);
});
