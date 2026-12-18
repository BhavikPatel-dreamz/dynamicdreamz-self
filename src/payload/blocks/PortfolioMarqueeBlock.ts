import type { Block } from "payload";

export const PortfolioMarqueeBlock: Block = {
  slug: "portfolio-marquee",
  labels: {
    singular: "Portfolio Marquee (LP)",
    plural: "Portfolio Marquees (LP)",
  },
  fields: [
    { name: "sectionId", type: "text", label: "Section ID" },
    { name: "eyebrow", type: "text", required: true, label: "Eyebrow" },
    { name: "heading", type: "text", required: true, label: "Heading" },
    {
      name: "description",
      type: "textarea",
      required: true,
      label: "Description",
    },
    { name: "ctaLabel", type: "text", required: true, label: "CTA Label" },
    { name: "ctaHref", type: "text", required: true, label: "CTA Link" },
    {
      name: "items",
      type: "array",
      dbName: "pm_items",
      label: "Portfolio Marquee Stores",
      fields: [
        { name: "name", type: "text", required: true },
        { name: "technology", type: "text", required: true },
        { name: "location", type: "text", required: true },
        { name: "highlightLocation", type: "checkbox", defaultValue: false },
        { name: "href", type: "text", required: true },
        { name: "image", type: "upload", relationTo: "media", label: "Store Image" },
        {
          name: "imageSrc",
          type: "text",
          label: "Static Store Image Fallback Path",
        },
        { name: "imageAlt", type: "text", required: true },
        { name: "width", type: "number", defaultValue: 793 },
        { name: "height", type: "number", defaultValue: 446 },
      ],
    },
  ],
};
