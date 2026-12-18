import type { HappyClientTestimonialItem } from "@/components/sections/happy-client-card";
import { HappyClientCarousel } from "@/components/sections/happy-client-carousel";
import { Container } from "@/components/ui/container";
import { SplitSectionHeading } from "@/components/ui/split-section-heading";
import { sharedUiCopy } from "@/content/common";
import { shopifyPlusAgencyTestimonials } from "@/content/shopify-plus-agency";
import { cn } from "@/lib/class-names";

export type { HappyClientTestimonialItem };

export type HappyClientSectionProps = {
  heading?: string | readonly string[];
  headingHighlight?: string;
  description?: string | readonly string[];
  eyebrow?: string;
  items?: readonly HappyClientTestimonialItem[];
  controlsLabels?: { ariaLabel: string; previous: string; next: string };
  variant?: "client-stories" | "founder-stories";
  className?: string;
  hasTopPadding?: boolean;
  id?: string;
};

export function HappyClientSection({
  heading = shopifyPlusAgencyTestimonials.heading,
  headingHighlight,
  description = shopifyPlusAgencyTestimonials.description,
  eyebrow = sharedUiCopy.testimonials.eyebrow,
  items = shopifyPlusAgencyTestimonials.items,
  controlsLabels = sharedUiCopy.testimonials,
  variant,
  className,
  hasTopPadding = false,
  id = "client-testimonials",
}: HappyClientSectionProps = {}) {
  const carouselAriaLabel = controlsLabels.ariaLabel;
  const isWhite = variant === "client-stories";
  const isFounderStories = variant === "founder-stories";

  return (
    <section
      className={cn(
        "happy-client-sec overflow-hidden",
        isFounderStories
          ? "spe-new-york bg-white py-20 max-[992px]:py-[50px]"
          : hasTopPadding
            ? "py-20 max-[992px]:py-15 max-[768px]:py-10"
            : "pt-0 pb-20 max-[992px]:pt-0 max-[992px]:pb-15 max-[768px]:pt-0 max-[768px]:pb-10",
        isWhite ? "bg-white" : undefined,
        className,
      )}
      data-section="testimonials"
      id={id}
    >
      <Container>
        <SplitSectionHeading
          description={description}
          eyebrow={eyebrow}
          eyebrowClassName={isFounderStories ? "text-[#ad5151]!" : undefined}
          eyebrowHideLine={isFounderStories}
          heading={heading}
          headingAccent={headingHighlight}
          pClassName={
            isFounderStories
              ? "ml-auto! max-w-[400px]! text-[19px]! leading-[1.55]! max-[1200px]:text-[14px]! max-[1200px]:leading-6! max-[992px]:ml-0! max-[992px]:max-w-full!"
              : undefined
          }
          textColumnClassName={isFounderStories ? "max-[992px]:w-full!" : undefined}
          titleClassName={
            isFounderStories
              ? "[&_h2]:text-[clamp(36px,4.4vw,62px)]! [&_h2]:leading-[1.05]! [&_h2]:tracking-[-0.03em]!"
              : undefined
          }
          variant="left"
        />
        <div data-aos="fade-up">
          <HappyClientCarousel
            ariaLabel={carouselAriaLabel}
            controls={{ nextLabel: controlsLabels.next, previousLabel: controlsLabels.previous }}
            items={items}
          />
        </div>
      </Container>
    </section>
  );
}
