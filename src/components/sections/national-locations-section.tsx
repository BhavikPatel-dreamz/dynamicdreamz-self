import { Container } from "@/components/ui/container";
import { SmartLink } from "@/components/ui/smart-link";
import { SplitSectionHeading } from "@/components/ui/split-section-heading";
import { cn } from "@/lib/class-names";

export type NationalLocationItem = {
  region: string;
  label: string;
  href: string;
};

export type NationalLocationsContent = {
  eyebrow?: string;
  heading: string | readonly string[];
  description?: string | readonly string[];
  sectionId?: string;
  items: readonly NationalLocationItem[];
};

export type NationalLocationsSectionProps = {
  content: NationalLocationsContent;
  sectionId?: string;
  className?: string;
};

/**
 * Generalized regional hub link grid matching the live `.national-locations` section.
 * Displays state/region eyebrows paired with destination city/state cards and directional arrows.
 */
export function NationalLocationsSection({
  content,
  sectionId,
  className,
}: NationalLocationsSectionProps) {
  const resolvedSectionId = sectionId ?? content.sectionId ?? "locations";

  return (
    <section
      className={cn(
        "national-locations bg-[#f7f4e9] py-16 scroll-mt-[90px] max-[767px]:py-[44px]",
        className,
      )}
      data-section="national-locations"
      id={resolvedSectionId}
    >
      <Container>
        <SplitSectionHeading
          description={content.description}
          eyebrow={content.eyebrow}
          heading={content.heading}
          variant="left"
        />

        <div
          className="place-links mt-7 grid grid-cols-3 gap-[14px] max-[991px]:grid-cols-2 max-[767px]:grid-cols-1 max-[767px]:gap-2"
          data-aos="fade-up"
        >
          {content.items.map((item) => (
            <SmartLink
              className="group flex items-center justify-between rounded-[12px] border border-[#d8d4c9] bg-white px-[22px] py-[18px] text-[#242424] no-underline transition-colors duration-200 hover:border-[#a55755] hover:bg-[#fcfaf6] focus-visible:border-[#a55755] focus-visible:bg-[#fcfaf6] max-[767px]:gap-1 max-[767px]:p-3"
              href={item.href}
              key={`${item.region}-${item.label}-${item.href}`}
            >
              <span>
                {item.region ? (
                  <small className="mb-1.5 block text-[10px] leading-normal font-semibold uppercase text-[#ad5151]">
                    {item.region}
                  </small>
                ) : null}
                <strong className="block text-[20px] font-semibold max-[1199px]:text-[18px] max-[767px]:text-[17px]">
                  {item.label}
                </strong>
              </span>
              <svg
                aria-hidden="true"
                className="h-3 w-3 shrink-0"
                fill="none"
                height="12"
                viewBox="0 0 12 12"
                width="12"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M0.331035 10.2567C-0.0794748 10.6262 -0.112753 11.2585 0.256706 11.669C0.626165 12.0795 1.25845 12.1128 1.66896 11.7433L0.331035 10.2567ZM11.9986 2.05256C12.0276 1.50104 11.6041 1.03041 11.0526 1.00138L2.065 0.528352C1.51348 0.499324 1.04285 0.922889 1.01382 1.47441C0.984795 2.02593 1.40836 2.49656 1.95988 2.52559L9.94882 2.94606L9.52835 10.935C9.49933 11.4865 9.92289 11.9572 10.4744 11.9862C11.0259 12.0152 11.4966 11.5916 11.5256 11.0401L11.9986 2.05256ZM1.66896 11.7433L11.669 2.74329L10.331 1.25671L0.331035 10.2567L1.66896 11.7433Z"
                  fill="#ad5151"
                />
              </svg>
            </SmartLink>
          ))}
        </div>
      </Container>
    </section>
  );
}
