import type { CollectionConfig } from "payload";
import { previewDraftPath } from "@/lib/preview-url";
import { safeRevalidatePath } from "@/lib/revalidate";

export const CaseStudies: CollectionConfig = {
  slug: "case-studies",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "slug", "clientName", "industry", "technology"],
    livePreview: {
      url: ({ data }) => {
        const rawSlug = typeof data?.slug === "string" ? data.slug.trim() : "";
        const slug = rawSlug.replace(/^\/+|\/+$/g, "");
        const path = slug ? `/case-studies/${slug}/` : "/case-studies/";
        return previewDraftPath(path, slug);
      },
    },
    preview: (doc) => {
      const rawSlug = typeof doc?.slug === "string" ? doc.slug.trim() : "";
      const slug = rawSlug.replace(/^\/+|\/+$/g, "");
      const path = slug ? `/case-studies/${slug}/` : "/case-studies/";
      return previewDraftPath(path, slug);
    },
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [
      ({ doc, previousDoc }) => {
        if (doc?.slug) {
          safeRevalidatePath(`/case-studies/${doc.slug}/`);
        }
        if (previousDoc?.slug && previousDoc.slug !== doc?.slug) {
          safeRevalidatePath(`/case-studies/${previousDoc.slug}/`);
        }
        safeRevalidatePath("/case-studies/");
        safeRevalidatePath("/our-work/");
        safeRevalidatePath("/");
      },
    ],
    afterDelete: [
      ({ doc }) => {
        if (doc?.slug) {
          safeRevalidatePath(`/case-studies/${doc.slug}/`);
        }
        safeRevalidatePath("/case-studies/");
        safeRevalidatePath("/our-work/");
        safeRevalidatePath("/");
      },
    ],
  },
  fields: [
    { name: "title", type: "text", required: true },
    { name: "slug", type: "text", required: true, unique: true },
    { name: "clientName", type: "text", required: true },
    { name: "projectTitle", type: "text" },
    { name: "industry", type: "text" },
    { name: "technology", type: "text", defaultValue: "Shopify Plus" },
    { name: "location", type: "text", defaultValue: "Surat, Gujarat, India" },
    { name: "websiteUrl", type: "text" },
    { name: "appStoreUrl", type: "text" },
    { name: "playStoreUrl", type: "text" },
    { name: "summary", type: "textarea" },
    { name: "heroImage", type: "upload", relationTo: "media" },
    {
      name: "heroEyebrows",
      type: "array",
      dbName: "cs_hero_eb",
      fields: [{ name: "text", type: "text", required: true }],
    },
    {
      name: "archive",
      type: "group",
      fields: [
        { name: "title", type: "text" },
        { name: "technology", type: "text" },
        { name: "industry", type: "text" },
        { name: "excerpt", type: "textarea" },
        {
          name: "tags",
          type: "array",
          dbName: "cs_arch_tags",
          fields: [{ name: "tag", type: "text" }],
        },
      ],
    },
    {
      name: "keyMetrics",
      type: "group",
      fields: [
        { name: "heading", type: "text" },
        {
          name: "items",
          type: "array",
          dbName: "cs_km_items",
          fields: [
            { name: "stat", type: "text", required: true },
            { name: "label", type: "text", required: true },
          ],
        },
      ],
    },
    {
      name: "showcaseTop",
      type: "group",
      fields: [
        { name: "eyebrow", type: "text" },
        { name: "heading", type: "text" },
        { name: "description", type: "textarea" },
        { name: "desktopImage", type: "upload", relationTo: "media" },
        { name: "mobileImage", type: "upload", relationTo: "media" },
      ],
    },
    {
      name: "challenge",
      type: "group",
      fields: [
        { name: "eyebrow", type: "text" },
        { name: "heading", type: "text" },
        { name: "description", type: "textarea" },
        {
          name: "items",
          type: "array",
          dbName: "cs_ch_items",
          fields: [
            { name: "number", type: "text" },
            { name: "title", type: "text" },
            { name: "description", type: "textarea" },
          ],
        },
      ],
    },
    {
      name: "solutions",
      type: "group",
      fields: [
        { name: "eyebrow", type: "text" },
        { name: "heading", type: "text" },
        { name: "lead", type: "textarea" },
        {
          name: "items",
          type: "array",
          dbName: "cs_sol_items",
          fields: [
            { name: "number", type: "text" },
            { name: "text", type: "textarea" },
          ],
        },
      ],
    },
    {
      name: "platformArchitecture",
      type: "group",
      fields: [
        { name: "eyebrow", type: "text" },
        { name: "heading", type: "text" },
        { name: "description", type: "textarea" },
        { name: "coreRuleLabel", type: "text" },
        { name: "coreRuleText", type: "textarea" },
        {
          name: "flowRows",
          type: "array",
          dbName: "cs_pa_rows",
          fields: [
            { name: "showArrowAfter", type: "checkbox", defaultValue: false },
            {
              name: "nodes",
              type: "array",
              dbName: "cs_pa_nodes",
              fields: [
                {
                  name: "variant",
                  type: "select",
                  defaultValue: "default",
                  options: [
                    { label: "Default", value: "default" },
                    { label: "Primary (Dark)", value: "primary" },
                    { label: "Accent (Sage)", value: "accent" },
                  ],
                },
                { name: "category", type: "text", required: true },
                { name: "title", type: "text", required: true },
              ],
            },
          ],
        },
      ],
    },
    {
      name: "keyFeatures",
      type: "group",
      fields: [
        { name: "eyebrow", type: "text" },
        { name: "heading", type: "text" },
        { name: "description", type: "textarea" },
        { name: "isTwoColumn", type: "checkbox", defaultValue: false },
        {
          name: "items",
          type: "array",
          dbName: "cs_kf_items",
          fields: [
            { name: "number", type: "text" },
            { name: "title", type: "text" },
            { name: "description", type: "textarea" },
            { name: "label", type: "textarea" },
            {
              name: "tableHeaders",
              type: "array",
              dbName: "cs_kft_hdrs",
              fields: [{ name: "text", type: "text", required: true }],
            },
            {
              name: "tableRows",
              type: "array",
              dbName: "cs_kft_rows",
              fields: [
                {
                  name: "cells",
                  type: "array",
                  dbName: "cs_kft_cells",
                  fields: [{ name: "text", type: "text", required: true }],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: "performanceSecurity",
      type: "group",
      fields: [
        { name: "eyebrow", type: "text" },
        { name: "heading", type: "text" },
        { name: "description", type: "textarea" },
        { name: "leftTitle", type: "text" },
        { name: "leftSubtitle", type: "text" },
        { name: "leftDescription", type: "textarea" },
        {
          name: "leftRows",
          type: "array",
          dbName: "cs_ps_lrows",
          fields: [
            { name: "title", type: "text", required: true },
            { name: "detail", type: "text", required: true },
            { name: "metric", type: "text", required: true },
          ],
        },
        { name: "leftNote", type: "textarea" },
        { name: "rightTitle", type: "text" },
        { name: "rightDescription", type: "textarea" },
        {
          name: "rightItems",
          type: "array",
          dbName: "cs_ps_ritems",
          fields: [
            { name: "title", type: "text", required: true },
            { name: "description", type: "textarea", required: true },
          ],
        },
        { name: "rightNote", type: "textarea" },
      ],
    },
    {
      name: "showcaseBottom",
      type: "group",
      fields: [
        { name: "eyebrow", type: "text" },
        { name: "heading", type: "text" },
        { name: "description", type: "textarea" },
        { name: "desktopImage", type: "upload", relationTo: "media" },
        { name: "mobileImage", type: "upload", relationTo: "media" },
      ],
    },
    {
      name: "measuredResults",
      type: "group",
      fields: [
        { name: "eyebrow", type: "text" },
        { name: "heading", type: "text" },
        { name: "description", type: "textarea" },
        {
          name: "items",
          type: "array",
          dbName: "cs_mr_items",
          fields: [
            { name: "stat", type: "text", required: true },
            { name: "label", type: "text", required: true },
            { name: "note", type: "text" },
          ],
        },
      ],
    },
    {
      name: "teamProcess",
      type: "group",
      fields: [
        { name: "eyebrow", type: "text" },
        { name: "heading", type: "text" },
        {
          name: "teamChips",
          type: "array",
          dbName: "cs_tp_chips",
          fields: [
            { name: "count", type: "text", required: true },
            { name: "role", type: "text", required: true },
          ],
        },
        { name: "processHeading", type: "text" },
        { name: "processDescription", type: "textarea" },
        {
          name: "processSteps",
          type: "array",
          dbName: "cs_tp_steps",
          fields: [
            { name: "number", type: "text", required: true },
            { name: "text", type: "textarea", required: true },
          ],
        },
      ],
    },
    {
      name: "projectDelivery",
      type: "group",
      fields: [
        { name: "eyebrow", type: "text" },
        { name: "heading", type: "text" },
        {
          name: "items",
          type: "array",
          dbName: "cs_pd_items",
          fields: [
            { name: "category", type: "text" },
            { name: "name", type: "text" },
          ],
        },
      ],
    },
    {
      name: "projectTakeaway",
      type: "group",
      fields: [
        { name: "eyebrow", type: "text" },
        { name: "heading", type: "text" },
        {
          name: "paragraphs",
          type: "array",
          dbName: "cs_pt_paras",
          fields: [
            { name: "text", type: "textarea", required: true },
            { name: "highlight", type: "checkbox", defaultValue: false },
          ],
        },
      ],
    },
    {
      name: "customSections",
      type: "array",
      dbName: "cs_custom_secs",
      fields: [
        { name: "eyebrow", type: "text" },
        { name: "heading", type: "text", required: true },
        { name: "lead", type: "textarea" },
        { name: "description", type: "textarea" },
        {
          name: "items",
          type: "array",
          dbName: "cs_csi_items",
          fields: [
            { name: "number", type: "text" },
            { name: "title", type: "text" },
            { name: "description", type: "textarea" },
            { name: "note", type: "text" },
          ],
        },
        {
          name: "takeaways",
          type: "array",
          dbName: "cs_cst_items",
          fields: [{ name: "text", type: "textarea" }],
        },
      ],
    },
    {
      name: "relatedCaseStudies",
      type: "relationship",
      relationTo: "case-studies",
      hasMany: true,
    },
    {
      name: "testimonial",
      type: "relationship",
      relationTo: "testimonials",
    },
    {
      name: "seo",
      type: "group",
      fields: [
        { name: "metaTitle", type: "text" },
        { name: "metaDescription", type: "textarea" },
        {
          name: "canonicalUrl",
          type: "text",
          label: "Canonical Path / Slug (e.g. /case-studies/my-study)",
          admin: {
            description: "Stores only the relative path (e.g. /case-studies/my-study). Domains are automatically stripped.",
            placeholder: "/case-studies/study-slug/",
          },
          hooks: {
            beforeChange: [
              ({ value, data }) => {
                if (!value) {
                  const slug = typeof data?.slug === "string" ? data.slug.trim().replace(/^\/+|\/+$/g, "") : "";
                  return slug ? `/case-studies/${slug}/` : "/case-studies/";
                }
                let cleaned = String(value).trim();
                if (cleaned.startsWith("http://") || cleaned.startsWith("https://")) {
                  try {
                    const u = new URL(cleaned);
                    cleaned = u.pathname || "/case-studies/";
                  } catch {
                    cleaned = cleaned.replace(/^https?:\/\/[^/]+/i, "") || "/case-studies/";
                  }
                }
                const normalized = cleaned.startsWith("/") ? cleaned : `/${cleaned}/`;
                return normalized === "/" ? "/" : normalized.endsWith("/") ? normalized : `${normalized}/`;
              },
            ],
          },
        },
        { name: "metaImage", type: "upload", relationTo: "media" },
      ],
    },
  ],
};
