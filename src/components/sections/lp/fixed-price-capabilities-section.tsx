import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import type { FixedPriceCapabilitiesContent } from "@/content/shopify-plus-experts-new-york";
import { cn } from "@/lib/class-names";

export type FixedPriceCapabilitiesSectionProps = {
  content: FixedPriceCapabilitiesContent;
  className?: string;
};

export function FixedPriceCapabilitiesSection({
  content,
  className,
}: FixedPriceCapabilitiesSectionProps) {
  return (
    <section
      className={cn(
        "svc-section bg-[#192019] py-20 max-[992px]:py-[50px]",
        className,
      )}
      id={content.sectionId}
    >
      <Container>
        <div
          className="wrap svc flex flex-wrap items-center justify-between gap-x-[56px] gap-y-[36px] max-[1200px]:gap-5"
          data-aos="fade-up"
        >
          <div className="svl min-w-0 flex-[1_1_560px]">
            <div className="eb mt-0 mb-[5px] block font-montserrat text-[10px] leading-[1.4] font-bold tracking-[0.8px] text-[#ad5151] uppercase max-[1200px]:mb-2.5">
              {content.eyebrow}
            </div>

            <h2 className="mb-5 max-w-[700px] font-montreal-medium text-[clamp(30px,3.2vw,46px)] leading-[1.08] font-normal tracking-[-0.025em] text-white">
              {content.heading}{" "}
              <span className="r text-[#ad5151]">
                {content.headingHighlight}
              </span>
            </h2>

            <div className="chips flex flex-wrap gap-2.5">
              {content.chips.map((chip) => (
                <span
                  key={chip}
                  className="chip rounded-[30px] border-[1.5px] border-white/[0.22] px-4 py-[9px] text-[14px] font-medium text-white transition-[background-color,border-color] duration-300 hover:border-white/50 hover:bg-white/[0.08] max-[992px]:px-[13px] max-[992px]:py-1.5 max-[992px]:text-[12px]"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>

          <div className="svr flex-[0_1_420px] max-[1200px]:flex-[1_1_100%]">
            <p className="mb-5 text-[22px] leading-[1.35] text-white max-[1200px]:text-[14px] max-[1200px]:leading-[24px]">
              {content.descriptionParts.beforeBold}
              <b className="font-medium text-[#ad5151]">
                {content.descriptionParts.bold}
              </b>
              {content.descriptionParts.afterBold}
            </p>

            <ButtonLink href={content.ctaHref} variant="primaryDark">
              {content.ctaLabel}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
