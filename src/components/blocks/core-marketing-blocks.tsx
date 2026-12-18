import React from "react";
import dynamic from "next/dynamic";
import {
  resolveMediaUrl,
  resolveMediaAlt,
  parseTextOrArray,
  toText,
} from "@/components/blocks/helpers";
import type {
  CmsSectionBlock,
  BlockRendererProps,
  CmsMedia,
  BlockContactHero,
  BlockContactForm,
  BlockForm,
  BlockContactOffices,
  BlockContactDetails,
  BlockRequestQuoteHero,
  BlockCareerApply,
  BlockBrandPartners,
  BlockFaqAccordion,
  BlockCtaBanner,
  BlockTestimonialsCarousel,
  BlockServicesGrid,
  BlockPortfolioShowcase,
  BlockProofStats,
  BlockProcessTimeline,
  BlockPricingTable,
} from "@/components/blocks/types";

import { ContactHeroSection } from "@/components/sections/contact-page";
import { normalizeFaqItem } from "@/lib/faq-content";
import type { HappyClientTestimonialItem } from "@/components/sections/happy-client-card";
import { getPayloadAdaptedTestimonials } from "@/lib/payload";
import { resolveMobileAppIcon, resolveServiceIcon, resolveThemeIcon } from "@/lib/theme-icon-resolver";
import { resolveMigrationIcon } from "@/lib/migration-icon-resolver";
const ContactOfficesSection = dynamic(() =>
  import("@/components/sections/contact-page").then((m) => m.ContactOfficesSection),
);
const ContactDetailsSection = dynamic(() =>
  import("@/components/sections/contact-page").then((m) => m.ContactDetailsSection),
);
const ContactFormSection = dynamic(() =>
  import("@/components/sections/contact-page").then((m) => m.ContactFormSection),
);
const FormBlock = dynamic(() =>
  import("@/components/sections/form-section").then((m) => m.FormBlock),
);
const RequestQuotePage = dynamic(() =>
  import("@/components/sections/request-quote-page").then((m) => m.RequestQuotePage),
);
const CareerApplyNowPage = dynamic(() =>
  import("@/components/sections/career-apply-now/career-apply-now-page").then(
    (m) => m.CareerApplyNowPage,
  ),
);
const IndustryBrandsSection = dynamic(() =>
  import("@/components/sections/industry/industry-brands-section").then(
    (m) => m.IndustryBrandsSection,
  ),
);
const BrandPartnersSection = dynamic(() =>
  import("@/components/sections/home/brand-partners-section").then((m) => m.BrandPartnersSection),
);
const IntegrationsSection = dynamic(() =>
  import("@/components/sections/home/integrations-section").then((m) => m.IntegrationsSection),
);
const SplitFaqSection = dynamic(() =>
  import("@/components/sections/split-faq-section").then((m) => m.SplitFaqSection),
);
const HomeFaqSection = dynamic(() =>
  import("@/components/sections/home/home-faq-section").then((m) => m.HomeFaqSection),
);
const CtaBannerSection = dynamic(() =>
  import("@/components/sections/cta-banner-section").then((m) => m.CtaBannerSection),
);
const ImageCtaSection = dynamic(() =>
  import("@/components/sections/image-cta-section").then((m) => m.ImageCtaSection),
);
const WhiteLabelFinalCtaSection = dynamic(() =>
  import("@/components/sections/white-label/white-label-closing-sections").then(
    (m) => m.WhiteLabelFinalCtaSection,
  ),
);
const HappyClientSection = dynamic(() =>
  import("@/components/sections/happy-client-section").then((m) => m.HappyClientSection),
);
const ShopifyStageServicesSection = dynamic(() =>
  import("@/components/sections/shopify-stage-services-section").then(
    (m) => m.ShopifyStageServicesSection,
  ),
);
const ThemeCustomizationServicesSection = dynamic(() =>
  import("@/components/sections/theme-customization-services-section").then(
    (m) => m.ThemeCustomizationServicesSection,
  ),
);
const AgencyServicesSection = dynamic(() =>
  import("@/components/sections/agency-services-section").then((m) => m.AgencyServicesSection),
);
const ShopifyMigrationServicesSection = dynamic(() =>
  import("@/components/sections/shopify-migration/shopify-migration-services-section").then(
    (m) => m.ShopifyMigrationServicesSection,
  ),
);
const PortfolioShowcaseSection = dynamic(() =>
  import("@/components/sections/portfolio-showcase-section").then(
    (m) => m.PortfolioShowcaseSection,
  ),
);
const ProofCounterSection = dynamic(() =>
  import("@/components/sections/proof-counter-section").then((m) => m.ProofCounterSection),
);
const CityPageCounterSection = dynamic(() =>
  import("@/components/sections/city-page-counter-section").then((m) => m.CityPageCounterSection),
);
const ShopifyTeamBoxesSection = dynamic(() =>
  import("@/components/sections/shopify-team-boxes-section").then((m) => m.ShopifyTeamBoxesSection),
);
const ShopifyPlusProofSection = dynamic(() =>
  import("@/components/sections/shopify-plus-agency/shopify-plus-proof-section").then(
    (m) => m.ShopifyPlusProofSection,
  ),
);
const WhyChooseShopifyMigrationSection = dynamic(() =>
  import("@/components/sections/why-choose-shopify-migration-section").then(
    (m) => m.WhyChooseShopifyMigrationSection,
  ),
);
const OurDevelopmentProcessSection = dynamic(() =>
  import("@/components/sections/our-development-process-section").then(
    (m) => m.OurDevelopmentProcessSection,
  ),
);
const ShopifyMigrationNumberedGridSection = dynamic(() =>
  import("@/components/sections/shopify-migration/shopify-migration-numbered-grid-section").then(
    (m) => m.ShopifyMigrationNumberedGridSection,
  ),
);
const ShopifyHorizontalProcessSection = dynamic(() =>
  import("@/components/sections/shopify-horizontal-process-section").then(
    (m) => m.ShopifyHorizontalProcessSection,
  ),
);
const NumberedProcessTimelineSection = dynamic(() =>
  import("@/components/sections/numbered-process-timeline-section").then(
    (m) => m.NumberedProcessTimelineSection,
  ),
);
const PricingTableSection = dynamic(() =>
  import("@/components/sections/shopify-plus-agency/pricing-table-section").then(
    (m) => m.PricingTableSection,
  ),
);
const CityWhyChooseBoxesSection = dynamic(() =>
  import("@/components/sections/city-why-choose-boxes-section").then(
    (m) => m.CityWhyChooseBoxesSection,
  ),
);
const WhiteLabelCounterSection = dynamic(() =>
  import("@/components/sections/white-label-shopify/white-label-counter-section").then(
    (m) => m.WhiteLabelCounterSection,
  ),
);
const CredentialEvidenceSection = dynamic(() =>
  import("@/components/sections/shopify-certified-developers/credential-evidence-section").then(
    (m) => m.CredentialEvidenceSection,
  ),
);
const MigrationProcessSection = dynamic(() =>
  import("@/components/sections/migration-process-section").then((m) => m.MigrationProcessSection),
);
const ShopifyAppProcessSection = dynamic(() =>
  import("@/components/sections/shopify-mobile-app/shopify-app-process-section").then(
    (m) => m.ShopifyAppProcessSection,
  ),
);
const WhiteLabelToolsSection = dynamic(() =>
  import("@/components/sections/white-label/white-label-tools-section").then(
    (m) => m.WhiteLabelToolsSection,
  ),
);
const TechnologiesWorkWithSection = dynamic(() =>
  import("@/components/sections/technologies-work-with-section").then(
    (m) => m.TechnologiesWorkWithSection,
  ),
);
const AiServicesGridSection = dynamic(() =>
  import("@/components/sections/ai-services-grid-section").then((m) => m.AiServicesGridSection),
);
const ShopifyAppFeaturesSection = dynamic(() =>
  import("@/components/sections/shopify-mobile-app/shopify-app-features-section").then(
    (m) => m.ShopifyAppFeaturesSection,
  ),
);
const IndustriesServedSection = dynamic(() =>
  import("@/components/sections/shopify-plus-agency/industries-served-section").then(
    (m) => m.IndustriesServedSection,
  ),
);
const ShopifyThemesGridSection = dynamic(() =>
  import("@/components/sections/shopify-theme-customization/shopify-themes-grid-section").then(
    (m) => m.ShopifyThemesGridSection,
  ),
);
const ServicesCaseStudiesSection = dynamic(() =>
  import("@/components/sections/services-case-studies-section").then(
    (m) => m.ServicesCaseStudiesSection,
  ),
);
const CaseStudyCardsSection = dynamic(() =>
  import("@/components/sections/shopify-plus-agency/case-study-cards-section").then(
    (m) => m.CaseStudyCardsSection,
  ),
);
const WhiteLabelPartnerSection = dynamic(() =>
  import("@/components/sections/home/white-label-partner-section").then(
    (m) => m.WhiteLabelPartnerSection,
  ),
);
const TwoColImageWithTextSection = dynamic(() =>
  import("@/components/sections/two-col-image-with-text-section").then(
    (m) => m.TwoColImageWithTextSection,
  ),
);
const WhiteLabelProcessSection = dynamic(() =>
  import("@/components/sections/white-label/white-label-process-section").then(
    (m) => m.WhiteLabelProcessSection,
  ),
);

