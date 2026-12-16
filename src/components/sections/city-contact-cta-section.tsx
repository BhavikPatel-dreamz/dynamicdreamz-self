import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/class-names";
import { formatBrText } from "@/lib/text-formatting";

export type CityContactCtaAction = {
  label: string;
  href: string;
};

export type CityContactCtaContent = {
  heading: string | readonly string[];
  paragraph: string | readonly string[];
  primaryCta: CityContactCtaAction;
  secondaryCta: CityContactCtaAction;
};

export type CityContactCtaSectionProps = {
  content: CityContactCtaContent;
  sectionId?: string;
  className?: string;
};

export function CityContactCtaSection({
  content,
  sectionId,
  className,
}: CityContactCtaSectionProps) {
  return (
    <section
      id={sectionId}
      className={cn(
        "dd-city-cta bg-white pt-0 pb-20 max-[992px]:pb-[50px]",
        className,
      )}
      data-section="city-contact-cta"
    >
      <Container>
        <div className="dd-city-cta__box rounded-[30px] border-[1.5px] border-[rgba(23,30,22,0.1)] bg-[#eff4ef] px-[30px] py-10 max-[992px]:rounded-[20px] max-[992px]:px-5 max-[992px]:py-[30px] max-[768px]:p-5">
          <h2 className="mb-3 font-montreal-medium text-[35px] leading-[1.4] font-normal tracking-normal text-ink max-[1200px]:text-[30px] max-[768px]:text-2xl max-[768px]:leading-[1.3]">
            {formatBrText(content.heading)}
          </h2>
          <div className="dd-city-cta__text">
            <p className="m-0 font-montserrat text-base leading-7 font-medium text-[#535353] max-[1200px]:text-sm max-[1200px]:leading-6">
              {formatBrText(
                content.paragraph,
                undefined,
                "font-medium text-brand-red no-underline transition-colors duration-300 hover:text-[#252c15]",
              )}
            </p>
          </div>
          <div className="dd-city-cta__actions mt-[15px] flex flex-wrap gap-3">
            <ButtonLink external href={content.primaryCta.href} variant="primary">
              {content.primaryCta.label}
            </ButtonLink>
            <ButtonLink external href={content.secondaryCta.href} variant="outline">
              {content.secondaryCta.label}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
