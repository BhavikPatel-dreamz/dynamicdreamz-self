import { createHash } from "node:crypto";
import type { Block, Field, Tab } from "payload";

import { blogsPageContent } from "@/content/blogs";
import { caseStudiesContent } from "@/content/case-studies";
import { caseStudiesUiCopy } from "@/content/case-studies-ui";
import { BrandPartnersBlock } from "@/payload/blocks/BrandPartnersBlock";
import { CtaBannerBlock } from "@/payload/blocks/CtaBannerBlock";
import { FaqAccordionBlock } from "@/payload/blocks/FaqAccordionBlock";
import { ServiceHeroBlock } from "@/payload/blocks/ServiceHeroBlock";
import { TestimonialsCarouselBlock } from "@/payload/blocks/TestimonialsCarouselBlock";

/** Curated modular blocks allowed on archive globals (`/blogs/` and `/case-studies/`). */
export const ARCHIVE_SHARED_BLOCKS: readonly Block[] = [
  ServiceHeroBlock,
  BrandPartnersBlock,
  TestimonialsCarouselBlock,
  FaqAccordionBlock,
  CtaBannerBlock,
];

function shortDbIdentifier(raw: string, maxLength: number): string {
  const snake = raw
    .replace(/([a-z0-9])([A-Z])/g, "$1_$2")
    .toLowerCase()
    .replace(/[^a-z0-9_]/g, "_")
    .replace(/_+/g, "_")
    .replace(/^_|_$/g, "");
  if (snake.length <= maxLength) {
    return snake;
  }
  const hash = createHash("sha1").update(raw).digest("hex").slice(0, 6);
  const keep = Math.max(1, maxLength - 7);
  return `${snake.slice(0, keep)}_${hash}`;
}

function scopeFieldsForGlobal(
  fields: Field[],
  prefix: string,
  path: string,
): Field[] {
  return fields.map((field): Field => {
    const f = { ...field } as Field & {
      dbName?: string;
      enumName?: string;
      hasMany?: boolean;
      fields?: Field[];
      tabs?: Tab[];
      blocks?: Block[];
    };
    const fieldName = "name" in f && typeof f.name === "string" ? f.name : "";
    const nextPath = fieldName ? `${path}_${fieldName}` : path;

    if (f.type === "array" || f.type === "blocks") {
      const base =
        typeof f.dbName === "string" && f.dbName ? f.dbName : nextPath;
      f.dbName = shortDbIdentifier(`${prefix}_${base}`, 42);
    }

    if (f.type === "select" || f.type === "radio") {
      const base =
        typeof f.enumName === "string" && f.enumName
          ? f.enumName
          : typeof f.dbName === "string" && f.dbName
            ? f.dbName
            : nextPath;
      f.enumName = shortDbIdentifier(`e_${prefix}_${base}`, 45);
      if (f.hasMany) {
        const hasManyBase =
          typeof f.dbName === "string" && f.dbName ? f.dbName : nextPath;
        f.dbName = shortDbIdentifier(`${prefix}_${hasManyBase}`, 42);
      }
    }

    if (Array.isArray(f.fields)) {
      f.fields = scopeFieldsForGlobal(f.fields, prefix, nextPath);
    }

    if (Array.isArray(f.tabs)) {
      f.tabs = f.tabs.map((tab, idx) => {
        const namedTab = tab as Tab & { name?: string };
        const tabPath = namedTab.name
          ? `${nextPath}_${namedTab.name}`
          : `${nextPath}_t${idx}`;
        return {
          ...tab,
          fields: scopeFieldsForGlobal(tab.fields ?? [], prefix, tabPath),
        };
      });
    }

    if (Array.isArray(f.blocks)) {
      f.blocks = f.blocks.map((nested) => scopeBlockForGlobal(nested, prefix));
    }

    return f;
  });
}

/**
 * Clones a shared page Block with unique short Postgres table/enum names so it
 * can be reused inside Globals without colliding with `Pages` tables or
 * exceeding Postgres's 63-character identifier limit.
 */
export function scopeBlockForGlobal(block: Block, prefix: string): Block {
  const blockDbName = shortDbIdentifier(`${prefix}_b_${block.slug}`, 42);
  return {
    ...block,
    dbName: blockDbName,
    fields: scopeFieldsForGlobal(block.fields ?? [], prefix, blockDbName),
  };
}

