import type { Metadata } from "next";

import { FrontendDocumentShell } from "@/components/layout/frontend-document-shell";
import { ThankYouPage } from "@/components/sections/thank-you-page";
import { notFoundCopy } from "@/content/common";
import { notFoundMetadata } from "@/data/seo";

import { frontendFontClassName } from "./(frontend)/font-loaders";
import "./(frontend)/globals.css";
import "./(frontend)/aos.css";

export const metadata: Metadata = notFoundMetadata;

export default function GlobalNotFound() {
  return (
    <FrontendDocumentShell fontClassName={frontendFontClassName}>
      <main id="main-content" data-page="not-found">
        <ThankYouPage content={notFoundCopy} variant="not-found" />
      </main>
    </FrontendDocumentShell>
  );
}
