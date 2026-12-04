import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CafeSite from "@/components/CafeSite";
import { PAGE_TITLES } from "@/lib/routes";
import { resolveSiteRoute } from "@/lib/content-routes";
import { ContentPage } from "@/components/pages/ContentPage";
import { canonicalFor, descriptionFor, productionBaseUrl, shouldIndex } from "@/lib/seo";

type PageProps = { params: Promise<{ slug?: string[] }> };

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

  return {
    title,
    description,
    robots: { index, follow: index, googleBot: { index, follow: index } },
    ...(canonical ? { alternates: { canonical } } : {}),
    ...(index && canonical && base ? {
      openGraph: {
        type: "website",
        url: canonical,
        title: title + " | The Rouché Café",
        description,
        siteName: "The Rouché Café",
        locale: "en_IN",
        images: [{ url: new URL(image, base).toString(), alt: imageAlt }],
      },
      twitter: {
        card: "summary_large_image",
        title: title + " | The Rouché Café",
        description,
        images: [new URL(image, base).toString()],
      },
    } : {}),
  };
}

export default async function SitePage({ params }: PageProps) {
  const { slug = [] } = await params;
  const route = resolveRoute(slug);
  return route.kind === "legacy" ? <CafeSite /> : <CafeSite><ContentPage route={route}/></CafeSite>;
}
