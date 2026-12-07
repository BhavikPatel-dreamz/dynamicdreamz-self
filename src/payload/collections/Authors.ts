import type { CollectionConfig } from "payload";
import { safeRevalidatePath, safeRevalidateTag } from "@/lib/revalidate";

function revalidateAuthors(): void {
  safeRevalidatePath("/blogs/");
  safeRevalidatePath("/blogs/[slug]", "page");
  safeRevalidatePath("/resources/");
  safeRevalidateTag("authors");
  safeRevalidateTag("posts");
}

export const Authors: CollectionConfig = {
  slug: "authors",
  admin: {
    useAsTitle: "name",
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [revalidateAuthors],
    afterDelete: [revalidateAuthors],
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
