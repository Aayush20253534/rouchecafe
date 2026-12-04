import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";
const canonical="https://www.rouchecafe.com";
const paths=["/","/about","/reservation","/gallery","/contact","/open-air-cafe-prayagraj","/coffee-shop-prayagraj","/faq","/cafe-gatherings-prayagraj","/prayag-chaupati-cafe-visit"];
const external=process.argv.includes("--live");
const port=Number(process.env.SMOKE_PORT || 43962);
const origin=external?canonical:"http://127.0.0.1:"+port;
const server=external?null:spawn(process.execPath,["node_modules/next/dist/bin/next","start","-p",String(port)],{stdio:"inherit",env:{...process.env,NODE_ENV:"production",VERCEL_ENV:"production",NEXT_PUBLIC_SITE_URL:canonical}});
async function request(path,opts={}){
 return fetch(origin+path,{signal:AbortSignal.timeout(20000),...opts});
}
async function ready(){
 if(!server)return;
 for(let i=0;i<120;i++){
  if(server.exitCode!==null)throw Error("Production server exited");
  try{if((await request("/")).ok)return;}catch{}
  await sleep(500);
 }
 throw Error("Production server did not start");
}
function tag(html,pattern,label){
 const result=html.match(pattern);assert.ok(result,label);return result[1];
}
const checks=[];
async function check(name,fn){
 try{await fn();checks.push({name,ok:true});console.log("PASS "+name);}catch(error){checks.push({name,ok:false});console.error("FAIL "+name+": "+error.message);}
}
try{
 await ready();
 await check("robots permits crawling and advertises sitemap",async()=>{
  const response=await request("/robots.txt");assert.equal(response.status,200);const body=await response.text();assert.match(body,/Allow:\s*\//);assert.doesNotMatch(body,/^Disallow:\s*\/\s*$/m);assert.ok(body.includes(canonical+"/sitemap.xml"));
 });
 await check("sitemap contains exactly ten released canonical pages",async()=>{
  const response=await request("/sitemap.xml");assert.equal(response.status,200);
  const urls=[...(await response.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);assert.deepEqual([...urls].sort(),paths.map(path=>canonical+path).sort());
 });
 const shares=new Set();
 for(const path of paths)await check("indexable "+path,async()=>{
  const response=await request(path);assert.equal(response.status,200);const html=await response.text();
  assert.ok(/<h1(?:\s|>)/.test(html),"Missing server-rendered H1");
  const canonicalTag = (html.match(/<link\b[^>]*>/gi) || []).find(tag => /\brel=["']canonical["']/i.test(tag));
  const canonicalHref = canonicalTag?.match(/\bhref=["']([^"']+)["']/i)?.[1];
  assert.ok(canonicalHref, "Missing canonical");
  assert.equal(new URL(canonicalHref).href, new URL(path, canonical).href, "Incorrect canonical");
  assert.match(html,/<meta name="robots" content="index, follow"/);
  const image=tag(html,/<meta property="og:image" content="([^"]+)"/,"Missing OG image");
  assert.ok(image.startsWith(canonical+"/images/seo/share-"),"Expected route-specific OG image");
  assert.ok(!shares.has(image),"Duplicate social preview");shares.add(image);
  const asset=await request(new URL(image).pathname);assert.equal(asset.status,200);assert.match(asset.headers.get("content-type")||"",/image\/jpeg/);assert.ok((await asset.arrayBuffer()).byteLength<=450000);
  const schema=[...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1]));
  assert.ok(schema.some(s=>s["@type"]==="CafeOrCoffeeShop"));
  assert.ok(schema.some(s=>s["@graph"]?.some(n=>n["@type"]==="WebSite")));
  if(path==="/faq"){const faq=schema.flatMap(s=>s["@graph"]||[]).find(n=>n["@type"]==="FAQPage");assert.ok(faq);assert.equal(faq.mainEntity.length,15);for(const q of faq.mainEntity)assert.ok(html.includes(q.name));}
 });
 for(const path of ["/menu","/blog","/cart","/checkout"])await check("noindex "+path,async()=>{
  const response=await request(path);assert.equal(response.status,200);assert.match(await response.text(),/<meta name="robots" content="noindex, nofollow"/);
 });
 await check("LLM fact sheet",async()=>{const response=await request("/llms.txt");assert.equal(response.status,200);const body=await response.text();assert.ok(body.includes(canonical+"/faq"));assert.ok(body.includes("Prayag Chaupati"));});
 await check("unknown and unpublished routes return 404",async()=>{for(const path of ["/not-a-cafe-page","/menu/coffee","/blog/coffee-break-in-prayagraj","/celebrations"])assert.equal((await request(path)).status,404);});
 await check("legacy home redirects",async()=>{const response=await request("/home",{redirect:"manual"});assert.equal(response.status,308);assert.equal(new URL(response.headers.get("location"),origin).pathname,"/");});
 if(external) await check("canonical redirects from apex and Vercel alias",async()=>{
  for(const host of ["https://rouchecafe.com","https://rouchecafe-sigma.vercel.app"]){
   const response=await fetch(host+"/faq",{redirect:"manual",signal:AbortSignal.timeout(20000)});
   assert.ok([301,308].includes(response.status),host+" must redirect permanently");
   assert.equal(new URL(response.headers.get("location"),host).toString(),canonical+"/faq");
  }
 });
 console.log(JSON.stringify({origin,total:checks.length,passed:checks.filter(c=>c.ok).length,failed:checks.filter(c=>!c.ok)},null,2));
 if(checks.some(c=>!c.ok))process.exitCode=1;
}finally{if(server){server.kill("SIGTERM");await sleep(350);if(server.exitCode===null)server.kill("SIGKILL");}}
