import type { ServicePageEntry } from "./types";
import { ShopifyPlusExpertsNewYorkPage } from "@/components/sections/shopify-plus-experts-new-york-page";
import { pageMetadata } from "@/data/seo";
import { createShopifyPlusExpertsNewYorkPageSchema } from "@/lib/schema";

export const lpPagesRegistry: readonly ServicePageEntry[] = [
  {
    slug: "lp/shopify-plus-experts-new-york",
    metadata: pageMetadata.lpShopifyPlusExpertsNewYork,
    getSchema: createShopifyPlusExpertsNewYorkPageSchema,
    render: () => <ShopifyPlusExpertsNewYorkPage />,
  },
];
