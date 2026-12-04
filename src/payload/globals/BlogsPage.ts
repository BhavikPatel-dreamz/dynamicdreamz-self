import type { GlobalConfig } from "payload";

import { blogDetailUiCopy } from "@/content/blog-post-details";
import { blogsMetadataCopy } from "@/content/blogs";
import { pageSeo } from "@/data/seo";
import { PAGE_BLOCKS } from "@/payload/blocks";
import {
  BlogsArchiveBlock,
  scopeBlockForGlobal,
} from "@/payload/globals/archiveBlocks";
import { queueIndexNowSubmission } from "@/lib/indexnow";
import { safeRevalidatePath, safeRevalidateTag } from "@/lib/revalidate";

const BLOGS_GLOBAL_BLOCKS = [
  BlogsArchiveBlock,
  ...PAGE_BLOCKS.map((block) => scopeBlockForGlobal(block, "blp")),
];

export const BlogsPage: GlobalConfig = {
  slug: "blogs-page",
  dbName: "blp",
  label: "Blogs Page",
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [
      ({ req }) => {
        safeRevalidatePath("/blogs/");
        safeRevalidatePath("/blogs/[slug]/", "page");
        safeRevalidatePath("/(frontend)/blogs/[slug]/", "page");
        safeRevalidatePath("/page-sitemap.xml");
        safeRevalidatePath("/sitemap_index.xml");
        safeRevalidatePath("/sitemap.xml");
        safeRevalidatePath("/llms.txt");
        safeRevalidatePath("/llms-full.txt");
        safeRevalidateTag("blogs-page");

        if (req?.context?.skipIndexNow !== true) {
          queueIndexNowSubmission(["/blogs/"]);
        }
      },
    ],
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Page Layout Sections (Drag & Drop)",
          fields: [
            {
              name: "sections",
              type: "blocks",
              label: "Page Sections",
              admin: {
                description:
                  "Reorder or add modular sections for /blogs/ (including the Blogs Archive Hero & Feed plus any CTA, FAQ, Testimonials, or Brand blocks).",
              },
              blocks: BLOGS_GLOBAL_BLOCKS,
            },
          ],
        },
        {
          label: "SEO & Metadata",
          fields: [
            {
              name: "seo",
              type: "group",
              fields: [
                {
                  name: "metaTitle",
                  type: "text",
                  defaultValue: pageSeo.blogs.title,
                },
                {
                  name: "metaDescription",
                  type: "textarea",
                  defaultValue: pageSeo.blogs.description,
                },
                {
                  name: "titleSuffix",
                  type: "text",
                  defaultValue: blogsMetadataCopy.titleSuffix,
                  label: "Paginated Title Suffix",
                },
                {
                  name: "pagePrefix",
                  type: "text",
                  defaultValue: blogsMetadataCopy.pagePrefix,
                  label: "Paginated Title Prefix",
                },
                {
                  name: "categorySuffix",
                  type: "text",
                  defaultValue: blogsMetadataCopy.categorySuffix,
                  label: "Category Title Suffix",
                },
                {
                  name: "keywords",
                  type: "array",
                  dbName: "blp_seo_kw",
                  admin: {
                    description:
                      "Optional SEO keywords override. Leave empty to use the default keywords.",
                  },
                  fields: [{ name: "keyword", type: "text", required: true }],
                },
                {
                  name: "metaImage",
                  type: "upload",
                  relationTo: "media",
                  admin: {
                    description:
                      "Optional Open Graph / Twitter image override.",
                  },
                },
                {
                  name: "metaImageAlt",
                  type: "text",
                  defaultValue: pageSeo.blogs.image.alt,
                },
              ],
            },
          ],
        },
        {
          label: "Detail Page Template Labels",
          fields: [
            {
              name: "detailUi",
              type: "group",
              label: "Blog Post Detail Chrome Labels",
              fields: [
                {
                  name: "goBack",
                  type: "text",
                  defaultValue: blogDetailUiCopy.goBack,
                  label: "Back Link Label",
                },
                {
                  name: "metaSeparator",
                  type: "text",
                  defaultValue: blogDetailUiCopy.metaSeparator,
                },
                {
                  name: "shareHeading",
                  type: "text",
                  defaultValue: blogDetailUiCopy.shareHeading,
                },
                {
                  name: "shareLabels",
                  type: "group",
                  fields: [
                    { name: "facebook", type: "text", defaultValue: blogDetailUiCopy.shareLabels.facebook },
                    { name: "x", type: "text", defaultValue: blogDetailUiCopy.shareLabels.x },
                    { name: "linkedin", type: "text", defaultValue: blogDetailUiCopy.shareLabels.linkedin },
                  ],
                },
                {
                  name: "postedInPrefix",
                  type: "text",
                  defaultValue: blogDetailUiCopy.postedInPrefix,
                },
                {
                  name: "previousLabel",
                  type: "text",
                  defaultValue: blogDetailUiCopy.previousLabel,
                },
                {
                  name: "nextLabel",
                  type: "text",
                  defaultValue: blogDetailUiCopy.nextLabel,
                },
                {
                  name: "postNavigationLabel",
                  type: "text",
                  defaultValue: blogDetailUiCopy.postNavigationLabel,
                },
                {
                  name: "tableOfContents",
                  type: "text",
                  defaultValue: blogDetailUiCopy.tableOfContents,
                },
                {
                  name: "tableOfContentsToggle",
                  type: "text",
                  defaultValue: blogDetailUiCopy.tableOfContentsToggle,
                },
                {
                  name: "authorLinkedinLabel",
                  type: "text",
                  defaultValue: blogDetailUiCopy.authorLinkedinLabel,
                },
                {
                  name: "googleBadge",
                  type: "group",
                  label: "Google Preferred Source Badge",
                  fields: [
                    { name: "url", type: "text", defaultValue: blogDetailUiCopy.googleBadgeUrl },
                    { name: "ariaLabel", type: "text", defaultValue: blogDetailUiCopy.googleBadgeAriaLabel },
                    { name: "prefix", type: "text", defaultValue: blogDetailUiCopy.googleBadgePrefix },
                    { name: "brand", type: "text", defaultValue: blogDetailUiCopy.googleBadgeBrand },
                    { name: "line2", type: "text", defaultValue: blogDetailUiCopy.googleBadgeLine2 },
                    { name: "line3", type: "text", defaultValue: blogDetailUiCopy.googleBadgeLine3 },
                  ],
                },
                {
                  name: "relatedEyebrow",
                  type: "text",
                  defaultValue: blogDetailUiCopy.relatedEyebrow,
                },
                {
                  name: "relatedHeading",
                  type: "text",
                  defaultValue: blogDetailUiCopy.relatedHeading,
                },
                {
                  name: "relatedDescription",
                  type: "textarea",
                  defaultValue: blogDetailUiCopy.relatedDescription,
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};
