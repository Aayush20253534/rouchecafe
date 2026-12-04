import type { Metadata, Viewport } from "next";
import { CafeAnalytics } from "@/components/CafeAnalytics";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { validMeasurementId } from "@/lib/ga4";
import { contentRoutes } from "@/lib/content-routes";
import { PUBLIC_ROUTES } from "@/lib/seo";
import { CAFE } from "@/lib/site";
import { cafeStructuredData, productionBaseUrl, safeJsonLd } from "@/lib/seo";
import "./tailwind.css";
import "./tokens.css";
import "./globals.css";
import "./home-about.css";
import "./menu.css";
import "./ordering.css";
import "./reservation.css";
import "./showcase.css";
import "./quality.css";
import "./seo-content.css";
import "./analytics-consent.css";

const siteUrl = productionBaseUrl();

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: siteUrl } : {}),
  title: {
    default: CAFE.name + " | " + CAFE.tagline,
    template: "%s | " + CAFE.name,
  },
  description: "Visit The Rouché Café in Prayagraj for food and coffee. Reach the café directly to confirm opening hours and request a table.",
  applicationName: CAFE.name,
  robots: { index: Boolean(siteUrl), follow: Boolean(siteUrl) },
  icons: { icon: "/icon.svg" },
  category: "food",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#073e2b",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const schema = safeJsonLd(cafeStructuredData(siteUrl));
  const id = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID;
  const ga4 = Boolean(siteUrl) && process.env.NEXT_PUBLIC_ENABLE_GA4 === "true" && validMeasurementId(id) ? id : null;
  const analyticsPaths = [...PUBLIC_ROUTES, ...contentRoutes().map(route => route.path)];
  return (
    <html lang="en-IN">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: schema }}
        />
        {children}
        {ga4 ? <GoogleAnalytics id={ga4} paths={analyticsPaths}/> : siteUrl && process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === "true" && <CafeAnalytics />}
      </body>
    </html>
  );
}
