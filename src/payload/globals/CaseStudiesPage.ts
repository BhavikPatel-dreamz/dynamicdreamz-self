import type { GlobalConfig } from "payload";

import { pageSeo } from "@/data/seo";
import { PAGE_BLOCKS } from "@/payload/blocks";
import {
  CaseStudiesArchiveBlock,
  scopeBlockForGlobal,
} from "@/payload/globals/archiveBlocks";
import { queueIndexNowSubmission } from "@/lib/indexnow";
import { safeRevalidatePath, safeRevalidateTag } from "@/lib/revalidate";

const CASE_STUDIES_GLOBAL_BLOCKS = [
  CaseStudiesArchiveBlock,
  ...PAGE_BLOCKS.map((block) => scopeBlockForGlobal(block, "csp")),
];

export const CaseStudiesPage: GlobalConfig = {
  slug: "case-studies-page",
  dbName: "csp",
  label: "Case Studies Page",
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [
      ({ req }) => {
        safeRevalidatePath("/case-studies/");
        safeRevalidatePath("/page-sitemap.xml");
        safeRevalidatePath("/sitemap_index.xml");
        safeRevalidatePath("/sitemap.xml");
        safeRevalidatePath("/llms.txt");
        safeRevalidatePath("/llms-full.txt");
        safeRevalidateTag("case-studies-page");

        if (req?.context?.skipIndexNow !== true) {
          queueIndexNowSubmission(["/case-studies/"]);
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
                  "Reorder or add modular sections for /case-studies/ (e.g. Service Hero, Brand Partners, Case Studies Archive Grid, CTA Banners, FAQs, Testimonials).",
              },
              blocks: CASE_STUDIES_GLOBAL_BLOCKS,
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
                  defaultValue: pageSeo.caseStudies.title,
                },
                {
                  name: "metaDescription",
                  type: "textarea",
                  defaultValue: pageSeo.caseStudies.description,
                },
                {
                  name: "keywords",
                  type: "array",
                  dbName: "csp_seo_kw",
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
                  defaultValue: pageSeo.caseStudies.image.alt,
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};
