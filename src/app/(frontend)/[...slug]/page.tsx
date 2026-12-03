import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";

import { CmsPageRouteView, generateCmsPageMetadata } from "@/lib/cms-page-route";
import { formatPageRoutePath } from "@/lib/page-slug";
import { getPayloadPageBySlug } from "@/lib/payload";
import { getAllServicePageSlugs, getServicePageEntry } from "@/lib/service-pages-registry";

export const dynamicParams = true;

export async function generateStaticParams() {
  return getAllServicePageSlugs()
    .filter((slug) => slug !== "home")
    .map((slug) => ({
      slug: slug.split("/"),
    }));
}

interface DynamicPageRouteProps {
  params: Promise<{ slug: string[] }>;
}

export async function generateMetadata({
  params,
}: DynamicPageRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const pageSlug = slug.join("/");
  if (pageSlug.toLowerCase() === "home") {
    return {};
  }
  return generateCmsPageMetadata(pageSlug);
}

export default async function DynamicPageRoute({ params }: DynamicPageRouteProps) {
  const { slug } = await params;
  const pageSlug = slug.join("/");
  if (pageSlug === "home") {
    notFound();
  }

  const lowerSlug = pageSlug.toLowerCase();
  if (pageSlug !== lowerSlug) {
    if (lowerSlug === "home") {
      permanentRedirect("/");
    }
    const [payloadMatch, registryMatch] = await Promise.all([
      getPayloadPageBySlug(lowerSlug),
      Promise.resolve(getServicePageEntry(lowerSlug)),
    ]);
    if (payloadMatch || registryMatch) {
      permanentRedirect(formatPageRoutePath(lowerSlug));
    }
  }

  return <CmsPageRouteView pageSlug={pageSlug} />;
}
