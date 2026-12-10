import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextArrowLink } from "@/components/ui/text-arrow-link";
import { homeSectionCopy } from "@/content/home";
import { cn } from "@/lib/class-names";

export type WhiteLabelPartnerContent = {
  eyebrow?: string;
  title?: string;
  description?: string;
  bullets?: readonly string[];
  ctaLabel?: string;
  ctaHref?: string;
};

export type WhiteLabelPartnerSectionProps = {
  content?: WhiteLabelPartnerContent;
  variant?: "default" | "flex-wrap";
  headingId?: string;
};

export function WhiteLabelPartnerSection({
  content,
  variant = "default",
  headingId = "white-label-partner-title",
}: WhiteLabelPartnerSectionProps = {}) {
  const isFlexWrap = variant === "flex-wrap";
  const eyebrow = isFlexWrap
    ? content?.eyebrow
    : (content?.eyebrow ?? homeSectionCopy.whiteLabelPartnerEyebrow);
  const title = isFlexWrap
    ? content?.title
    : (content?.title ?? homeSectionCopy.whiteLabelPartnerTitle);
  const description = isFlexWrap
    ? content?.description
    : (content?.description ?? homeSectionCopy.whiteLabelPartnerDescription);
  const bullets = isFlexWrap
    ? (content?.bullets ?? [])
    : content?.bullets && content.bullets.length > 0
      ? content.bullets
      : homeSectionCopy.whiteLabelPartnerBullets;
  const ctaLabel = isFlexWrap
    ? content?.ctaLabel
    : (content?.ctaLabel ?? homeSectionCopy.agencyPartnershipCta);
  const ctaHref = isFlexWrap
    ? content?.ctaHref
    : (content?.ctaHref || homeSectionCopy.agencyPartnershipCtaHref);

  return (
    <section
      className={cn(
        "wlp-banner pb-0",
        isFlexWrap
          ? "flex-wrapp pt-20 max-[992px]:pt-12.5"
          : "lg:pt-20 pt-12.5",
      )}
      aria-labelledby={title ? headingId : undefined}
    >
      <Container>
        <div
          data-aos="fade-up"
          className={cn(
            "wrapper flex items-center justify-between rounded-[30px] border-[1.5px] bg-[#eff4ef] p-[40px_32px_32px]",
            isFlexWrap
              ? "flex-wrap gap-[15px] border-[#171e161a] max-[992px]:rounded-[20px] max-[992px]:p-[30px] max-[768px]:p-5"
              : "gap-8 border-[#1920191a] max-[1200px]:flex-wrap max-[1200px]:gap-0 max-[1200px]:rounded-[20px] max-[1200px]:p-[30px] max-[768px]:p-5",
          )}
        >
          <div
            className={cn(
              "wlp-banner-content",
              isFlexWrap
                ? "w-full max-w-full max-[1200px]:mb-5"
                : "max-w-[868px] max-[1439px]:max-w-[720px] max-[1200px]:max-w-full max-[1200px]:w-full max-[1200px]:mb-5 max-[768px]:mb-3.5",
            )}
          >
            {eyebrow ? (
              <span className="eyebrow mb-2 inline-block rounded-[50px] bg-ink px-2.5 py-[6.5px] text-center text-xs leading-none font-bold text-white uppercase">
                {eyebrow}
              </span>
            ) : null}
            {title ? (
              <SectionHeading
                id={headingId}
                unstyled={isFlexWrap}
                className={
                  isFlexWrap
                    ? "wlp-banner-title mb-3 font-montreal-medium text-[35px] leading-[49px] font-normal tracking-normal text-ink max-[992px]:text-[30px] max-[992px]:leading-[42px] max-[768px]:text-2xl max-[768px]:leading-[31.2px]"
                    : "wlp-banner-title mb-2.5"
                }
              >
                {title}
              </SectionHeading>
            ) : null}
            {description ? (
              <p
                className={cn(
                  "wlp-banner-description font-montserrat text-base leading-7 font-medium text-muted max-[1200px]:text-[14px] max-[1200px]:leading-[24px]",
                  bullets.length > 0 ? "mb-3.75" : "mb-0",
                )}
              >
                {description}
              </p>
            ) : null}
            {bullets.length > 0 ? (
              <div className="wlp-banner-tags flex flex-wrap gap-2">
                {bullets.map((tag) => (
                  <span
                    className="wlp-banner-tag rounded-[30px] border border-dark-green/10 bg-white px-3 py-[5.5px] text-center text-xs leading-none font-bold text-muted uppercase"
                    key={tag}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
          {ctaLabel && ctaHref ? (
            isFlexWrap ? (
              <div className="wlp-banner-action max-[1200px]:inline-flex">
                <TextArrowLink href={ctaHref} lineHeight="snug">
                  {ctaLabel}
                </TextArrowLink>
              </div>
            ) : (
              <ButtonLink
                className="btn-explore shrink-0 max-[1200px]:shrink-0 max-[1200px]:inline-flex max-[379px]:py-3 max-[379px]:px-5"
                variant="primary"
                href={ctaHref}
              >
                {ctaLabel}
              </ButtonLink>
            )
          ) : null}
        </div>
      </Container>
    </section>
  );
}
