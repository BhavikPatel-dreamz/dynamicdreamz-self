import type { Metadata } from "next";

import { CmsPageRouteView, generateCmsPageMetadata } from "@/lib/cms-page-route";

/**
 * Serves the CMS "home" document naturally at / without dynamic catch-all ambiguity.
 */
export async function generateMetadata(): Promise<Metadata> {
  return generateCmsPageMetadata("home");
}

export default async function HomeRoute() {
  return <CmsPageRouteView pageSlug="home" />;
}
