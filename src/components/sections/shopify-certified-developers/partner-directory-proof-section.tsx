import Image from "next/image";

import { Container } from "@/components/ui/container";
import { shopifyPartnerDirectoryProof } from "@/content/shopify-certified-developers";

export type PartnerDirectoryProofItem =
  | {
      kind: "image";
      image: string;
      imageAlt?: string;
      imageWidth?: number;
      imageHeight?: number;
      label: string;
    }
  | {
      kind: "rating" | "text";
      value: string;
      label: string;
    };

export type PartnerDirectoryProofContent = {
  heading: string | readonly string[];
  description: string | readonly string[];
  href?: string;
  items: readonly PartnerDirectoryProofItem[];
};

type PartnerDirectoryProofSectionProps = {
  content?: PartnerDirectoryProofContent;
};

export function PartnerDirectoryProofSection({
  content = shopifyPartnerDirectoryProof,
}: PartnerDirectoryProofSectionProps) {
  return (
    <section
      className="shopifys_official_partner_section pt-0 pb-20 max-[992px]:pt-0 max-[992px]:pb-15 max-[768px]:pt-0 max-[768px]:pb-10"
      aria-labelledby="shopify-partner-directory-title"
    >
      <Container variant="compactMobile">
        <div
          data-aos="fade-up"
          className="sop-box-wrapper rounded-[30px] bg-[#fafaf7] p-[50px] max-[1200px]:p-[50px_40px] max-[992px]:p-[40px_30px] max-[576px]:rounded-[20px] max-[576px]:p-[30px_20px]"
        >
          <header className="section-title mx-auto max-w-[875px] text-center">
            <h2
              className="mb-[15px] font-montreal-medium text-[35px] leading-[48.475px] font-normal text-ink max-[1200px]:text-[33px] max-[992px]:text-[32px] max-[992px]:leading-10 max-[576px]:text-2xl max-[576px]:leading-[33.24px]"
              id="shopify-partner-directory-title"
            >
              {content.heading}
            </h2>
            <p className="text-base leading-[30.4px] max-[768px]:text-sm max-[768px]:leading-[26.6px] font-medium text-muted">
              {content.description}
            </p>
          </header>

          <div className="sop-state mt-[70px] max-[1200px]:mt-10 max-[576px]:mt-[30px]">
            <div className="sop-row grid grid-cols-4 items-end gap-10 max-[1200px]:gap-5 max-[992px]:grid-cols-2 max-[992px]:gap-y-[30px] max-[576px]:grid-cols-1">
              {content.items.map((item) => (
                <div className="sop-col text-center" key={item.label}>
                  <div className="sop-item">
                    {item.kind === "image" ? (
                      (() => {
                        const partnerImage = (
                          <Image
                            alt={item.imageAlt ?? item.label}
                            className="mx-auto block h-11 w-[136px] object-contain"
                            height={item.imageHeight ?? 44}
                            src={item.image}
                            width={item.imageWidth ?? 136}
                          />
                        );
                        return content.href ? (
                          <a
                            aria-label="View Dynamic Dreamz in Shopify’s official Partner Directory"
                            className="mx-auto block w-fit focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-red"
                            href={content.href}
                            rel="nofollow noopener noreferrer"
                            target="_blank"
                          >
                            {partnerImage}
                          </a>
                        ) : (
                          <div className="mx-auto block w-fit">{partnerImage}</div>
                        );
                      })()
                    ) : (
                      <h3 className="flex min-h-11 items-center justify-center font-display text-[60px] leading-[49px] font-normal text-ink max-[1200px]:text-[50px] max-[1200px]:leading-11 max-[576px]:text-[40px] max-[576px]:leading-10">
                        {item.value}
                      </h3>
                    )}
                    <p className="mt-[15px] border-t-[1.5px] border-ink/10 pt-[15px] text-sm leading-[21px] font-semibold text-[#535353] uppercase max-[1200px]:text-xs max-[576px]:mt-2.5 max-[576px]:pt-2.5">
                      {item.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
