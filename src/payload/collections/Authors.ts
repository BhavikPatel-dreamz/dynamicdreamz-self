import type { CollectionConfig } from "payload";
import { safeRevalidatePath, safeRevalidateTag } from "@/lib/revalidate";

export const Authors: CollectionConfig = {
  slug: "authors",
  admin: {
    useAsTitle: "name",
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [
      () => {
        safeRevalidatePath("/blogs/");
        safeRevalidatePath("/blogs/[slug]/", "page");
        safeRevalidatePath("/(frontend)/blogs/[slug]/", "page");
        safeRevalidatePath("/resources/");
        safeRevalidateTag("posts");
      },
    ],
    afterDelete: [
      () => {
        safeRevalidatePath("/blogs/");
        safeRevalidatePath("/blogs/[slug]/", "page");
        safeRevalidatePath("/(frontend)/blogs/[slug]/", "page");
        safeRevalidatePath("/resources/");
        safeRevalidateTag("posts");
      },
    ],
  },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "slug", type: "text" },
    { name: "role", type: "text" },
    { name: "avatarUrl", type: "text", label: "Static Avatar Path (/assets/...)" },
    { name: "avatar", type: "upload", relationTo: "media" },
    { name: "linkedin", type: "text" },
    { name: "bio", type: "textarea" },
  ],
};
