import type { Block } from "payload";

export const BlogParagraphBlock: Block = {
  slug: "blog-paragraph",
  labels: {
    singular: "Blog Paragraph",
    plural: "Blog Paragraphs",
  },
  fields: [
    {
      name: "text",
      type: "textarea",
      admin: {
        description:
          "Supports inline Markdown: **bold**, *italic*, ***bold italic***, [link text](https://...), and `code`. Use two trailing spaces + Enter for a line break.",
      },
    },
  ],
};
