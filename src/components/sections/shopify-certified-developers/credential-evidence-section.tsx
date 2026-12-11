import Image from "next/image";

import { SplitSectionHeading } from "@/components/ui/split-section-heading";
import { Container } from "@/components/ui/container";
import { shopifyCredentialEvidence } from "@/content/shopify-certified-developers";

export type CredentialEvidenceItem = {
  title: string;
  count: string;
  image: string;
  imageAlt?: string;
  href?: string;
};

export type CredentialEvidenceContent = {
  eyebrow?: string;
  heading: string | readonly string[];
  description: string | readonly string[];
  note?: string;
  items: readonly CredentialEvidenceItem[];
};

type CredentialEvidenceSectionProps = {
  content?: CredentialEvidenceContent;
};

export function CredentialEvidenceSection({
  content = shopifyCredentialEvidence,
}: CredentialEvidenceSectionProps) {
  return (
    <section
      className="evidence_you_can_see_section scroll-mt-24 bg-[#fafaf7] py-20 max-[992px]:py-15 max-[768px]:py-10"
      id="see_our_certifications"
      aria-labelledby="shopify-credential-evidence-title"
    >
      <Container variant="compactMobile">
        <SplitSectionHeading
          description={content.description}
          eyebrow={content.eyebrow}
          heading={content.heading}
          headingId="shopify-credential-evidence-title"
        />
        <div className="grid grid-cols-4 gap-x-10 max-[1200px]:gap-x-5 max-[992px]:grid-cols-2 max-[992px]:gap-y-[30px] max-[389px]:grid-cols-1">
          {content.items.map((item) => {
            const badgeImage = (
              <Image
                alt={item.imageAlt ?? item.title}
                className="h-[213px] w-[174px] translate-y-[18px] object-contain transition-transform duration-300 hover:translate-y-2.5 motion-reduce:transition-none max-[1200px]:h-auto max-[1200px]:w-[165px] max-[576px]:w-[150px]"
                height={213}
                src={item.image}
                width={174}
              />
            );
            return (
              <article data-aos="fade-up" className="flex h-full flex-col text-center" key={item.title}>
                {item.href ? (
                  <a
                    aria-label={`View the ${item.title} credential on Credly`}
                    className="mx-auto pb-[30px] flex h-auto w-full max-w-full items-start justify-center bg-[url('/assets/shopify-certified-developers/credential-wings.svg')] bg-top bg-contain bg-no-repeat focus-visible:rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red"
                    href={item.href}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {badgeImage}
                  </a>
                ) : (
                  <div className="mx-auto pb-[30px] flex h-auto w-full max-w-full items-start justify-center bg-[url('/assets/shopify-certified-developers/credential-wings.svg')] bg-top bg-contain bg-no-repeat">
                    {badgeImage}
                  </div>
                )}
                <div className="flex flex-1 flex-col justify-between">
                  <h3 className="mb-4 text-center text-[15px] leading-[22.5px] font-normal text-ink">
                    {item.title}
                  </h3>
                  <span className="mx-auto inline-block w-full max-[992px]:w-fit rounded-[5px] bg-brand-red/10 px-2.5 py-[5px] text-center text-xs leading-[18px] font-semibold text-brand-red">
                    {item.count}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
        <p className="mt-[50px] text-center text-sm leading-[26.6px] font-semibold italic text-[#535353] max-[576px]:mt-[30px]">
          {content.note}
        </p>
      </Container>
    </section>
  );
}
