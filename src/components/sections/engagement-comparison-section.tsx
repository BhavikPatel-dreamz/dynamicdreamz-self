import { Container } from "@/components/ui/container";
import { SplitSectionHeading } from "@/components/ui/split-section-heading";
import { cn } from "@/lib/class-names";

export type EngagementComparisonRow = {
  model: string;
  rate: string;
  scope: string;
  bestFor: string;
};

export type EngagementComparisonContent = {
  eyebrow?: string;
  heading: string | readonly string[];
  description?: string | readonly string[];
  headers: readonly string[];
  rows: readonly EngagementComparisonRow[];
  note?: string;
};

export type EngagementComparisonSectionProps = {
  content: EngagementComparisonContent;
  id?: string;
  background?: "white" | "warm" | "cream" | "pista";
  className?: string;
};

const backgroundClassMap: Record<
  NonNullable<EngagementComparisonSectionProps["background"]>,
  string
> = {
  white: "bg-white",
  warm: "bg-[#fafaf7]",
  cream: "bg-[#f7f4e9]",
  pista: "bg-[#eff4ef]",
};

/**
 * Generalized semantic comparison table for engagement models, rates, scope,
 * and best-fit scenarios across agency and delivery pages.
 */
export function EngagementComparisonSection({
  content,
  id = "engagement-comparison",
  background = "cream",
  className,
}: EngagementComparisonSectionProps) {
  return (
    <section
      aria-labelledby={`${id}-heading`}
      className={cn(
        "engagement-comparison-section overflow-x-clip py-20 max-[992px]:py-15 max-[768px]:py-10",
        backgroundClassMap[background],
        className,
      )}
      data-section="engagement-comparison"
      id={id}
    >
      <Container>
        <SplitSectionHeading
          className="mb-[50px] max-[992px]:mb-[30px]"
          description={content.description}
          eyebrow={content.eyebrow}
          heading={content.heading}
          headingId={`${id}-heading`}
          variant="left"
        />

        <div
          className="w-full max-w-full min-w-0 overflow-hidden rounded-[24px] border border-[rgba(0,0,0,0.10)] bg-white"
          data-aos="fade-up"
        >
          <div className="w-full max-w-full min-w-0 overflow-x-auto max-[992px]:overflow-x-scroll touch-pan-x overscroll-x-contain scrollbar-thin [scrollbar-width:thin] [-webkit-overflow-scrolling:touch] max-[992px]:[&::-webkit-scrollbar]:h-[6px] max-[992px]:[&::-webkit-scrollbar-track]:bg-[#eee] max-[992px]:[&::-webkit-scrollbar-thumb]:bg-[#999] max-[992px]:[&::-webkit-scrollbar-thumb]:rounded-[10px]">
            <table className="w-full min-w-[760px] border-separate border-spacing-0 bg-white text-left">
              <thead>
                <tr>
                  {content.headers.map((header) => (
                    <th
                      className="border-b border-[rgba(0,0,0,0.10)] bg-[#FAFAF7] px-6 py-[18px] font-montserrat text-xs font-bold uppercase tracking-[0.06em] text-[#282828] whitespace-nowrap max-[992px]:px-4 max-[992px]:py-3.5"
                      key={header}
                      scope="col"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {content.rows.map((row, idx) => {
                  const isLastRow = idx === content.rows.length - 1;
                  const cellBorderClass = isLastRow
                    ? "border-b-0"
                    : "border-b border-[rgba(0,0,0,0.10)]";

                  return (
                    <tr className="transition-colors hover:bg-[#fafaf7]/60" key={row.model}>
                      <th
                        className={cn(
                          "px-6 py-5 align-top font-montreal-medium text-base font-medium leading-6 text-ink whitespace-nowrap max-[992px]:px-4 max-[992px]:py-4 max-[768px]:text-sm",
                          cellBorderClass,
                        )}
                        scope="row"
                      >
                        {row.model}
                      </th>
                      <td
                        className={cn(
                          "px-6 py-5 align-top max-[992px]:px-4 max-[992px]:py-4",
                          cellBorderClass,
                        )}
                      >
                        <span className="inline-flex items-center rounded-[30px] bg-[rgba(173,81,81,0.08)] px-3 py-1.5 font-montserrat text-xs font-bold leading-none text-[#ad5151] whitespace-nowrap">
                          {row.rate}
                        </span>
                      </td>
                      <td
                        className={cn(
                          "px-6 py-5 align-top font-sans text-sm font-normal leading-6 text-[#535353] max-[992px]:px-4 max-[992px]:py-4",
                          cellBorderClass,
                        )}
                      >
                        {row.scope}
                      </td>
                      <td
                        className={cn(
                          "px-6 py-5 align-top font-sans text-sm font-medium leading-6 text-[#282828] max-[992px]:px-4 max-[992px]:py-4",
                          cellBorderClass,
                        )}
                      >
                        {row.bestFor}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {content.note ? (
          <p className="mt-5 font-sans text-sm font-medium leading-6 text-[#535353]">
            {content.note}
          </p>
        ) : null}
      </Container>
    </section>
  );
}
