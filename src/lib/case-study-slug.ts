import type { TextFieldSingleValidation } from "payload";

import { getPageSlugLookupCandidates, normalizePageSlug } from "@/lib/page-slug";

const CASE_STUDY_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * Normalizes a CMS case study slug into a single lowercase kebab-case segment
 * (e.g. "https://www.dynamicdreamz.com/case-studies/My Study/" -> "my-study").
 */
export function normalizeCaseStudySlug(rawValue: unknown): string {
  const normalizedPath = normalizePageSlug(rawValue);
  if (!normalizedPath) return "";

  return normalizedPath.startsWith("case-studies/")
    ? normalizedPath.slice("case-studies/".length)
    : normalizedPath;
}

/**
 * Formats a CMS case study slug into its canonical trailing-slash frontend path.
 */
export function formatCaseStudyRoutePath(rawSlug: unknown): string {
  const normalized = normalizeCaseStudySlug(rawSlug);
  return normalized ? `/case-studies/${normalized}/` : "/case-studies/";
}

/**
 * Returns deduplicated slug lookup candidates for querying case studies in Payload.
 */
export function getCaseStudySlugLookupCandidates(rawSlug: string): string[] {
  const baseCandidates = getPageSlugLookupCandidates(rawSlug);
  const normalized = normalizeCaseStudySlug(rawSlug);
  return Array.from(
    new Set([...baseCandidates, ...(normalized ? [normalized] : [])]),
  );
}

/**
 * Validates CMS case study slugs as single lowercase kebab-case segments.
 */
export const validateCaseStudySlug: TextFieldSingleValidation = (value) => {
  if (typeof value !== "string" || !value.trim()) {
    return "Slug is required.";
  }

  const normalized = normalizeCaseStudySlug(value);
  if (!normalized) {
    return "Slug is required.";
  }

  if (normalized.includes("/")) {
    return 'Case study slug must be a single path segment without "/" (e.g. "my-brand-case-study").';
  }

  if (!CASE_STUDY_SLUG_PATTERN.test(normalized)) {
    return "Slug may only contain lowercase letters, numbers, and hyphens (e.g. my-brand-case-study).";
  }

  return true;
};
