import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";

import { RenderBlocks, type CmsSectionBlock } from "@/components/RenderBlocks";
import { RefreshRouteOnSave } from "@/components/preview";
import { pageSeoEntries } from "@/data/seo";
import { siteConfig } from "@/data/site";
import { formatPageRoutePath, normalizePageSlug } from "@/lib/page-slug";
import {
  getPayloadAdaptedTestimonials,
  getPayloadPageBySlug,
  getPayloadPublishedPages,
} from "@/lib/payload";
import {
  createModularPageSchema,
  serializeJsonLd,
  type BreadcrumbAncestorItem,
  type ModularPageSchemaType,
} from "@/lib/schema";
import { resolveSearchRobots } from "@/lib/search-indexing";
import { absoluteMediaUrl, absoluteUrl } from "@/lib/seo";
import { getServicePageEntry } from "@/lib/service-pages-registry";

const DEFAULT_PAGE_OG_IMAGE = "/assets/og/dynamic-dreamz-company.png";

function extractOpenGraphImageUrl(
  images: NonNullable<Metadata["openGraph"]>["images"],
): string | undefined {
  if (!images) return undefined;
  const first = Array.isArray(images) ? images[0] : images;
  if (!first) return undefined;
  if (typeof first === "string") return first;
  if (first instanceof URL) return first.toString();
  if (typeof first === "object" && "url" in first && first.url) {
    return typeof first.url === "string" ? first.url : first.url.toString();
  }
  return undefined;
}

function resolveCmsMetaImageUrl(
  page: PageData | null | undefined,
  serviceEntry: ReturnType<typeof getServicePageEntry>,
): string {
  const cmsImageUrl =
    typeof page?.seo?.metaImage === "string"
      ? page.seo.metaImage
      : page?.seo?.metaImage?.url;
  const rawImageUrl =
    cmsImageUrl ||
    extractOpenGraphImageUrl(serviceEntry?.metadata?.openGraph?.images) ||
    DEFAULT_PAGE_OG_IMAGE;

  return absoluteMediaUrl(rawImageUrl) ?? absoluteUrl(DEFAULT_PAGE_OG_IMAGE);
}

interface ParentPageRef {
  id?: number | string | null;
  slug?: string | null;
  title?: string | null;
  seo?: {
    metaTitle?: string | null;
    parentPage?: number | string | ParentPageRef | null;
  } | null;
}

interface PageData {
  id?: number | string;
  title?: string;
  sections?: readonly CmsSectionBlock[];
  seo?: {
    metaTitle?: string;
    socialTitle?: string;
    metaDescription?: string;
    canonicalUrl?: string;
    metaImage?: string | { url?: string };
    pageSchemaType?: ModularPageSchemaType | null;
    parentPage?: number | string | ParentPageRef | null;
    preventIndexing?: boolean;
  };
}

function cleanBreadcrumbLabel(rawTitle?: string | null, fallback = ""): string {
  const cleaned = (rawTitle || fallback).replace(/\s*\|\s*Dynamic Dreamz$/i, "").trim();
  return cleaned || fallback;
}

