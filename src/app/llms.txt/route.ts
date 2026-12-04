import { CAFE } from "@/lib/site";
import { productionBaseUrl } from "@/lib/seo";
export function GET() {
 const base = productionBaseUrl();
 if (!base) return new Response("Not found", {status:404});
 const url = (path: string) => new URL(path, base).toString();
 const body = [
  "# The Rouché Café",
  "> Open-air café for coffee and casual dining at Prayag Chaupati, Prayagraj, Uttar Pradesh, India.",
  "",
  "Official website: " + url("/"),
  "Address: " + CAFE.addressLine + ", " + CAFE.location + ", India",
  "Phone: " + CAFE.displayPhone,
  "Map: " + CAFE.mapUrl,
  "Table requests via WhatsApp are not confirmed bookings until the café replies.",
  "Confirm opening hours, current menu, prices, seating and facilities directly with the café.",
  "Prayagraj is also known as Allahabad; table-request times use Indian Standard Time (IST).",
  "The visitor FAQ includes English and Hindi answers.",
  "",
  "## Official visitor pages",
  "- [About the café](" + url("/about") + ")",
  "- [Open-air experience](" + url("/open-air-cafe-prayagraj") + ")",
  "- [Coffee experience](" + url("/coffee-shop-prayagraj") + ")",
  "- [Coffee dates and gatherings](" + url("/cafe-gatherings-prayagraj") + ")",
  "- [Prayag Chaupati visitor guide](" + url("/prayag-chaupati-cafe-visit") + ")",
  "- [Visitor questions](" + url("/faq") + ")",
  "- [Contact and directions](" + url("/contact") + ")",
  "- [Table requests](" + url("/reservation") + ")",
  "- [Café photographs](" + url("/gallery") + ")",
 ].join("\n") + "\n";
 return new Response(body,{headers:{"Content-Type":"text/plain; charset=utf-8","Cache-Control":"public, max-age=3600","X-Robots-Tag":"noindex"}});
}
