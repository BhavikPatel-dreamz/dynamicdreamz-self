import type { Block } from "payload";

export const ShopifyMobileAppDtcBlock: Block = {
  slug: "shopify-mobile-app-dtc",
  labels: {
    singular: "Shopify Mobile App DTC Brands",
    plural: "Shopify Mobile App DTC Brands Sections",
  },
  fields: [
    {
      name: "eyebrow",
      type: "text",
      label: "Eyebrow Text",
    },
    {
      name: "heading",
      type: "text",
      required: true,
      defaultValue: "Shopify Mobile App Development for DTC Brands",
      label: "Heading / Title",
    },
    {
      name: "description",
      type: "textarea",
      label: "Description / Paragraph Text",
    },
    {
      name: "cards",
      type: "array",
      dbName: "smd_cards",
      label: "Brand Category Cards",
      fields: [
        {
          name: "tag",
          type: "text",
          label: "Category Tag (e.g. DTC BEAUTY BRANDS)",
        },
        {
          name: "title",
          type: "text",
          required: true,
          label: "Card Title",
        },
        {
          name: "description",
          type: "textarea",
          required: true,
          label: "Card Description",
        },
        {
          name: "showBadges",
          type: "checkbox",
          defaultValue: true,
          label: "Show Proof / Rating Badges",
        },
        {
          name: "badges",
          type: "array",
          dbName: "smd_badges",
          label: "Proof / Rating Badges",
          fields: [
            {
              name: "logo",
              type: "upload",
              relationTo: "media",
              label: "Badge Logo",
            },
            {
              name: "src",
              type: "text",
              label: "Static Badge Fallback Path",
            },
            {
              name: "alt",
              type: "text",
              label: "Badge Alt Text",
            },
            {
              name: "href",
              type: "text",
              label: "Badge Link URL",
            },
            {
              name: "width",
              type: "number",
              defaultValue: 120,
            },
            {
              name: "height",
              type: "number",
              defaultValue: 44,
            },
          ],
        },
      ],
    },
  ],
};
