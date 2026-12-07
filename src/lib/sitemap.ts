import { blogPostIndex } from "@/content/blog-post-details";
import { caseStudyDetails } from "@/content/case-study-details";
import { type PageSeoConfig, pageSeoEntries } from "@/data/seo";
import { formatCaseStudyRoutePath, normalizeCaseStudySlug } from "@/lib/case-study-slug";
import { normalizeIsoDateOnly } from "@/lib/date";
import { formatPageRoutePath } from "@/lib/page-slug";
import {
  getPayloadBlogsPage,
  getPayloadCaseStudies,
  getPayloadCaseStudiesPage,
  getPayloadPosts,
  getPayloadPublishedPages,
  getPayloadUnpublishedCaseStudySlugs,
  getPayloadUnpublishedPagePaths,
  getPayloadUnpublishedPostSlugs,
  resolveMediaUrl,
} from "@/lib/payload";
import { isSearchIndexingEnabled } from "@/lib/search-indexing";
import { absoluteMediaUrl, absoluteUrl } from "@/lib/seo";

function escapeXml(unsafe: string): string {
  return unsafe.replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case "&":
        return "&amp;";
      case "'":
        return "&apos;";
      case '"':
        return "&quot;";
      default:
        return c;
    }
  });
}

function formatDate(date: string | number | Date): string {
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime()) ? new Date().toISOString() : parsed.toISOString();
}

export function xmlResponse(xml: string): Response {
  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=UTF-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
      "X-Robots-Tag": "noindex, follow",
    },
  });
}

interface SitemapPageEntry {
  path: string;
  lastmod: string;
  image?: string | null;
}

function mergeSitemapPageOverride(
  entriesByPath: Map<string, SitemapPageEntry>,
  path: string,
  updatedAt?: string | null,
  metaImage?: Parameters<typeof resolveMediaUrl>[0],
): void {
  const existing = entriesByPath.get(path);
  if (!existing) return;
  const cmsImage = resolveMediaUrl(metaImage, "") || null;
  const docUpdatedAt =
    typeof updatedAt === "string" && updatedAt ? updatedAt : existing.lastmod;
  const existingTs = existing.lastmod ? new Date(existing.lastmod).getTime() : Number.NaN;
  const docTs = new Date(docUpdatedAt).getTime();
  const lastmod =
    !Number.isNaN(existingTs) && (Number.isNaN(docTs) || existingTs > docTs)
      ? existing.lastmod
      : docUpdatedAt;

  entriesByPath.set(path, {
    path,
    lastmod,
    image: cmsImage || existing.image || null,
  });
}

async function getMergedSitemapPageEntries(): Promise<SitemapPageEntry[]> {
  const entriesByPath = new Map<string, SitemapPageEntry>();

  for (const page of pageSeoEntries as PageSeoConfig[]) {
    const isNoIndex =
      typeof page.robots === "object" &&
      page.robots !== null &&
      "index" in page.robots &&
      page.robots.index === false;
    if (isNoIndex) continue;

    entriesByPath.set(page.path, {
      path: page.path,
      lastmod: page.modifiedTime,
      image: page.image?.path ?? null,
    });
  }

  const [payloadPages, unpublishedPagePaths, caseStudiesPageDoc, blogsPageDoc] = await Promise.all([
    getPayloadPublishedPages(),
    getPayloadUnpublishedPagePaths(),
    getPayloadCaseStudiesPage(),
    getPayloadBlogsPage(),
  ]);
  for (const unpublishedPath of unpublishedPagePaths) {
    entriesByPath.delete(unpublishedPath);
  }
  for (const doc of payloadPages) {
    if (!doc || typeof doc.slug !== "string" || !doc.slug.trim()) continue;
    const path = formatPageRoutePath(doc.slug);

    if (doc.seo?.preventIndexing) {
      entriesByPath.delete(path);
      continue;
    }

    const existing = entriesByPath.get(path);
    const cmsImage = resolveMediaUrl(doc.seo?.metaImage, "") || null;
    const docUpdatedAt =
      typeof doc.updatedAt === "string" && doc.updatedAt
        ? doc.updatedAt
        : existing?.lastmod || new Date().toISOString();

    const existingTs = existing?.lastmod ? new Date(existing.lastmod).getTime() : Number.NaN;
    const docTs = new Date(docUpdatedAt).getTime();
    const lastmod =
      !Number.isNaN(existingTs) && (Number.isNaN(docTs) || existingTs > docTs)
        ? (existing?.lastmod ?? docUpdatedAt)
        : docUpdatedAt;

    entriesByPath.set(path, {
      path,
      lastmod,
      image: cmsImage || existing?.image || null,
    });
  }

  if (caseStudiesPageDoc) {
    mergeSitemapPageOverride(
      entriesByPath,
      "/case-studies/",
      caseStudiesPageDoc.updatedAt,
      caseStudiesPageDoc.seo?.metaImage,
    );
  }
  if (blogsPageDoc) {
    mergeSitemapPageOverride(
      entriesByPath,
      "/blogs/",
      blogsPageDoc.updatedAt,
      blogsPageDoc.seo?.metaImage,
    );
  }

  const eligiblePages = Array.from(entriesByPath.values());
  eligiblePages.sort((a, b) => {
    if (a.path === "/" || a.path === "") return -1;
    if (b.path === "/" || b.path === "") return 1;
    return a.path.localeCompare(b.path);
  });

  return eligiblePages;
}

