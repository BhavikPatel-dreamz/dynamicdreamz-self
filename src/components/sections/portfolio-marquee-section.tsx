import Image from "next/image";
import { useId } from "react";

import styles from "@/components/sections/portfolio-marquee-section.module.css";
import { ButtonLink } from "@/components/ui/button-link";
import { ClientAfterViewport } from "@/components/ui/client-after-viewport";
import { Container } from "@/components/ui/container";
import { SplitSectionHeading } from "@/components/ui/split-section-heading";
import type {
  PortfolioMarqueeContent,
  PortfolioMarqueeItem,
} from "@/content/shopify-plus-experts-new-york";
import { cn } from "@/lib/class-names";

export type PortfolioMarqueeSectionProps = {
  content: PortfolioMarqueeContent;
  sectionId?: string;
  className?: string;
};

function LocationPinIcon({ highlight }: { highlight?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      fill={highlight ? "#fff" : "#ad5151"}
      height={14}
      viewBox="0 0 24 28"
      width={12}
    >
      <path d="M12 0C5.4 0 0 5.2 0 11.7 0 20.5 12 28 12 28s12-7.5 12-16.3C24 5.2 18.6 0 12 0zm0 16a4.3 4.3 0 1 1 0-8.6 4.3 4.3 0 0 1 0 8.6z" />
    </svg>
  );
}

function PortfolioArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5 max-[768px]:h-[13px] max-[768px]:w-[13px]"
      fill="none"
      height={20}
      viewBox="0 0 20 20"
      width={20}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M1.33336 15.4418C0.649946 16.1252 0.649946 17.2332 1.33336 17.9166C2.01678 18.6001 3.12482 18.6001 3.80824 17.9166L2.5708 16.6792L1.33336 15.4418ZM19.25 1.74995C19.25 0.783455 18.4665 -4.65033e-05 17.5 -4.59975e-05L1.75005 -4.62504e-05C0.783549 -4.62504e-05 4.67197e-05 0.783456 4.67197e-05 1.74995C4.67197e-05 2.71645 0.783549 3.49995 1.75005 3.49995L15.75 3.49995L15.75 17.5C15.75 18.4665 16.5335 19.25 17.5 19.25C18.4665 19.25 19.25 18.4665 19.25 17.5L19.25 1.74995ZM2.5708 16.6792L3.80824 17.9166L18.7375 2.98739L17.5 1.74995L16.2626 0.512517L1.33336 15.4418L2.5708 16.6792Z"
        fill="white"
      />
    </svg>
  );
}