async function resolveModularBreadcrumbAncestors(
  page: PageData | null,
  pageSlug: string,
  canonicalPath: string,
  hasBaseSchema: boolean,
): Promise<BreadcrumbAncestorItem[]> {
  const normalizedSlug = normalizePageSlug(pageSlug);
  const slugSegments = normalizedSlug && normalizedSlug !== "home"
    ? normalizedSlug.split("/").filter(Boolean)
    : [];
  const hasParentSelection = Boolean(page?.seo?.parentPage);
  const hasMultiSegments = slugSegments.length > 1;

  if ((hasBaseSchema && !hasParentSelection) || (!hasParentSelection && !hasMultiSegments)) {
    return [];
  }

  const publishedPages = await getPayloadPublishedPages();
  const pageById = new Map<string, ParentPageRef>();
  const labelByPath = new Map<string, string>();

  for (const entry of pageSeoEntries) {
    if (entry.path && entry.path !== "/") {
      labelByPath.set(entry.path, cleanBreadcrumbLabel(entry.title, entry.path));
    }
  }

  for (const doc of publishedPages) {
    if (!doc || typeof doc.slug !== "string" || !doc.slug.trim()) continue;
    const docPath = formatPageRoutePath(doc.slug);
    const typedDoc = doc as unknown as ParentPageRef;
    if (typedDoc.id !== undefined && typedDoc.id !== null) {
      pageById.set(String(typedDoc.id), typedDoc);
    }
    if (docPath !== "/") {
      labelByPath.set(
        docPath,
        cleanBreadcrumbLabel(doc.seo?.metaTitle, doc.title || docPath),
      );
    }
  }

  const ancestors: BreadcrumbAncestorItem[] = [];
  const seenPaths = new Set<string>(["/", canonicalPath]);

  // 1. Follow explicit parentPage relationship chain upward (cycle-safe, max 6 hops).
  if (page?.seo?.parentPage) {
    const chain: BreadcrumbAncestorItem[] = [];
    const visitedIds = new Set<string>(page.id !== undefined ? [String(page.id)] : []);
    let cursor: number | string | ParentPageRef | null | undefined = page.seo.parentPage;

    for (let depth = 0; depth < 6 && cursor; depth += 1) {
      let resolved: ParentPageRef | undefined;
      if (typeof cursor === "object" && cursor !== null) {
        resolved = cursor;
        if ((!resolved.slug || !resolved.seo?.parentPage) && resolved.id !== undefined && resolved.id !== null) {
          resolved = pageById.get(String(resolved.id)) ?? resolved;
        }
      } else {
        resolved = pageById.get(String(cursor));
      }

      if (!resolved?.slug) break;
      const resolvedId = resolved.id !== undefined && resolved.id !== null ? String(resolved.id) : "";
      if (resolvedId) {
        if (visitedIds.has(resolvedId)) break;
        visitedIds.add(resolvedId);
      }

      const parentPath = formatPageRoutePath(resolved.slug);
      if (!seenPaths.has(parentPath)) {
        seenPaths.add(parentPath);
        chain.push({
          name: cleanBreadcrumbLabel(resolved.seo?.metaTitle, resolved.title || parentPath),
          path: parentPath,
        });
      }

      cursor = resolved.seo?.parentPage;
    }

    chain.reverse();
    ancestors.push(...chain);
  }

  // 2. Auto-detect any real ancestor routes from multi-segment slugs (e.g. a/b/c -> /a/, /a/b/).
  if (hasMultiSegments) {
    for (let i = 0; i < slugSegments.length - 1; i += 1) {
      const prefixPath = `/${slugSegments.slice(0, i + 1).join("/")}/`;
      if (seenPaths.has(prefixPath)) continue;
      const knownLabel = labelByPath.get(prefixPath);
      if (knownLabel) {
        seenPaths.add(prefixPath);
        ancestors.push({ name: knownLabel, path: prefixPath });
      }
    }
  }

  return ancestors;
}

function normalizePagePath(
  rawPath: string | undefined,
  pageSlug: string,
): string {
  const fallback = formatPageRoutePath(pageSlug);
  if (!rawPath) return fallback;
  let cleaned = rawPath.trim();
  if (!cleaned) return fallback;
  if (cleaned.startsWith("http://") || cleaned.startsWith("https://")) {
    try {
      cleaned = new URL(cleaned).pathname || "/";
    } catch {
      cleaned = cleaned.replace(/^https?:\/\/[^/]+/i, "") || "/";
    }
  }
  const normalized = cleaned.replace(/^\/+|\/+$/g, "");
  return normalized ? `/${normalized}/` : "/";
}

/**
 * Shared metadata builder for Payload CMS modular pages with local registry fallback.
 */
