import type { Block } from "payload";

export const BlogImageBlock: Block = {
  slug: "blog-image",
  labels: {
    singular: "Blog Image",
    plural: "Blog Images",
  },
  fields: [
    { name: "image", type: "upload", relationTo: "media", required: true },
    { name: "alt", type: "text", label: "Image Alt Override" },
    { name: "caption", type: "text" },
  ],
};
