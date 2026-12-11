import { Container } from "@/components/ui/container";
import { cn } from "@/lib/class-names";
import { formatBrText } from "@/lib/text-formatting";

export type TextBoxSectionProps = {
  heading: string | readonly string[];
  text?: string | readonly string[];
  paragraphs?: readonly (string | readonly string[])[];
  subheading?: string;
  listItems?: readonly string[];
  variant?: "green" | "cream";
  hasBottomPadding?: boolean;
  sectionId?: string;
  className?: string;
};

export function TextBoxSection({
  heading,
  text,
  paragraphs,
  subheading,
  listItems,
  variant = "green",
  hasBottomPadding = false,
  sectionId,
  className,
}: TextBoxSectionProps) {
  const contentParagraphs = paragraphs ?? (text ? [text] : []);
  const hasCustomPadding = Boolean(className && /\b(pt-|pb-|py-)/.test(className));
  const paddingClass = hasCustomPadding
    ? undefined
    : cn(
        "pt-20 max-[992px]:pt-15 max-[768px]:pt-10",
        hasBottomPadding
          ? "pb-20 max-[992px]:pb-15 max-[768px]:pb-10"
          : "pb-0 max-[992px]:pb-0 max-[768px]:pb-0",
      );
  const boxBackground = variant === "cream" ? "bg-[#f7f4e9]" : "bg-[#eff4ef]";

  return (
    <section
      id={sectionId}
      className={cn("single-text-box-sec", paddingClass, className)}
      data-section="single-text-box"
    >
      <Container>
        <div
          data-aos="fade-up"
          className={cn(
            "text-box-wrap text-center rounded-[30px] border-[1.5px] border-[rgba(23,30,22,0.1)] p-10 max-[768px]:p-5",
            boxBackground,
          )}
        >
          <div className="title mb-3">
            <h2 className="text-center font-montreal-medium text-[30px] font-normal leading-[42px] tracking-normal text-ink min-[1200px]:text-[35px] min-[1200px]:leading-[49px] max-[768px]:text-2xl max-[768px]:leading-8">
              {formatBrText(heading)}
            </h2>
          </div>
          <div className="text m-0">
            {contentParagraphs.map((paragraph, index) => (
              <p
                className="single-text-box-desc mb-[15px] text-center font-montserrat text-sm font-normal leading-6 text-[#535353] last:mb-0 max-[992px]:text-sm max-[992px]:leading-[27px] [&_a]:font-medium [&_a]:text-ink [&_a]:underline [&_a]:decoration-ink/35 [&_a]:underline-offset-2 [&_a:hover]:text-brand-red"
                key={index}
              >
                {formatBrText(paragraph)}
              </p>
            ))}
            {subheading ? (
              <h3 className="mt-8 mb-2.5 text-center font-montreal-medium text-[18px] font-normal leading-[34.2px] text-ink">
                {subheading}
              </h3>
            ) : null}
            {listItems && listItems.length > 0 ? (
              <ul className="mx-auto w-fit list-disc text-left">
                {listItems.map((item, index) => (
                  <li
                    className="mx-auto mb-[15px] w-fit text-[16px] font-medium leading-[34.2px] text-[#535353] last:mb-0 max-[768px]:text-sm max-[768px]:leading-7"
                    key={index}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
