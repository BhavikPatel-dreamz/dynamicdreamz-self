import Image from "next/image";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SplitSectionHeading } from "@/components/ui/split-section-heading";
import { cn } from "@/lib/class-names";
import { formatBrText } from "@/lib/text-formatting";

export type ThemeCustomizationApproachPoint =
  | string
  | {
      label: string;
      value: string;
      ratingImage?: {
        src: string;
        alt: string;
        width: number;
        height: number;
      };
    };

export type ThemeCustomizationApproachCard = {
  badge?: string;
  title?: string;
  description?: string | readonly string[];
  logo?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  points?: readonly ThemeCustomizationApproachPoint[];
  isHighlighted?: boolean;
};

export type ThemeCustomizationApproachQuoteBanner = {
  heading: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
};

export type ThemeCustomizationApproachContent = {
  eyebrow?: string;
  heading: string;
  description: string;
  approaches: readonly ThemeCustomizationApproachCard[];
  quoteBanner?: ThemeCustomizationApproachQuoteBanner;
};

export type ThemeCustomizationApproachSectionProps = {
  content: ThemeCustomizationApproachContent;
  className?: string;
  id?: string;
  variant?: "cards" | "bordered-prose";
};

function splitParagraphs(description?: string | readonly string[]): readonly string[] {
  if (!description) return [];
  if (Array.isArray(description)) {
    return description.map((p) => p.trim()).filter(Boolean);
  }
  return String(description)
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

export function ThemeCustomizationApproachSection({
  content,
  className,
  id,
  variant = "cards",
}: ThemeCustomizationApproachSectionProps) {
  const isBorderedProse = variant === "bordered-prose";

  return (
    <section
      className={cn(
        "choose-the-right-approach py-20 max-[992px]:py-15 max-[768px]:py-10",
        isBorderedProse && "two-col-border-sec",
        className,
      )}
      id={id}
    >
      <Container>
        <SplitSectionHeading
          className="mb-[50px]"
          description={content.description}
          eyebrow={content.eyebrow}
          heading={content.heading}
          variant="left"
        />

        <div
          className={cn(
            "wrapper grid",
            isBorderedProse
              ? "grid-cols-2 gap-0 max-[768px]:grid-cols-1"
              : "grid-cols-2 gap-4 max-[1200px]:block max-[1200px]:space-y-4",
          )}
          data-aos="fade-up"
        >
          {content.approaches.map((item, itemIdx) => {
            const cardKey =
              item.title ?? item.logo?.alt ?? `approach-${itemIdx}`;
            const paragraphs = splitParagraphs(item.description);
            const points = item.points ?? [];

            return (
              <div
                className={cn(
                  "block border border-[rgba(40,40,40,0.11)] p-[30px] pb-[18px] max-[768px]:p-6 max-[768px]:pb-3",
                  isBorderedProse
                    ? cn(
                        "rounded-none bg-transparent",
                        itemIdx === 0
                          ? "left-block"
                          : "right-block border-l-0 max-[768px]:border-l max-[768px]:border-t-0",
                      )
                    : cn(
                        "rounded-[24px] max-[768px]:rounded-[20px]",
                        item.isHighlighted
                          ? "left-block bg-[#eff4ef]"
                          : "right-block bg-white",
                      ),
                )}
                data-aos="fade-up"
                key={cardKey}
              >
                <div className="top-title">
                  {item.logo ? (
                    <div className="flex h-10 items-center">
                      <Image
                        alt={item.logo.alt}
                        className="h-10 w-auto"
                        height={item.logo.height}
                        src={item.logo.src}
                        width={item.logo.width}
                      />
                    </div>
                  ) : (
                    <>
                      {item.badge && (
                        <span className="mb-2.5 block font-montserrat text-sm font-medium uppercase tracking-[0.5px] text-[#ad5151]">
                          {item.badge}
                        </span>
                      )}
                      {item.title && (
                        <h3
                          className={cn(
                            "font-montreal-medium text-[20px] font-normal text-ink max-[768px]:text-lg",
                            isBorderedProse
                              ? "mb-3 leading-[28.8px]"
                              : "mb-2 font-display font-medium leading-tight",
                          )}
                        >
                          {item.title}
                        </h3>
                      )}
                      {paragraphs.map((paragraph, pIdx) => (
                        <p
                          className={cn(
                            "font-sans text-sm font-normal text-[#535353] not-last:mb-[15px] last:mb-0",
                            isBorderedProse ? "leading-6" : "leading-[22px]",
                          )}
                          key={`${cardKey}-p-${pIdx}`}
                        >
                          {formatBrText(
                            paragraph,
                            undefined,
                            "text-[#ad5151] underline transition-colors duration-300 hover:text-ink",
                          )}
                        </p>
                      ))}
                    </>
                  )}
                </div>

                {points.length > 0 ? (
                  <div className="bullet-points mt-[25px]">
                    <ul className="m-0 list-none p-0">
                      {points.map((point, pointIdx) => {
                        const isString = typeof point === "string";
                        const pointKey = isString ? point : point.label;
                        const hasRating =
                          !isString && Boolean(point.ratingImage);

                        return (
                          <li
                            className={cn(
                              "relative border-t border-[rgba(40,40,40,0.11)] py-3 pl-[22px] font-sans text-sm font-normal text-[#535353]",
                              hasRating && "flex items-center gap-[5px]",
                            )}
                            key={`${pointKey}-${pointIdx}`}
                          >
                            <svg
                              aria-hidden="true"
                              className="absolute left-0 top-3.5 size-4 shrink-0"
                              fill="none"
                              viewBox="0 0 16 16"
                            >
                              <path
                                d="M12.25 5L6.75 10.5L4 7.75"
                                stroke="#AD5151"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="1.2"
                              />
                            </svg>

                            {isString ? (
                              <span>{point}</span>
                            ) : hasRating ? (
                              <>
                                <strong className="font-bold text-[#535353]">
                                  {point.label}:
                                </strong>
                                <span className="rating-img inline-flex">
                                  <Image
                                    alt={point.ratingImage!.alt}
                                    className="max-w-[92px] h-auto"
                                    height={point.ratingImage!.height}
                                    src={point.ratingImage!.src}
                                    width={point.ratingImage!.width}
                                  />
                                </span>
                                <span>{point.value}</span>
                              </>
                            ) : (
                              <>
                                <strong className="font-bold text-[#535353]">
                                  {point.label}:
                                </strong>{" "}
                                <span>{point.value}</span>
                              </>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </Container>

      {content.quoteBanner?.heading ? (
        <div className="dd-mag-main">
          <Container>
            <div
              className="dd-mag-quote mt-6 flex flex-col items-start gap-[15px] rounded-[12px] bg-[#f8edda] p-[clamp(22px,3vw,40px)] max-[1200px]:gap-[18px]"
              data-aos="fade-up"
            >
              <div className="max-w-[770px]">
                <h3 className="m-0 mb-3 font-montreal-medium text-[20px] font-normal leading-[28.8px] text-ink">
                  {content.quoteBanner.heading}
                </h3>
                {content.quoteBanner.description ? (
                  <p className="m-0 font-sans text-sm font-normal leading-6 text-[#535353]">
                    {formatBrText(
                      content.quoteBanner.description,
                      undefined,
                      "text-[#ad5151] underline transition-colors duration-300 hover:text-ink",
                    )}
                  </p>
                ) : null}
              </div>
              {content.quoteBanner.ctaLabel && content.quoteBanner.ctaHref ? (
                <ButtonLink
                  className="flex-none"
                  href={content.quoteBanner.ctaHref}
                  variant="primary"
                >
                  {content.quoteBanner.ctaLabel}
                </ButtonLink>
              ) : null}
            </div>
          </Container>
        </div>
      ) : null}
    </section>
  );
}