export async function getPageSitemapXml(): Promise<string> {
  if (!isSearchIndexingEnabled()) {
    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"/>`;
  }

  const eligiblePages = await getMergedSitemapPageEntries();

  const urlsXml = eligiblePages
    .map((page) => {
      const loc = escapeXml(absoluteUrl(page.path));
      const lastmod = formatDate(page.lastmod);
      const hasSpecificImage =
        Boolean(page.image) &&
        page.image !== "/assets/og/dynamic-dreamz-company.png" &&
        page.image !== "/assets/og/homepage.png";
      const imageLoc = hasSpecificImage ? absoluteMediaUrl(page.image) : null;

      const imageXml = imageLoc
        ? `\n    <image:image>\n      <image:loc>${escapeXml(imageLoc)}</image:loc>\n    </image:image>`
        : "";

      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>${imageXml}\n  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlsXml}
</urlset>`;
}

type SitemapUrlEntry = {
  href: string;
  modified: string;
  image?: string | null;
};

function buildUrlSetXml(entries: readonly SitemapUrlEntry[]): string {
  const urlsXml = entries
    .map((item) => {
      const loc = escapeXml(absoluteUrl(item.href));
      const lastmod = formatDate(item.modified);
      const imageUrl = absoluteMediaUrl(item.image);
      const imageXml = imageUrl
        ? `\n    <image:image>\n      <image:loc>${escapeXml(imageUrl)}</image:loc>\n    </image:image>`
        : "";

      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>${imageXml}\n  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlsXml}
</urlset>`;
}

async function getMergedSitemapCaseStudyEntries(): Promise<SitemapUrlEntry[]> {
  const staticBySlug = new Map(caseStudyDetails.map((item) => [item.slug, item]));
  const [payloadStudies, unpublishedSlugs] = await Promise.all([
    getPayloadCaseStudies(1000),
    getPayloadUnpublishedCaseStudySlugs(),
  ]);
  const mergedEntries: SitemapUrlEntry[] = [];
  const seenSlugs = new Set<string>();
  const unpublishedSet = new Set(unpublishedSlugs);

  for (const doc of payloadStudies) {
    const slug = normalizeCaseStudySlug(doc.slug) || doc.slug;
    if (!slug) continue;
    seenSlugs.add(slug);
    const fallback = staticBySlug.get(slug);
    mergedEntries.push({
      href: formatCaseStudyRoutePath(slug),
      modified: doc.updatedAt || fallback?.seo.lastModified || new Date().toISOString(),
      image: resolveMediaUrl(doc.heroImage) || fallback?.hero?.image?.src || null,
    });
  }

  for (const item of caseStudyDetails) {
    if (seenSlugs.has(item.slug) || unpublishedSet.has(item.slug)) continue;
    mergedEntries.push({
      href: `/case-studies/${item.slug}/`,
      modified: item.seo.lastModified,
      image: item.hero?.image?.src || null,
    });
  }

  return mergedEntries;
}

export async function getCaseStudySitemapXml(): Promise<string> {
  if (!isSearchIndexingEnabled()) {
    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"/>`;
  }

  const entries = await getMergedSitemapCaseStudyEntries();
  return buildUrlSetXml(entries);
}

async function getMergedSitemapPostEntries(): Promise<SitemapUrlEntry[]> {
  const staticBySlug = new Map(blogPostIndex.map((item) => [item.slug, item]));
  const [payloadPosts, unpublishedSlugs] = await Promise.all([
    getPayloadPosts(1000),
    getPayloadUnpublishedPostSlugs(),
  ]);
  const mergedEntries: SitemapUrlEntry[] = [];
  const seenSlugs = new Set<string>();
  const noIndexSlugs = new Set<string>();
  const unpublishedSet = new Set(unpublishedSlugs);

  for (const doc of payloadPosts) {
    if (!doc.slug) continue;
    if (doc.seo?.preventIndexing) {
      noIndexSlugs.add(doc.slug);
      continue;
    }
    seenSlugs.add(doc.slug);
    const fallback = staticBySlug.get(doc.slug);
    const dateFallback = doc.date
      ? `${normalizeIsoDateOnly(doc.date)}T00:00:00+00:00`
      : new Date().toISOString();
    mergedEntries.push({
      href: `/blogs/${doc.slug}/`,
      modified: doc.updatedAt || fallback?.modified || dateFallback,
      image: resolveMediaUrl(doc.featuredImage) || fallback?.image || null,
    });
  }

  for (const item of blogPostIndex) {
    if (seenSlugs.has(item.slug) || noIndexSlugs.has(item.slug) || unpublishedSet.has(item.slug)) continue;
    mergedEntries.push({
      href: item.href,
      modified: item.modified,
      image: item.image,
    });
  }

  return mergedEntries;
}

export async function getPostSitemapXml(): Promise<string> {
  if (!isSearchIndexingEnabled()) {
    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"/>`;
  }

  const entries = await getMergedSitemapPostEntries();
  return buildUrlSetXml(entries);
}

export async function getSitemapIndexXml(): Promise<string> {
  if (!isSearchIndexingEnabled()) {
    return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"/>`;
  }

  const [mergedPages, caseStudyEntries, postEntries] = await Promise.all([
    getMergedSitemapPageEntries(),
    getMergedSitemapCaseStudyEntries(),
    getMergedSitemapPostEntries(),
  ]);

  const pageDates = mergedPages
    .map((p) => new Date(p.lastmod).getTime())
    .filter((t) => !Number.isNaN(t));
  const maxPageDate =
    pageDates.length > 0
      ? new Date(Math.max(...pageDates)).toISOString()
      : new Date().toISOString();

  const caseStudyDates = caseStudyEntries
    .map((c) => new Date(c.modified).getTime())
    .filter((t) => !Number.isNaN(t));
  const maxCaseStudyDate =
    caseStudyDates.length > 0
      ? new Date(Math.max(...caseStudyDates)).toISOString()
      : new Date().toISOString();

  const postDates = postEntries
    .map((b) => new Date(b.modified).getTime())
    .filter((t) => !Number.isNaN(t));
  const maxPostDate =
    postDates.length > 0
      ? new Date(Math.max(...postDates)).toISOString()
      : new Date().toISOString();

  const sitemaps = [
    { loc: absoluteUrl("/page-sitemap.xml"), lastmod: maxPageDate },
    { loc: absoluteUrl("/case-study-sitemap.xml"), lastmod: maxCaseStudyDate },
    { loc: absoluteUrl("/post-sitemap.xml"), lastmod: maxPostDate },
  ];

  const sitemapsXml = sitemaps
    .map(
      (s) =>
        `  <sitemap>\n    <loc>${escapeXml(s.loc)}</loc>\n    <lastmod>${s.lastmod}</lastmod>\n  </sitemap>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapsXml}
</sitemapindex>`;
}