async function CmsTestimonialsCarousel({
  block,
  providedTestimonials,
  fallbackItems,
}: {
  block: BlockTestimonialsCarousel;
  providedTestimonials?: readonly HappyClientTestimonialItem[];
  fallbackItems?: readonly HappyClientTestimonialItem[];
}) {
  const collectionTestimonials =
    providedTestimonials && providedTestimonials.length > 0
      ? providedTestimonials
      : await getPayloadAdaptedTestimonials();

  // Prefer the global testimonials collection; if empty (e.g. database down), fall back to block items or local defaults:
  const items =
    collectionTestimonials.length > 0
      ? collectionTestimonials
      : fallbackItems && fallbackItems.length > 0
        ? fallbackItems
        : undefined;

  return (
    <HappyClientSection
      id={block.sectionId || undefined}
      eyebrow={block.eyebrow || undefined}
      heading={parseTextOrArray(block.heading) || undefined}
      headingHighlight={block.headingHighlight || undefined}
      description={parseTextOrArray(block.description) || undefined}
      variant={
        block.variant === "client-stories"
          ? "client-stories"
          : block.variant === "founder-stories"
            ? "founder-stories"
            : undefined
      }
      hasTopPadding={block.hasTopPadding || block.variant === "home"}
      items={items}
    />
  );
}

