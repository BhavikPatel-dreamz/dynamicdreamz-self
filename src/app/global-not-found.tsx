import type { Metadata } from "next";

import { FrontendDocumentShell } from "@/components/layout/frontend-document-shell";
import { ThankYouPage } from "@/components/sections/thank-you-page";
import { adaptPayloadNotFoundPage, getPayloadNotFoundPage } from "@/lib/payload";

import { frontendFontClassName } from "./(frontend)/font-loaders";
import "./(frontend)/globals.css";
import "./(frontend)/aos.css";

export async function generateMetadata(): Promise<Metadata> {
  const cmsDoc = await getPayloadNotFoundPage();
  return adaptPayloadNotFoundPage(cmsDoc).metadata;
}

export default async function GlobalNotFound() {
  const cmsDoc = await getPayloadNotFoundPage();
  const { content } = adaptPayloadNotFoundPage(cmsDoc);

  return (
    <FrontendDocumentShell fontClassName={frontendFontClassName}>
      <main id="main-content" data-page="not-found">
        <ThankYouPage content={content} variant="not-found" />
      </main>
    </FrontendDocumentShell>
  );
}
