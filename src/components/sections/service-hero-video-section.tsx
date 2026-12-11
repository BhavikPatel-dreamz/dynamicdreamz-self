import Image from "next/image";

import { ButtonLink } from "@/components/ui/button-link";
import { Container, type ContainerVariant } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { formatBrText } from "@/lib/text-formatting";
import { cn } from "@/lib/class-names";
import { getVideoMimeType } from "@/lib/video";

export type HeroBadge = {
  label?: string;
  name?: string;
  icon?: string;
  src?: string;
  alt: string;
  href?: string;
  width: number;
  height: number;
};

export type ServiceHeroVideoContent = {
  eyebrow?: string;
  eyebrowSpans?: readonly [string, string] | readonly string[];
  title: string;
  titleAccent?: string;
  subtitle?: string;
  lead?: string;
  description?: string;
  body?: string;
  paragraphs?: readonly (string | readonly string[])[];
  cta?: string;
  ctaHref?: string;
  secondaryCta?: {
    label: string;
    href: string;
  };
  video?: string;
  videoPoster?: string;
  image?: {
    src: string;
    alt: string;
    width?: number;
    height?: number;
    className?: string;
  };
  badges?: readonly HeroBadge[];
};

export type ServiceHeroVideoSectionProps = {
  content: ServiceHeroVideoContent;
  className?: string;
  wrapperClassName?: string;
  imageClassName?: string;
  titleAccentTag?: "i" | "span";
  titleAccentClassName?: string;
  titleAccentPosition?: "start" | "end";
  rightColClassName?: string;
  containerClassName?: string;
  containerVariant?: ContainerVariant;
};

