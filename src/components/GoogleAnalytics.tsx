"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { analyticsPage, ga4Conversion, safeReferrer } from "@/lib/ga4";
type Choice = "granted" | "denied";
type TagWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void; [key: string]: unknown };
const storageKey = "rouche-analytics-consent-v1";
const adDenied = { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" };
function tagWindow() { return window as unknown as TagWindow; }
function disable(id: string, value: boolean) { tagWindow()["ga-disable-" + id] = value; }
function tag(...args: unknown[]) { tagWindow().gtag?.(...args); }
function initialize(id: string, location: string, referrer: string) {
 const w = tagWindow();
 if (w.gtag) return;
 w.dataLayer = w.dataLayer || [];
 w.gtag = function () { w.dataLayer!.push(arguments); };
 tag("consent", "default", { ...adDenied, analytics_storage: "denied" });
 tag("consent", "update", { ...adDenied, analytics_storage: "granted" });
 tag("set", { page_location: location, page_referrer: referrer });
 tag("js", new Date());
 tag("config", id, { send_page_view: false, allow_google_signals: false,
  allow_ad_personalization_signals: false, cookie_flags: "SameSite=Lax;Secure",
  page_location: location, page_referrer: referrer });
 const script = document.createElement("script");
 script.async = true;
 script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
 script.referrerPolicy = "no-referrer";
 script.id = "rouche-ga4";
 document.head.appendChild(script);
}
export function GoogleAnalytics({ id, paths }: { id: string; paths: readonly string[] }) {
 const pathname = usePathname();
 const [choice, setChoice] = useState<Choice | null>(null);
 const [ready, setReady] = useState(false);
 const [editing, setEditing] = useState(false);
 const previous = useRef<string | null>(null);
 const active = useRef(false);
 useEffect(() => {
  const sync = () => {
   let saved: string | null = null;
   try { saved = localStorage.getItem(storageKey); } catch {}
   const next = saved === "granted" || saved === "denied" ? saved : null;
   if (next !== "granted") { disable(id, true); active.current = false; }
   setChoice(next); setReady(true);
  };
  sync();
  const onStorage = (event: StorageEvent) => { if (event.key === storageKey || event.key === null) sync(); };
  window.addEventListener("storage", onStorage);
  return () => window.removeEventListener("storage", onStorage);
 }, [id]);
 function choose(next: Choice) {
  if (next === "denied") {
   disable(id, true);
   if (tagWindow().gtag) tag("consent", "update", { ...adDenied, analytics_storage: "denied" });
   active.current = false;
   previous.current = null;
  }
  try { localStorage.setItem(storageKey, next); } catch {}
  setChoice(next); setEditing(false);
 }
 useEffect(() => {
  const page = analyticsPage(window.location.href, paths);
  if (!ready || choice !== "granted" || !page) {
   disable(id, true);
   if (tagWindow().gtag) tag("consent", "update", { ...adDenied, analytics_storage: "denied" });
   active.current = false; previous.current = null;
   return;
  }
  const referrer = previous.current || safeReferrer(document.referrer, paths);
  disable(id, false);
  initialize(id, page, referrer);
  if (!active.current) tag("consent", "update", { ...adDenied, analytics_storage: "granted" });
  active.current = true;
  tag("set", { page_location: page, page_referrer: referrer });
  if (previous.current !== page) {
   tag("event", "page_view", { send_to: id, page_location: page, page_referrer: referrer, page_title: document.title });
   previous.current = page;
  }
  function click(event: MouseEvent) {
   if (!active.current || !(event.target instanceof Element)) return;
   const location = analyticsPage(window.location.href, paths);
   if (!location) return;
   const link = event.target.closest("a[href]");
   if (!(link instanceof HTMLAnchorElement)) return;
   const name = ga4Conversion(link.href, link.dataset.analyticsEvent);
   if (name) tag("event", name, { send_to: id, page_location: location, page_referrer: referrer });
  }
  document.addEventListener("click", click, true);
  return () => document.removeEventListener("click", click, true);
 }, [choice, id, paths, pathname, ready]);
 if (!ready) return null;
 return <aside className="trc-analytics-consent" aria-label="Analytics preferences">
  {choice === null || editing ? <div className="trc-analytics-panel">
   <strong>Website analytics</strong>
   <p>With your permission, Google Analytics uses cookies to measure visits and interactions. Booking details and WhatsApp message contents are not included in our custom events. Advertising tracking is disabled. You can change your choice at any time.</p>
   <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google privacy policy</a>
   <div className="trc-analytics-actions"><button type="button" onClick={() => choose("denied")}>Reject analytics</button><button type="button" onClick={() => choose("granted")}>Allow analytics</button></div>
  </div> : <button className="trc-analytics-settings" type="button" onClick={() => setEditing(true)}>Analytics settings</button>}
 </aside>;
}
