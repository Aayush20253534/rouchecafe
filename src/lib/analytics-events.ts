export type ConversionEvent = "whatsapp_click" | "directions_click" | "phone_click" | "table_request_click";
export function conversionEvent(href:string):ConversionEvent | null {
 if (href.startsWith("tel:")) return "phone_click";
 try {
  const url=new URL(href,"https://www.rouchecafe.com");
  if(url.hostname==="wa.me" || url.hostname==="api.whatsapp.com")return "whatsapp_click";
  if(url.hostname==="maps.app.goo.gl" || (url.hostname==="www.google.com" && url.pathname.startsWith("/maps")))return "directions_click";
  if(url.origin==="https://www.rouchecafe.com" && url.pathname==="/reservation")return "table_request_click";
 } catch {}
 return null;
}
export function anonymizedAnalyticsUrl(href:string):string|null {
 try {const url=new URL(href);if(url.origin!=="https://www.rouchecafe.com" || /^\/(cart|checkout)(\/|$)/.test(url.pathname))return null;url.search="";url.hash="";return url.toString();}catch{return null;}
}
