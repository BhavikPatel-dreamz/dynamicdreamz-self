import React from "react";
import dynamic from "next/dynamic";
import {
  resolveMediaUrl,
  resolveMediaAlt,
  mapHeroGalleryMedia,
} from "@/components/blocks/helpers";
import type {
  BlockRenderContext,
  CmsSectionBlock,
  BlockServiceHero,
  BlockPartnerCheckHero,
} from "@/components/blocks/types";

import { isExternalHttpUrl } from "@/lib/link-utils";
import { mobileAppSharedCopy } from "@/content/common";
import { PartnerCheckHeroSection } from "@/components/sections/lp/partner-check-hero-section";
import { ServiceHeroSection } from "@/components/sections/service-hero-section";
import { ServiceHeroVideoSection } from "@/components/sections/service-hero-video-section";
import { CityPageHeroSection } from "@/components/sections/city-page-hero-section";
import { SplitImageHeroSection } from "@/components/sections/split-image-hero-section";
import { HomeHeroSection } from "@/components/sections/home/home-hero-section";
const ThemeHeroSection = dynamic(() =>
  import("@/components/sections/theme-customization/theme-hero-section").then(
    (m) => m.ThemeHeroSection,
  ),
);
const AboutHeroSection = dynamic(() =>
  import("@/components/sections/about/about-hero-section").then((m) => m.AboutHeroSection),
);
const CareerHeroSection = dynamic(() =>
  import("@/components/sections/career/career-hero-section").then((m) => m.CareerHeroSection),
);
const LifeHeroSection = dynamic(() =>
  import("@/components/sections/life-dynamicdreamz/life-hero-section").then(
    (m) => m.LifeHeroSection,
  ),
);
const OurWorkHeroSection = dynamic(() =>
  import("@/components/sections/our-work/our-work-hero-section").then((m) => m.OurWorkHeroSection),
);
const ResourcesHeroSection = dynamic(() =>
  import("@/components/sections/resources/resources-hero-section").then(
    (m) => m.ResourcesHeroSection,
  ),
);
const ShopifyHoursHeroSection = dynamic(() =>
  import("@/components/sections/buy-shopify-development-hours/shopify-hours-hero-section").then(
    (m) => m.ShopifyHoursHeroSection,
  ),
);
const IndustryHeroSection = dynamic(() =>
  import("@/components/sections/industry/industry-hero-section").then((m) => m.IndustryHeroSection),
);
const ShopifyMobileAppHeroSection = dynamic(() =>
  import("@/components/sections/shopify-mobile-app/shopify-mobile-app-hero-section").then(
    (m) => m.ShopifyMobileAppHeroSection,
  ),
);

