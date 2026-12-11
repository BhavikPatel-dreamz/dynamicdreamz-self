import Image from "next/image";

import styles from "@/components/sections/our-work/our-work-hero-section.module.css";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { proofLogos, showcaseImages } from "@/content/home";
import { ourWorkPage } from "@/content/our-work";
import { cn } from "@/lib/class-names";

export type ShowcaseImageItem = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

export type ProofLogoItem = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  href?: string;
};

function ShowcaseSet({
  images,
  decorative = false,
}: {
  images: ShowcaseImageItem[];
  decorative?: boolean;
}) {
  return (
    <div
      className={cn(
        "scrolling_img shrink-0 relative z-2 mt-6 max-[991.98px]:mt-0 max-[991.98px]:flex max-[991.98px]:flex-row",
        styles.showcaseSet,
      )}
    >
      <div
        className="grid shrink-0 grid-cols-2 gap-y-6 pb-0 gap-x-[17px] max-[991.98px]:flex max-[991.98px]:gap-y-4 max-[991.98px]:gap-x-4 max-[991.98px]:pr-6"
        aria-hidden={decorative || undefined}
      >
        {images[0] ? (
          <div className="scrolling_img two_col_img col-span-2 overflow-hidden rounded-[15.93px] shadow-[6.371px_6.371px_15.929px_rgb(0_0_0/6%)] max-[991.98px]:h-[227px] max-[991.98px]:w-[342px] max-[991.98px]:shrink-0 max-[991.98px]:rounded-[10px]">
            <div className="item_img h-full">
              <Image
                className="h-auto w-full max-[991.98px]:h-full max-[991.98px]:object-cover max-[991.98px]:object-top"
                src={images[0].src}
                alt={decorative ? "" : images[0].alt}
                width={images[0].width ?? 548}
                height={images[0].height ?? 324}
                sizes="548px"
                priority={!decorative}
              />
            </div>
          </div>
        ) : null}
        {images.slice(1, 3).map((image) => (
          <div className="scrolling_img overflow-hidden rounded-[15.93px] shadow-[6.371px_6.371px_15.929px_rgb(0_0_0/6%)] max-[991.98px]:h-[227px] max-[991.98px]:w-[105px] max-[991.98px]:shrink-0 max-[991.98px]:rounded-[10px]" key={image.src}>
            <div className="item_img h-full">
              <Image
                className="h-auto w-full max-[991.98px]:h-full max-[991.98px]:object-cover max-[991.98px]:object-top"
                src={image.src}
                alt={decorative ? "" : image.alt}
                width={image.width ?? 266}
                height={image.height ?? 324}
                sizes="266px"
              />
            </div>
          </div>
        ))}
        {images.slice(3).map((image) => (
          <div className="scrolling_img two_col_img col-span-2 overflow-hidden rounded-[15.93px] shadow-[6.371px_6.371px_15.929px_rgb(0_0_0/6%)] max-[991.98px]:h-[227px] max-[991.98px]:w-[342px] max-[991.98px]:shrink-0 max-[991.98px]:rounded-[10px]" key={image.src}>
            <div className="item_img h-full">
              <Image
                className="h-auto w-full max-[991.98px]:h-full max-[991.98px]:object-cover max-[991.98px]:object-top"
                src={image.src}
                alt={decorative ? "" : image.alt}
                width={image.width ?? 548}
                height={image.height ?? 324}
                sizes="548px"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export type HeroSectionContent = {
  eyebrow: string;
  title: string;
  description: string;
  primaryCta?: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
};

export type OurWorkHeroSectionProps = {
  content?: HeroSectionContent;
  fullBleedShowcaseAtTablet?: boolean;
  layout?: "default" | "caseStudiesLive" | "ourWork";
  hideShowcaseOnMobile?: boolean;
  typography?: "default" | "liveMontserrat";
  showcaseImages?: ShowcaseImageItem[];
  proofLogos?: ProofLogoItem[];
};

export function OurWorkHeroSection({
  content,
  layout = "default",
  hideShowcaseOnMobile = layout !== "caseStudiesLive",
  showcaseImages: propShowcaseImages,
  proofLogos: propProofLogos,
}: OurWorkHeroSectionProps = {}) {
  const heroContent = content ?? {
    eyebrow: ourWorkPage.hero.eyebrow,
    title: ourWorkPage.hero.title,
    description: ourWorkPage.hero.description,
    primaryCta: ourWorkPage.hero.primaryCta,
    secondaryCta: ourWorkPage.hero.secondaryCta,
  };

  const images = propShowcaseImages ?? showcaseImages;
  const logos = propProofLogos ?? proofLogos;

  return (
    <section className="hero-new-section overflow-hidden bg-cream pt-[91px] max-[1200px]:pt-[65px]">
      <Container
        className="relative min-[992px]:max-[1199.98px]:!max-w-[960px] min-[992px]:max-[1199.98px]:!px-5"
      >
        <div className="wrapper flex flex-wrap justify-between max-[991.98px]:flex-col">
          <div className="left-col z-1 flex flex-col justify-center w-[44.697%] py-[60px] max-[1400px]:w-1/2 max-[1200px]:w-[57%] max-[991.98px]:w-full max-[991.98px]:px-[calc((100%-680px)/2)] max-[991.98px]:pt-12 max-[991.98px]:pb-10 max-[767.98px]:px-[calc((100%-500px)/2)] max-[576px]:px-5 max-[991.98px]:items-center max-[991.98px]:text-center">
            <div className="hero-content">
              <Eyebrow align="responsive-center" className="mb-4 max-[1200px]:justify-start max-[992px]:justify-center" tone="muted">
                {heroContent.eyebrow}
              </Eyebrow>
              <h1 className="max-w-[700px] text-ink max-[991.98px]:max-w-[680px] font-montreal-medium text-[50px] leading-[60px] font-normal tracking-normal max-[1200px]:text-[40px] max-[1200px]:leading-[50px] max-[768px]:text-[30px] max-[768px]:leading-[40px]">
                {heroContent.title}
              </h1>
              <p className="mt-2.5 max-w-[690px] text-[16px] leading-[190%] font-medium text-muted max-[768px]:mt-4 max-[1200px]:text-[14px] max-[1200px]:leading-[24px]">
                {heroContent.description}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-[15px] lg:justify-start max-[768px]:inline-flex max-[768px]:w-full max-[768px]:flex-col max-[768px]:gap-2.5 [&_a]:max-[768px]:w-auto [&_a]:max-w-max [&_a]:max-[576px]:max-w-full [&_a]:max-[768px]:mx-auto [&_a]:max-[576px]:w-full">
                {heroContent.primaryCta ? (
                  <ButtonLink href={heroContent.primaryCta.href} variant="primary">
                    {heroContent.primaryCta.label}
                  </ButtonLink>
                ) : null}
                {heroContent.secondaryCta ? (
                  <ButtonLink href={heroContent.secondaryCta.href} variant="outline">
                    {heroContent.secondaryCta.label}
                  </ButtonLink>
                ) : null}
              </div>
            </div>

            <div
              className="partnerships-review-profiles global_brands_grid_wrap relative mt-[30px] flex items-center min-[992px]:-mx-[15px] max-[767.98px]:-mx-[15px] max-[767.98px]:w-[calc(100%+30px)] max-[767.98px]:flex-wrap max-[767.98px]:overflow-hidden before:hidden max-[767.98px]:before:absolute max-[767.98px]:before:top-0 max-[767.98px]:before:left-1/2 max-[767.98px]:before:block max-[767.98px]:before:h-full max-[767.98px]:before:w-px max-[767.98px]:before:-translate-x-1/2 max-[767.98px]:before:bg-[#d9d9d9] max-[767.98px]:before:content-[''] after:hidden max-[767.98px]:after:absolute max-[767.98px]:after:top-1/2 max-[767.98px]:after:left-5 max-[767.98px]:after:block max-[767.98px]:after:h-px max-[767.98px]:after:w-[calc(100%-40px)] max-[767.98px]:after:bg-[#d9d9d9] max-[767.98px]:after:content-['']"
              aria-label="Partnerships and independent review profiles"
            >
              {logos.map((logo) => {
                const logoImage = (
                  <Image
                    className="h-auto w-auto max-w-[100px] max-[767.98px]:max-h-11 max-[767.98px]:object-contain"
                    src={logo.src}
                    alt={logo.alt}
                    width={logo.width ?? 100}
                    height={logo.height ?? 44}
                  />
                );
                return (
                  <div
                    className="global_brands_item relative border-r border-[#d9d9d9] px-[15px] max-[1200px]:px-3 last:border-r-0 max-[767.98px]:w-1/2 max-[767.98px]:border-0 max-[767.98px]:p-[15px] max-[767.98px]:text-center"
                    key={logo.src}
                  >
                    {logo.href ? (
                      <a
                        className="flex items-center justify-center"
                        href={logo.href}
                        target="_blank"
                        rel="nofollow noopener noreferrer"
                      >
                        {logoImage}
                      </a>
                    ) : (
                      <div className="flex items-center justify-center">{logoImage}</div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div
            className={cn(
              "right-col relative flex w-[43.182%] shrink-0 overflow-hidden max-[1400px]:w-1/2 max-[1200px]:w-[43%] max-[991.98px]:h-[227px] max-[991.98px]:w-full max-[991.98px]:right-auto max-[991.98px]:left-1/2 max-[991.98px]:h-[227px]! max-[991.98px]:min-h-[227px] max-[991.98px]:w-screen max-[991.98px]:max-w-[100vw] max-[991.98px]:-translate-x-1/2",
              hideShowcaseOnMobile && "max-[767.98px]:hidden",
            )}
          >
            <div className={cn("scrolling_img_wrap relative w-full shrink-0 overflow-hidden", hideShowcaseOnMobile && "max-[767.98px]:hidden")}>
              <div
                className="scrolling_anim_img absolute top-0 max-[991.98px]:relative max-[991.98px]:left-0 max-[991.98px]:w-max left-0 h-full w-full px-[68px] max-[1200px]:px-5 max-[991.98px]:h-auto max-[991.98px]:px-0"
              >
                <div className="scrolling_track max-[991.98px]:flex max-[991.98px]:flex-row max-[991.98px]:flex-nowrap">
                  <ShowcaseSet images={images} />
                  <ShowcaseSet images={images} decorative />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
