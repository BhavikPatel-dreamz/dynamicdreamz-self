import type { CollectionConfig } from "payload";
import { PAGE_BLOCKS } from "@/payload/blocks";
import { getPageCacheTag } from "@/lib/cache-tags";
import { queueIndexNowSubmission } from "@/lib/indexnow";
import {
  formatPageRoutePath,
  normalizePageSlug,
  validatePageSlug,
} from "@/lib/page-slug";
import { previewDraftPath } from "@/lib/preview-url";
import { safeRevalidatePath, safeRevalidateTag } from "@/lib/revalidate";

function revalidatePageSitemaps(): void {
  safeRevalidatePath("/page-sitemap.xml");
  safeRevalidatePath("/sitemap_index.xml");
  safeRevalidatePath("/sitemap.xml");
  safeRevalidatePath("/llms.txt");
  safeRevalidatePath("/llms-full.txt");
  safeRevalidateTag("pages-index");
}

export const Pages: CollectionConfig = {
  slug: "pages",
  defaultPopulate: {
    title: true,
    slug: true,
    seo: {
      metaTitle: true,
      parentPage: true,
    },
  },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "slug", "_status", "updatedAt"],
    livePreview: {
      url: ({ data }) => {
        const slug = normalizePageSlug(data?.slug) || "home";
        const path = formatPageRoutePath(slug);
        return previewDraftPath(path, slug);
      },
    },
    preview: (doc) => {
      const slug = normalizePageSlug(doc?.slug) || "home";
      const path = formatPageRoutePath(slug);
      return previewDraftPath(path, slug);
    },
  },
  access: {
    read: ({ req }) => {
      if (req.user) return true;
      return {
        _status: {
          equals: "published",
        },
      };
    },
  },
  versions: {
    drafts: true,
    maxPerDoc: 15,
  },
  hooks: {
    afterChange: [
      ({ doc, previousDoc, req }) => {
        const isOrWasPublished =
          doc?._status === "published" ||
          previousDoc?._status === "published";
        if (!isOrWasPublished) return;

        if (doc?.slug) {
          safeRevalidatePath(formatPageRoutePath(doc.slug));
          safeRevalidateTag(getPageCacheTag(doc.slug));
        }
        if (
          previousDoc?.slug &&
          normalizePageSlug(previousDoc.slug) !== normalizePageSlug(doc?.slug)
        ) {
          safeRevalidatePath(formatPageRoutePath(previousDoc.slug));
          safeRevalidateTag(getPageCacheTag(previousDoc.slug));
        }
        revalidatePageSitemaps();

        if (
          doc?._status === "published" &&
          !doc?.seo?.preventIndexing &&
          doc?.slug &&
          !String(doc.slug).startsWith("thank-you-") &&
          req?.context?.skipIndexNow !== true
        ) {
          queueIndexNowSubmission([formatPageRoutePath(doc.slug)]);
        }
      },
    ],
    afterDelete: [
      ({ doc }) => {
        if (doc?._status === "published") {
          if (doc?.slug) {
            safeRevalidatePath(formatPageRoutePath(doc.slug));
            safeRevalidateTag(getPageCacheTag(doc.slug));
          }
          revalidatePageSitemaps();
        }
      },
    ],
  },
  fields: [
    { name: "title", type: "text", required: true },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      admin: {
        description:
          'URL path without leading or trailing slashes (e.g. "my-service" or "industries/retail"). Leading/trailing slashes, spaces, and uppercase letters are normalized automatically; use "home" for "/".',
      },
      hooks: {
        beforeValidate: [
          ({ value }) => {
            if (typeof value !== "string") return value;
            if (value.trim() === "/") return "/";
            return normalizePageSlug(value);
          },
        ],
      },
      validate: validatePageSlug,
    },
    {
      name: "sections",
      type: "blocks",
      label: "Page Layout Sections (Drag & Drop)",
      admin: {
        description:
          "Core reusable blocks (Hero, Brand Partners, Services Grid, Proof Stats, Timeline, Pricing, Text Box, Testimonials, FAQ, Forms, CTA Banner) are listed first. Specialty blocks below match specific migrated layouts.",
      },
      blocks: PAGE_BLOCKS,
    },
    {
      name: "seo",
      type: "group",
      fields: [
        { name: "metaTitle", type: "text" },
        {
          name: "socialTitle",
          type: "text",
          label: "Social Share Title (OG / Twitter, Optional)",
          admin: {
            description: "Overrides metaTitle for Open Graph and Twitter share cards when different from the SERP title.",
          },
        },
        { name: "metaDescription", type: "textarea" },
        {
          name: "canonicalUrl",
          type: "text",
          label: "Canonical Path / Slug (e.g. /beauty-cosmetics)",
          admin: {
            description: "Stores only the relative page path (e.g. /beauty-cosmetics/). Domains like https://www.dynamicdreamz.com or localhost are automatically stripped.",
            placeholder: "/page-slug/",
          },
          hooks: {
            beforeChange: [
              ({ value, data }) => {
                if (!value) {
                  return formatPageRoutePath(data?.slug);
                }
                let cleaned = String(value).trim();
                if (cleaned.startsWith("http://") || cleaned.startsWith("https://")) {
                  try {
                    const u = new URL(cleaned);
                    cleaned = u.pathname || "/";
                  } catch {
                    cleaned = cleaned.replace(/^https?:\/\/[^/]+/i, "") || "/";
                  }
                }
                const normalized = cleaned.replace(/^\/+|\/+$/g, "");
                return normalized ? `/${normalized}/` : "/";
              },
            ],
          },
        },
        { name: "metaImage", type: "upload", relationTo: "media" },
        {
          name: "pageSchemaType",
          type: "select",
          label: "Schema Type (JSON-LD)",
          defaultValue: "auto",
          options: [
            { label: "Auto (Service if service blocks present, else WebPage)", value: "auto" },
            { label: "General WebPage (No Service Schema)", value: "webpage" },
            { label: "Service Page", value: "service" },
            { label: "About Page", value: "about" },
            { label: "Contact Page", value: "contact" },
            { label: "Collection / Hub Page", value: "collection" },
          ],
          admin: {
            description:
              "Controls the primary JSON-LD WebPage @type and whether a Service entity is emitted for modular CMS pages.",
          },
        },
        {
          name: "parentPage",
          type: "relationship",
          relationTo: "pages",
          label: "Parent Page (Breadcrumb Hierarchy)",
          filterOptions: ({ id }) => (id ? { id: { not_equals: id } } : true),
          admin: {
            description:
              "Optional parent page for multi-level BreadcrumbList schema. Leave blank to auto-detect ancestor routes from multi-segment slugs.",
          },
        },
        {
          name: "preventIndexing",
          type: "checkbox",
          defaultValue: false,
          label: "Prevent Search Indexing (noindex, nofollow)",
        },
      ],
    },
  ],
};
