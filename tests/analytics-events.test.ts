import test from "node:test";
import assert from "node:assert/strict";
import { conversionEvent, anonymizedAnalyticsUrl } from "../src/lib/analytics-events";
test("analytics events are categorical and private pages are excluded",()=>{
 assert.equal(conversionEvent("https://wa.me/919935754959?text=private"),"whatsapp_click");
 assert.equal(conversionEvent("tel:+919935754959"),"phone_click");
 assert.equal(conversionEvent("https://maps.app.goo.gl/abc"),"directions_click");
 assert.equal(conversionEvent("/reservation"),"table_request_click");
 assert.equal(conversionEvent("https://example.com"),null);
 assert.equal(anonymizedAnalyticsUrl("https://www.rouchecafe.com/contact?email=private#form"),"https://www.rouchecafe.com/contact");
 assert.equal(anonymizedAnalyticsUrl("https://www.rouchecafe.com/checkout"),null);
 assert.equal(anonymizedAnalyticsUrl("https://preview.vercel.app/"),null);
});
