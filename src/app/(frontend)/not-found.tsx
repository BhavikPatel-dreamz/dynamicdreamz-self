import type { Metadata } from "next";

import { ThankYouPage } from "@/components/sections/thank-you-page";
import { adaptPayloadNotFoundPage, getPayloadNotFoundPage } from "@/lib/payload";

export async function generateMetadata(): Promise<Metadata> {
  const cmsDoc = await getPayloadNotFoundPage();
  return adaptPayloadNotFoundPage(cmsDoc).metadata;
}

export default async function NotFound() {
  const cmsDoc = await getPayloadNotFoundPage();
  const { content } = adaptPayloadNotFoundPage(cmsDoc);

  return (
    <main id="main-content" data-page="not-found">
      <ThankYouPage content={content} variant="not-found" />
    </main>
  );
}
