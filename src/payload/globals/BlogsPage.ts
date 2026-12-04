import type { GlobalConfig } from "payload";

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
      ],
    },
  ],
};
