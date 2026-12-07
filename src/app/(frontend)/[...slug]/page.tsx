import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { permanentRedirect } from "next/navigation";

import { CmsPageRouteView, generateCmsPageMetadata } from "@/lib/cms-page-route";
import { formatPageRoutePath, normalizePageSlug } from "@/lib/page-slug";
import {
  getPayloadPageBySlug,
  getPayloadPublishedPages,
  getPayloadUnpublishedPagePaths,
} from "@/lib/payload";
import { getAllServicePageSlugs, getServicePageEntry } from "@/lib/service-pages-registry";

export const dynamicParams = true;

export async function generateStaticParams() {
  const [cmsPages, unpublishedPaths] = await Promise.all([
    getPayloadPublishedPages(),
    getPayloadUnpublishedPagePaths(),
  ]);

  const unpublishedSet = new Set(unpublishedPaths);
  const slugs = new Set<string>(getAllServicePageSlugs());

  for (const doc of cmsPages) {
    const normalized = normalizePageSlug(doc.slug);
    if (normalized) slugs.add(normalized);
  }

  return Array.from(slugs)
    .filter(
      (slug) =>
        slug !== "" &&
        slug !== "home" &&
        slug !== "blogs" &&
        slug !== "case-studies" &&
        !unpublishedSet.has(formatPageRoutePath(slug)),
    )
    .map((slug) => ({
      slug: slug.split("/"),
    }));
}

interface DynamicPageRouteProps {
  params: Promise<{ slug: string[] }>;
}

async function resolveNormalizedDynamicRoute(pageSlug: string): Promise<void> {
  const lowerSlug = pageSlug.toLowerCase();
  if (lowerSlug === "home") {
    permanentRedirect("/");
  }

  if (pageSlug !== lowerSlug) {
    const draft = await draftMode();
    const [pageLookup, registryMatch] = await Promise.all([
      getPayloadPageBySlug(lowerSlug, { preview: draft.isEnabled }),
      Promise.resolve(getServicePageEntry(lowerSlug)),
    ]);
    if (pageLookup.status === "found" || (pageLookup.status === "missing" && registryMatch)) {
      permanentRedirect(formatPageRoutePath(lowerSlug));
    }
  }
}

export async function generateMetadata({
  params,
}: DynamicPageRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const pageSlug = slug.join("/");
  await resolveNormalizedDynamicRoute(pageSlug);
  return generateCmsPageMetadata(pageSlug);
}

export default async function DynamicPageRoute({ params }: DynamicPageRouteProps) {
  const { slug } = await params;
  const pageSlug = slug.join("/");
  await resolveNormalizedDynamicRoute(pageSlug);

  return <CmsPageRouteView pageSlug={pageSlug} />;
}
