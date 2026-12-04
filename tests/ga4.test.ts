import test from "node:test";
import assert from "node:assert/strict";
import { validMeasurementId, analyticsPage, safeReferrer, ga4Conversion } from "../src/lib/ga4";
const base = "https://www.rouchecafe.com";
const paths = ["/", "/reservation", "/contact"];
test("GA4 is fail-closed with invalid IDs and nonpublic paths", () => {
 assert.equal(validMeasurementId("G-ABC1234567"), true);
 for (const v of [undefined, "", "GTM-ABC123", "G-abc123", "G-ABC<script>"]) assert.equal(validMeasurementId(v), false);
 assert.equal(analyticsPage(base+"/contact?email=private#name",paths),base+"/contact");
 for (const v of [base+"/checkout",base+"/cart",base+"/unknown", "https://preview.vercel.app/"]) assert.equal(analyticsPage(v,paths),null);
});
test("referrers discard URL details and reservation handoff has its own category", () => {
 assert.equal(safeReferrer("https://chatgpt.com/c/private?name=private",paths),"https://chatgpt.com/");
 assert.equal(safeReferrer(base+"/checkout?phone=private",paths),"");
 assert.equal(safeReferrer(base+"/contact?email=private",paths),base+"/contact");
 assert.equal(ga4Conversion("https://wa.me/919935754959?text=private","reservation_whatsapp_click"),"reservation_whatsapp_click");
 assert.equal(ga4Conversion("https://wa.me/919935754959?text=private"),"whatsapp_click");
 assert.equal(ga4Conversion("tel:+919935754959","reservation_whatsapp_click"),"phone_click");
 assert.equal(ga4Conversion("/reservation"),"table_request_click");
});
