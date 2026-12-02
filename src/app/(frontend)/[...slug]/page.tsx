import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CmsPageRouteView, generateCmsPageMetadata } from "@/lib/cms-page-route";
import { getAllServicePageSlugs } from "@/lib/service-pages-registry";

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
  if (pageSlug === "home") {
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
  return <CmsPageRouteView pageSlug={pageSlug} />;
}
