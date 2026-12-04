import { anonymizedAnalyticsUrl, conversionEvent, type ConversionEvent } from "./analytics-events";
export type GA4Conversion = ConversionEvent | "reservation_whatsapp_click";
export function validMeasurementId(value: string | undefined): value is string {
 return typeof value === "string" && /^G-[A-Z0-9]{4,20}$/.test(value);
}
export function analyticsPage(href: string, paths: readonly string[]): string | null {
 const sanitized = anonymizedAnalyticsUrl(href);
 if (!sanitized) return null;
 return paths.includes(new URL(sanitized).pathname) ? sanitized : null;
}
export function safeReferrer(href: string, paths: readonly string[]): string {
 try {
  const url = new URL(href);
  if (!["https:", "http:"].includes(url.protocol) || url.username || url.password) return "";
  if (url.origin === "https://www.rouchecafe.com") return analyticsPage(href, paths) || "";
  return url.origin + "/";
 } catch { return ""; }
}
export function ga4Conversion(href: string, marker?: string): GA4Conversion | null {
 const event = conversionEvent(href);
 if (event === "whatsapp_click" && marker === "reservation_whatsapp_click") return "reservation_whatsapp_click";
 return event;
}
