import type { CollectionConfig } from "payload";
import { queueIndexNowSubmission } from "@/lib/indexnow";
import { previewDraftPath } from "@/lib/preview-url";
import { safeRevalidatePath, safeRevalidateTag } from "@/lib/revalidate";
import { blogContentBlocks } from "@/payload/blocks/blog";

export const Posts: CollectionConfig = {
  slug: "posts",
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
    maxPerDoc: 50,
  },
  hooks: {
    afterChange: [
      ({ doc, previousDoc, req }) => {
        const isOrWasPublished =
          doc?._status === "published" ||
          previousDoc?._status === "published";
        if (!isOrWasPublished) return;

        const normalizedSlug =
          typeof doc?.slug === "string"
            ? doc.slug.trim().replace(/^\/+|\/+$/g, "")
            : "";
        if (normalizedSlug) {
          safeRevalidatePath(`/blogs/${normalizedSlug}/`);
        }
        const previousSlug =
          typeof previousDoc?.slug === "string"
            ? previousDoc.slug.trim().replace(/^\/+|\/+$/g, "")
            : "";
        if (previousSlug && previousSlug !== normalizedSlug) {
          safeRevalidatePath(`/blogs/${previousSlug}/`);
        }
        safeRevalidatePath("/blogs/");
        safeRevalidatePath("/blogs/[slug]/", "page");
        safeRevalidatePath("/(frontend)/blogs/[slug]/", "page");
        safeRevalidatePath("/resources/");
        safeRevalidatePath("/");
        safeRevalidatePath("/post-sitemap.xml");
        safeRevalidatePath("/sitemap_index.xml");
        safeRevalidatePath("/sitemap.xml");
        safeRevalidatePath("/llms.txt");
        safeRevalidatePath("/llms-full.txt");
        safeRevalidateTag("posts");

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

        const normalizedSlug =
          typeof doc?.slug === "string"
            ? doc.slug.trim().replace(/^\/+|\/+$/g, "")
            : "";
        if (normalizedSlug) {
          safeRevalidatePath(`/blogs/${normalizedSlug}/`);
        }
        safeRevalidatePath("/blogs/");
        safeRevalidatePath("/blogs/[slug]/", "page");
        safeRevalidatePath("/(frontend)/blogs/[slug]/", "page");
        safeRevalidatePath("/resources/");
        safeRevalidatePath("/");
        safeRevalidatePath("/post-sitemap.xml");
        safeRevalidatePath("/sitemap_index.xml");
        safeRevalidatePath("/sitemap.xml");
        safeRevalidatePath("/llms.txt");
        safeRevalidatePath("/llms-full.txt");
        safeRevalidateTag("posts");
      },
    ],
  },
  fields: [
    { name: "title", type: "text", required: true },
    { name: "slug", type: "text", required: true, unique: true },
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
      ],
    },
  ],
};
