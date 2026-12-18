import type { Block } from "payload";

export const PartnerCheckHeroBlock: Block = {
  slug: "partner-check-hero",
  labels: {
    singular: "Partner Check Hero (LP)",
    plural: "Partner Check Heroes (LP)",
  },
  fields: [
    { name: "eyebrow", type: "text", required: true, label: "Eyebrow" },
    { name: "title", type: "text", required: true, label: "Title" },
    {
      name: "titleHighlight",
      type: "text",
      label: "Highlighted Phrase in Title",
    },
    { name: "subtitle", type: "text", required: true, label: "Subtitle" },
    { name: "lead", type: "textarea", required: true, label: "Lead Copy" },
    { name: "ctaLabel", type: "text", required: true, label: "CTA Label" },
    { name: "ctaHref", type: "text", required: true, label: "CTA Link" },
    { name: "ctaNote", type: "text", label: "CTA Supporting Note" },
    {
      name: "cardHeaderLeft",
      type: "text",
      required: true,
      label: "Card Header Left Label",
    },
    {
      name: "cardHeaderRight",
      type: "text",
      required: true,
      label: "Card Header Right Label",
    },
    {
      name: "scrollTargetId",
      type: "text",
      required: true,
      defaultValue: "why",
      label: "Card Scroll Button Target ID",
    },
    {
      name: "checks",
      type: "array",
      dbName: "pch_checks",
      label: "Partner Proof Checks",
      fields: [
        { name: "eyebrow", type: "text", required: true },
        { name: "badge", type: "text" },
        { name: "titlePrefix", type: "text", required: true },
        { name: "titleAccent", type: "text" },
        { name: "titleSuffix", type: "text" },
        { name: "linkLabel", type: "text", required: true },
        { name: "href", type: "text", required: true },
        { name: "ariaLabel", type: "text" },
        {
          name: "interactive",
          type: "checkbox",
          defaultValue: false,
          label: "Toggle Check State on Click",
        },
      ],
    },
  ],
};
