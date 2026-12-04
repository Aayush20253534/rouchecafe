import assert from "node:assert/strict";
import { hasCanonical, sitemapURLs, origin } from "./indexnow.mjs";
const base=process.env.AUDIT_ORIGIN || origin;
const agents=["Googlebot","bingbot","OAI-SearchBot","PerplexityBot","Mozilla/5.0"];
const results=[];
async function check(name, fn) {
 try {await fn();results.push({name,pass:true});console.log("PASS",name);}
 catch(e){results.push({name,pass:false,error:e.message});console.error("FAIL",name,e.message);}
}
const get=(path,agent)=>fetch(base+path,{redirect:"manual",signal:AbortSignal.timeout(20000),headers:{"User-Agent":agent}});
let urls=[];
await check("canonical sitemap",async()=>{const r=await get("/sitemap.xml",agents[4]);assert.equal(r.status,200);urls=sitemapURLs(await r.text());});
for(const agent of agents) await check("public crawler response: "+agent,async()=>{
 const robots=await get("/robots.txt",agent);assert.equal(robots.status,200);
 const rules=await robots.text();assert.match(rules,/User-Agent:\s*\*/i);assert.doesNotMatch(rules,/^Disallow:\s*\/\s*$/mi);assert.ok(rules.includes(origin+"/sitemap.xml"));
 assert.ok(urls.length,"Sitemap not available");
 for(const url of urls){const res=await get(new URL(url).pathname,agent);assert.equal(res.status,200,url);const html=await res.text();assert.ok(hasCanonical(html,url),url+" canonical");assert.doesNotMatch(res.headers.get("x-robots-tag")||"",/noindex/i);assert.match(html,/<meta name="robots" content="index, follow"/);assert.match(html,/<h1(?:\s|>)/);}
});
await check("IndexNow ownership file",async()=>{const key="8972d0241b494e8a9dee93159cf71d08";const res=await get("/"+key+".txt",agents[4]);assert.equal(res.status,200);assert.equal((await res.text()).trim(),key);});
await check("Bing ownership file",async()=>{const res=await get("/BingSiteAuth.xml",agents[4]);assert.equal(res.status,200);assert.match(await res.text(),/<users>[\s\S]*<user>[^<]+<\/user>[\s\S]*<\/users>/);});
await check("public fact sheet",async()=>{const res=await get("/llms.txt",agents[4]);assert.equal(res.status,200);assert.match(await res.text(),/Prayag Chaupati/);});
console.log(JSON.stringify({base,checkedAt:new Date().toISOString(),results},null,2));
if(results.some(r=>!r.pass))process.exitCode=1;