export function ServiceHeroVideoSection({
  content,
  className,
  wrapperClassName,
  imageClassName,
  titleAccentTag = "i",
  titleAccentClassName,
  titleAccentPosition = "end",
  rightColClassName,
  containerClassName,
  containerVariant,
}: ServiceHeroVideoSectionProps) {
  const isShopifyMigration = wrapperClassName?.includes("hero-shopify-migration");
  const isThreeBadges = content.badges?.length === 3;

  return (
    <section
      className={cn(
        "hero-new-section overflow-hidden bg-[#f7f4e9] pt-[91px] max-[992px]:pt-16",
        className,
      )}
    >
      <Container className={containerClassName} variant={containerVariant}>
        <div className={cn("wrapper flex flex-wrap items-center justify-between", wrapperClassName)}>
          <div
            className={cn(
              "left-col flex w-[51%] flex-col items-start justify-center py-[60px] max-[1200px]:w-full max-[1200px]:items-center max-[1200px]:pt-15 max-[1200px]:pb-[30px] max-[1200px]:text-center max-[992px]:py-10",
              isShopifyMigration ? "max-[1400px]:w-[59%]" : "max-[1400px]:w-[50%]",
            )}
          >
            <div className="hero-content w-full">
              {content.eyebrowSpans && content.eyebrowSpans.length > 0 ? (
                <Eyebrow
                  align="responsive-center"
                  as="div"
                  items={content.eyebrowSpans}
                  linePosition="flow"
                  lineWidth="responsive"
                  className="mb-[15px]"
                />
              ) : content.eyebrow ? (
                <Eyebrow
                  align="responsive-center"
                  as="div"
                  linePosition="flow"
                  lineWidth="responsive"
                  className="mb-[15px]"
                >
                  {content.eyebrow}
                </Eyebrow>
              ) : null}

              <h1 className="mb-2.5 font-montreal-medium text-[50px] font-normal leading-[60px] text-ink max-[1200px]:text-[40px] max-[1200px]:leading-[50px] max-[768px]:text-[30px] max-[768px]:leading-[40px]">
                {content.titleAccent && titleAccentPosition === "start" ? (
                  <>
                    {titleAccentTag === "span" ? (
                      <span
                        className={cn(
                          "font-normal not-italic text-[#ad5151]",
                          titleAccentClassName,
                        )}
                      >
                        {content.titleAccent}
                      </span>
                    ) : (
                      <i
                        className={cn(
                          "font-normal not-italic text-[#ad5151]",
                          titleAccentClassName,
                        )}
                      >
                        {content.titleAccent}
                      </i>
                    )}
                    {" "}
                  </>
                ) : null}
                {content.titleAccent
                  ? content.title.replace(content.titleAccent, "").trim() +
                    (titleAccentPosition !== "start" ? " " : "")
                  : content.title}
                {content.titleAccent && titleAccentPosition !== "start" ? (
                  titleAccentTag === "span" ? (
                    <span
                      className={cn(
                        "font-normal not-italic text-[#ad5151]",
                        titleAccentClassName,
                      )}
                    >
                      {content.titleAccent}
                    </span>
                  ) : (
                    <i
                      className={cn(
                        "font-normal not-italic text-[#ad5151]",
                        titleAccentClassName,
                      )}
                    >
                      {content.titleAccent}
                    </i>
                  )
                ) : null}
              </h1>

              {content.subtitle ? (
                <span className="h4 mb-2.5 block font-montserrat text-base font-semibold leading-7 text-[#535353] max-[1200px]:text-sm max-[1200px]:leading-6 max-[768px]:text-base max-[768px]:leading-[27px]">
                  {content.subtitle}
                </span>
              ) : content.lead ? (
                <p className="mb-2.5 font-sans text-xl font-medium text-ink max-[768px]:text-lg">
                  {content.lead}
                </p>
              ) : null}

              {(content.paragraphs ?? []).map((p, index) => (
                <p
                  className="mb-[15px] font-sans text-[16px] font-medium leading-7 text-[#535353] max-[1200px]:text-sm max-[1200px]:leading-6"
                  key={index}
                >
                  {formatBrText(p)}
                </p>
              ))}

              {content.cta && content.ctaHref ? (
                <div className="btn-group flex items-center gap-2.5 pt-2.5 max-[1200px]:justify-center max-[768px]:w-full max-[768px]:flex-col max-[768px]:items-center max-[768px]:gap-2.5 [&_a]:max-[576px]:w-full">
                  <ButtonLink
                    className="px-5"
                    href={content.ctaHref}
                    variant="primary"
                  >
                    {content.cta}
                  </ButtonLink>
                  {content.secondaryCta ? (
                    <ButtonLink
                      className="px-5"
                      href={content.secondaryCta.href}
                      variant="outline"
                    >
                      {content.secondaryCta.label}
                    </ButtonLink>
                  ) : null}
                </div>
              ) : null}

              {content.badges && content.badges.length > 0 ? (
                <div
                  className={cn(
                    "global_brands_grid_wrap relative mt-[30px] flex items-center max-[1200px]:justify-center",
                    isThreeBadges
                      ? "-mx-[15px] flex-nowrap max-[768px]:mx-0 max-[768px]:w-full"
                      : "-mx-[15px] flex-wrap max-[768px]:overflow-hidden max-[768px]:before:absolute max-[768px]:before:left-1/2 max-[768px]:before:top-0 max-[768px]:before:h-full max-[768px]:before:w-[1px] max-[768px]:before:-translate-x-1/2 max-[768px]:before:bg-[#d9d9d9] max-[768px]:before:content-[''] max-[768px]:after:absolute max-[768px]:after:left-5 max-[768px]:after:top-1/2 max-[768px]:after:h-[1px] max-[768px]:after:w-[calc(100%-40px)] max-[768px]:after:bg-[#d9d9d9] max-[768px]:after:content-['']",
                  )}
                >
                  {content.badges.map((badge, idx) => {
                    const badgeSrc = badge.icon || badge.src;
                    if (!badgeSrc) return null;
                    const badgeImage = (
                      <Image
                        alt={badge.alt}
                        className={cn(
                          "h-auto w-auto max-w-[100px] object-contain max-[768px]:max-h-[44px]",
                          isThreeBadges && "max-[768px]:max-w-[90px]",
                        )}
                        height={badge.height}
                        src={badgeSrc}
                        width={badge.width}
                      />
                    );
                    return (
                      <div
                        className={cn(
                          "global_brands_item border-r border-[#d9d9d9] last:border-r-0",
                          isThreeBadges
                            ? "w-1/3 px-[15px] max-[1200px]:px-2.5 max-[768px]:w-1/3 max-[768px]:px-2 max-[768px]:py-2 max-[768px]:text-center min-[769px]:w-auto"
                            : "px-[15px] max-[1200px]:px-3 max-[768px]:border-r-0 max-[768px]:w-1/2 max-[768px]:p-[15px] max-[768px]:text-center",
                        )}
                        key={badge.label || badge.name || idx}
                      >
                        {badge.href ? (
                          <a
                            className="flex items-center justify-center"
                            href={badge.href}
                            rel="nofollow noopener noreferrer"
                            target="_blank"
                          >
                            {badgeImage}
                          </a>
                        ) : (
                          <div className="flex items-center justify-center">{badgeImage}</div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : null}
            </div>
          </div>

          {content.video ? (
            <div className="right-col flex w-[43.182%] max-[1400px]:w-[40%] max-[1200px]:w-[60%] max-[1200px]:mx-auto max-[1200px]:mb-10 max-[992px]:hidden">
              <div className="video-wrapper relative w-full min-h-[386px]">
                <video
                  autoPlay
                  className="w-full rounded-[20px]"
                  loop
                  muted
                  playsInline
                  preload="metadata"
                >
                  <source src={content.video} type={getVideoMimeType(content.video)} />
                </video>
              </div>
            </div>
          ) : content.image ? (
            <div
              className={cn(
                "right-col flex w-[43.182%] max-[1400px]:w-[48%] max-[1200px]:w-[50%] max-[1200px]:mx-auto max-[1200px]:mb-10 max-[992px]:hidden",
                rightColClassName,
              )}
            >
              <div className="hero-img w-full">
                <Image
                  src={content.image.src}
                  alt={content.image.alt}
                  width={content.image.width ?? 493}
                  height={content.image.height ?? 292}
                  className={cn("block mix-blend-darken", content.image.className, imageClassName)}
                  priority
                />
              </div>
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