function PortfolioMarqueeTrack({
  items,
  decorative = false,
}: {
  items: readonly PortfolioMarqueeItem[];
  decorative?: boolean;
}) {
  const itemWidthPercent = items.length > 0 ? `${100 / items.length}%` : "100%";

  return (
    <div
      aria-hidden={decorative || undefined}
      className="flex w-1/2 shrink-0 basis-1/2 max-[768px]:w-auto max-[768px]:basis-auto max-[768px]:aria-hidden:hidden"
      data-portfolio-clone={decorative ? "true" : undefined}
    >
      {items.map((item) => (
        <div
          key={item.name}
          className="portfolio_item_box h-auto shrink-0 max-[768px]:!w-[calc(100cqw-50px)] max-[768px]:!basis-[calc(100cqw-50px)] max-[768px]:snap-start"
          style={{ width: itemWidthPercent, flexBasis: itemWidthPercent }}
        >
          <a
            className="group/project block text-white hover:text-[#252c15]"
            href={item.href}
            rel="nofollow noopener noreferrer"
            tabIndex={decorative ? -1 : undefined}
            target="_blank"
          >
            <div className="img_wrap relative flex w-full overflow-hidden pb-[68%] min-[1600px]:pb-[56.25%] max-[1200px]:pb-[56.25%] max-[992px]:pb-[70%]">
              {item.location ? (
                <span
                  className={cn(
                    "badges absolute top-[14px] left-[14px] z-[1] inline-flex items-center gap-[7px] rounded-[30px] px-3 py-2 pl-2.5 text-[12px] font-bold tracking-[0.06em] uppercase max-[768px]:px-3 max-[768px]:py-1.5 max-[768px]:pl-2.5",
                    item.highlightLocation
                      ? "bg-[#ad5151] text-white"
                      : "bg-white text-[#282828]",
                  )}
                >
                  <LocationPinIcon highlight={item.highlightLocation} />
                  {item.location}
                </span>
              ) : null}
              <Image
                alt={item.imageAlt}
                className="absolute top-0 left-0 h-full w-full scale-[1.01] object-cover transition-transform duration-300 ease-in-out will-change-transform group-hover/project:scale-[1.06]"
                height={item.height}
                sizes="(max-width: 767px) calc(100vw - 50px), 50vw"
                src={item.image}
                width={item.width}
              />
            </div>

            <div className="portfolio_title relative flex flex-col items-start justify-between border-y border-r border-[#45433d] px-[30px] py-5 font-montreal-medium text-[30px] leading-[1.2] font-normal break-words text-white max-[1380px]:p-5 max-[1380px]:text-[24px] max-[768px]:min-h-[94px] max-[768px]:justify-start max-[768px]:py-4 max-[768px]:pr-[35px] max-[768px]:pl-4 max-[768px]:text-[18px] max-[768px]:leading-[1.24]">
              <span>{item.name}</span>
              <span className="mt-2.5 block font-montserrat text-[15px] leading-[1.29] font-semibold text-white/80 uppercase max-[1200px]:text-[11px] max-[768px]:mt-[7px] max-[768px]:text-[12px]">
                {item.technology}
              </span>
              <span
                aria-hidden="true"
                className="absolute top-1/2 right-[30px] -translate-y-1/2 max-[1380px]:right-5 max-[768px]:right-4"
              >
                <PortfolioArrowIcon />
              </span>
            </div>
          </a>
        </div>
      ))}
    </div>
  );
}

export function PortfolioMarqueeSection({
  content,
  sectionId,
  className,
}: PortfolioMarqueeSectionProps) {
  const trackId = useId();

  return (
    <section
      className={cn(
        "our_portfolio_wrap overflow-hidden bg-[#171e16] pt-[60px] pb-[52px] text-white max-[768px]:py-[40px]",
        className,
      )}
      id={sectionId}
    >
      <Container>
        <SplitSectionHeading
          className="!mb-0"
          dark
          description={content.description}
          eyebrow={content.eyebrow}
          eyebrowClassName="!pl-0 before:!hidden !text-white"
          heading={content.heading}
          pClassName="!text-[#c9d2c9] !text-[19px] !leading-[1.55] max-[1200px]:!text-[14px]"
          textColumnClassName="!w-[30%] max-[1200px]:!w-1/2 max-[992px]:!w-full"
          titleClassName="[&_h2]:!text-[clamp(36px,4.4vw,62px)] [&_h2]:!leading-[1.05] [&_h2]:!text-white"
          variant="left"
        />
      </Container>

      <div
        aria-label={content.heading}
        className="portfolio_items_scroll w-full overflow-hidden py-[57px] pb-[51px] max-[768px]:[container-type:inline-size] max-[768px]:snap-x max-[768px]:snap-mandatory max-[768px]:overflow-x-auto max-[768px]:py-[34px] max-[768px]:pb-[30px] max-[768px]:[scrollbar-width:none] max-[768px]:[&::-webkit-scrollbar]:hidden"
        data-aos="fade-up"
        id={trackId}
      >
        <div
          className={cn(
            "flex",
            styles.portfolioTrack,
            styles.portfolioTrackMotion,
          )}
          style={
            {
              "--marquee-w": `${Math.max(content.items.length, 1) * 100}%`,
              "--marquee-w-xl": `${Math.max(content.items.length, 1) * 85}%`,
            } as React.CSSProperties
          }
        >
          <PortfolioMarqueeTrack items={content.items} />
          <ClientAfterViewport mediaQuery="(min-width: 768px)" rootId={trackId}>
            <PortfolioMarqueeTrack decorative items={content.items} />
          </ClientAfterViewport>
        </div>
      </div>

      <Container>
        <div className="btn_wrap text-center" data-aos="fade-up">
          <ButtonLink href={content.ctaHref} variant="light" className="!w-fit">
            {content.ctaLabel}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
