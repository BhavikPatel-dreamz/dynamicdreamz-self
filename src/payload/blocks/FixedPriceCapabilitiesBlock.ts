import type { Block } from "payload";

export const FixedPriceCapabilitiesBlock: Block = {
  slug: "fixed-price-capabilities",
  labels: {
    singular: "Fixed-Price Capabilities (LP)",
    plural: "Fixed-Price Capabilities (LP)",
  },
  fields: [
    {
      name: "sectionId",
      type: "text",
      required: true,
      defaultValue: "services",
      label: "Section ID",
    },
    { name: "eyebrow", type: "text", required: true, label: "Eyebrow" },
    { name: "heading", type: "text", required: true, label: "Heading" },
    { name: "headingHighlight", type: "text", label: "Heading Highlight" },
    {
      name: "chips",
      type: "array",
      dbName: "fpc_chips",
      label: "Capability Chips",
      fields: [{ name: "label", type: "text", required: true }],
    },
    {
      name: "descriptionParts",
      type: "group",
      label: "Description Copy",
      fields: [
        { name: "beforeBold", type: "textarea", required: true },
        { name: "bold", type: "text", required: true },
        { name: "afterBold", type: "text", required: true },
      ],
    },
    { name: "ctaLabel", type: "text", required: true, label: "CTA Label" },
    { name: "ctaHref", type: "text", required: true, label: "CTA Link" },
  ],
};
