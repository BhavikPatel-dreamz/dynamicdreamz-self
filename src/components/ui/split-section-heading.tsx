import { Eyebrow } from "@/components/ui/eyebrow";
import { cn } from "@/lib/class-names";
import { formatBrText } from "@/lib/text-formatting";

export type SplitSectionHeadingProps = {
  heading: string | readonly string[];
  headingAccent?: string;
  description?: string | readonly string[];
  paragraphs?: readonly string[];
  headingId?: string;
  eyebrow?: string;
  eyebrowClassName?: string;
  eyebrowHideLine?: boolean;
  className?: string;
  titleClassName?: string;
  titleColumnClassName?: string;
  textClassName?: string;
  textColumnClassName?: string;
  pClassName?: string;
  dark?: boolean;
  variant?: "centered" | "default" | "portfolio" | "services" | "left";
  preserveBreaks?: boolean;
  headingBrClassName?: string;
  aosAnimation?: string;
};

function removeBreakTags(text: string | readonly string[]) {
  if (typeof text !== "string") return text.join(" ");
  return text.replace(/<br\s*\/?>/gi, " ");
}

export function SplitSectionHeading({
  heading,
  headingAccent,
  description,
  paragraphs,
  headingId,
  eyebrow,
  eyebrowClassName,
  eyebrowHideLine = false,
  className,
  titleClassName,
  titleColumnClassName,
  textClassName,
  textColumnClassName,
  pClassName,
  dark = false,
  variant = "default",
  preserveBreaks,
  headingBrClassName,
  aosAnimation = "fade-up",
}: SplitSectionHeadingProps) {
  const shouldPreserve = preserveBreaks ?? Array.isArray(heading);
  const brClass = headingBrClassName ?? (shouldPreserve ? (preserveBreaks ? "max-[389px]:hidden" : "max-[1200px]:hidden") : "max-[1200px]:hidden");
   const rawBody = paragraphs ?? (description ? (Array.isArray(description) ? description : [description]) : []);
  const body = rawBody.filter((item) => item.trim().length > 0);
  const services = variant === "services";
  const portfolio = variant === "portfolio";
  const leftAligned = variant === "left";

  if (variant === "centered") {
    return (
      <header
        className={cn("section_title_with_eyebrow mx-auto mb-10 max-w-[840px] text-center max-[992px]:mb-[30px]", className)}
        data-aos={aosAnimation || undefined}
      >
        {eyebrow ? (
          <div className="mb-4 flex justify-center">
            <Eyebrow
              align="center"
              as="span"
              className={cn(eyebrowClassName)}
              lineThickness="thin"
              tone={dark ? "inverse" : undefined}
            >
              {eyebrow}
            </Eyebrow>
          </div>
        ) : null}
        <h2
          className={cn(
            "font-montreal-medium text-[35px] font-normal leading-[49px] tracking-normal max-[1200px]:text-[30px] max-[1200px]:leading-10 max-[992px]:text-[30px] max-[992px]:leading-10 max-[768px]:text-2xl max-[768px]:leading-[33.24px]",
            dark ? "text-white" : "text-ink",
            titleClassName,
          )}
          id={headingId}
        >
          {formatBrText(heading, brClass || undefined)}
        </h2>
        {body.length > 0 ? (
          <div className={textClassName}>
            {body.map((paragraph) => (
              <p
                className={cn(
                  "mt-2.5 font-sans text-base font-medium leading-7 text-[#535353] max-[1200px]:text-sm max-[1200px]:leading-6",
                  dark && "text-white/80", pClassName
                )}
                key={paragraph}
              >
                {formatBrText(paragraph, "max-[1200px]:hidden")}
              </p>
            ))}
          </div>
        ) : null}
      </header>
    );
  }

  return (
    <header
      className={cn(
        "section_title_with_eyebrow mb-10 flex items-end justify-between gap-10 max-[1200px]:gap-6 max-[992px]:mb-[30px] max-[992px]:flex-col max-[992px]:gap-2.5",
        services || leftAligned || portfolio
          ? "max-[992px]:items-start max-[992px]:text-left max-[992px]:gap-0"
          : "max-[992px]:text-center",
        className,
      )}
      data-aos={aosAnimation || undefined}
    >
      <div
        className={cn(
          titleColumnClassName ??
          // Live `.section_title_with_eyebrow .title` is 44% wide until 991px.
          (portfolio && "w-[50%] max-[1200px]:w-[44%]"),
          // Live `.title` is a 14px/24px block. Its line box is the strut the
          // inline-flex `.eyebrow` aligns to, which produces the live 4px gap
          // between the title box and the eyebrow.
          "text-[14px] leading-6",
          body.length > 0 ? "w-[44%] max-[992px]:w-full" : "w-[44%] max-[1200px]:w-full",
          titleClassName,
        )}
      >
        {eyebrow ? (
          <Eyebrow
            align="start"
            // Live `.eyebrow` is `display: inline-flex`, which keeps the inline
            // baseline gap that the live heading block measures (title 4185px →
            // eyebrow 4189px at 1440px). Live margin-bottom is 16px.
            as="span"
            className={cn("mb-4", eyebrowClassName)}
            hideLine={eyebrowHideLine}
            lineThickness="thin"
            tone={dark ? "inverse" : undefined}
          >
            {eyebrow}
          </Eyebrow>
        ) : null}
        <h2
          className={cn(
            "font-montreal-medium text-[35px] font-normal leading-[49px] tracking-normal max-[1200px]:text-[30px] max-[1200px]:leading-[42px] max-[768px]:text-2xl max-[768px]:leading-[31.2px]",
            dark ? "text-white" : "text-ink",
          )}
          id={headingId}
        >
          {formatBrText(
            shouldPreserve ? heading : removeBreakTags(heading),
            brClass || undefined,
          )}
          {headingAccent ? (
            <>
              {" "}
              <span className="text-brand-red">{headingAccent}</span>
            </>
          ) : null}
        </h2>
      </div>
      {body.length > 0 ? (
        <div
          className={cn(
            textColumnClassName ??
            // Live `.section_title_with_eyebrow .section_text` is 48.3% (50% ≤1199px).
            "w-[48.3%] max-[1200px]:w-[50%]",
            "max-[992px]:w-full",
            textClassName,
          )}
        >
          {body.map((paragraph) => (
            <p
              className={cn(
                "not-last:mb-[15px]",
                services || leftAligned
                  ? "font-sans text-[16px] text-sm font-medium leading-7 max-[1200px]:text-sm max-[1200px]:leading-6 max-[768px]:leading-6"
                  : portfolio
                    ? "font-sans text-[16px] font-medium leading-7 max-[1200px]:text-sm max-[1200px]:leading-6 max-[992px]:text-sm max-[992px]:leading-[24px] max-[768px]:text-sm max-[768px]:leading-6"
                    : "font-sans text-base font-medium leading-7 max-[1200px]:text-sm max-[1200px]:leading-6 not-last:mb-2.5",
                dark ? "text-white" : "text-muted", pClassName
              )}  
              key={paragraph}
            >
              {formatBrText(
                preserveBreaks ? paragraph : removeBreakTags(paragraph),
                "max-[1200px]:hidden",
                "text-[#252c15] underline hover:text-[#ad5151]"
              )}
            </p>
          ))}
        </div>
      ) : null}
    </header>
  );
}
