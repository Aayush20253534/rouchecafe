import { createHash } from "node:crypto";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { setTimeout as sleep } from "node:timers/promises";
export const origin = "https://www.rouchecafe.com";
const key = "8972d0241b494e8a9dee93159cf71d08";
const statePath = ".indexnow-state/snapshot.json";
const keyLocation = origin + "/" + key + ".txt";
export function canonicalURL(value) {
  const url = new URL(value);
  if (url.origin !== origin || url.search || url.hash || url.username || url.password ||
      /^\/(?:api|cart|checkout)(?:\/|$)/.test(url.pathname) ||
      /\.(?:txt|xml|jpg|jpeg|png|webp|svg|css|js)$/i.test(url.pathname)) {
    throw new Error("Unexpected sitemap URL: " + value);
  }
  return url.href;
}
export function sitemapURLs(xml) {
  if (!/<urlset(?:\s|>)/.test(xml)) throw new Error("Expected a URL sitemap");
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => canonicalURL(m[1].trim().replace(/&amp;/g, "&")));
  if (!urls.includes(origin + "/") || urls.length > 10000 || new Set(urls).size !== urls.length)
    throw new Error("Empty, duplicate or unexpected sitemap");
  return urls.sort();
}
// Ignore hydration scripts, generated resource hints and CSS; retain rendered
// content, links, image references, metadata and JSON-LD.
export function fingerprint(html) {
  const clean = html.replace(/<script\b([^>]*)>[\s\S]*?<\/script>/gi, (tag, attrs) =>
    /type=["']application\/ld\+json["']/i.test(attrs) ? tag : "")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "")
    .replace(/<link\b[^>]*>/gi, tag => /\brel=["']canonical["']/i.test(tag) ? tag : "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\s(?:nonce|data-nextjs[^=\s]*)="[^"]*"/g, "")
    .replace(/\sclass="[^"]*"/g, "")
    .replace(/\sstyle="[^"]*"/g, "")
    .replace(/>\s+</g, "><").trim();
  return createHash("sha256").update(clean).digest("hex");
}
export function changes(previous, current) {
  return [...new Set([...Object.keys(previous), ...Object.keys(current)])]
    .filter(url => previous[url] !== current[url]).sort();
}
async function get(url, options = {}) {
  return fetch(url, { redirect: "manual", cache: "no-store", signal: AbortSignal.timeout(20000), ...options });
}
function noindex(response, html) {
  return /noindex/i.test(response.headers.get("x-robots-tag") || "") ||
    /<meta\b[^>]*name=["'](?:robots|bingbot)["'][^>]*content=["'][^"']*noindex/i.test(html);
}
export function hasCanonical(html, url) {
  const tag = (html.match(/<link\b[^>]*>/gi) || []).find(tag => /\brel=["']canonical["']/i.test(tag));
  const href = tag?.match(/\bhref=["']([^"']+)["']/i)?.[1];
  try { return Boolean(href) && new URL(href).href === new URL(url).href; } catch { return false; }
}
async function snapshot(previous) {
  const keyResponse = await get(keyLocation);
  if (keyResponse.status !== 200 || (await keyResponse.text()).trim() !== key)
    throw new Error("Live IndexNow key is not accessible yet");
  const robots = await get(origin + "/robots.txt");
  if (robots.status !== 200) throw new Error("robots.txt unavailable");
  const rules = await robots.text();
  if (/^Disallow:\s*\/\s*$/m.test(rules) || !rules.includes(origin + "/sitemap.xml"))
    throw new Error("Production crawl configuration not ready");
  const sitemap = await get(origin + "/sitemap.xml");
  if (sitemap.status !== 200) throw new Error("Sitemap unavailable");
  const urls = sitemapURLs(await sitemap.text());
  const current = {};
  for (const url of urls) {
    const response = await get(url);
    if (response.status !== 200) throw new Error("Sitemap page unavailable: " + url);
    const html = await response.text();
    if (noindex(response, html) || !hasCanonical(html, url))
      throw new Error("Sitemap page not canonical/indexable: " + url);
    current[url] = fingerprint(html);
  }
  for (const url of Object.keys(previous).filter(url => !(url in current))) {
    const response = await get(canonicalURL(url));
    if ([301, 302, 307, 308, 404, 410].includes(response.status)) continue;
    if (response.status === 200 && noindex(response, await response.text())) continue;
    throw new Error("Removed URL still indexable or temporarily unavailable: " + url);
  }
  return current;
}
async function main() {
  let previous = {};
  try { previous = JSON.parse(await readFile(statePath, "utf8")); }
  catch (error) { if (error.code !== "ENOENT") throw error; }
  if (!previous || typeof previous !== "object" || Array.isArray(previous))
    throw new Error("Invalid prior snapshot");
  for (const [url, hash] of Object.entries(previous)) {
    canonicalURL(url);
    if (!/^[a-f0-9]{64}$/.test(hash)) throw new Error("Invalid prior fingerprint");
  }
  let current;
  for (let attempt = 0; attempt < 4; attempt++) {
    try { current = await snapshot(previous); break; }
    catch (error) {
      if (attempt === 3) throw error;
      console.warn(error.message + "; retrying live site");
      await sleep(15000);
    }
  }
  const urls = changes(previous, current);
  console.log("Changed, added or removed canonical URLs:", urls.length, ...urls);
  if (process.argv.includes("--dry-run")) return;
  for (let i = 0; i < urls.length; i += 10000) {
    const response = await get("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: new URL(origin).hostname, key, keyLocation, urlList: urls.slice(i, i + 10000) }),
    });
    if (![200, 202].includes(response.status))
      throw new Error("IndexNow rejected submission: HTTP " + response.status);
    console.log("IndexNow accepted batch: HTTP " + response.status + (response.status === 202 ? " (key validation pending)" : ""));
  }
  await mkdir(".indexnow-state", { recursive: true });
  await writeFile(statePath, JSON.stringify(current, null, 2) + "\n");
  console.log(urls.length ? "Notification accepted; snapshot saved." : "No changes; no API request made.");
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  main().catch(error => { console.error(error.message); process.exitCode = 1; });