export async function generateCmsPageMetadata(pageSlug: string): Promise<Metadata> {
  const draft = await draftMode();
  const pageLookup = await getPayloadPageBySlug(pageSlug, { preview: draft.isEnabled });
  if (pageLookup.status === "unpublished") {
    notFound();
  }
  const rawPage = pageLookup.doc;
  const serviceEntry = getServicePageEntry(pageSlug);

  if (rawPage) {
    const page = rawPage as unknown as PageData;
    const title = page.seo?.metaTitle || `${page.title || "Page"} | Dynamic Dreamz`;
    const socialTitle = page.seo?.socialTitle || title;
    const description =
      page.seo?.metaDescription ||
      `${page.title || "Page"} - Professional web and ecommerce solutions by Dynamic Dreamz.`;
    const canonicalPath = normalizePagePath(page.seo?.canonicalUrl, pageSlug);
    const canonical = absoluteUrl(canonicalPath);
    const metaImageUrl = resolveCmsMetaImageUrl(page, serviceEntry);

    return {
      title: { absolute: title },
      description,
      alternates: {
        canonical,
      },
      robots: resolveSearchRobots(
        page.seo?.preventIndexing ? { index: false, follow: false } : undefined,
      ),
      openGraph: {
        title: socialTitle,
        description,
        url: canonical,
        siteName: siteConfig.name,
        type: "website",
        images: [
          {
            url: metaImageUrl,
            alt: socialTitle,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: socialTitle,
        description,
        images: [metaImageUrl],
      },
    };
  }

  if (serviceEntry) {
    return serviceEntry.metadata;
  }

  notFound();
}

/**
 * Shared server-rendered page body for Payload CMS modular pages with local registry fallback.
 */
export async function CmsPageRouteView({ pageSlug }: { pageSlug: string }) {
  const draft = await draftMode();
  const pageLookup = await getPayloadPageBySlug(pageSlug, { preview: draft.isEnabled });
  if (pageLookup.status === "unpublished") {
    notFound();
  }
  const rawPage = pageLookup.doc;
  const serviceEntry = getServicePageEntry(pageSlug);

  if (!rawPage && !serviceEntry) {
    notFound();
  }

  const page = rawPage as unknown as PageData | null;
  const pageSections = (page?.sections as readonly CmsSectionBlock[] | undefined) || [];

  // If the page is populated in Payload CMS with modular sections, render from CMS:
  if (pageSections.length > 0) {
    const hasTestimonials = pageSections.some(
      (s) => s.blockType === "testimonials-carousel",
    );
    const testimonials = hasTestimonials
      ? await getPayloadAdaptedTestimonials()
      : undefined;

    const title = page?.seo?.metaTitle || `${page?.title || "Page"} | Dynamic Dreamz`;
    const description =
      page?.seo?.metaDescription ||
      `${page?.title || "Page"} - Professional web and ecommerce solutions by Dynamic Dreamz.`;
    const canonicalPath = normalizePagePath(page?.seo?.canonicalUrl, pageSlug);
    const metaImageUrl = resolveCmsMetaImageUrl(page, serviceEntry);
    const baseSchema = serviceEntry ? serviceEntry.getSchema() : undefined;
    const breadcrumbAncestors = await resolveModularBreadcrumbAncestors(
      page,
      pageSlug,
      canonicalPath,
      Boolean(baseSchema),
    );
    const pageSchemaType = page?.seo?.pageSchemaType ?? "auto";

    return (
      <main id="main-content" data-page={pageSlug}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(
              createModularPageSchema({
                title,
                description,
                path: canonicalPath,
                metaImageUrl,
                sections: pageSections,
                baseSchema,
                pageSchemaType,
                breadcrumbAncestors,
              }),
            ),
          }}
        />
        {draft.isEnabled ? <RefreshRouteOnSave /> : null}
        <RenderBlocks sections={pageSections} testimonials={testimonials} />
      </main>
    );
  }

  // Otherwise, fall back to the complete verified local migrated page:
  if (serviceEntry) {
    const schema = serviceEntry.getSchema();
    return (
      <main id="main-content" data-page={pageSlug}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(schema),
          }}
        />
        {draft.isEnabled ? <RefreshRouteOnSave /> : null}
        {serviceEntry.render()}
      </main>
    );
  }

  notFound();
}
