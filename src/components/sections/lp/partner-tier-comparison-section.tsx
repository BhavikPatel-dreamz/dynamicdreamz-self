import { PartnerTierPyramid } from "@/components/sections/lp/partner-tier-pyramid";
import { Container } from "@/components/ui/container";
import type { PartnerTierComparisonContent } from "@/content/shopify-plus-experts-new-york";
import { cn } from "@/lib/class-names";

export type PartnerTierComparisonSectionProps = {
  content: PartnerTierComparisonContent;
  className?: string;
};

export function PartnerTierComparisonSection({
  content,
  className,
}: PartnerTierComparisonSectionProps) {
  return (
    <section
      className={cn(
        "why-should-bother-secion bg-[#fafaf7] py-20 max-[992px]:py-[50px]",
        className,
      )}
      id={content.sectionId}
    >
      <Container>
        <div className="wrap why flex flex-wrap max-[1200px]:flex-col min-[1200px]:items-center gap-[56px] max-[1200px]:gap-0">
          <div
            className="section_title_with_eyebrow min-w-0 max-w-[44%] max-[1200px]:max-w-full max-[1200px]:mb-[30px]"
            data-aos="fade-up"
          >
            <div className="title w-full">
              <div className="eyebrow mb-[15px] p-0 text-[14px] leading-[1.2] font-semibold tracking-normal text-[#ad5151] uppercase max-[1200px]:text-[12px] max-[768px]:text-[10px]">
                <span>{content.eyebrow}</span>
              </div>

              <h2 className="h1 mb-[15px] font-montreal-medium text-[clamp(36px,4.4vw,62px)] leading-[1.05] font-normal tracking-[-0.03em] text-[#282828]">
                {content.heading}{" "}
                <span className="block text-[#ad5151] max-[1200px]:inline-block">
                  {content.headingHighlight}
                </span>
              </h2>

              <h3 className="h2 my-5 mb-[22px] font-montreal-medium text-[clamp(28px,2.7vw,38px)] leading-[1.15] font-normal tracking-[-0.02em] text-[#282828] max-[1200px]:my-2.5">
                {content.subheading}{" "}
                <span className="block text-[#ad5151] max-[1200px]:inline-block">
                  {content.subheadingHighlight}
                </span>
              </h3>

              <p className="max-w-[580px] font-montserrat text-[20px] leading-[1.55] font-medium text-[#535353] max-[1200px]:max-w-full max-[1200px]:text-[14px] max-[1200px]:leading-[24px]">
                {content.descriptionParts.beforeBold1}
                <b className="font-bold text-[#535353]">
                  {content.descriptionParts.bold1}
                </b>
                {content.descriptionParts.between}
                <b className="font-bold text-[#535353]">
                  {content.descriptionParts.bold2}
                </b>
                {content.descriptionParts.afterBold2}
              </p>
            </div>
          </div>

          <PartnerTierPyramid note={content.note} rows={content.rows} />
        </div>
      </Container>
    </section>
  );
}
