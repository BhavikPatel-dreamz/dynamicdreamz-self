import type { GlobalConfig } from "payload";

import { caseStudiesUiCopy } from "@/content/case-studies-ui";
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
        safeRevalidatePath("/case-studies/[slug]/", "page");
        safeRevalidatePath("/(frontend)/case-studies/[slug]/", "page");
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
        {
          label: "Detail Page Template Labels",
          fields: [
            {
              name: "detailUi",
              type: "group",
              label: "Case Study Detail Chrome Labels",
              fields: [
                { name: "visitWebsite", type: "text", defaultValue: caseStudiesUiCopy.visitWebsite },
                { name: "exploreCaseStudy", type: "text", defaultValue: caseStudiesUiCopy.exploreCaseStudy },
                { name: "exploreAria", type: "text", label: "Explore CTA ARIA Label", defaultValue: caseStudiesUiCopy.exploreCaseStudyAriaLabel },
                { name: "downloadAppStore", type: "text", defaultValue: caseStudiesUiCopy.downloadAppStore },
                { name: "downloadGooglePlay", type: "text", defaultValue: caseStudiesUiCopy.downloadGooglePlay },
                { name: "appStoreBadge", type: "upload", relationTo: "media", label: "App Store Badge Image" },
                { name: "playStoreBadge", type: "upload", relationTo: "media", label: "Google Play Badge Image" },
                {
                  name: "facts",
                  type: "group",
                  label: "Project Facts Strip Labels",
                  fields: [
                    { name: "project", type: "text", defaultValue: caseStudiesUiCopy.facts.project },
                    { name: "industry", type: "text", defaultValue: caseStudiesUiCopy.facts.industry },
                    { name: "technology", type: "text", defaultValue: caseStudiesUiCopy.facts.technology },
                    { name: "location", type: "text", defaultValue: caseStudiesUiCopy.facts.location },
                  ],
                },
                { name: "keyMetricsHeading", type: "text", defaultValue: caseStudiesUiCopy.keyMetricsHeading },
                { name: "challengeEyebrow", type: "text", defaultValue: caseStudiesUiCopy.challengeEyebrow },
                { name: "challengeHeading", type: "text", defaultValue: caseStudiesUiCopy.challengeHeading },
                { name: "solutionsEyebrow", type: "text", defaultValue: caseStudiesUiCopy.solutionsEyebrow },
                { name: "solutionsHeading", type: "text", defaultValue: caseStudiesUiCopy.solutionsHeading },
                { name: "archEyebrow", type: "text", label: "Platform Architecture Eyebrow", defaultValue: caseStudiesUiCopy.platformArchitectureEyebrow },
                { name: "coreRuleLabel", type: "text", defaultValue: caseStudiesUiCopy.coreRuleLabel },
                { name: "archArrow", type: "text", label: "Architecture Flow Arrow", defaultValue: caseStudiesUiCopy.architectureArrow },
                { name: "featuresEyebrow", type: "text", defaultValue: caseStudiesUiCopy.featuresEyebrow },
                { name: "featuresHeading", type: "text", defaultValue: caseStudiesUiCopy.featuresHeading },
                { name: "perfEyebrow", type: "text", label: "Performance & Security Eyebrow", defaultValue: caseStudiesUiCopy.performanceSecurityEyebrow },
                { name: "teamEyebrow", type: "text", label: "Team & Process Eyebrow", defaultValue: caseStudiesUiCopy.teamProcessEyebrow },
                { name: "deliveryEyebrow", type: "text", defaultValue: caseStudiesUiCopy.deliveryEyebrow },
                { name: "deliveryHeading", type: "text", defaultValue: caseStudiesUiCopy.deliveryHeading },
                { name: "serviceDelivered", type: "text", defaultValue: caseStudiesUiCopy.serviceDelivered },
                { name: "takeawayEyebrow", type: "text", label: "Project Takeaway Eyebrow", defaultValue: caseStudiesUiCopy.projectTakeawayEyebrow },
                { name: "relatedEyebrow", type: "text", defaultValue: caseStudiesUiCopy.relatedEyebrow },
                { name: "relatedHeading", type: "text", defaultValue: caseStudiesUiCopy.relatedHeading },
                { name: "relatedDesc", type: "textarea", label: "Related Section Description", defaultValue: caseStudiesUiCopy.relatedDescription },
                { name: "viewCaseStudy", type: "text", defaultValue: caseStudiesUiCopy.viewCaseStudy },
              ],
            },
          ],
        },
      ],
    },
  ],
};