export function renderHeroBlock(
  normalizedType: string,
  block: CmsSectionBlock,
  context: BlockRenderContext,
): React.ReactNode | undefined {
  const { blockKey } = context;
  switch (normalizedType) {
          case "service-hero":
          case "service-hero-video": {
            const shBlock = block as BlockServiceHero;
            const isShopifyPlusExperts =
              shBlock.variant === "shopify-plus-experts";

            const variant = isShopifyPlusExperts
              ? "video"
              : shBlock.variant || "video";

            const isWhiteBg = shBlock.backgroundColor === "white";

            const rawEyebrows =
              shBlock.eyebrows && shBlock.eyebrows.length > 0
                ? shBlock.eyebrows
                : shBlock.eyebrowSpans && shBlock.eyebrowSpans.length > 0
                ? shBlock.eyebrowSpans
                : shBlock.eyebrow
                ? [shBlock.eyebrow]
                : [];

            const eyebrows = rawEyebrows
              .map((e) => (typeof e === "string" ? e : e?.text || ""))
              .filter(Boolean);

            const paragraphs = (shBlock.paragraphs ?? [])
              .map((p) => (typeof p === "string" ? p : p?.text || ""))
              .filter(Boolean);

            const badges = (shBlock.badges ?? [])
              .filter((b) => Boolean(b.name || b.alt || b.src || b.logo))
              .map((b) => ({
                name: b.name || "",
                src: resolveMediaUrl(b.logo) || b.src || "",
                alt: b.alt || b.name || "",
                href: b.href && b.href !== "#" ? b.href : undefined,
                width: b.width || 120,
                height: b.height || 44,
              }));

            const primaryCta = shBlock.primaryCta?.label
              ? {
                  label: shBlock.primaryCta.label,
                  href: shBlock.primaryCta.href || "/request-quote/",
                }
              : shBlock.cta
              ? {
                  label: shBlock.cta,
                  href: shBlock.ctaHref || "/request-quote/",
                }
              : undefined;

            const secondaryCtaTarget = isExternalHttpUrl(shBlock.secondaryCta?.href)
              ? "_blank"
              : shBlock.secondaryCta?.target === "_blank"
                ? "_blank"
                : undefined;

            const secondaryCta = shBlock.secondaryCta?.label
              ? {
                  label: shBlock.secondaryCta.label,
                  href: shBlock.secondaryCta.href || "",
                  ariaLabel: shBlock.secondaryCta.ariaLabel || undefined,
                  target: secondaryCtaTarget,
                }
              : undefined;

            const videoSrc =
              resolveMediaUrl(shBlock.video) ||
              shBlock.videoSrc ||
              (isShopifyPlusExperts || variant === "video"
                ? "/assets/home/why-dynamic-dreamz.mp4"
                : undefined);

            const imageUrl =
              resolveMediaUrl(shBlock.image) || shBlock.imageSrc || "";

            // 0. Home Hero Variant
            if (variant === "home") {
              const proofBadges = badges.map((b) => ({
                src: b.src,
                alt: b.alt,
                href: b.href,
                width: b.width,
                height: b.height,
              }));

              return (
                <HomeHeroSection
                  key={blockKey}
                  established={eyebrows[0] ?? ""}
                  partnerBadge={eyebrows[1] ?? ""}
                  title={shBlock.title || ""}
                  description={shBlock.description || ""}
                  discoveryCta={primaryCta?.label ?? ""}
                  discoveryCtaHref={primaryCta?.href ?? "/request-quote/"}
                  shopifyWorkCta={secondaryCta?.label ?? ""}
                  shopifyWorkCtaHref={secondaryCta?.href ?? "/our-work/"}
                  proofLogos={proofBadges}
                />
              );
            }

            // Phase 2.5 Extended Hero Variants
            if (variant === "theme") {
              return (
                <ThemeHeroSection
                  key={blockKey}
                  content={{
                    eyebrow: eyebrows.length > 0 ? eyebrows : undefined,
                    title: shBlock.title,
                    description: shBlock.description || "",
                    secondaryDescription: shBlock.secondaryDescription,
                    ctaText: primaryCta?.label,
                    ctaHref: primaryCta?.href,
                    secondaryCtaText: secondaryCta?.label,
                    secondaryCtaHref: secondaryCta?.href,
                    secondaryCtaTarget: secondaryCta?.target ?? secondaryCtaTarget,
                    image: {
                      src:
                        imageUrl ||
                        "/assets/services/theme-customization-hero-mockup.webp",
                      alt:
                        shBlock.imageAlt ||
                        resolveMediaAlt(shBlock.image, shBlock.title),
                      width: shBlock.imageWidth || 570,
                      height: shBlock.imageHeight || 480,
                    },
                  }}
                />
              );
            }

            if (variant === "about") {
              const stats = (shBlock.statistics ?? [])
                .filter((s) => Boolean(s?.label && s?.value))
                .map((s) => ({ label: s.label, value: s.value }));
              return (
                <AboutHeroSection
                  key={blockKey}
                  title={shBlock.title || ""}
                  description={shBlock.description || ""}
                  deliveryTitle={shBlock.deliveryTitle || ""}
                  statistics={stats}
                />
              );
            }

            if (variant === "career") {
              const scrollingItems = mapHeroGalleryMedia(
                shBlock.scrollingImages,
                434,
                256,
              );
              return (
                <CareerHeroSection
                  key={blockKey}
                  eyebrow={eyebrows[0] ?? ""}
                  title={shBlock.title || ""}
                  description={shBlock.description || ""}
                  badges={badges}
                  scrollingImages={scrollingItems}
                />
              );
            }

            if (variant === "life") {
              return (
                <LifeHeroSection
                  key={blockKey}
                  titleBeforeTeamwork={shBlock.titleBeforeTeamwork || undefined}
                  teamwork={shBlock.teamwork || undefined}
                  titleAfterTeamwork={shBlock.titleAfterTeamwork || undefined}
                  lead={shBlock.lead}
                  description={shBlock.description}
                  image={
                    imageUrl
                      ? { url: imageUrl, alt: shBlock.imageAlt }
                      : null
                  }
                  imageAlt={shBlock.imageAlt}
                />
              );
            }

            if (variant === "our-work") {
              const showcaseItems = mapHeroGalleryMedia(
                shBlock.showcaseImages,
                548,
                323,
              );
              const isCaseStudiesLive =
                shBlock.showcaseLayout === "caseStudiesLive";
              return (
                <OurWorkHeroSection
                  key={blockKey}
                  content={{
                    eyebrow: eyebrows[0],
                    title: shBlock.title,
                    description: shBlock.description || "",
                    primaryCta,
                    secondaryCta,
                  }}
                  fullBleedShowcaseAtTablet={isCaseStudiesLive}
                  layout={shBlock.showcaseLayout || "ourWork"}
                  typography={isCaseStudiesLive ? "liveMontserrat" : "default"}
                  hideShowcaseOnMobile={
                    isCaseStudiesLive
                      ? false
                      : (shBlock.hideShowcaseOnMobile ?? true)
                  }
                  showcaseImages={
                    showcaseItems.length > 0 ? showcaseItems : undefined
                  }
                  proofLogos={badges.length > 0 ? badges : undefined}
                />
              );
            }

            if (variant === "resources") {
              return (
                <ResourcesHeroSection
                  key={blockKey}
                  title={shBlock.title || ""}
                  description={shBlock.description || ""}
                />
              );
            }

            if (variant === "buy-hours") {
              const highlights = (shBlock.highlights ?? [])
                .map((h) => (typeof h === "string" ? h : h?.text || ""))
                .filter(Boolean);
              const customPackages =
                shBlock.packages && shBlock.packages.length > 0
                  ? shBlock.packages.map((p) => ({
                      hours: Number(p.hours),
                      rate: Number(p.rate),
                      previousRate: Number(p.previousRate),
                      cost: Number(p.cost),
                      previousCost: Number(p.previousCost),
                      purchaseHref: p.purchaseHref,
                    }))
                  : [];

              return (
                <ShopifyHoursHeroSection
                  key={blockKey}
                  content={{
                    eyebrows,
                    title: shBlock.title || "",
                    emphasizedTitle: shBlock.titleAccent || "",
                    description: shBlock.description || "",
                    highlightsHeading: shBlock.highlightsHeading || "",
                    highlights,
                    pricingHeading: {
                      prefix: shBlock.pricingHeading?.prefix || "",
                      accent: shBlock.pricingHeading?.accent || "",
                      suffix: shBlock.pricingHeading?.suffix || "",
                    },
                    quoteLabel: primaryCta?.label || "",
                    quoteHref: primaryCta?.href || "/request-quote/",
                  }}
                  packages={customPackages}
                />
              );
            }

            if (variant === "industry") {
              return (
                <IndustryHeroSection
                  key={blockKey}
                  variant={shBlock.backgroundColor === "white" ? "white" : "gradient"}
                  showEyebrow={eyebrows.length > 0}
                  showCta={Boolean(primaryCta?.label)}
                  eyebrow={eyebrows[0]}
                  title={shBlock.title}
                  description={shBlock.description}
                  ctaLabel={primaryCta?.label}
                  ctaHref={primaryCta?.href}
                  image={
                    imageUrl
                      ? {
                          src: imageUrl,
                          alt:
                            shBlock.imageAlt ||
                            resolveMediaAlt(shBlock.image, shBlock.title),
                          width: shBlock.imageWidth || 684,
                          height: shBlock.imageHeight || 550,
                        }
                      : undefined
                  }
                />
              );
            }

            if (variant === "mobile-app") {
              const slides = (shBlock.slides ?? []).map((s) => ({
                src: resolveMediaUrl(s.image) || s.src || "",
                alt: s.alt || "",
                width: s.width || 224,
                height: s.height || 487,
              }));

              const heroBadges = badges.map((b) => ({
                src: b.src,
                alt: b.alt,
                href: b.href,
                width: b.width,
                height: b.height,
              }));

              return (
                <ShopifyMobileAppHeroSection
                  key={blockKey}
                  content={{
                    eyebrows: eyebrows.length > 0 ? eyebrows : undefined,
                    title: shBlock.title,
                    titleAccent: shBlock.titleAccent,
                    description: shBlock.description || "",
                    primaryCta: primaryCta || {
                      label: mobileAppSharedCopy.discussApp,
                      href: "/request-quote/",
                    },
                    secondaryCta,
                    badges: heroBadges.length > 0 ? heroBadges : undefined,
                    mobileBadgeLayout:
                      heroBadges.length === 3
                        ? "row"
                        : (shBlock as { mobileBadgeLayout?: "divided" | "row" }).mobileBadgeLayout || "divided",
                    slides: slides.length > 0 ? slides : [],
                  }}
                />
              );
            }

            // 1. Tablet Slider Variant
            if (variant === "tablet-slider") {
              const slides = (shBlock.slides ?? []).map((s) => ({
                src: resolveMediaUrl(s.image) || s.src || "",
                alt: s.alt || "",
                width: s.width || 1600,
                height: s.height || 2380,
              }));
              const topBadgeUrl =
                resolveMediaUrl(shBlock.topBadge?.image) || shBlock.topBadge?.src;
              const bottomBadgeUrl =
                resolveMediaUrl(shBlock.bottomBadge?.image) ||
                shBlock.bottomBadge?.src;
              const bgShapeSrc =
                resolveMediaUrl(shBlock.bgShape) || shBlock.bgShapeSrc;

              return (
                <CityPageHeroSection
                  key={blockKey}
                  content={{
                    eyebrows: eyebrows.length > 0 ? eyebrows : undefined,
                    title: shBlock.title,
                    titleHighlight: shBlock.titleAccent,
                    subtitle: shBlock.subtitle,
                    description: shBlock.description || "",
                    secondaryDescription: shBlock.secondaryDescription,
                    ctaLabel: primaryCta?.label,
                    ctaHref: primaryCta?.href,
                    primaryCta,
                    secondaryCta,
                    badges: badges.length > 0 ? badges : undefined,
                    tabletSlider:
                      slides.length > 0
                        ? {
                            slides,
                            topBadge: topBadgeUrl
                              ? {
                                  src: topBadgeUrl,
                                  alt: shBlock.topBadge?.alt || "",
                                  width: shBlock.topBadge?.width || 346,
                                  height: shBlock.topBadge?.height || 212,
                                }
                              : undefined,
                            bottomBadge: bottomBadgeUrl
                              ? {
                                  src: bottomBadgeUrl,
                                  alt: shBlock.bottomBadge?.alt || "",
                                  width: shBlock.bottomBadge?.width || 260,
                                  height: shBlock.bottomBadge?.height || 252,
                                }
                              : undefined,
                            bgShapeSrc: bgShapeSrc || undefined,
                          }
                        : undefined,
                  }}
                />
              );
            }

            // 2. Centered Variant (with optional Co-branding & Review cards)
            if (variant === "centered") {
              const isRisks =
                shBlock.maxWidth === "wide" ||
                shBlock.title?.includes("Risks Of Shopify Outsourcing");

              const coBranding = shBlock.coBranding?.enabled
                ? {
                    leftLogo: {
                      src:
                        resolveMediaUrl(shBlock.coBranding.leftLogo?.logo) ||
                        shBlock.coBranding.leftLogo?.src ||
                        "/assets/brand/appmaker-logo.webp",
                      alt: shBlock.coBranding.leftLogo?.alt || "Partner",
                      width: shBlock.coBranding.leftLogo?.width || 147,
                      height: shBlock.coBranding.leftLogo?.height || 37,
                    },
                    separator: {
                      src:
                        resolveMediaUrl(shBlock.coBranding.separator?.logo) ||
                        shBlock.coBranding.separator?.src ||
                        "/assets/brand/appmaker-cross-icon.webp",
                      alt: shBlock.coBranding.separator?.alt || "Partnership",
                      width: shBlock.coBranding.separator?.width || 29,
                      height: shBlock.coBranding.separator?.height || 29,
                    },
                    rightLogo: {
                      src:
                        resolveMediaUrl(shBlock.coBranding.rightLogo?.logo) ||
                        shBlock.coBranding.rightLogo?.src ||
                        "/assets/brand/dd-logo.svg",
                      alt: shBlock.coBranding.rightLogo?.alt || "Dynamic Dreamz",
                      width: shBlock.coBranding.rightLogo?.width || 130,
                      height: shBlock.coBranding.rightLogo?.height || 39,
                    },
                  }
                : undefined;

              return (
                <ServiceHeroSection
                  key={blockKey}
                  variant="centered"
                  showReviews={shBlock.showReviews ?? !isRisks}
                  bodyClassName={
                    shBlock.bodyLayout === "compact"
                      ? "!mt-3 !mb-0"
                      : undefined
                  }
                  content={{
                    title: shBlock.title,
                    titleAccent: shBlock.titleAccent,
                    subheading: shBlock.subtitle,
                    description: shBlock.description || "",
                    secondaryDescription: shBlock.secondaryDescription,
                    paragraphs: paragraphs.length > 0 ? paragraphs : shBlock.description ? [shBlock.description] : undefined,
                    ctaLabel: primaryCta?.label,
                    ctaHref: primaryCta?.href,
                    secondaryCta,
                    eyebrows: eyebrows.length > 0 ? eyebrows : undefined,
                    coBranding,
                    maxWidthClassName: isRisks ? "max-w-[830px]" : "max-w-[770px]",
                  }}
                />
              );
            }

            // 3. Reviews Split Variant
            if (variant === "reviews") {
              return (
                <ServiceHeroSection
                  key={blockKey}
                  className={
                    isWhiteBg
                      ? "inner-hero-sec relative overflow-hidden bg-white pt-[158px] pb-[55px] max-[992px]:pt-[100px]"
                      : "hero-new-section relative overflow-hidden bg-[#f7f4e9] pt-[91px] pb-0 max-[992px]:pt-16"
                  }
                  showReviews={true}
                  bodyClassName={
                    shBlock.bodyLayout === "compact"
                      ? "!mt-2 !mb-0 !text-[14px] !font-normal !leading-[26px] !text-[#535353]"
                      : undefined
                  }
                  content={{
                    title: shBlock.title,
                    titleAccent: shBlock.titleAccent,
                    subheading: shBlock.subtitle,
                    description: shBlock.description || "",
                    secondaryDescription: shBlock.secondaryDescription,
                    paragraphs: paragraphs.length > 0 ? paragraphs : shBlock.description ? [shBlock.description] : undefined,
                    ctaLabel: primaryCta?.label,
                    ctaHref: primaryCta?.href,
                    secondaryCta,
                    eyebrows: eyebrows.length > 0 ? eyebrows : undefined,
                    badges: badges.length > 0 ? badges : undefined,
                  }}
                />
              );
            }

            // 4. Image Bottom Aligned (Theme Customization Template)
            if (variant === "image" && shBlock.imageAlignment === "bottom") {
              return (
                <SplitImageHeroSection
                  key={blockKey}
                  className={
                    isWhiteBg
                      ? "theme-customize-hero relative overflow-hidden bg-white pt-[91px] pb-0 max-[992px]:pt-16 max-[768px]:pt-16"
                      : "theme-customize-hero relative overflow-hidden bg-[#f7f4e9] pt-[91px] pb-0 max-[992px]:pt-16 max-[768px]:pt-16"
                  }
                  wrapperClassName="wrapper flex flex-wrap items-end justify-between max-[1200px]:flex-col max-[1200px]:items-center max-[992px]:flex-col"
                  textColumnClassName="left-col z-1 flex w-[51%] max-[1400px]:w-1/2 flex-col items-start justify-center py-[60px] max-[1200px]:w-full max-[1200px]:items-center max-[1200px]:text-center max-[1200px]:pt-15 max-[1200px]:pb-[30px] max-[992px]:py-10"
                  textClassName="hero-content w-full"
                  titleClassName="mb-2.5 font-montreal-medium text-[50px] font-normal leading-[60px] tracking-normal text-ink max-[1200px]:text-[40px] max-[1200px]:leading-[50px] max-[768px]:text-[30px] max-[768px]:leading-[40px]"
                  descriptionClassName="my-2.5 font-sans text-base font-medium leading-[28px] text-[#535353] max-[1200px]:mx-auto max-[1200px]:text-sm max-[1200px]:leading-6 max-[768px]:mt-3 max-[768px]:text-sm"
                  mediaColumnClassName="right-col flex w-[43.182%] items-end justify-center max-[1400px]:w-[48%] max-[1200px]:w-full max-[1200px]:mt-6 max-[1200px]:hidden"
                  mediaClassName="image-block flex w-full items-end justify-center pt-[60px] max-[1200px]:pt-0"
                  imageClassName="block h-auto w-full max-w-[570px] object-contain object-bottom mx-auto"
                  btnGroupClassName="max-[1400px]:flex-nowrap"
                  content={{
                    eyebrow: eyebrows.length > 0 ? eyebrows : undefined,
                    title: shBlock.title,
                    description: shBlock.description || "",
                    secondaryDescription: shBlock.secondaryDescription,
                    ctaLabel: primaryCta?.label,
                    ctaHref: primaryCta?.href,
                    secondaryCtaLabel: secondaryCta?.label,
                    secondaryCtaHref: secondaryCta?.href,
                    secondaryCtaTarget: secondaryCta?.target ?? secondaryCtaTarget,
                    image: {
                      src: imageUrl,
                      alt:
                        shBlock.imageAlt ||
                        resolveMediaAlt(shBlock.image, shBlock.title),
                      width: shBlock.imageWidth || 570,
                      height: shBlock.imageHeight || 480,
                    },
                  }}
                />
              );
            }

            // 5. Text Only Variant
            if (variant === "text-only") {
              return (
                <CityPageHeroSection
                  key={blockKey}
                  content={{
                    eyebrows: eyebrows.length > 0 ? eyebrows : undefined,
                    title: shBlock.title,
                    titleHighlight: shBlock.titleAccent,
                    subtitle: shBlock.subtitle,
                    description: shBlock.description || "",
                    secondaryDescription: shBlock.secondaryDescription,
                    ctaLabel: primaryCta?.label,
                    ctaHref: primaryCta?.href,
                    primaryCta,
                    secondaryCta,
                    badges: badges.length > 0 ? badges : undefined,
                  }}
                />
              );
            }

            // 6. Floating Partner Badge OR explicit ServiceHeroSection override
            const hasVideoLogo =
              Boolean(shBlock.videoLogo?.logo || shBlock.videoLogo?.src) ||
              isShopifyPlusExperts;

            const useServiceHeroSection =
              shBlock.heroComponent === "service-hero" ||
              (shBlock.heroComponent !== "service-hero-video" && hasVideoLogo);

            if (useServiceHeroSection) {
              const videoLogoUrl = hasVideoLogo
                ? resolveMediaUrl(shBlock.videoLogo?.logo) ||
                  shBlock.videoLogo?.src ||
                  "/assets/platforms/shopify-plus-white.svg"
                : undefined;

              const serviceHeroRightColClass =
                shBlock.tabletMediaVisibility === "hidden"
                  ? "max-[992px]:hidden"
                  : shBlock.tabletMediaVisibility === "inline"
                  ? "max-[992px]:inline-block max-[768px]:hidden"
                  : shBlock.tabletMediaVisibility === "inline-70"
                  ? "max-[992px]:inline-block max-[992px]:w-[70%] max-[768px]:hidden"
                  : undefined;

              const resolvedServiceHeroVideo =
                videoSrc ||
                (hasVideoLogo ? "/assets/home/why-dynamic-dreamz.mp4" : undefined);

              return (
                <ServiceHeroSection
                  key={blockKey}
                  className={
                    isWhiteBg && (resolvedServiceHeroVideo || hasVideoLogo)
                      ? "inner-hero-sec relative overflow-hidden bg-white pt-[158px] pb-[55px] max-[992px]:pt-[100px]"
                      : !isWhiteBg && !resolvedServiceHeroVideo && !hasVideoLogo && shBlock.backgroundColor === "cream"
                      ? "hero-new-section relative overflow-hidden bg-[#f7f4e9] pt-[91px] pb-0 max-[992px]:pt-16"
                      : undefined
                  }
                  rightColClassName={serviceHeroRightColClass}
                  titleAccentPosition={shBlock.titleAccentPosition}
                  bodyClassName={
                    shBlock.bodyLayout === "compact"
                      ? "!mt-2 !mb-0 !text-[14px] !font-normal !leading-[26px] !text-[#535353]"
                      : undefined
                  }
                  content={{
                    title: shBlock.title,
                    titleAccent: shBlock.titleAccent,
                    subheading: shBlock.subtitle,
                    description: shBlock.description,
                    secondaryDescription: shBlock.secondaryDescription,
                    paragraphs:
                      paragraphs.length > 0
                        ? paragraphs
                        : undefined,
                    ctaLabel: primaryCta?.label,
                    ctaHref: primaryCta?.href,
                    secondaryCta,
                    eyebrows: eyebrows.length > 0 ? eyebrows : undefined,
                    videoSrc: resolvedServiceHeroVideo,
                    image:
                      !resolvedServiceHeroVideo && imageUrl
                        ? {
                            src: imageUrl,
                            alt:
                              shBlock.imageAlt ||
                              resolveMediaAlt(shBlock.image, shBlock.title),
                            width: shBlock.imageWidth || 684,
                            height: shBlock.imageHeight || 550,
                          }
                        : undefined,
                    videoLogo:
                      hasVideoLogo && videoLogoUrl
                        ? {
                            src: videoLogoUrl,
                            alt: shBlock.videoLogo?.alt || "Shopify Plus",
                            width: shBlock.videoLogo?.width || 143,
                            height: shBlock.videoLogo?.height || 30,
                          }
                        : undefined,
                    badges: badges.length > 0 ? badges : undefined,
                  }}
                  videoLogoClassName={hasVideoLogo ? "left-[-90px]" : undefined}
                />
              );
            }

            // 7. Standard Service Hero Video / Image Section
            const wrapperClass =
              (shBlock as { wrapperClassName?: string }).wrapperClassName ||
              (shBlock.variant === "migration"
                ? "hero-shopify-migration"
                : undefined);

            const imageClass =
              shBlock.imageBlend === "darken"
                ? "mix-blend-darken"
                : undefined;

            const videoHeroRightColClass =
              shBlock.tabletMediaVisibility === "hidden"
                ? undefined
                : shBlock.tabletMediaVisibility === "inline"
                ? "max-[992px]:inline-block max-[768px]:hidden"
                : "max-[992px]:inline-block max-[992px]:w-[70%] max-[768px]:hidden";

            const hasExplicitEyebrowArray = Boolean(
              (shBlock.eyebrows && shBlock.eyebrows.length > 0) ||
                (shBlock.eyebrowSpans && shBlock.eyebrowSpans.length > 0),
            );

            return (
              <ServiceHeroVideoSection
                rightColClassName={videoHeroRightColClass}
                containerVariant={
                  shBlock.containerVariant === "compactMobile"
                    ? "compactMobile"
                    : undefined
                }
                key={blockKey}
                className={isWhiteBg ? "bg-white" : undefined}
                titleAccentTag={shBlock.titleAccentTag}
                titleAccentPosition={shBlock.titleAccentPosition}
                wrapperClassName={wrapperClass}
                content={{
                  title: shBlock.title,
                  titleAccent: shBlock.titleAccent,
                  subtitle: shBlock.subtitle,
                  lead: shBlock.lead,
                  description: shBlock.description,
                  body: shBlock.body,
                  paragraphs: paragraphs.length > 0 ? paragraphs : shBlock.description ? [shBlock.description] : undefined,
                  cta: primaryCta?.label,
                  ctaHref: primaryCta?.href,
                  secondaryCta,
                  eyebrow: !hasExplicitEyebrowArray ? shBlock.eyebrow : undefined,
                  eyebrowSpans:
                    hasExplicitEyebrowArray && eyebrows.length > 0
                      ? eyebrows
                      : undefined,
                  video: (variant === "video" || !imageUrl) ? videoSrc : undefined,
                  videoPoster: resolveMediaUrl(shBlock.videoPoster) || shBlock.videoPosterSrc,
                  image: imageUrl
                    ? {
                        src: imageUrl,
                        alt:
                          shBlock.imageAlt ||
                          resolveMediaAlt(shBlock.image, shBlock.title),
                        width: shBlock.imageWidth || 684,
                        height: shBlock.imageHeight || 550,
                        className: imageClass,
                      }
                    : undefined,
                  badges: badges.length > 0 ? badges : undefined,
                }}
              />
            );
          }

          case "partner-check-hero": {
            const pchBlock = block as BlockPartnerCheckHero;
            return (
              <PartnerCheckHeroSection
                key={blockKey}
                content={{
                  eyebrow: pchBlock.eyebrow,
                  title: pchBlock.title,
                  titleHighlight: pchBlock.titleHighlight || "",
                  subtitle: pchBlock.subtitle,
                  lead: pchBlock.lead,
                  ctaLabel: pchBlock.ctaLabel,
                  ctaHref: pchBlock.ctaHref,
                  ctaNote: pchBlock.ctaNote || "",
                  cardHeaderLeft: pchBlock.cardHeaderLeft,
                  cardHeaderRight: pchBlock.cardHeaderRight,
                  scrollTargetId: pchBlock.scrollTargetId,
                  checks: (pchBlock.checks ?? []).map((item) => ({
                    eyebrow: item.eyebrow,
                    badge: item.badge || undefined,
                    titlePrefix: item.titlePrefix,
                    titleAccent: item.titleAccent || undefined,
                    titleSuffix: item.titleSuffix || undefined,
                    linkLabel: item.linkLabel,
                    href: item.href,
                    ariaLabel: item.ariaLabel || undefined,
                    interactive: Boolean(item.interactive),
                  })),
                }}
              />
            );
          }

          // Block 2: Brand Partners
    default:
      return undefined;
  }
}
