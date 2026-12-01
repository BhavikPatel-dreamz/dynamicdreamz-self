import type { Block } from "payload";

export const BlogListBlock: Block = {
  slug: "blog-list",
  labels: {
    singular: "Blog List",
    plural: "Blog Lists",
  },
  fields: [
    { name: "ordered", type: "checkbox", defaultValue: false },
    {
      name: "items",
      type: "array",
      dbName: "bl_items",
      labels: {
        singular: "List Item",
        plural: "List Items",
      },
      fields: [
        {
          name: "text",
          type: "textarea",
          admin: {
            description:
              "Supports inline Markdown: **bold**, *italic*, ***bold italic***, [link text](https://...), and `code`.",
          },
        },
      ],
    },
  ],
};
