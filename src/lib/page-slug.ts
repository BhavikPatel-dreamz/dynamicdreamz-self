import type { TextFieldSingleValidation } from "payload";

const SLUG_SEGMENT_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const RESERVED_EXACT_SLUGS = new Set([
  "sitemap.xml",
  "sitemap_index.xml",
  "page-sitemap.xml",
  "post-sitemap.xml",
  "case-study-sitemap.xml",
  "robots.txt",
  "llms.txt",
  "llms-full.txt",
  "icon.png",
  "favicon.ico",
  "e3d4891b29a141b7bfd1c4f52e46b9a8.txt",
]);

const RESERVED_ROUTE_PREFIXES = [
  "admin",
  "api",
  "blogs",
  "case-studies",
  "_next",
  "assets",
  "uploads",
  "files",
  ".well-known",
] as const;

function stripUrlOriginAndSuffix(raw: string): string {
  let cleaned = raw.trim();
  if (/^https?:\/\//i.test(cleaned)) {
    try {
      cleaned = decodeURIComponent(new URL(cleaned).pathname);
    } catch {
      cleaned = cleaned.replace(/^https?:\/\/[^/]+/i, "");
    }
  }
  return cleaned.split(/[?#]/)[0] ?? "";
}

/**
 * Normalizes a CMS page slug into clean slashless lowercase kebab-case segments
 * (e.g. "/Industries/Retail Store/" -> "industries/retail-store").
 */
export function normalizePageSlug(rawValue: unknown): string {
  if (typeof rawValue !== "string") return "";

  const pathOnly = stripUrlOriginAndSuffix(rawValue)
    .replace(/\/+/g, "/")
    .replace(/^\/+|\/+$/g, "");

  if (!pathOnly) return "";

  return pathOnly
    .split("/")
    .map((segment) =>
      segment
        .trim()
        .toLowerCase()
        .replace(/[\s_]+/g, "-")
        .replace(/-+/g, "-")
        .replace(/^-+|-+$/g, ""),
    )
    .filter(Boolean)
    .join("/");
}

/**
 * Formats a CMS page slug into its canonical trailing-slash frontend route path.
 */
export function formatPageRoutePath(rawSlug: unknown): string {
  const normalized = normalizePageSlug(rawSlug);
  if (!normalized || normalized === "home") {
    return "/";
  }
  return `/${normalized}/`;
}

/**
 * Returns deduplicated slug query candidates so lookup handles both canonical
 * slashless slugs and any legacy slash-wrapped slugs already stored in Postgres.
 */
export function getPageSlugLookupCandidates(rawSlug: string): string[] {
  let decoded = rawSlug;
  try {
    decoded = decodeURIComponent(rawSlug);
  } catch {
    decoded = rawSlug;
  }

  const trimmed = decoded.replace(/^\/+|\/+$/g, "") || "home";
  const slashPrefix = "/" + trimmed;

  return Array.from(
    new Set([trimmed, `/${trimmed}/`, slashPrefix, `${trimmed}/`]),
  );
}

/**
 * Validates CMS page slugs against format rules and reserved App Router/system routes.
 */
export const validatePageSlug: TextFieldSingleValidation = (value) => {
  if (typeof value !== "string" || !value.trim()) {
    return "Slug is required.";
  }

  if (value.trim() === "/") {
    return 'Use "home" for the homepage (/).';
  }

  const normalized = normalizePageSlug(value);
  if (!normalized) {
    return "Slug is required.";
  }

  if (normalized === "index") {
    return 'The "index" slug is reserved. Use "home" for the homepage (/).';
  }

  if (RESERVED_EXACT_SLUGS.has(normalized)) {
    return `The "${normalized}" slug is reserved by a system file route.`;
  }

  const reservedPrefix = RESERVED_ROUTE_PREFIXES.find(
    (prefix) =>
      normalized === prefix || normalized.startsWith(`${prefix}/`),
  );
  if (reservedPrefix) {
    return `The "${normalized}" slug conflicts with the reserved "/${reservedPrefix}/" application route.`;
  }

  const segments = normalized.split("/");
  if (segments.some((segment) => !SLUG_SEGMENT_PATTERN.test(segment))) {
    return "Slug segments may only contain lowercase letters, numbers, and hyphens (e.g. my-page or industries/new-niche).";
  }

  return true;
};
