import type { Metadata } from "next";
import { pageStructuredData } from "@/lib/page-schema";
import { notFound } from "next/navigation";
import CafeSite from "@/components/CafeSite";
import { shareImageFor } from "@/lib/seo-images";
import { PAGE_TITLES } from "@/lib/routes";
import { resolveSiteRoute, contentRoutes } from "@/lib/content-routes";
import { ContentPage } from "@/components/pages/ContentPage";
import { canonicalFor, descriptionFor, productionBaseUrl, shouldIndex, safeJsonLd } from "@/lib/seo";

type PageProps = { params: Promise<{ slug?: string[] }> };

// Pre-render known pages, keeping the route resolver responsible for unknown paths.
export function generateStaticParams() {
  return [...Object.keys(PAGE_TITLES).map(key => ({ slug: key === "home" ? [] : [key] })), ...contentRoutes().map(route => ({ slug: route.path.split("/").filter(Boolean) }))];
}

function resolveRoute(slug: string[]) {
  const route = resolveSiteRoute(slug);
  if (!route) notFound();
  return route;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug = [] } = await params;
  const route = resolveRoute(slug);
  const base = productionBaseUrl();
  const description = route.kind === "legacy" ? descriptionFor(route.key) : route.description;
  const canonical = route.kind === "legacy" ? canonicalFor(route.key, base) : base ? new URL(route.path, base).toString() : undefined;
  const index = route.kind === "legacy" ? shouldIndex(route.key, base) : Boolean(base);
  const title = route.kind === "legacy" ? (route.key === "home" ? "Café in Prayagraj — Coffee & Food" : PAGE_TITLES[route.key]) : route.title;
  const image = route.kind === "legacy" ? "/images/cafe/exterior.webp" : route.image;
  const imageAlt = route.kind === "legacy" ? "Exterior of The Rouché Café" : route.imageAlt;

  const share = shareImageFor(route.kind === "legacy" ? (route.key === "home" ? "/" : "/" + route.key) : route.path);
  const socialImage = share?.src ?? image;
  return {
    title,
    description,
    robots: { index, follow: index, googleBot: { index, follow: index, ...(index ? { "max-image-preview": "large" as const, "max-snippet": -1, "max-video-preview": -1 } : {}) } },
    ...(canonical ? { alternates: { canonical } } : {}),
    ...(index && canonical && base ? {
      openGraph: {
        ...(route.kind === "article" ? { type: "article" as const, publishedTime: route.post.datePublished } : { type: "website" as const }),
        url: canonical,
        title: title + " | The Rouché Café",
        description,
        siteName: "The Rouché Café",
        locale: "en_IN",
        images: [{ url: new URL(socialImage, base).toString(), alt: share?.alt ?? imageAlt, ...(share ? { width: share.width, height: share.height } : {}) }],
      },
      twitter: {
        card: "summary_large_image",
        title: title + " | The Rouché Café",
        description,
        images: [new URL(socialImage, base).toString()],
      },
    } : {}),
  };
}

export default async function SitePage({ params }: PageProps) {
  const { slug = [] } = await params;
  const route = resolveRoute(slug);
  const schema = pageStructuredData(route, productionBaseUrl());
  return <>{schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}/>}{route.kind === "legacy" ? <CafeSite /> : <CafeSite><ContentPage route={route}/></CafeSite>}</>;
}
