import type { CollectionConfig, TextFieldSingleValidation } from "payload";
import { getPostCacheTag } from "@/lib/cache-tags";
import { queueIndexNowSubmission } from "@/lib/indexnow";
import { normalizePageSlug } from "@/lib/page-slug";
import { previewDraftPath } from "@/lib/preview-url";
import { safeRevalidatePath, safeRevalidateTag } from "@/lib/revalidate";
import { blogContentBlocks } from "@/payload/blocks/blog";

const POST_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function normalizePostSlugValue(rawSlug: unknown): string {
  const normalized = normalizePageSlug(rawSlug);
  if (!normalized) return "";
  return normalized.startsWith("blogs/")
    ? normalized.slice("blogs/".length)
    : normalized;
}

const validatePostSlug: TextFieldSingleValidation = (value) => {
  if (typeof value !== "string" || !value.trim()) {
    return "Slug is required.";
  }
  const normalized = normalizePostSlugValue(value);
  if (!normalized) {
    return "Slug is required.";
  }
  if (normalized.includes("/")) {
    return 'Post slug must be a single path segment without "/" (e.g. "shopify-cro-checklist").';
  }
  if (!POST_SLUG_PATTERN.test(normalized)) {
    return "Slug may only contain lowercase letters, numbers, and hyphens.";
  }
  return true;
};

function revalidatePostRoutes(slugs: Array<string | null | undefined>): void {
  for (const rawSlug of slugs) {
    const normalized = normalizePostSlugValue(rawSlug);
    if (normalized) {
      safeRevalidatePath(`/blogs/${normalized}/`);
      safeRevalidateTag(getPostCacheTag(normalized));
    }
  }
  safeRevalidatePath("/blogs/");
  safeRevalidatePath("/resources/");
  safeRevalidatePath("/");
  safeRevalidatePath("/post-sitemap.xml");
  safeRevalidatePath("/sitemap_index.xml");
  safeRevalidatePath("/sitemap.xml");
  safeRevalidatePath("/llms.txt");
  safeRevalidatePath("/llms-full.txt");
  safeRevalidateTag("posts");
}

export const Posts: CollectionConfig = {
  slug: "posts",
  defaultPopulate: {
    title: true,
    slug: true,
    date: true,
    displayDate: true,
    excerpt: true,
    featuredImage: true,
    categories: true,
    _status: true,
  },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "slug", "categories", "date"],
    livePreview: {
      url: ({ data }) => {
        const rawSlug = typeof data?.slug === "string" ? data.slug.trim() : "";
        const slug = rawSlug.replace(/^\/+|\/+$/g, "");
        const path = slug ? `/blogs/${slug}/` : "/blogs/";
        return previewDraftPath(path, slug);
      },
    },
    preview: (doc) => {
      const rawSlug = typeof doc?.slug === "string" ? doc.slug.trim() : "";
      const slug = rawSlug.replace(/^\/+|\/+$/g, "");
      const path = slug ? `/blogs/${slug}/` : "/blogs/";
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
    maxPerDoc: 20,
  },
  hooks: {
    afterChange: [
      ({ doc, previousDoc, req }) => {
        const isOrWasPublished =
          doc?._status === "published" ||
          previousDoc?._status === "published";
        if (!isOrWasPublished) return;

        const normalizedSlug = normalizePostSlugValue(doc?.slug);
        const previousSlug = normalizePostSlugValue(previousDoc?.slug);
        revalidatePostRoutes([
          normalizedSlug,
          previousSlug && previousSlug !== normalizedSlug ? previousSlug : null,
        ]);

        if (
          doc?._status === "published" &&
          normalizedSlug &&
          req?.context?.skipIndexNow !== true
        ) {
          queueIndexNowSubmission(["/blogs/", `/blogs/${normalizedSlug}/`]);
        }
      },
    ],
    afterDelete: [
      ({ doc }) => {
        if (doc?._status !== "published") return;
        revalidatePostRoutes([normalizePostSlugValue(doc?.slug)]);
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
          'Single lowercase kebab-case segment (e.g. "shopify-cro-checklist"). Uppercase, spaces, and slashes are normalized automatically.',
      },
      hooks: {
        beforeValidate: [
          ({ value }) =>
            typeof value === "string" ? normalizePostSlugValue(value) : value,
        ],
      },
      validate: validatePostSlug,
    },
    { name: "date", type: "date", required: true, index: true },
    { name: "displayDate", type: "text" },
    { name: "featuredImage", type: "upload", relationTo: "media" },
    { name: "excerpt", type: "textarea", required: true },
    {
      name: "author",
      type: "relationship",
      relationTo: "authors",
    },
    {
      name: "categories",
      type: "relationship",
      relationTo: "categories",
      hasMany: true,
      admin: {
        description:
          "Archive filter tabs on /blogs/ use Shopify, WordPress, eCommerce, Big-Commerce, and FAQs. Other categories default to Shopify on archive cards.",
      },
    },
    {
      name: "contentBeforeToc",
      type: "blocks",
      label: "Content Before Table of Contents",
      blocks: blogContentBlocks,
    },
    {
      name: "toc",
      type: "array",
      label: "Table of Contents",
      dbName: "p_toc",
      admin: {
        description:
          "TOC href anchors (#My_Heading) match Heading Anchor IDs. When a heading block leaves Anchor ID blank, punctuation is stripped and spaces become underscores (e.g. #Who_Uses_White_Label).",
      },
      fields: [
        { name: "label", type: "text", required: true },
        { name: "href", type: "text", required: true },
        { name: "level", type: "number", defaultValue: 2 },
      ],
    },
    {
      name: "content",
      type: "blocks",
      label: "Article Body Content (After TOC)",
      blocks: blogContentBlocks,
    },
    {
      name: "faqs",
      type: "array",
      label: "Post FAQs",
      dbName: "p_faqs",
      fields: [
        { name: "question", type: "text", required: true },
        { name: "answer", type: "textarea", required: true },
      ],
    },
    {
      name: "seo",
      type: "group",
      label: "SEO Settings",
      fields: [
        { name: "metaTitle", type: "text" },
        { name: "metaDescription", type: "textarea" },
        {
          name: "canonicalUrl",
          type: "text",
          label: "Canonical Path / Slug (e.g. /blogs/my-post)",
          admin: {
            description: "Stores only the relative path (e.g. /blogs/my-post). Domains are automatically stripped.",
            placeholder: "/blogs/post-slug/",
          },
          hooks: {
            beforeChange: [
              ({ value, data }) => {
                if (!value) {
                  const slug = typeof data?.slug === "string" ? data.slug.trim().replace(/^\/+|\/+$/g, "") : "";
                  return slug ? `/blogs/${slug}/` : "/blogs/";
                }
                let cleaned = String(value).trim();
                if (cleaned.startsWith("http://") || cleaned.startsWith("https://")) {
                  try {
                    const u = new URL(cleaned);
                    cleaned = u.pathname || "/blogs/";
                  } catch {
                    cleaned = cleaned.replace(/^https?:\/\/[^/]+/i, "") || "/blogs/";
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
          name: "preventIndexing",
          type: "checkbox",
          defaultValue: false,
          label: "Prevent Search Indexing (noindex, nofollow)",
        },
      ],
    },
  ],
};
