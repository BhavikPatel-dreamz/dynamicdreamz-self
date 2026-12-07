import { createHash } from "node:crypto";

import { normalizeCaseStudySlug } from "@/lib/case-study-slug";
import { normalizePageSlug } from "@/lib/page-slug";

function buildScopedTag(prefix: string, normalizedSlug: string): string {
  const tag = `${prefix}:${normalizedSlug}`;
  if (tag.length <= 240) {
    return tag;
  }
  const hash = createHash("sha1").update(tag).digest("hex").slice(0, 16);
  return `${prefix}:${normalizedSlug.slice(0, 200)}:${hash}`;
}

/**
 * Returns a Next.js cache tag scoped to a single CMS page slug (<= 256 chars).
 */
export function getPageCacheTag(slug: unknown): string {
  const normalized = normalizePageSlug(slug) || "home";
  return buildScopedTag("page", normalized);
}

/**
 * Returns a Next.js cache tag scoped to a single CMS blog post slug (<= 256 chars).
 */
export function getPostCacheTag(slug: unknown): string {
  const normalized =
    typeof slug === "string"
      ? slug.trim().replace(/^\/+|\/+$/g, "").toLowerCase()
      : "";
  return buildScopedTag("post", normalized || "unknown");
}

/**
 * Returns a Next.js cache tag scoped to a single CMS case study slug (<= 256 chars).
 */
export function getCaseStudyCacheTag(slug: unknown): string {
  const normalized =
    normalizeCaseStudySlug(slug) ||
    (typeof slug === "string"
      ? slug.trim().replace(/^\/+|\/+$/g, "").toLowerCase()
      : "");
  return buildScopedTag("case-study", normalized || "unknown");
}
