import styles from "@/components/sections/lp/partner-check-hero-section.module.css";
import { PartnerCheckCard } from "@/components/sections/lp/partner-check-card";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import type { PartnerCheckHeroContent } from "@/content/shopify-plus-experts-new-york";
import { cn } from "@/lib/class-names";

export type PartnerCheckHeroSectionProps = {
  content: PartnerCheckHeroContent;
  className?: string;
};

export function PartnerCheckHeroSection({
  content,
  className,
}: PartnerCheckHeroSectionProps) {
  return (
    <section
      className={cn(
        "hero-new-section relative overflow-hidden bg-[#f7f4e9] pt-[91px] pb-[130px] max-[992px]:pt-16 max-[768px]:pb-[70px]",
        className,
      )}
    >
      <Container variant="compactMobile" className="max-[576px]:!px-0">
        <div className="wrapper flex flex-wrap items-center justify-between">
          <div className="left-col flex w-[51%] flex-col items-start justify-center py-[60px] max-[1400px]:w-1/2 max-[1200px]:w-full max-[1200px]:pb-[30px] max-[1200px]:text-center max-[992px]:px-[calc((100%-680px)/2)] max-[992px]:py-10 max-[768px]:px-[calc((100%-500px)/2)] max-[576px]:px-5">
            <div className="hero-content max-w-[600px] max-[1200px]:mx-auto max-[992px]:mx-10 max-[1200px]:max-w-[620px] max-[768px]:mx-0 max-[768px]:text-left">
              <div
                className={cn(
                  "eyebrow inline-flex w-fit flex-nowrap items-center gap-2.5 overflow-visible rounded-[30px] border border-[rgba(40,40,40,0.1)] bg-white px-4 py-[9px] mb-[15px] text-[12px] font-bold tracking-[0.1em] text-[#282828] uppercase max-[768px]:mb-0 max-[768px]:text-[10px]",
                  styles.eyebrowPulse,
                )}
              >
                <span>{content.eyebrow}</span>
              </div>

              <h1 className="mt-[26px] mb-2.5 font-montreal-medium text-[clamp(40px,5vw,70px)] leading-[1.04] font-normal tracking-[-0.03em] text-[#282828]">
                {content.title}{" "}
                <span className="block text-[#ad5151] max-[1200px]:inline-block">
                  {content.titleHighlight}
                </span>
              </h1>

              <h2 className="mt-[6px] mb-[26px] font-montreal-medium text-[clamp(30px,3.8vw,54px)] leading-[1.08] font-normal tracking-[-0.025em] text-[#5a5a52] max-[768px]:mt-[15px] max-[768px]:mb-5 max-[768px]:text-[26px]">
                {content.subtitle}
              </h2>

              <span className="h4 mb-5 block font-montserrat text-[20px] leading-[28px] max-[1200px]:leading-[24px] font-semibold text-[#282828] max-[768px]:text-[18px]">
                {content.lead}
              </span>

              <div className="btn-group btn-note flex items-center gap-5 pt-2.5 max-[1200px]:justify-center max-[768px]:flex-col max-[768px]:items-start max-[768px]:justify-start">
                <ButtonLink
                  aria-label={content.ctaLabel}
                  href={content.ctaHref}
                  variant="primary"
                  className="max-[992px]:px-5 max-[992px]:py-3"
                >
                  {content.ctaLabel}
                </ButtonLink>
                <p className="m-0 font-montserrat text-[14px] leading-[24px] font-medium text-[#535353]">
                  {content.ctaNote}
                </p>
              </div>
            </div>
          </div>

          <div className="right-col block w-[43.182%] max-[1400px]:w-[43%] max-[1200px]:mx-auto max-[1200px]:mb-[60px] max-[1200px]:w-[60%] max-[992px]:mb-10 max-[992px]:w-full max-[992px]:px-[calc((100%-680px)/2)] max-[768px]:px-[calc((100%-500px)/2)] max-[576px]:px-5">
            <PartnerCheckCard
              checks={content.checks}
              headerLeft={content.cardHeaderLeft}
              headerRight={content.cardHeaderRight}
              scrollTargetId={content.scrollTargetId}
            />
          </div>
        </div>
      </Container>

      <svg
        aria-hidden="true"
        className="sky pointer-events-none absolute bottom-0 left-0 block h-[190px] w-full object-cover max-[1400px]:h-[150px] max-[768px]:h-[120px]"
        preserveAspectRatio="none"
        viewBox="0 0 1440 190"
      >
        <path
          d="M0 150 H60 V120 H95 V150 H130 V100 H170 V150 H200 V130 H240 V90 H262 V60 H270 V30 H274 V60 H282 V90 H304 V150 H340 V115 H380 V150 H420 V80 H470 V150 H500 V125 H540 V150 H580 V105 H610 V70 H640 V105 H670 V150 H720 V120 H760 V150 H800 V95 H840 V150 H870 V60 H890 V40 H900 V12 H904 V40 H914 V60 H934 V150 H970 V118 H1010 V150 H1050 V88 H1095 V150 H1130 V125 H1170 V150 H1210 V100 H1240 V75 H1270 V100 H1300 V150 H1340 V120 H1380 V150 H1440 V190 H0 Z"
          fill="#efe9d6"
        />
        <path
          className="ln"
          d="M0 150 H60 V120 H95 V150 H130 V100 H170 V150 H200 V130 H240 V90 H262 V60 H270 V30 H274 V60 H282 V90 H304 V150 H340 V115 H380 V150 H420 V80 H470 V150 H500 V125 H540 V150 H580 V105 H610 V70 H640 V105 H670 V150 H720 V120 H760 V150 H800 V95 H840 V150 H870 V60 H890 V40 H900 V12 H904 V40 H914 V60 H934 V150 H970 V118 H1010 V150 H1050 V88 H1095 V150 H1130 V125 H1170 V150 H1210 V100 H1240 V75 H1270 V100 H1300 V150 H1340 V120 H1380 V150 H1440"
          fill="none"
          stroke="#d6ceb4"
          strokeWidth={2}
        />
      </svg>
    </section>
  );
}
