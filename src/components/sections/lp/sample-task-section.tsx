import { SampleTaskForm } from "@/components/sections/lp/sample-task-form";
import { Container } from "@/components/ui/container";
import type { SampleTaskSectionContent } from "@/content/shopify-plus-experts-new-york";
import { cn } from "@/lib/class-names";

export type SampleTaskSectionProps = {
  content: SampleTaskSectionContent;
  className?: string;
};

function GreenTrustCheckIcon() {
  return (
    <span
      aria-hidden="true"
      className="flex h-[26px] w-[26px] flex-none items-center justify-center rounded-[8px] bg-[#2f7a3d] max-[768px]:h-5 max-[768px]:w-5 max-[768px]:rounded-[5px]"
    >
      <svg
        aria-hidden="true"
        className="h-4 w-4 max-[768px]:h-[13px] max-[768px]:w-[13px]"
        fill="none"
        stroke="#fff"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={3.2}
        viewBox="0 0 24 24"
      >
        <path d="M20 6L9 17l-5-5" />
      </svg>
    </span>
  );
}

export function SampleTaskSection({
  content,
  className,
}: SampleTaskSectionProps) {
  return (
    <section
      className={cn(
        "sample_task_section scroll-mt-[90px] bg-[#fbf7ed] py-20 max-[992px]:py-[50px]",
        className,
      )}
      id={content.sectionId}
    >
      <Container>
        <div className="sample_task_row flex flex-wrap items-center justify-between gap-[56px] max-[992px]:gap-[30px] max-[768px]:gap-8">
          <div className="sample_task_content min-w-0 flex-[1_1_440px] max-[992px]:w-full max-[992px]:flex-[1_1_100%]">
            <div className="sample_task_eyebrow mb-4 text-[13px] font-bold tracking-[0.12em] text-[#ad5151] uppercase">
              {content.eyebrow}
            </div>

            <h2 className="h1 font-montreal-medium text-[clamp(34px,3.8vw,54px)] leading-[1.05] font-normal tracking-[-0.03em] text-[#282828]">
              {content.headingLine1}
              <br className="max-[992px]:hidden" />
              <span className="text-[#ad5151] max-[992px]:ml-1.5">
                {content.headingHighlight}
              </span>
            </h2>

            <ol className="sample_task_steps my-10 mb-[30px] flex list-none flex-col gap-[22px] p-0">
              {content.steps.map((step) => (
                <li
                  key={step.number}
                  className="sample_task_step flex items-start gap-[18px] max-[768px]:gap-2.5"
                >
                  <div className="sample_task_step_number flex h-[44px] w-[44px] flex-none items-center justify-center rounded-full bg-[#192019] text-[19px] font-semibold text-white max-[768px]:h-[30px] max-[768px]:w-[30px] max-[768px]:text-[14px]">
                    {step.number}
                  </div>
                  <div>
                    <h3 className="m-0 mb-0.5 font-montreal-medium text-[23px] font-normal text-[#282828] max-[768px]:text-[18px]">
                      {step.title}
                    </h3>
                    <p className="m-0 text-[16px] font-medium text-[#535353] max-[1200px]:text-[14px] max-[1200px]:leading-[24px]">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <ul className="sample_task_points m-0 list-none p-0">
              {content.trustPoints.map((point) => (
                <li
                  key={point}
                  className="mt-3 flex items-center gap-3 text-[16px] font-semibold text-[#282828] max-[768px]:mt-0 max-[768px]:items-start max-[768px]:text-[14px] max-[768px]:not-last:mb-2.5"
                >
                  <GreenTrustCheckIcon />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="sample_task_card min-w-0 flex-[1_1_420px] max-w-[520px] rounded-[26px] bg-white px-8 py-[30px] shadow-[0_30px_70px_rgba(25,32,25,0.12),0_2px_6px_rgba(25,32,25,0.06)] max-[992px]:w-full max-[992px]:max-w-full max-[992px]:flex-[1_1_100%] max-[768px]:rounded-[20px] max-[768px]:px-4 max-[768px]:py-[22px]"
            id="fcard"
          >
            <div className="sample_task_card_header mb-[22px] flex items-center gap-4 border-b border-dashed border-[#d9d3c0] pb-[22px]">
              <div>
                <h3 className="m-0 mt-1 font-montreal-medium text-[23px] font-normal text-[#282828] max-[768px]:text-[18px]">
                  {content.cardTitle}
                </h3>
              </div>
            </div>

            <SampleTaskForm
              pageName={content.pageName}
              redirectHref={content.redirectHref}
              thankYouDescription={content.thankYouDescription}
              thankYouHeading={content.thankYouHeading}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
