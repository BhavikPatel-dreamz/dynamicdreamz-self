import type { Block } from "payload";

export const PartnerTierComparisonBlock: Block = {
  slug: "partner-tier-comparison",
  labels: {
    singular: "Partner Tier Comparison (LP)",
    plural: "Partner Tier Comparisons (LP)",
  },
  fields: [
    {
      name: "sectionId",
      type: "text",
      required: true,
      defaultValue: "why",
      label: "Section ID",
    },
    { name: "eyebrow", type: "text", required: true, label: "Eyebrow" },
    { name: "heading", type: "text", required: true, label: "Heading" },
    { name: "headingHighlight", type: "text", label: "Heading Highlight" },
    { name: "subheading", type: "text", required: true, label: "Subheading" },
    {
      name: "subheadingHighlight",
      type: "text",
      label: "Subheading Highlight",
    },
    {
      name: "descriptionParts",
      type: "group",
      label: "Description Copy",
      fields: [
        { name: "beforeBold1", type: "text", required: true },
        { name: "bold1", type: "text", required: true },
        { name: "between", type: "text", required: true },
        { name: "bold2", type: "text", required: true },
        { name: "afterBold2", type: "text", required: true },
      ],
    },
    {
      name: "rows",
      type: "array",
      dbName: "ptc_rows",
      label: "Partner Tier Pyramid Rows",
      fields: [
        { name: "metricPrefix", type: "text" },
        { name: "metricValue", type: "text" },
        { name: "countTo", type: "number" },
        { name: "metricSuffix", type: "text" },
        { name: "label", type: "text" },
        { name: "sublabel", type: "text" },
        { name: "accent", type: "checkbox", defaultValue: false },
        { name: "isFeatured", type: "checkbox", defaultValue: false },
        { name: "featuredName", type: "text" },
        { name: "featuredBadge", type: "text" },
      ],
    },
    { name: "note", type: "textarea", required: true, label: "Footer Note" },
  ],
};