/** Interactive Case Studies Archive section block for `case-studies-page`. */
export const CaseStudiesArchiveBlock: Block = {
  slug: "case-studies-archive",
  dbName: "csp_b_cs_archive",
  labels: {
    singular: "Case Studies Archive Grid",
    plural: "Case Studies Archive Grids",
  },
  fields: [
    {
      name: "eyebrow",
      type: "text",
      defaultValue: caseStudiesContent.sectionTitle.eyebrow,
    },
    {
      name: "heading",
      type: "text",
      defaultValue: caseStudiesContent.sectionTitle.heading,
    },
    {
      name: "description",
      type: "textarea",
      defaultValue: caseStudiesContent.sectionTitle.description,
    },
    {
      name: "technologies",
      type: "array",
      dbName: "csp_arch_techs",
      label: "Technology Filter Options",
      admin: {
        description:
          "Filter options shown in the Technology dropdown. Leave empty to use the default 8 technologies.",
      },
      fields: [{ name: "label", type: "text", required: true }],
    },
    {
      name: "industries",
      type: "array",
      dbName: "csp_arch_inds",
      label: "Industry Filter Options",
      admin: {
        description:
          "Filter options shown in the Industry dropdown. Leave empty to use the default 7 industries.",
      },
      fields: [{ name: "label", type: "text", required: true }],
    },
    {
      name: "ui",
      type: "group",
      label: "Filter & Card UI Labels",
      fields: [
        {
          name: "searchPlaceholder",
          type: "text",
          defaultValue: caseStudiesUiCopy.searchPlaceholder,
        },
        {
          name: "allTechnologies",
          type: "text",
          defaultValue: caseStudiesUiCopy.allTechnologies,
        },
        {
          name: "allIndustries",
          type: "text",
          defaultValue: caseStudiesUiCopy.allIndustries,
        },
        {
          name: "clearFilters",
          type: "text",
          defaultValue: caseStudiesUiCopy.clearFilters,
        },
        {
          name: "viewCaseStudy",
          type: "text",
          defaultValue: caseStudiesUiCopy.viewCaseStudy,
        },
        {
          name: "empty",
          type: "text",
          label: "No Results Message",
          defaultValue: caseStudiesUiCopy.empty,
        },
      ],
    },
  ],
};

/** Interactive Blogs Archive hero, category tabs, search & feed block for `blogs-page`. */
export const BlogsArchiveBlock: Block = {
  slug: "blogs-archive",
  dbName: "blp_b_blogs_archive",
  labels: {
    singular: "Blogs Archive Hero & Feed",
    plural: "Blogs Archive Feeds",
  },
  fields: [
    {
      name: "heroTitle",
      type: "text",
      defaultValue: blogsPageContent.heroTitle,
      label: "Hero Heading (H1)",
    },
    {
      name: "allCategoryLabel",
      type: "text",
      defaultValue: blogsPageContent.allCategoryLabel,
    },
    {
      name: "categoriesLabel",
      type: "text",
      defaultValue: blogsPageContent.categoriesLabel,
      label: "Category Filter Region Label",
    },
    {
      name: "categories",
      type: "array",
      dbName: "blp_arch_cats",
      label: "Category Filter Tabs",
      admin: {
        description:
          "Category filter pills shown above the blog grid. Leave empty to use default tabs (Shopify, WordPress, eCommerce, Faqs).",
      },
      fields: [
        { name: "label", type: "text", required: true },
        {
          name: "value",
          type: "select",
          enumName: "e_blp_arch_cat",
          required: true,
          options: [
            { label: "Shopify", value: "shopify" },
            { label: "WordPress", value: "wordpress" },
            { label: "eCommerce", value: "ecommerce" },
            { label: "Big-Commerce", value: "big-commerce" },
            { label: "Faqs", value: "faqs" },
          ],
        },
      ],
    },
    {
      name: "search",
      type: "group",
      fields: [
        {
          name: "label",
          type: "text",
          defaultValue: blogsPageContent.search.label,
        },
        {
          name: "placeholder",
          type: "text",
          defaultValue: blogsPageContent.search.placeholder,
        },
        {
          name: "submitLabel",
          type: "text",
          defaultValue: blogsPageContent.search.submitLabel,
        },
        {
          name: "noResults",
          type: "text",
          defaultValue: blogsPageContent.search.noResults,
        },
      ],
    },
    {
      name: "paginationLabel",
      type: "text",
      defaultValue: blogsPageContent.paginationLabel,
    },
  ],
};
