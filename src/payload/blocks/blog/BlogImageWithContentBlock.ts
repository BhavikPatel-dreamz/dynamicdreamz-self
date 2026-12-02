import type { Block } from "payload";

export const BlogImageWithContentBlock: Block = {
  slug: "blog-image-with-content",
  labels: {
    singular: "Blog Image With Content",
    plural: "Blog Image With Content",
  },
  fields: [
    { name: "image", type: "upload", relationTo: "media", required: true },
    { name: "alt", type: "text", label: "Image Alt Override" },
    {
      name: "headingLevel",
      type: "select",
      options: [
        { label: "H2", value: "2" },
        { label: "H3", value: "3" },
        { label: "H4", value: "4" },
        { label: "H5", value: "5" },
      ],
      defaultValue: "3",
    },
    { name: "heading", type: "text" },
    { name: "anchorId", type: "text", label: "Heading Anchor ID" },
    {
      name: "paragraphs",
      type: "array",
      dbName: "biwc_paras",
      labels: {
        singular: "Paragraph",
        plural: "Paragraphs",
      },
      fields: [
        {
          name: "text",
          type: "textarea",
          required: true,
          admin: {
            description:
              "Supports inline Markdown: **bold**, *italic*, ***bold italic***, [link text](https://...), and `code`. Use two trailing spaces + Enter for a line break.",
          },
        },
      ],
    },
  ],
};
