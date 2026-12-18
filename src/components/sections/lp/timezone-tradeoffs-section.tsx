import { Container } from "@/components/ui/container";
import type { TimezoneTradeoffsContent } from "@/content/shopify-plus-experts-new-york";
import { cn } from "@/lib/class-names";

export type TimezoneTradeoffsSectionProps = {
  content: TimezoneTradeoffsContent;
  className?: string;
};

function GreenCheckBox() {
  return (
    <div
      aria-hidden="true"
      className="tk mt-0.5 flex h-[30px] w-[30px] flex-none items-center justify-center rounded-[10px] bg-[#2f7a3d] max-[992px]:h-[25px] max-[992px]:w-[25px] max-[992px]:rounded-[6px]"
    >
      <svg
        aria-hidden="true"
        className="h-5 w-5 max-[992px]:h-[15px] max-[992px]:w-[15px]"
        fill="none"
        stroke="#fff"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={3}
        viewBox="0 0 24 24"
      >
        <path d="M20 6L9 17l-5-5" />
      </svg>
    </div>
  );
}

export function TimezoneTradeoffsSection({
  content,
  className,
}: TimezoneTradeoffsSectionProps) {
  return (
    <section
      className={cn(
        "catch_section bg-[#f7f4e9] py-20 max-[992px]:py-[50px]",
        className,
      )}
      id={content.sectionId}
    >
      <Container>
        <div className="wrap">
          <div
            className="section_title_with_eyebrow mb-10 flex flex-wrap items-end justify-between max-[992px]:mb-[30px] max-[992px]:flex-col max-[992px]:items-start max-[992px]:gap-2.5"
            data-aos="fade-up"
          >
            <div className="title w-[44%] max-[992px]:w-full">
              <div className="eyebrow mb-[15px] p-0 text-[14px] leading-[1.2] font-semibold tracking-normal text-[#ad5151] uppercase max-[1200px]:text-[12px] max-[768px]:text-[10px]">
                <span>{content.eyebrow}</span>
              </div>
              <h2 className="mt-4 font-montreal-medium text-[clamp(36px,4.4vw,62px)] leading-[1.05] font-normal tracking-[-0.03em] text-[#282828]">
                {content.heading}{" "}
                <span className="text-[#ad5151]">
                  {content.headingHighlight}
                </span>
              </h2>
            </div>

            <div className="section_text w-[48.3%] max-[1200px]:w-1/2 max-[992px]:w-full">
              <p className="ml-auto max-w-[400px] font-montserrat text-[19px] leading-[1.55] font-medium text-[#535353] max-[1200px]:text-[14px] max-[1200px]:leading-[24px] max-[992px]:ml-0 max-[992px]:max-w-full">
                {content.description}
              </p>
            </div>
          </div>

          <table
            className="tbl block w-full overflow-hidden rounded-[28px] bg-white shadow-[0_30px_70px_rgba(25,32,25,0.10),0_2px_6px_rgba(25,32,25,0.05)] max-[992px]:rounded-[16px]"
            data-aos="fade-up"
          >
            <thead className="block max-[767px]:hidden">
              <tr className="th grid grid-cols-[1fr_1.35fr] gap-4 border-b border-dashed border-[rgba(40,40,40,0.11)] px-[30px] py-5 text-left">
                <th
                  className="font-montserrat text-[13px] font-bold tracking-[0.12em] text-[#535353] uppercase"
                  scope="col"
                >
                  {content.giveUpColumnLabel}
                </th>
                <th
                  className="font-montserrat text-[13px] font-bold tracking-[0.12em] text-[#ad5151] uppercase"
                  scope="col"
                >
                  {content.insteadColumnLabel}
                </th>
              </tr>
            </thead>
            <tbody className="block">
              {content.rows.map((row) => (
                <tr
                  key={row.giveUp}
                  className="tr grid grid-cols-[1fr_1.35fr] items-center gap-4 border-b border-dashed border-[rgba(40,40,40,0.11)] px-[30px] py-5 last:border-b-0 max-[767px]:grid-cols-1 max-[767px]:gap-3 max-[767px]:p-5"
                >
                  <td className="give flex items-center gap-4 text-[18px] font-semibold text-[#8a8a7e] max-[992px]:gap-2.5 max-[992px]:text-[16px]">
                    <span
                      aria-hidden="true"
                      className="flex h-[30px] w-[30px] flex-none items-center justify-center rounded-full border-2 border-[#cfc8b2] max-[992px]:h-[25px] max-[992px]:w-[25px]"
                    >
                      <span className="h-[2px] w-3 rounded-[2px] bg-[#b7b09a] max-[992px]:w-2.5" />
                    </span>
                    <span>{row.giveUp}</span>
                  </td>

                  <td className="inst flex items-start gap-4 max-[992px]:gap-2.5">
                    <GreenCheckBox />
                    <div>
                      <div className="tt mb-[5px] text-[18px] leading-normal font-semibold text-[#282828] max-[992px]:text-[16px]">
                        {row.insteadTitle}
                      </div>
                      <div className="ss text-[14px] leading-[24px] text-[#535353]">
                        {row.insteadDescription}
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  );
}
