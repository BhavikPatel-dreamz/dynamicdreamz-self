import { getSitemapIndexXml, xmlResponse } from "@/lib/sitemap";

export const dynamic = "force-dynamic";

export async function GET(): Promise<Response> {
  const xml = await getSitemapIndexXml();
  return xmlResponse(xml);
}