export function renderCoreMarketingBlock(
  normalizedType: string,
  block: CmsSectionBlock,
  context: Omit<BlockRendererProps, "sections"> & {
    blockKey: string;
    shouldRemoveTopPadding: boolean;
  },
): React.ReactNode | undefined {
  const { testimonials, blockKey, shouldRemoveTopPadding } = context;
  switch (normalizedType) {
          case "brand-partners": {
            const bpBlock = block as BlockBrandPartners;
            const brands = (bpBlock.brands ?? [])
              .map((b) => {
                const src = resolveMediaUrl(b.logo) || b.src;
                if (!src) return null;
                return {
                  name: b.name || b.alt || "",
                  src,
                  alt: b.alt || b.name || "",
                  width: b.width || 120,
                  height: b.height || 44,
                  href: b.href && b.href !== "#" ? b.href : undefined,
                };
              })
              .filter((b): b is NonNullable<typeof b> => Boolean(b && b.src));

            if (bpBlock.variant === "home" || bpBlock.variant === "shopify-hours") {
              const rowGroups = (["1", "2", "3"] as const)
                .map((rowNum) =>
                  (bpBlock.brands ?? [])
                    .filter((b) => (b.row || "1") === rowNum)
                    .map((b) => {
                      const src = resolveMediaUrl(b.logo) || b.src;
                      if (!src) return null;
                      return {
                        name: b.name || b.alt || "",
                        src,
                        alt: b.alt || b.name || "",
                        width: b.width || 120,
                        height: b.height || 44,
                        href: b.href || undefined,
                      };
                    })
                    .filter((b): b is NonNullable<typeof b> => Boolean(b && b.src)),
                );
              const hasExplicitMobileRows =
                rowGroups[1].length > 0 || rowGroups[2].length > 0;
              const mobileRows = hasExplicitMobileRows
                ? rowGroups.filter((g) => g.length > 0)
                : undefined;

              return (
                <BrandPartnersSection
                  key={blockKey}
                  variant={
                    bpBlock.variant === "shopify-hours" ? "shopifyHours" : "home"
                  }
                  heading={bpBlock.heading}
                  description={bpBlock.description}
                  items={brands.length > 0 ? brands : undefined}
                  mobileRows={mobileRows}
                />
              );
            }

            if (bpBlock.variant === "integrations") {
              const row1 = (bpBlock.brands ?? [])
                .filter((b) => (b.row || "1") !== "2")
                .map((b) => {
                  const src = resolveMediaUrl(b.logo) || b.src || "";
                  if (!src) return null;
                  return {
                    src,
                    alt: b.alt || b.name || "",
                    width: b.width || 160,
                    height: b.height || 44,
                  };
                })
                .filter((b): b is NonNullable<typeof b> => Boolean(b));
              const row2 = (bpBlock.brands ?? [])
                .filter((b) => b.row === "2")
                .map((b) => {
                  const src = resolveMediaUrl(b.logo) || b.src || "";
                  if (!src) return null;
                  return {
                    src,
                    alt: b.alt || b.name || "",
                    width: b.width || 160,
                    height: b.height || 44,
                  };
                })
                .filter((b): b is NonNullable<typeof b> => Boolean(b));
              const integrationRows =
                row1.length > 0 || row2.length > 0
                  ? [row1, ...(row2.length > 0 ? [row2] : [])]
                  : undefined;

              return (
                <IntegrationsSection
                  key={blockKey}
                  title={bpBlock.heading}
                  rows={integrationRows}
                />
              );
            }

            if (bpBlock.variant === "tools-grid") {
              const row1 = (bpBlock.brands ?? [])
                .filter((b) => (b as { row?: string }).row !== "2")
                .map((b) => ({
                  name: b.name || b.alt || "",
                  image: resolveMediaUrl(b.logo) || b.src || "",
                }))
                .filter((t) => Boolean(t.image));
              const row2 = (bpBlock.brands ?? [])
                .filter((b) => (b as { row?: string }).row === "2")
                .map((b) => ({
                  name: b.name || b.alt || "",
                  image: resolveMediaUrl(b.logo) || b.src || "",
                }))
                .filter((t) => Boolean(t.image));
              const rows = row2.length > 0 ? [row1, row2] : [row1];

              return (
                <WhiteLabelToolsSection
                  key={blockKey}
                  eyebrow={bpBlock.eyebrow || undefined}
                  title={bpBlock.heading}
                  description={bpBlock.description}
                  ariaLabel={bpBlock.ariaLabel || undefined}
                  className={bpBlock.toolsStyle === "unboxed" ? "seo-tools" : undefined}
                  rows={row1.length > 0 || row2.length > 0 ? rows : undefined}
                />
              );
            }

            if (bpBlock.variant === "tech-stack") {
              const techCategories = (bpBlock.techCategories ?? [])
                .filter((c) => Boolean(c?.category))
                .map((c) => ({
                  category: c.category,
                  technologies: (c.technologies ?? [])
                    .map((t) => (typeof t === "string" ? t : t?.text || ""))
                    .filter(Boolean),
                }));

              return (
                <TechnologiesWorkWithSection
                  key={blockKey}
                  content={{
                    eyebrow: bpBlock.eyebrow || undefined,
                    heading: bpBlock.heading || "",
                    description: bpBlock.description || "",
                    categories: techCategories,
                  }}
                />
              );
            }

            const cleanHeading = bpBlock.heading
              ? bpBlock.heading
                  .replace(/<br\s*\/?>/gi, " ")
                  .replace(/[\r\n]+/g, " ")
                  .replace(/\s+/g, " ")
                  .trim()
              : undefined;

            return (
              <IndustryBrandsSection
                key={blockKey}
                heading={cleanHeading}
                density={bpBlock.density || "compact"}
                mobileSpacing={bpBlock.mobileSpacing || "standard"}
                showHeading={bpBlock.showHeading ?? true}
                content={{
                  slug: bpBlock.slug || "brand-partners",
                  ariaLabel: bpBlock.ariaLabel || undefined,
                }}
                items={brands}
              />
            );
          }

          // Block 3: FAQ Accordion
          case "faq-accordion": {
            const faBlock = block as BlockFaqAccordion;
            const faqs = (faBlock.faqs ?? []).map((f) => {
              const parsedAnswer = parseTextOrArray(f.answer) ?? "";
              const parsedSecondary = f.secondaryAnswer
                ? parseTextOrArray(f.secondaryAnswer)
                : undefined;
              const answerParts =
                f.answerParts && f.answerParts.length > 0
                  ? f.answerParts
                      .filter((p) => Boolean(p?.text))
                      .map((p) => ({
                        text: p.text || "",
                        strong: Boolean(p.strong),
                      }))
                  : undefined;

              return normalizeFaqItem({
                question: f.question,
                answer: parsedAnswer,
                answerParts,
                listPosition: f.listPosition,
                listItems: f.listItems,
                secondaryAnswer: parsedSecondary,
              });
            });

            const faqDesc = parseTextOrArray(faBlock.description);
            const normalizedFaqDesc = Array.isArray(faqDesc)
              ? faqDesc.join(" ")
              : faqDesc || undefined;

            if (faBlock.variant === "home") {
              return (
                <HomeFaqSection
                  key={blockKey}
                  eyebrow={faBlock.eyebrow || undefined}
                  heading={
                    faBlock.heading
                      ? parseTextOrArray(faBlock.heading)
                      : ""
                  }
                  description={normalizedFaqDesc ?? ""}
                  idPrefix={faBlock.idPrefix || "home-faq"}
                  sectionId={(faBlock as { sectionId?: string }).sectionId || undefined}
                  iconVariant={faBlock.iconVariant || "circle-cross"}
                  animateOnReveal={faBlock.animateOnReveal}
                  lazyAccordion={faBlock.lazyAccordion ?? true}
                  items={faqs}
                />
              );
            }

            return (
              <SplitFaqSection
                key={blockKey}
                idPrefix={faBlock.idPrefix || "faq"}
                sectionId={(faBlock as { sectionId?: string }).sectionId || undefined}
                containerVariant={
                  faBlock.containerVariant === "compactMobile"
                    ? "compactMobile"
                    : undefined
                }
                eyebrow={faBlock.eyebrow}
                heading={parseTextOrArray(faBlock.heading)}
                description={normalizedFaqDesc}
                iconVariant={faBlock.iconVariant || "circle-cross"}
                animateOnReveal={faBlock.animateOnReveal}
                lazyAccordion={faBlock.lazyAccordion}
                items={faqs}
              />
            );
          }

          // Block 4: CTA Banner
          case "cta-banner": {
            const cbBlock = block as BlockCtaBanner;
            const ctaLabel =
              cbBlock.ctaLabel === null || cbBlock.ctaLabel === ""
                ? ""
                : (cbBlock.ctaLabel?.trim() ?? "Let's Talk");
            const ctaHref =
              cbBlock.ctaHref === null || cbBlock.ctaHref === ""
                ? ""
                : (cbBlock.ctaHref?.trim() ?? "/request-quote/");

            if (cbBlock.variant === "image") {
              const bgImage =
                resolveMediaUrl(cbBlock.backgroundImage) ||
                cbBlock.backgroundImageSrc ||
                "/assets/services/cta-bg.webp";
              return (
                <ImageCtaSection
                  key={blockKey}
                  heading={cbBlock.heading}
                  description={cbBlock.description || ""}
                  descriptionClassName={
                    cbBlock.descriptionSize === "compact"
                      ? "!text-[14px] !leading-[26px]"
                      : undefined
                  }
                  ctaLabel={ctaLabel}
                  ctaHref={ctaHref}
                  backgroundImage={bgImage}
                />
              );
            }

            if (cbBlock.variant === "white-label") {
              return (
                <WhiteLabelFinalCtaSection
                  key={blockKey}
                  variant="certifiedDevelopers"
                  cta={{
                    title: cbBlock.heading,
                    description: cbBlock.description || "",
                    label: ctaLabel,
                  }}
                  ctaHref={ctaHref}
                />
              );
            }

            if (
              cbBlock.variant === "home-white-label" ||
              cbBlock.variant === "wlp-flex-wrap"
            ) {
              const isFlexWrap = cbBlock.variant === "wlp-flex-wrap";
              const bullets = (cbBlock.bullets ?? [])
                .map((b) => (typeof b === "string" ? b : b?.text || ""))
                .filter(Boolean);
              return (
                <WhiteLabelPartnerSection
                  key={blockKey}
                  variant={isFlexWrap ? "flex-wrap" : "default"}
                  headingId={
                    cbBlock.id !== undefined && cbBlock.id !== null
                      ? `wlp-banner-title-${cbBlock.id}`
                      : undefined
                  }
                  content={{
                    eyebrow: isFlexWrap ? cbBlock.eyebrow || undefined : cbBlock.eyebrow,
                    title: cbBlock.heading,
                    description: cbBlock.description,
                    bullets: bullets.length > 0 ? bullets : undefined,
                    ctaLabel: isFlexWrap ? cbBlock.ctaLabel?.trim() || "" : ctaLabel,
                    ctaHref: isFlexWrap ? cbBlock.ctaHref?.trim() || "" : ctaHref,
                  }}
                />
              );
            }

            if (cbBlock.variant === "two-col-cta") {
              const bullets = (cbBlock.bullets ?? [])
                .map((b) => (typeof b === "string" ? b : b?.text || ""))
                .filter(Boolean);
              const imageUrl =
                resolveMediaUrl(cbBlock.image) ||
                cbBlock.imageSrc ||
                "/assets/services/cta-bg.webp";
              return (
                <TwoColImageWithTextSection
                  key={blockKey}
                  heading={cbBlock.heading}
                  description={cbBlock.description || ""}
                  image={{
                    src: imageUrl,
                    alt:
                      cbBlock.imageAlt ||
                      resolveMediaAlt(cbBlock.image, cbBlock.heading),
                    width: 469,
                    height: 500,
                  }}
                  imagePosition={cbBlock.imagePosition || "left"}
                  bullets={bullets.length > 0 ? bullets : undefined}
                  cta={
                    ctaLabel && ctaHref
                      ? { label: ctaLabel, href: ctaHref }
                      : undefined
                  }
                />
              );
            }

            return (
              <CtaBannerSection
                key={blockKey}
                heading={cbBlock.heading}
                description={cbBlock.description}
                ctaLabel={ctaLabel}
                ctaHref={ctaHref}
              />
            );
          }

          // Block 5: Testimonials Carousel
          case "testimonials-carousel": {
            const tcBlock = block as BlockTestimonialsCarousel;
            const blockItems = (tcBlock.items ?? []).map((item) => ({
              name: item.name,
              company: item.company || "",
              quote: item.quote,
              videoId: item.videoId || "",
              image: resolveMediaUrl(item.image) || item.imageSrc || "",
              imageAlt: item.imageAlt || item.name || "",
              logo: resolveMediaUrl(item.logo) || item.logoSrc || undefined,
              logoAlt: item.logoAlt || item.company || undefined,
              logoWidth: item.logoWidth || 120,
              logoHeight: item.logoHeight || 40,
            }));

            return (
              <CmsTestimonialsCarousel
                key={blockKey}
                block={tcBlock}
                providedTestimonials={testimonials}
                fallbackItems={blockItems}
              />
            );
          }

          // Block 6: Services Grid
          case "services-grid": {
            const sgBlock = block as BlockServicesGrid;
            const services = sgBlock.services ?? [];

            if (sgBlock.variant === "theme-boxes") {
              const customClass = (sgBlock as { className?: string }).className || ((sgBlock as { removeBottomPadding?: boolean }).removeBottomPadding ? "pb-0" : undefined);
              return (
                <ThemeCustomizationServicesSection
                  key={blockKey}
                  className={customClass}
                  id={sgBlock.sectionId || undefined}
                  variant={sgBlock.cardVariant === "yellow" || sgBlock.cardVariant === "transparent" ? sgBlock.cardVariant : "green"}
                  boxLayout={sgBlock.boxLayout === "bordered-flat" ? "bordered-flat" : "cards"}
                  isRoundedNumber={sgBlock.isRoundedNumber}
                  content={{
                    eyebrow: sgBlock.eyebrow,
                    heading: sgBlock.heading,
                    description: sgBlock.description,
                    bottomNote: sgBlock.bottomNote,
                    boxes: services.map((s) => {
                      const sAny = s as { iconName?: string };
                      const iconKey = sAny.iconName || sgBlock.sharedIconName;
                      const uploadedIcon = resolveMediaUrl(s.icon) || undefined;
                      const staticIcon = s.iconSrc || undefined;
                      const themeIcon = !uploadedIcon && iconKey
                        ? resolveServiceIcon(
                            iconKey,
                            (sgBlock as { themeSlug?: string }).themeSlug,
                            (sgBlock as { iconKind?: "feature" | "benefit" | "service" }).iconKind ||
                              (sgBlock.cardVariant === "yellow" ? "feature" : "benefit"),
                          ) ||
                          resolveThemeIcon(
                            iconKey,
                            (sgBlock as { themeSlug?: string }).themeSlug,
                            (sgBlock as { iconKind?: "feature" | "benefit" | "service" }).iconKind ||
                              (sgBlock.cardVariant === "yellow" ? "feature" : "benefit"),
                          ) ||
                          resolveMobileAppIcon(iconKey) ||
                          resolveMigrationIcon(
                            iconKey,
                            (sgBlock as { themeSlug?: string }).themeSlug,
                          )
                        : !uploadedIcon && !staticIcon && !s.number
                          ? resolveMobileAppIcon(s.title)
                          : null;
                      return {
                        number: s.number || undefined,
                        badge: s.badge || undefined,
                        title: s.title,
                        description: s.description || undefined,
                        icon: uploadedIcon || themeIcon || staticIcon,
                        iconAlt: s.iconAlt || undefined,
                      };
                    }),
                  }}
                />
              );
            }

            if (sgBlock.variant === "agency-services") {
              const cardVariant = sgBlock.cardVariant === "services-box" ? "services-box" : "default";
              const cols = sgBlock.columns ? (parseInt(sgBlock.columns, 10) as 2 | 3 | 4) : 2;
              const paddingClass =
                (sgBlock as { className?: string }).className ||
                ((sgBlock as { removeBottomPadding?: boolean }).removeBottomPadding
                  ? "pb-0"
                  : cardVariant === "services-box"
                    ? "pb-20"
                    : undefined);
              const sectionCta =
                sgBlock.ctaLabel && sgBlock.ctaHref
                  ? {
                      label: sgBlock.ctaLabel,
                      href: sgBlock.ctaHref,
                      ariaLabel: sgBlock.ctaAriaLabel || undefined,
                    }
                  : undefined;
              return (
                <AgencyServicesSection
                  key={blockKey}
                  id={sgBlock.sectionId || "services"}
                  cardVariant={cardVariant}
                  columns={cols}
                  hideCta={
                    Boolean(sgBlock.hideCta) ||
                    (!sectionCta && cardVariant === "services-box")
                  }
                  showDescription={true}
                  headerLayout={sgBlock.headerLayout === "split" ? "split" : undefined}
                  className={paddingClass}
                  preserveBreaks={(sgBlock as { preserveBreaks?: boolean }).preserveBreaks}
                  content={{
                    eyebrow: sgBlock.eyebrow,
                    heading: sgBlock.heading,
                    description: sgBlock.description || "",
                    cta: sectionCta,
                    items: services.map((s) => {
                      const themeIcon = (s as { iconName?: string }).iconName
                        ? resolveServiceIcon(
                            (s as { iconName?: string }).iconName,
                            (sgBlock as { themeSlug?: string }).themeSlug,
                            "service",
                          ) ||
                          resolveThemeIcon(
                            (s as { iconName?: string }).iconName,
                            (sgBlock as { themeSlug?: string }).themeSlug,
                            "service",
                          )
                        : null;
                      const bullets = (s.bullets ?? [])
                        .map((b) => (typeof b === "string" ? b : b?.text || ""))
                        .filter(Boolean);
                      return {
                        title: s.title,
                        description: s.description || "",
                        tag: s.tag,
                        icon: resolveMediaUrl(s.icon) || s.iconSrc || undefined,
                        iconAlt: s.iconAlt || (typeof s.title === "string" ? s.title : "Service Icon"),
                        iconSvg: themeIcon || undefined,
                        href: s.ctaHref || undefined,
                        bullets: bullets.length > 0 ? bullets : undefined,
                        pills: (s.pills ?? [])
                          .map((p) => (typeof p === "string" ? p : p.text || ""))
                          .filter(Boolean),
                        cta:
                          s.ctaLabel && s.ctaHref
                            ? { label: s.ctaLabel, href: s.ctaHref }
                            : null,
                      };
                    }),
                  }}
                />
              );
            }

            if (sgBlock.variant === "migration-services") {
              const hasBanner = Boolean(sgBlock.banner?.title);
              const banner = hasBanner
                ? {
                    badge: sgBlock.banner?.badge || "",
                    title: sgBlock.banner?.title || "",
                    description: sgBlock.banner?.description || "",
                    ctaLabel: sgBlock.banner?.ctaLabel || "",
                    ctaHref: sgBlock.banner?.ctaHref || "/contact-us/",
                  }
                : undefined;

              const itemsToRender = services.map((s) => ({
                title: s.title || "",
                description: s.description || "",
                image: resolveMediaUrl(s.icon) || s.iconSrc || "",
                imageAlt: s.iconAlt || resolveMediaAlt(s.icon, s.title || ""),
                href: s.ctaHref && s.ctaHref !== "#" ? s.ctaHref : undefined,
                ctaLabel: s.ctaLabel || undefined,
              }));

              return (
                <ShopifyMigrationServicesSection
                  key={blockKey}
                  id={sgBlock.sectionId || undefined}
                  eyebrow={sgBlock.eyebrow || undefined}
                  heading={sgBlock.heading || ""}
                  description={sgBlock.description || ""}
                  banner={banner}
                  items={itemsToRender}
                />
              );
            }

            if (sgBlock.variant === "ai-services") {
              return (
                <AiServicesGridSection
                  key={blockKey}
                  id={sgBlock.sectionId || undefined}
                  content={{
                    eyebrow: sgBlock.eyebrow,
                    heading: sgBlock.heading,
                    description: sgBlock.description,
                    items: services.map((s) => ({
                      label: s.tag || s.number,
                      title: s.title,
                      description: s.description || "",
                      useCasesHeading: s.badge || undefined,
                      useCases: (s.bullets ?? [])
                        .map((b) => (typeof b === "string" ? b : b?.text || ""))
                        .filter(Boolean)
                        .join(", "),
                    })),
                  }}
                />
              );
            }

            if (sgBlock.variant === "app-features") {
              const half = Math.ceil(services.length / 2);
              const left = services.slice(0, half).map((s) => ({
                icon:
                  resolveMediaUrl(s.icon) ||
                  s.iconSrc ||
                  "/assets/services/shopify-mobile-app-development/features/features_icon_1.svg",
                iconAlt: s.iconAlt || s.title,
                title: s.title,
                description: s.description || "",
              }));
              const right = services.slice(half).map((s) => ({
                icon:
                  resolveMediaUrl(s.icon) ||
                  s.iconSrc ||
                  "/assets/services/shopify-mobile-app-development/features/features_icon_4.svg",
                iconAlt: s.iconAlt || s.title,
                title: s.title,
                description: s.description || "",
              }));
              const centerImageSrc =
                resolveMediaUrl(sgBlock.image) ||
                sgBlock.imageSrc ||
                (sgBlock.heading?.includes("App Maker")
                  ? "/assets/services/shopify-mobile-app-development/features/app-features-img.webp"
                  : "/assets/services/shopify-mobile-app-development/features/center_phone_img.webp");
              const isAppmakerImg = centerImageSrc.includes("app-features-img");
              return (
                <ShopifyAppFeaturesSection
                  key={blockKey}
                  content={{
                    eyebrow: sgBlock.eyebrow,
                    heading: sgBlock.heading,
                    centerImage: {
                      src: centerImageSrc,
                      alt:
                        sgBlock.imageAlt ||
                        resolveMediaAlt(sgBlock.image, "App Features"),
                      width: isAppmakerImg ? 374 : 388,
                      height: isAppmakerImg ? 518 : 600,
                    },
                    leftFeatures: left,
                    rightFeatures: right,
                  }}
                />
              );
            }

            if (sgBlock.variant === "industries-grid") {
              return (
                <IndustriesServedSection
                  key={blockKey}
                  variant="grid"
                  content={{
                    eyebrow: sgBlock.eyebrow,
                    heading: sgBlock.heading,
                    description: sgBlock.description,
                    bottomDescription: sgBlock.bottomNote || undefined,
                    items: services.map((s) => ({
                      image:
                        resolveMediaUrl(s.icon) ||
                        s.iconSrc ||
                        "/assets/clients/fashion.webp",
                      imageAlt: s.iconAlt || s.title,
                      title: s.title,
                      eyebrow: s.tag,
                      description: s.description || "",
                      href: s.ctaHref,
                    })),
                  }}
                />
              );
            }

            if (sgBlock.variant === "theme-catalog") {
              return (
                <ShopifyThemesGridSection
                  key={blockKey}
                  id={sgBlock.sectionId || undefined}
                  variant={sgBlock.catalogTheme === "white" ? "white" : "pista"}
                  content={{
                    eyebrow: sgBlock.eyebrow,
                    title: sgBlock.heading,
                    subtitle: sgBlock.description || "",
                    items: services.map((s) => ({
                      title: s.title,
                      image:
                        resolveMediaUrl(s.icon) ||
                        s.iconSrc ||
                        "/assets/services/theme-customization-hero-mockup.webp",
                      alt: s.iconAlt || s.title,
                      href: s.ctaHref,
                      ctaText: s.ctaLabel,
                    })),
                  }}
                />
              );
            }

            return (
              <ShopifyStageServicesSection
                key={blockKey}
                id={sgBlock.sectionId || undefined}
                sixCards={sgBlock.sixCards}
                lastColFull={sgBlock.lastColFull}
                content={{
                  eyebrow: sgBlock.eyebrow,
                  heading: sgBlock.heading,
                  description: sgBlock.description || "",
                  items: services.map((s) => ({
                    tag: s.tag,
                    title: s.title,
                    description: s.description || "",
                    pills: (s.pills ?? [])
                      .map((p) => (typeof p === "string" ? p : p.text || ""))
                      .filter(Boolean),
                    cta:
                      s.ctaLabel && s.ctaHref
                        ? { label: s.ctaLabel, href: s.ctaHref }
                        : null,
                  })),
                }}
              />
            );
          }

          // Block 7: Portfolio Showcase
          case "portfolio-showcase": {
            const psBlock = block as BlockPortfolioShowcase;

            if (psBlock.variant === "case-studies-slider") {
              return (
                <ServicesCaseStudiesSection
                  key={blockKey}
                  id={psBlock.sectionId || undefined}
                  eyebrow={psBlock.eyebrow}
                  heading={parseTextOrArray(psBlock.heading)}
                  description={parseTextOrArray(psBlock.description)}
                  className="py-20 max-[992px]:py-15 max-[768px]:py-10"
                  items={(psBlock.items ?? []).map((item) => {
                    const itemAny = item as {
                      tags?: string;
                      description?: string;
                      ctaLabel?: string;
                    };
                    return {
                      title: item.name,
                      href: item.href && item.href !== "#" ? item.href : undefined,
                      image: resolveMediaUrl(item.image) || item.imageSrc || "",
                      imageAlt: item.imageAlt || item.name,
                      technology: item.metrics || "Shopify",
                      industry: item.category || "Ecommerce",
                      description: itemAny.description || "",
                      ctaLabel: itemAny.ctaLabel || undefined,
                      tags: itemAny.tags
                        ? itemAny.tags
                            .split(",")
                            .map((t) => t.trim())
                            .filter(Boolean)
                        : [],
                    };
                  })}
                />
              );
            }

            if (psBlock.variant === "case-studies-cards") {
              return (
                <CaseStudyCardsSection
                  key={blockKey}
                  content={{
                    eyebrow: psBlock.eyebrow,
                    heading: psBlock.heading,
                    description: psBlock.description,
                    ctaLabel: psBlock.ctaLabel || undefined,
                    items: (psBlock.items ?? []).map((item) => {
                      const itemAny = item as {
                        tags?: string;
                        ctaLabel?: string;
                      };
                      const chips = itemAny.tags
                        ? itemAny.tags
                            .split(",")
                            .map((t) => t.trim())
                            .filter(Boolean)
                        : undefined;
                      return {
                        name: item.name,
                        image: resolveMediaUrl(item.image) || item.imageSrc || "",
                        imageAlt: item.imageAlt || item.name,
                        href: item.href && item.href !== "#" ? item.href : undefined,
                        platform: item.metrics || "Shopify Plus",
                        industry: item.category || "Ecommerce",
                        ctaLabel: itemAny.ctaLabel || undefined,
                        chips: chips && chips.length > 0 ? chips : undefined,
                      };
                    }),
                  }}
                />
              );
            }

            const items = (psBlock.items ?? []).map((item) => {
              const itemAny = item as {
                platformMark?: {
                  image?: CmsMedia;
                  src?: string;
                  width?: number;
                  height?: number;
                };
              };
              return {
                name: item.name,
                href: item.href || undefined,
                image: resolveMediaUrl(item.image) || item.imageSrc || "",
                imageAlt: item.imageAlt || item.name,
                category: item.category || undefined,
                platformMark: itemAny.platformMark
                  ? {
                      src:
                        resolveMediaUrl(itemAny.platformMark.image) ||
                        itemAny.platformMark.src ||
                        "",
                      width: itemAny.platformMark.width || 44,
                      height: itemAny.platformMark.height || 44,
                    }
                  : undefined,
              };
            });

            const platformMark = psBlock.platformMark
              ? {
                  src:
                    resolveMediaUrl(psBlock.platformMark.image) ||
                    psBlock.platformMark.src ||
                    "",
                  width: psBlock.platformMark.width || 130,
                  height: psBlock.platformMark.height || 36,
                }
              : undefined;

            const cols = psBlock.columns
              ? (parseInt(psBlock.columns, 10) as 2 | 3 | 4)
              : 4;

            const portfolioClassName =
              [
                psBlock.removeTopPadding ? "pt-0 max-[992px]:pt-0 max-[768px]:pt-0" : "",
                psBlock.removeBottomPadding ? "pb-0 max-[992px]:pb-0 max-[768px]:pb-0" : "",
              ]
                .filter(Boolean)
                .join(" ") || undefined;

            return (
              <PortfolioShowcaseSection
                key={blockKey}
                sectionId={(psBlock as { sectionId?: string }).sectionId || undefined}
                className={portfolioClassName}
                columns={cols}
                headerLayout={psBlock.headerLayout || "split"}
                cardVariant={psBlock.cardVariant || "default"}
                hideCta={psBlock.hideCta}
                ctaLabel={psBlock.ctaLabel}
                ctaHref={psBlock.ctaHref}
                content={{
                  eyebrow: psBlock.eyebrow,
                  heading: psBlock.heading || "Selected Ecommerce Work",
                  description: psBlock.description,
                  category: psBlock.category || undefined,
                  platformMark,
                  ctaLabel: psBlock.ctaLabel,
                  ctaHref: psBlock.ctaHref,
                  secondaryCtaLabel: psBlock.secondaryCtaLabel,
                  secondaryCtaHref: psBlock.secondaryCtaHref,
                  items,
                }}
              />
            );
          }

          // Block 8: Proof & Stats
          case "proof-stats": {
            const prBlock = block as BlockProofStats;

            if (prBlock.variant === "city-counters") {
              return (
                <CityPageCounterSection
                  key={blockKey}
                  eyebrowVariant={prBlock.eyebrowVariant || "dash"}
                  content={{
                    eyebrow: prBlock.eyebrow,
                    heading: prBlock.heading || "",
                    description: prBlock.description || "",
                    items: (prBlock.counters ?? []).map((c) => ({
                      value: `${c.value}${c.suffix || ""}`,
                      label: c.label,
                      subLabel: c.subLabel,
                    })),
                  }}
                />
              );
            }

            if (prBlock.variant === "team-boxes") {
              const paragraphs = (prBlock.paragraphs ?? [])
                .map((p) => (typeof p === "string" ? p : p?.text || ""))
                .filter(Boolean);

              return (
                <ShopifyTeamBoxesSection
                  key={blockKey}
                  id={prBlock.sectionId || undefined}
                  content={{
                    eyebrow: prBlock.eyebrow,
                    heading: prBlock.heading || "",
                    description:
                      paragraphs.length > 0
                        ? paragraphs
                        : prBlock.description || "",
                    cta:
                      prBlock.cta?.label && prBlock.cta?.href
                        ? { label: prBlock.cta.label, href: prBlock.cta.href }
                        : undefined,
                    secondaryCta:
                      prBlock.secondaryCta?.label && prBlock.secondaryCta?.href
                        ? {
                            label: prBlock.secondaryCta.label,
                            href: prBlock.secondaryCta.href,
                          }
                        : undefined,
                    items: (prBlock.boxes ?? []).map((b) => ({
                      title: b.title,
                      description: b.description || "",
                    })),
                  }}
                />
              );
            }

            if (prBlock.variant === "shopify-plus-proof") {
              const paragraphs = (prBlock.paragraphs ?? [])
                .map((p) => (typeof p === "string" ? p : p?.text || ""))
                .filter(Boolean);
              const boxStats = (prBlock.boxes ?? [])
                .map((b) => b.title)
                .filter(Boolean);
              const counterStats = (prBlock.counters ?? [])
                .map((c) => `${c.value}${c.suffix || ""} ${c.label}`.trim())
                .filter(Boolean);

              const proofContent = {
                eyebrow: prBlock.eyebrow || "",
                heading: prBlock.heading || "",
                intro: prBlock.description || "",
                text: prBlock.secondaryDescription || paragraphs.join(" "),
                stats: boxStats.length > 0 ? boxStats : counterStats,
              };
              return <ShopifyPlusProofSection key={blockKey} content={proofContent} />;
            }

            if (prBlock.variant === "why-choose-migration") {
              const defaultMobileIcons = ["cross-platform", "backend", "shield", "update"];
              const builtInMigrationIcons = new Set([
                "certified",
                "design",
                "expertise",
                "qa",
                "support",
                "shopify-bag",
                "custom-build",
                "long-term-support",
                "verticals",
                "team",
              ]);
              const items = (prBlock.boxes ?? []).map((b, idx) => {
                const iconName =
                  b.iconName ||
                  (b.badgeText && b.badgeText !== "cross"
                    ? b.badgeText
                    : defaultMobileIcons[idx] || b.badgeText);
                const iconSvg =
                  iconName && !builtInMigrationIcons.has(iconName)
                    ? resolveMobileAppIcon(iconName)
                    : !iconName && b.title
                    ? resolveMobileAppIcon(b.title)
                    : undefined;
                return {
                  title: b.title,
                  description: b.description || "",
                  icon: b.badgeText || b.iconName || "certified",
                  iconSvg,
                };
              });

              const stats = (prBlock.counters ?? []).map((c) => ({
                value: `${c.value}${c.suffix || ""}`,
                label: c.label,
              }));

              const migrationContent = {
                eyebrow: prBlock.eyebrow || undefined,
                heading: toText(prBlock.heading),
                description: toText(prBlock.description),
                partnerHeading:
                  (prBlock as { partnerHeading?: string }).partnerHeading || "",
                partnerDescription:
                  (prBlock as { partnerDescription?: string }).partnerDescription || "",
                partnerLogo:
                  resolveMediaUrl((prBlock as { partnerLogo?: CmsMedia }).partnerLogo) ||
                  (prBlock as { partnerLogoSrc?: string }).partnerLogoSrc ||
                  "/assets/proof/shopify-platinum-partner.svg",
                partnerLogoAlt:
                  (prBlock as { partnerLogoAlt?: string }).partnerLogoAlt ||
                  resolveMediaAlt((prBlock as { partnerLogo?: CmsMedia }).partnerLogo, ""),
                logoHref:
                  (prBlock as { logoHref?: string }).logoHref || undefined,
                partnerLink:
                  prBlock.partnerLink?.label && prBlock.partnerLink?.href
                    ? {
                        label: prBlock.partnerLink.label,
                        href: prBlock.partnerLink.href,
                      }
                    : undefined,
                items,
                stats,
              };
              return (
                <WhyChooseShopifyMigrationSection
                  key={blockKey}
                  id={prBlock.sectionId || undefined}
                  content={migrationContent}
                />
              );
            }

            if (prBlock.variant === "why-choose-boxes") {
              const cols = prBlock.columns
                ? (parseInt(prBlock.columns, 10) as 3 | 4 | 5)
                : 5;
              const theme = (prBlock.theme as "light" | "dark" | "white" | "warm") || "light";
              const eyebrowVariant = prBlock.eyebrowVariant || "dash";

              return (
                <CityWhyChooseBoxesSection
                  key={blockKey}
                  id={prBlock.sectionId || undefined}
                  columns={cols}
                  theme={theme}
                  eyebrowVariant={eyebrowVariant}
                  content={{
                    eyebrow: prBlock.eyebrow,
                    heading: prBlock.heading || "",
                    description: prBlock.description,
                    items: (prBlock.boxes ?? []).map((b) => {
                      const bAny = b as { iconName?: string };
                      const iconNode = bAny.iconName
                        ? resolveMigrationIcon(
                            bAny.iconName,
                            (prBlock as { themeSlug?: string }).themeSlug,
                          )
                        : undefined;
                      return {
                        title: b.title,
                        description: b.description || "",
                        subtitle: b.badgeText || b.number,
                        icon: iconNode ? undefined : resolveMediaUrl(b.icon) || b.iconSrc || undefined,
                        iconNode: iconNode || undefined,
                        iconAlt: b.iconAlt || (typeof b.title === "string" ? b.title : "Icon"),
                      };
                    }),
                  }}
                />
              );
            }

            if (prBlock.variant === "white-label-counters") {
              return (
                <WhiteLabelCounterSection
                  key={blockKey}
                  counters={(prBlock.counters ?? []).map((c) => ({
                    value: `${c.value}${c.suffix || ""}`,
                    label: c.label,
                  }))}
                />
              );
            }

            if (prBlock.variant === "credential-evidence") {
              return (
                <CredentialEvidenceSection
                  key={blockKey}
                  content={{
                    eyebrow: prBlock.eyebrow,
                    heading: prBlock.heading || "",
                    description: prBlock.description || "",
                    note: prBlock.note || undefined,
                    items: (prBlock.boxes ?? []).map((b) => ({
                      title: b.title,
                      count: b.number || "01",
                      image:
                        resolveMediaUrl(b.icon) ||
                        b.iconSrc ||
                        "/assets/proof/shopify-badge.webp",
                      imageAlt: b.iconAlt || b.title,
                      href: b.href && b.href !== "#" ? b.href : undefined,
                    })),
                  }}
                />
              );
            }

            return (
              <ProofCounterSection
                key={blockKey}
                content={{
                  eyebrow: prBlock.eyebrow,
                  heading: (parseTextOrArray(prBlock.heading) as string) || prBlock.heading,
                  description: (parseTextOrArray(prBlock.description) as string) || prBlock.description,
                  stats: (prBlock.counters ?? []).map((c) => ({
                    value: c.value,
                    suffix: c.suffix,
                    label: c.label,
                  })),
                }}
              />
            );
          }

          // Block 9: Process Timeline
          case "process-timeline": {
            const ptBlock = block as BlockProcessTimeline;
            const steps = ptBlock.steps ?? [];

            if (ptBlock.variant === "migration-grid") {
              const variant = (ptBlock as { cardVariant?: "white" | "pista" }).cardVariant || "pista";
              const migrationGridClassName =
                [
                  shouldRemoveTopPadding ? "pt-0" : "",
                  ptBlock.removeBottomPadding ? "pb-0" : "",
                ]
                  .filter(Boolean)
                  .join(" ") || undefined;
              return (
                <ShopifyMigrationNumberedGridSection
                  key={blockKey}
                  id={(ptBlock as { sectionId?: string }).sectionId || undefined}
                  variant={variant}
                  eyebrow={ptBlock.eyebrow}
                  heading={ptBlock.heading}
                  description={ptBlock.description}
                  className={migrationGridClassName}
                  items={steps.map((s, idx) => ({
                    number: s.step || String(idx + 1).padStart(2, "0"),
                    title: s.title,
                    description: s.description || "",
                  }))}
                />
              );
            }

            if (ptBlock.variant === "horizontal-process") {
              const horizontalClass = [
                ptBlock.removeTopPadding || shouldRemoveTopPadding
                  ? "pt-0 max-[992px]:pt-0 max-[768px]:pt-0"
                  : "",
                ptBlock.removeBottomPadding
                  ? "pb-0 max-[992px]:pb-0 max-[768px]:pb-0"
                  : "",
                ptBlock.className || "",
              ]
                .filter(Boolean)
                .join(" ") || undefined;

              return (
                <ShopifyHorizontalProcessSection
                  key={blockKey}
                  id={(ptBlock as { sectionId?: string }).sectionId || undefined}
                  className={horizontalClass}
                  content={{
                    eyebrow: ptBlock.eyebrow,
                    heading: ptBlock.heading,
                    description: ptBlock.description || "",
                    steps: steps.map((s) => ({
                      number: s.step || undefined,
                      title: s.title,
                      description: s.description || "",
                    })),
                  }}
                />
              );
            }

            if (ptBlock.variant === "numbered-timeline") {
              return (
                <NumberedProcessTimelineSection
                  key={blockKey}
                  className={ptBlock.className || undefined}
                  headingId={ptBlock.headingId || undefined}
                  layout="split"
                  eyebrow={ptBlock.eyebrow}
                  heading={ptBlock.heading}
                  description={ptBlock.description}
                  items={steps.map((s) =>
                    s.secondaryTitle
                      ? {
                          text: `${s.title} ${s.secondaryTitle}`.trim(),
                          lines: [s.title, s.secondaryTitle] as const,
                        }
                      : s.title,
                  )}
                />
              );
            }

            if (ptBlock.variant === "migration-process") {
              return (
                <MigrationProcessSection
                  key={blockKey}
                  id={(ptBlock as { sectionId?: string }).sectionId || "migration-process"}
                  variant="cards"
                  content={{
                    eyebrow: ptBlock.eyebrow,
                    heading: ptBlock.heading,
                    description: ptBlock.description,
                    steps: steps.map((s, idx) => ({
                      stepNumber: s.step || `0${idx + 1}`,
                      title: s.title,
                      description: s.description || "",
                    })),
                  }}
                />
              );
            }

            if (ptBlock.variant === "app-process") {
              const appProcessDefaultIcons = [
                "/assets/services/shopify-mobile-app-development/process/signup-icon.svg",
                "/assets/services/shopify-mobile-app-development/process/customize-app-icon.svg",
                "/assets/services/shopify-mobile-app-development/process/connect-store-icon.svg",
                "/assets/services/shopify-mobile-app-development/process/publish-icon.svg",
              ];
              return (
                <ShopifyAppProcessSection
                  key={blockKey}
                  content={{
                    eyebrow: ptBlock.eyebrow,
                    heading: parseTextOrArray(ptBlock.heading),
                    steps: steps.map((s, idx) => ({
                      title: s.title,
                      description: s.description || "",
                      icon:
                        resolveMediaUrl(s.icon) ||
                        s.iconSrc ||
                        appProcessDefaultIcons[idx] ||
                        appProcessDefaultIcons[0],
                      iconAlt: s.iconAlt || resolveMediaAlt(s.icon, s.title),
                    })),
                  }}
                />
              );
            }

            if (ptBlock.variant === "white-label-process") {
              return (
                <WhiteLabelProcessSection
                  key={blockKey}
                  eyebrow={ptBlock.eyebrow}
                  title={parseTextOrArray(ptBlock.heading)}
                  description={parseTextOrArray(ptBlock.description)}
                  note={ptBlock.note ?? ""}
                  steps={steps.map((s, idx) => ({
                    step: s.step || String(idx + 1).padStart(2, "0"),
                    title: s.title,
                    description: s.description || "",
                  }))}
                />
              );
            }

            const cols = ptBlock.columns
              ? (parseInt(ptBlock.columns, 10) as 3 | 4)
              : 4;

            return (
              <OurDevelopmentProcessSection
                key={blockKey}
                id={(ptBlock as { sectionId?: string }).sectionId || undefined}
                columns={cols}
                eyebrowVariant={ptBlock.eyebrowVariant || "dash"}
                isBgTransparent={ptBlock.isBgTransparent}
                content={{
                  eyebrow: ptBlock.eyebrow,
                  heading: ptBlock.heading,
                  description: ptBlock.description,
                  steps: steps.map((s) => ({
                    step: s.step || "",
                    title: s.title,
                    description: s.description || "",
                  })),
                }}
              />
            );
          }

          // Block 10: Pricing Table
          case "pricing-table": {
            const prBlock = block as BlockPricingTable;
            const items = (prBlock.plans ?? []).map((p) => ({
              label: p.label,
              badge: p.badge || "",
              price: p.price,
              description: p.description || "",
              bullets: (p.bullets ?? [])
                .map((b) => (typeof b === "string" ? b : b.text || ""))
                .filter(Boolean),
              ctaLabel: p.ctaLabel || "Get Started",
              ctaHref: p.ctaHref || "/request-quote/",
            }));

            return (
              <PricingTableSection
                key={blockKey}
                content={{
                  eyebrow: prBlock.eyebrow,
                  heading: (parseTextOrArray(prBlock.heading) as string) || prBlock.heading,
                  description: (parseTextOrArray(prBlock.description) as string) || prBlock.description,
                  items,
                }}
              />
            );
          }

          // Contact Us Page Blocks
          case "contact-hero": {
            const chBlock = block as BlockContactHero;
            return (
              <ContactHeroSection
                description={chBlock.description}
                eyebrow={chBlock.eyebrow}
                key={blockKey}
                quickLinks={chBlock.quickLinks}
                title={chBlock.title}
              />
            );
          }

          case "contact-form": {
            const cfBlock = block as BlockContactForm;
            return (
              <ContactFormSection
                description={cfBlock.description}
                eyebrow={cfBlock.eyebrow}
                form={cfBlock.form}
                key={blockKey}
                title={cfBlock.title}
              />
            );
          }

          case "form-block":
          case "form": {
            const fbBlock = block as BlockForm;
            return (
              <FormBlock
                containerWidth={fbBlock.containerWidth}
                description={fbBlock.description}
                enableIntro={fbBlock.enableIntro}
                eyebrow={fbBlock.eyebrow}
                form={fbBlock.form}
                introContent={fbBlock.introContent}
                key={blockKey}
                title={fbBlock.title}
              />
            );
          }

          case "contact-offices": {
            const coBlock = block as BlockContactOffices;
            return (
              <ContactOfficesSection
                description={coBlock.description}
                directionsLabel={coBlock.directionsLabel}
                eyebrow={coBlock.eyebrow}
                key={blockKey}
                offices={coBlock.offices}
                title={coBlock.title}
              />
            );
          }

          case "contact-details": {
            const cdBlock = block as BlockContactDetails;
            return (
              <ContactDetailsSection
                discoveryCall={cdBlock.discoveryCall}
                eyebrow={cdBlock.eyebrow}
                hr={cdBlock.hr}
                key={blockKey}
                sales={cdBlock.sales}
                social={cdBlock.social}
                title={cdBlock.title}
              />
            );
          }

          // Request a Quote Page Hero Block
          case "request-quote-hero": {
            const rqBlock = block as BlockRequestQuoteHero;
            const customBadges =
              rqBlock.badges && rqBlock.badges.length > 0
                ? rqBlock.badges.map((b) => ({
                    href: b.href && b.href !== "#" ? b.href : undefined,
                    ariaLabel: b.ariaLabel,
                    image: resolveMediaUrl(b.logo) || b.src || "",
                    alt: b.alt || "",
                    width:
                      typeof b.logo === "object" && b.logo?.width
                        ? b.logo.width
                        : b.width,
                    height:
                      typeof b.logo === "object" && b.logo?.height
                        ? b.logo.height
                        : b.height,
                  }))
                : undefined;

            const customTestimonials =
              rqBlock.testimonials && rqBlock.testimonials.length > 0
                ? rqBlock.testimonials.map((t) => ({
                    name: t.name,
                    quote: t.quote,
                    avatar: resolveMediaUrl(t.avatar) || (t as any).avatarSrc || undefined,
                  }))
                : undefined;

            const hero =
              rqBlock.heroTitle || rqBlock.heroDescription || rqBlock.formTitle
                ? {
                    title: rqBlock.heroTitle || "",
                    description: rqBlock.heroDescription || "",
                    formTitle: rqBlock.formTitle || "",
                  }
                : undefined;

            const counters =
              rqBlock.counters && rqBlock.counters.length > 0
                ? rqBlock.counters.map((c) => ({
                    label: c.label,
                    count: c.count,
                    unit: c.unit,
                  }))
                : undefined;

            const budgetOptions =
              rqBlock.budgetOptions && rqBlock.budgetOptions.length > 0
                ? rqBlock.budgetOptions.map((b) => b.option)
                : undefined;

            return (
              <RequestQuotePage
                badges={customBadges}
                budgetOptions={budgetOptions}
                counters={counters}
                form={rqBlock.form}
                hero={hero}
                key={blockKey}
                testimonials={customTestimonials}
              />
            );
          }

          // Career Apply Now Block
          case "career-apply": {
            const caBlock = block as BlockCareerApply;
            return (
              <CareerApplyNowPage
                emailAddress={caBlock.emailAddress}
                emailHref={caBlock.emailHref}
                emailLabel={caBlock.emailLabel}
                form={caBlock.form}
                heading={caBlock.heading}
                key={blockKey}
                note={caBlock.note}
                phoneHref={caBlock.phoneHref}
                phoneLabel={caBlock.phoneLabel}
                phoneNumber={caBlock.phoneNumber}
              />
            );
          }

          // Dedicated Signature Blocks (Phase 2)
    default:
      return undefined;
  }
}
