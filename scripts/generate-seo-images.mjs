import sharp from "sharp";
import { mkdir, stat, rename, rm } from "node:fs/promises";
import path from "node:path";

const source = path.resolve("public/images/cafe");
const output = path.resolve("public/images/seo");
const crops = [
  ["rouche-cafe-open-air-seating-prayagraj.webp", "exterior.webp", 1200, 960],
  ["rouche-cafe-coffee-latte-prayagraj.webp", "latte.webp", 960, 1200],
  ["rouche-cafe-visitor-team.webp", "team.webp", 1000, 750],
  ["rouche-cafe-entrance-prayag-chaupati.webp", "contact-entrance.webp", 960, 1200],
  ["rouche-cafe-refreshments.webp", "shake.webp", 960, 1152],
];
const cards = [
  ["home", "exterior.webp", "Coffee & food", "in Prayagraj"],
  ["about", "team.webp", "The café", "behind the story"],
  ["reservation", "exterior.webp", "Plan your", "café visit"],
  ["gallery", "exterior.webp", "A glimpse of", "the café"],
  ["contact", "contact-entrance.webp", "Find us at", "Prayag Chaupati"],
  ["open-air", "exterior.webp", "Open-air café", "in Prayagraj"],
  ["coffee", "latte.webp", "Coffee in", "Prayagraj"],
  ["faq", "team.webp", "Your visit,", "questions answered"],
  ["gatherings", "shake.webp", "Coffee dates &", "gatherings"],
  ["visit-guide", "contact-entrance.webp", "Plan a visit", "to Prayag Chaupati"],
  ["menu", "latte.webp", "Explore", "the menu"],
  ["blog", "latte.webp", "The café", "journal"],
];
const xml = s => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const W = 1200, H = 630;
await mkdir(output, { recursive: true });
const logo = await sharp("public/rouche-logo.webp").resize(96, 96, { fit: "contain", background: "#003f29" }).png().toBuffer();
async function save(filename, pipeline, width, height) {
  const final = path.join(output, filename);
  const temp = final + ".tmp";
  try {
    await pipeline.toFile(temp);
    const { width: actualWidth, height: actualHeight, format } = await sharp(temp).metadata();
    const bytes = (await stat(temp)).size;
    if (actualWidth !== width || actualHeight !== height || bytes > 450000 || format !== (filename.endsWith(".webp") ? "webp" : "jpeg")) throw new Error("Invalid generated asset: " + filename);
    await rename(temp, final);
    console.log(filename + " " + width + "x" + height + " " + bytes + " bytes");
  } finally { await rm(temp, { force: true }); }
}
for (const [filename, original, width, height] of crops) {
  await save(filename, sharp(path.join(source, original)).rotate().resize(width, height, { fit: "cover", position: "centre" }).webp({ quality: 78, effort: 5 }), width, height);
}
for (const [slug, original, line1, line2] of cards) {
  const photo = await sharp(path.join(source, original)).rotate().resize(580, H, { fit: "cover", position: "centre" }).png().toBuffer();
  const overlay = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="620" height="630">
    <rect width="620" height="630" fill="#003f29"/><rect x="612" width="8" height="630" fill="#c88924"/>
    <rect x="40" y="40" width="540" height="550" rx="3" fill="none" stroke="#c88924" stroke-width="2"/>
    <text x="164" y="111" font-family="sans-serif" font-weight="600" font-size="24" fill="#f1b84b">THE ROUCHÉ CAFÉ</text>
    <path d="M75 173H545" stroke="#c88924" stroke-width="2"/>
    <text x="75" y="283" font-family="serif" font-size="49" fill="#fff8ef">${xml(line1)}</text>
    <text x="75" y="348" font-family="serif" font-size="49" fill="#fff8ef">${xml(line2)}</text>
    <text x="75" y="529" font-family="sans-serif" font-size="19" fill="#f1b84b">PRAYAGRAJ · UTTAR PRADESH</text>
  </svg>`);
  await save("share-" + slug + ".jpg", sharp({ create: { width: W, height: H, channels: 3, background: "#003f29" } }).composite([{ input: photo, left: 620, top: 0 }, { input: overlay, left: 0, top: 0 }, { input: logo, left: 62, top: 60 }]).jpeg({ quality: 85, mozjpeg: true }), W, H);
}
