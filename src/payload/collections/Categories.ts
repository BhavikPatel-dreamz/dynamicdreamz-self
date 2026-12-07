import type { CollectionConfig } from "payload";
import { safeRevalidatePath, safeRevalidateTag } from "@/lib/revalidate";

function revalidateCategories(): void {
  safeRevalidatePath("/blogs/");
  safeRevalidatePath("/blogs/[slug]", "page");
  safeRevalidatePath("/resources/");
  safeRevalidateTag("categories");
  safeRevalidateTag("posts");
}

export const Categories: CollectionConfig = {
  slug: "categories",
  admin: {
    useAsTitle: "name",
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [revalidateCategories],
    afterDelete: [revalidateCategories],
  },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "slug", type: "text", required: true, unique: true },
    { name: "description", type: "textarea" },
  ],
};
