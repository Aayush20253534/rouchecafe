"use client";
import { useEffect } from "react";
import { Analytics } from "@vercel/analytics/next";
import { track } from "@vercel/analytics";
import { anonymizedAnalyticsUrl, conversionEvent } from "@/lib/analytics-events";

export function CafeAnalytics(){
 useEffect(()=>{
  if(process.env.NEXT_PUBLIC_ENABLE_ANALYTICS_EVENTS!=="true")return;
  const listener=(event:MouseEvent)=>{
   if(!(event.target instanceof Element)||!anonymizedAnalyticsUrl(window.location.href))return;
   const anchor=event.target.closest("a[href]");if(!(anchor instanceof HTMLAnchorElement))return;
   const name=conversionEvent(anchor.href);if(name)track(name);
  };
  document.addEventListener("click",listener);
  return ()=>document.removeEventListener("click",listener);
 },[]);
 return <Analytics beforeSend={event=>{const url=anonymizedAnalyticsUrl(event.url);return url?{...event,url}:null;}}/>;
}
