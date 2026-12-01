import type { Metadata } from "next";

import { ThankYouPage } from "@/components/sections/thank-you-page";
import { notFoundCopy } from "@/content/common";
import { notFoundMetadata } from "@/data/seo";

export const metadata: Metadata = notFoundMetadata;

export default function NotFound() {
  return (
    <main id="main-content" data-page="not-found">
      <ThankYouPage content={notFoundCopy} variant="not-found" />
    </main>
  );
}
