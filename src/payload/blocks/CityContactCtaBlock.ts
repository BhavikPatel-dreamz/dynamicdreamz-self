import type { Block } from "payload";

export const CityContactCtaBlock: Block = {
  slug: "city-contact-cta",
  labels: {
    singular: "City Contact CTA",
    plural: "City Contact CTAs",
  },
  fields: [
    {
      name: "sectionId",
      type: "text",
      label: "Section ID (Optional)",
    },
    {
      name: "heading",
      type: "text",
      required: true,
      label: "Heading",
    },
    {
      name: "paragraph",
      type: "textarea",
      required: true,
      label: "Paragraph",
    },
    {
      name: "primaryCtaLabel",
      type: "text",
      required: true,
      label: "Primary CTA Label",
    },
    {
      name: "primaryCtaHref",
      type: "text",
      required: true,
      label: "Primary CTA Link",
    },
    {
      name: "secondaryCtaLabel",
      type: "text",
      required: true,
      label: "Secondary CTA Label",
    },
    {
      name: "secondaryCtaHref",
      type: "text",
      required: true,
      label: "Secondary CTA Link",
    },
  ],
};
