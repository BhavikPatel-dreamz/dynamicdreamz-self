import type { Block } from "payload";

export const BlogHighlightBoxBlock: Block = {
  slug: "blog-highlight-box",
  labels: {
    singular: "Blog Highlight Box",
    plural: "Blog Highlight Boxes",
  },
  fields: [
    {
      name: "title",
      type: "text",
      label: "Title",
    },
    {
      name: "text",
      type: "textarea",
      required: true,
      label: "Body Copy",
      admin: {
        description:
          "Supports inline Markdown (**bold**, *italic*, [link text](https://...), `code`). Separate multiple paragraphs with a blank line.",
      },
    },
    {
      name: "linkText",
      type: "text",
      label: "CTA Link Label",
    },
    {
      name: "linkHref",
      type: "text",
      label: "CTA Link URL (e.g. /magento-to-shopify-plus-migration/)",
    },
  ],
};
