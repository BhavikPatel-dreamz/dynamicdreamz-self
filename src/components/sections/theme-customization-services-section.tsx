import Image from "next/image";
import type { ReactNode } from "react";

import { Container } from "@/components/ui/container";
import { SplitSectionHeading } from "@/components/ui/split-section-heading";
import { cn } from "@/lib/class-names";
import { formatBrText } from "@/lib/text-formatting";
import { resolveMobileAppIcon, resolveThemeIcon } from "@/lib/theme-icon-resolver";

export type ThemeCustomizationBox = {
  number?: string;
  icon?: ReactNode | string;
  iconAlt?: string;
  iconWrapperClassName?: string;
  title: string | readonly string[];
  badge?: string;
  description?: string | readonly string[];
};

export type ThemeCustomizationServicesContent = {
  eyebrow?: string;
  heading: string | readonly string[];
  description?: string | readonly string[];
  boxes: readonly ThemeCustomizationBox[];
  bottomNote?: string;
};

export type ThemeCustomizationServicesSectionProps = {
  className?: string;
  content: ThemeCustomizationServicesContent;
  id?: string;
  isRoundedNumber?: boolean;
  boxLayout?: "cards" | "bordered-flat";
  variant?: "green" | "yellow" | "transparent";
};

export function ThemeCustomizationServicesSection({
  className,
  content,
  id,
  variant = "green",
  isRoundedNumber,
  boxLayout = "cards",
}: ThemeCustomizationServicesSectionProps) {
  const isBorderedFlat = boxLayout === "bordered-flat";
  const isPt0 = className?.includes("pt-0");
  const isPb0 = className?.includes("pb-0");
  const paddingClass = isPt0 && isPb0
    ? "pt-0 pb-0 max-[992px]:pt-0 max-[992px]:pb-0 max-[768px]:pt-0 max-[768px]:pb-0"
    : isPt0
    ? "pt-0 pb-20 max-[992px]:pt-0 max-[992px]:pb-15 max-[768px]:pt-0 max-[768px]:pb-10"
    : isPb0
    ? "pt-20 pb-0 max-[992px]:pt-15 max-[992px]:pb-0 max-[768px]:pt-10 max-[768px]:pb-0"
    : "py-20 max-[992px]:py-15 max-[768px]:py-10";

  return (
    <section
      className={cn(
        "theme-customization-services",
        isBorderedFlat && "three-col-not-icon-sec",
        variant === "transparent" ? "transparent bg-transparent" : undefined,
        paddingClass,
        variant === "green"
          ? "green bg-[#eff4ef]"
          : variant === "yellow"
            ? "yellow bg-[#fafaf7]"
            : undefined,
        className,
      )}
      id={id}
    >
      <Container>
        <SplitSectionHeading
          description={content.description}
          eyebrow={content.eyebrow}
          heading={content.heading}
          variant="left"
        />

        <div
          className={cn(
            "wrapper grid grid-cols-3",
            isBorderedFlat
              ? "gap-0 max-[992px]:grid-cols-1"
              : "gap-4 max-[1200px]:grid-cols-2 max-[768px]:flex max-[768px]:flex-col max-[768px]:gap-4",
          )}
        >
          {content.boxes.map((box, idx) => {
            const resolvedIcon = isBorderedFlat
              ? null
              : typeof box.icon === "string" &&
                  (box.icon.startsWith("/") || box.icon.startsWith("http")) ? (
                  <Image
                    src={box.icon}
                    alt={box.iconAlt ?? ""}
                    width={24}
                    height={24}
                    className="object-contain"
                  />
                ) : typeof box.icon === "string" ? (
                  resolveThemeIcon(box.icon) || resolveMobileAppIcon(box.icon) || box.icon
                ) : box.icon ??
                  (!box.number
                    ? resolveMobileAppIcon(
                        typeof box.title === "string"
                          ? box.title
                          : Array.isArray(box.title)
                          ? box.title.join(" ")
                          : null,
                      )
                    : null);

            return (
              <div
                className={cn(
                  "box border border-[rgba(40,40,40,0.11)] bg-white p-[25px] max-[992px]:p-5",
                  isBorderedFlat
                    ? "rounded-none [&:not(:last-child)]:border-r-0 max-[992px]:[&:not(:last-child)]:border-r max-[992px]:[&:not(:last-child)]:border-b-0"
                    : "rounded-[20px]",
                )}
                data-aos="fade-up"
                key={`tc-box-${idx}-${box.number || (typeof box.title === "string" ? box.title : Array.isArray(box.title) ? box.title.join(" ") : idx)}`}
              >
                {resolvedIcon ? (
                  <div
                    className={cn(
                      "icon mb-[15px] flex font-montserrat text-sm font-medium text-brand-red",
                      box.iconWrapperClassName,
                    )}
                  >
                    {resolvedIcon}
                  </div>
                ) : !isBorderedFlat && box.number && !isRoundedNumber ? (
                  <div className="number">
                    <span className="mb-5 flex size-[34px] items-center justify-center rounded-full bg-[#fbefd7] font-montserrat text-[10px] font-bold text-brand-red max-[992px]:mb-3">
                      {box.number}
                    </span>
                  </div>
                ) : !isBorderedFlat && box.number && isRoundedNumber ? (
                  <div className="icon mb-[15px] flex font-montserrat text-sm font-medium text-brand-red pb-2.5">
                    {box.number}
                  </div>
                ) : null}
              <h3 className="mb-2 font-montreal-medium text-[20px] font-normal leading-[28.8px] text-[#282828] max-[992px]:text-lg">
                {formatBrText(box.title)}
                {box.badge ? (
                  <span className="mt-2.5 mb-[5px] inline-block rounded-[30px] bg-[rgba(173,81,81,0.05)] px-[12.5px] py-[5.5px] font-montserrat text-xs font-bold uppercase leading-none text-[#ad5151] max-[768px]:text-[11px] max-[768px]:px-[13.5px] max-[768px]:py-[6.5px]">
                    {box.badge}
                  </span>
                ) : null}
              </h3>
              {box.description ? (
                <p className="font-sans text-sm font-normal leading-[24px] text-[#535353]">
                  {formatBrText(
                    box.description,
                    undefined,
                    "text-[#ad5151] underline transition-colors duration-300 hover:text-ink",
                  )}
                </p>
              ) : null}
            </div>
          );
        })}
        </div>

        {/* Live template always renders `.bottom-text` (margin-top: 20px), even when empty. */}
        <div className="bottom-text mt-5 font-sans text-[#535353] [&:has(.btn)]:text-center [&:has(a)]:text-center" data-aos="fade-up">
          {content.bottomNote ? <p className="font-medium">{formatBrText(content.bottomNote)}</p> : null}
        </div>
      </Container>
    </section>
  );
}
