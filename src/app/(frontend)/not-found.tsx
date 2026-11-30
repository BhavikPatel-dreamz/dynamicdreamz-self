import { ThankYouPage } from "@/components/sections/thank-you-page";
import { notFoundCopy } from "@/content/common";

export default function NotFound() {
  return (
    <main id="main-content">
      <ThankYouPage content={notFoundCopy} variant="not-found" />
    </main>
  );
}
