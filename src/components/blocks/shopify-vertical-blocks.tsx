import React from "react";
import dynamic from "next/dynamic";
import {
  resolveMediaUrl,
  resolveMediaAlt,
  parseTextOrArray,
  toText,
} from "@/components/blocks/helpers";
import type {
  BlockRenderContext,
  CmsSectionBlock,
  BlockMobileAppComparison,
  BlockSeoSafeMigration,
  BlockThemeCustomizationApproach,
  BlockMigrationProcess,
  BlockIndustryCustomDevelopment,
  BlockShopifyAppBenefits,
  BlockShopifyMobileAppDtc,
  BlockShopifyMobileAppExperience,
  BlockMobileAppWork,
  BlockTextBox,
  BlockCityContactCta,
  BlockArchitecturePatterns,
  BlockTechKeywords,
  BlockShopifyAppsDirectory,
  BlockRisksShopifyTopics,
  BlockDesignReasons,
  BlockWhiteLabelServices,
  BlockWhiteLabelStats,
  BlockWhiteLabelWhy,
  BlockShopifyB2bSmartB2b,
  BlockVerifiedKnowledge,
  BlockCertifiedAgencySupport,
  BlockCertifiedServices,
  BlockShopifyCroRevenueImpact,
  BlockShopifyCroServices,
  BlockShopifyCroProcess,
  BlockShopifyCroWhy,
  BlockShopifyCroEngagement,
  BlockShopifyTeamBehindIt,
  BlockHowAgenciesUse,
  BlockPortfolioMarquee,
  BlockPartnerTierComparison,
  BlockTimezoneTradeoffs,
  BlockFixedPriceCapabilities,
  BlockSampleTask,
} from "@/components/blocks/types";

import { mobileAppSharedCopy } from "@/content/common";
const WhiteLabelCounterSection = dynamic(() =>
  import("@/components/sections/white-label-shopify/white-label-counter-section").then(
    (m) => m.WhiteLabelCounterSection,
  ),
);
const MigrationProcessSection = dynamic(() =>
  import("@/components/sections/migration-process-section").then((m) => m.MigrationProcessSection),
);
const SeoSafeMigrationSection = dynamic(() =>
  import("@/components/sections/shopify-migration/seo-safe-migration-section").then(
    (m) => m.SeoSafeMigrationSection,
  ),
);
const ThemeCustomizationApproachSection = dynamic(() =>
  import("@/components/sections/theme-customization-approach-section").then(
    (m) => m.ThemeCustomizationApproachSection,
  ),
);
const IndustryCustomDevelopmentSection = dynamic(() =>
  import("@/components/sections/industry/industry-custom-development-section").then(
    (m) => m.IndustryCustomDevelopmentSection,
  ),
);
const ShopifyMobileAppComparisonSection = dynamic(() =>
  import("@/components/sections/shopify-mobile-app/shopify-mobile-app-comparison-section").then(
    (m) => m.ShopifyMobileAppComparisonSection,
  ),
);
const ShopifyAppBenefitsSection = dynamic(() =>
  import("@/components/sections/shopify-mobile-app/shopify-app-benefits-section").then(
    (m) => m.ShopifyAppBenefitsSection,
  ),
);
const ShopifyMobileAppDtcSection = dynamic(() =>
  import("@/components/sections/shopify-mobile-app/shopify-mobile-app-dtc-section").then(
    (m) => m.ShopifyMobileAppDtcSection,
  ),
);
const ShopifyMobileAppExperienceSection = dynamic(() =>
  import("@/components/sections/shopify-mobile-app/shopify-mobile-app-experience-section").then(
    (m) => m.ShopifyMobileAppExperienceSection,
  ),
);
const ShopifyMobileAppWorkSection = dynamic(() =>
  import("@/components/sections/shopify-mobile-app/shopify-mobile-app-work-section").then(
    (m) => m.ShopifyMobileAppWorkSection,
  ),
);
const TextBoxSection = dynamic(() =>
  import("@/components/sections/shopify-plus-agency/text-box-section").then(
    (m) => m.TextBoxSection,
  ),
);
const CityContactCtaSection = dynamic(() =>
  import("@/components/sections/city-contact-cta-section").then(
    (m) => m.CityContactCtaSection,
  ),
);
const RecentArchitecturePatternsSection = dynamic(() =>
  import("@/components/sections/recent-architecture-patterns-section").then(
    (m) => m.RecentArchitecturePatternsSection,
  ),
);
const TechKeywordSection = dynamic(() =>
  import("@/components/sections/tech-keyword-section").then((m) => m.TechKeywordSection),
);
const ShopifyAppsHeroSection = dynamic(() =>
  import("@/components/sections/shopify-apps-page").then((m) => m.ShopifyAppsHeroSection),
);
const ShopifyAppsGridSection = dynamic(() =>
  import("@/components/sections/shopify-apps-page").then((m) => m.ShopifyAppsGridSection),
);
const RisksShopifyTopics = dynamic(() =>
  import("@/components/sections/risks-shopify-topics").then((m) => m.RisksShopifyTopics),
);
const DesignReasonsSection = dynamic(() =>
  import("@/components/sections/white-label-website-design/design-reasons-section").then(
    (m) => m.DesignReasonsSection,
  ),
);
const WhiteLabelServicesSection = dynamic(() =>
  import("@/components/sections/white-label/white-label-services-section").then(
    (m) => m.WhiteLabelServicesSection,
  ),
);
const WhiteLabelWhySection = dynamic(() =>
  import("@/components/sections/white-label/white-label-proof-section").then(
    (m) => m.WhiteLabelWhySection,
  ),
);
const ShopifyB2BSmartB2BSection = dynamic(() =>
  import("@/components/sections/shopify-b2b/shopify-b2b-smart-b2b-section").then(
    (m) => m.ShopifyB2BSmartB2BSection,
  ),
);
const VerifiedKnowledgeSection = dynamic(() =>
  import("@/components/sections/shopify-certified-developers/verified-knowledge-section").then(
    (m) => m.VerifiedKnowledgeSection,
  ),
);
const CertifiedAgencySupportSection = dynamic(() =>
  import("@/components/sections/shopify-certified-developers/certified-agency-support-section").then(
    (m) => m.CertifiedAgencySupportSection,
  ),
);
const CertifiedServicesSection = dynamic(() =>
  import("@/components/sections/shopify-certified-developers/certified-services-section").then(
    (m) => m.CertifiedServicesSection,
  ),
);
const ShopifyCroRevenueImpactSection = dynamic(() =>
  import("@/components/sections/shopify-cro/shopify-cro-revenue-impact-section").then(
    (m) => m.ShopifyCroRevenueImpactSection,
  ),
);
const ShopifyCroServicesSection = dynamic(() =>
  import("@/components/sections/shopify-cro/shopify-cro-services-section").then(
    (m) => m.ShopifyCroServicesSection,
  ),
);
const ShopifyCroProcessSection = dynamic(() =>
  import("@/components/sections/shopify-cro/shopify-cro-process-section").then(
    (m) => m.ShopifyCroProcessSection,
  ),
);
const ShopifyCroWhySection = dynamic(() =>
  import("@/components/sections/shopify-cro/shopify-cro-why-section").then(
    (m) => m.ShopifyCroWhySection,
  ),
);
const ShopifyCroEngagementSection = dynamic(() =>
  import("@/components/sections/shopify-cro/shopify-cro-engagement-section").then(
    (m) => m.ShopifyCroEngagementSection,
  ),
);
const ShopifyTeamBehindItSection = dynamic(() =>
  import("@/components/sections/white-label-shopify/shopify-team-behind-it-section").then(
    (m) => m.ShopifyTeamBehindItSection,
  ),
);
const HowAgenciesUseSection = dynamic(() =>
  import("@/components/sections/white-label-shopify/how-agencies-use-section").then(
    (m) => m.HowAgenciesUseSection,
  ),
);
const PortfolioMarqueeSection = dynamic(() =>
  import("@/components/sections/portfolio-marquee-section").then(
    (m) => m.PortfolioMarqueeSection,
  ),
);
const PartnerTierComparisonSection = dynamic(() =>
  import("@/components/sections/lp/partner-tier-comparison-section").then(
    (m) => m.PartnerTierComparisonSection,
  ),
);
const TimezoneTradeoffsSection = dynamic(() =>
  import("@/components/sections/lp/timezone-tradeoffs-section").then(
    (m) => m.TimezoneTradeoffsSection,
  ),
);
const FixedPriceCapabilitiesSection = dynamic(() =>
  import("@/components/sections/lp/fixed-price-capabilities-section").then(
    (m) => m.FixedPriceCapabilitiesSection,
  ),
);
const SampleTaskSection = dynamic(() =>
  import("@/components/sections/lp/sample-task-section").then(
    (m) => m.SampleTaskSection,
  ),
);

export function renderShopifyVerticalBlock(
  normalizedType: string,
  block: CmsSectionBlock,
  context: BlockRenderContext,
): React.ReactNode | undefined {
  const { blockKey, shouldRemoveTopPadding } = context;
  switch (normalizedType) {
          case "mobile-app-comparison": {
            const macBlock = block as BlockMobileAppComparison;
            const tableHeaders = (macBlock.tableHeaders ?? [])
              .map((h) => (typeof h === "string" ? h : h?.text || ""))
              .filter(Boolean);
            const rows = (macBlock.rows ?? []).map((r) => ({
              title: r.title,
              subtitle: r.subtitle || "",
              appBuilder: r.appBuilder,
              custom: r.custom,
            }));

            return (
              <ShopifyMobileAppComparisonSection
                key={blockKey}
                content={{
                  eyebrow: macBlock.eyebrow,
                  heading: parseTextOrArray(macBlock.heading),
                  description: macBlock.description || "",
                  tableHeaders:
                    tableHeaders.length > 0
                      ? tableHeaders
                      : [
                          "Features & Capabilities",
                          "Shopify App Builders",
                          "Custom Shopify Mobile App (Dynamic Dreamz)",
                        ],
                  rows: rows.length > 0 ? rows : [],
                }}
              />
            );
          }

          case "seo-safe-migration": {
            const ssmBlock = block as BlockSeoSafeMigration;
            const tags = (ssmBlock.tags ?? [])
              .map((t) => (typeof t === "string" ? t : t.tag || ""))
              .filter(Boolean);
            const checks = (ssmBlock.checks ?? [])
              .map((c) => (typeof c === "string" ? c : c.text || ""))
              .filter(Boolean);
            const urlMappings = (ssmBlock.urlMappings ?? []).map((m) => ({
              source: m.source,
              statusCode: m.statusCode || "301 Moved Permanently",
              target: m.target,
            }));

            return (
              <SeoSafeMigrationSection
                key={blockKey}
                id={ssmBlock.sectionId || undefined}
                content={{
                  eyebrow: ssmBlock.eyebrow || undefined,
                  heading: ssmBlock.heading,
                  description: ssmBlock.description || "",
                  tags,
                  urlMappings,
                  checks,
                }}
              />
            );
          }

          case "theme-customization-approach": {
            const tcaBlock = block as BlockThemeCustomizationApproach;
            const approaches = (tcaBlock.approaches ?? []).map((app) => {
              const points = (app.points ?? []).map((pt) => {
                if (typeof pt === "string") return pt;
                if (!pt.label && pt.text) return pt.text;
                const ratingImgUrl = resolveMediaUrl(pt.ratingImage) || pt.ratingImageSrc;
                return {
                  label: pt.label || "",
                  value: pt.value || "",
                  ratingImage: ratingImgUrl
                    ? {
                        src: ratingImgUrl,
                        alt: "Verified Customer Rating Stars",
                        width: 108,
                        height: 20,
                      }
                    : undefined,
                };
              });

              const logoUrl = resolveMediaUrl(app.logo) || app.logoSrc;

              return {
                badge: app.badge || undefined,
                title: app.title || undefined,
                description: app.description || undefined,
                isHighlighted: app.isHighlighted ?? false,
                logo: logoUrl
                  ? {
                      src: logoUrl,
                      alt: app.logoAlt || app.title || "Logo",
                      width: 178,
                      height: 40,
                    }
                  : undefined,
                points,
              };
            });

            const quoteBanner = tcaBlock.quoteBanner?.heading
              ? {
                  heading: tcaBlock.quoteBanner.heading,
                  description: tcaBlock.quoteBanner.description || undefined,
                  ctaLabel: tcaBlock.quoteBanner.ctaLabel || undefined,
                  ctaHref: tcaBlock.quoteBanner.ctaHref || undefined,
                }
              : undefined;

            return (
              <ThemeCustomizationApproachSection
                key={blockKey}
                id={tcaBlock.sectionId || undefined}
                variant={tcaBlock.variant === "bordered-prose" ? "bordered-prose" : "cards"}
                content={{
                  eyebrow: tcaBlock.eyebrow || undefined,
                  heading: tcaBlock.heading,
                  description: tcaBlock.description || "",
                  approaches,
                  quoteBanner,
                }}
              />
            );
          }

          case "migration-process": {
            const mpBlock = block as unknown as BlockMigrationProcess;
            return (
              <MigrationProcessSection
                key={blockKey}
                id={mpBlock.sectionId || "migration-process"}
                variant={mpBlock.variant || "cards"}
                titleAlign={(mpBlock as { titleAlign?: "left" | "center" }).titleAlign || undefined}
                content={{
                  eyebrow: mpBlock.eyebrow,
                  heading: mpBlock.heading,
                  description: mpBlock.description,
                  steps: (mpBlock.steps ?? []).map((step) => ({
                    stepNumber: step.stepNumber,
                    title: step.title,
                    description: step.description || "",
                    subBoxes: (step.subBoxes ?? []).map((box) => ({
                      title: box.title || undefined,
                      description: box.description || undefined,
                      items: (box.items ?? []).map((item) =>
                        typeof item === "string" ? item : item.text || "",
                      ),
                    })),
                    categories: (step.categories ?? []).map((cat) => ({
                      title: cat.title || "",
                      items: (cat.items ?? []).map((item) =>
                        typeof item === "string" ? item : item.text || "",
                      ),
                    })),
                  })),
                }}
              />
            );
          }

          case "industry-custom-dev": {
            const icdBlock = block as unknown as BlockIndustryCustomDevelopment;
            const items = (icdBlock.items ?? [])
              .map((item) => (typeof item === "string" ? item : item.text || ""))
              .filter(Boolean);
            return (
              <IndustryCustomDevelopmentSection
                key={blockKey}
                content={{
                  eyebrow: icdBlock.eyebrow,
                  heading: icdBlock.heading || "",
                  description: icdBlock.description || "",
                  items,
                }}
              />
            );
          }

          case "shopify-app-benefits": {
            const sabBlock = block as BlockShopifyAppBenefits;
            const items = (sabBlock.items ?? []).map((item) => ({
              title: item.title,
              description: item.description,
              icon: resolveMediaUrl(item.icon) || item.iconSrc || "",
              iconAlt: item.iconAlt || item.title || "",
            }));

            return (
              <ShopifyAppBenefitsSection
                key={blockKey}
                content={{
                  heading: toText(sabBlock.heading),
                  description: sabBlock.description,
                  items,
                }}
              />
            );
          }

          case "shopify-mobile-app-dtc": {
            const smdBlock = block as BlockShopifyMobileAppDtc;
            const paragraphs = smdBlock.description
              ? smdBlock.description.split("\n\n").map((p) => p.trim()).filter(Boolean)
              : undefined;
            const cards = (smdBlock.cards ?? []).map((card, idx) => {
              const cmsBadges = (card.badges ?? [])
                .map((b) => ({
                  src: resolveMediaUrl(b.logo) || b.src || "",
                  alt: b.alt || resolveMediaAlt(b.logo, ""),
                  href: b.href || undefined,
                  width: b.width || 120,
                  height: b.height || 44,
                }))
                .filter((b) => Boolean(b.src));

              const badges =
                cmsBadges.length > 0
                  ? cmsBadges
                  : card.showBadges && (idx === 1 || card.tag?.includes("Proof"))
                    ? [
                        {
                          src: "/assets/proof/clutch-rating.svg",
                          alt: "Dynamic Dreamz on Clutch — 4.9 rating",
                          href: "https://clutch.co/profile/dynamic-dreamz",
                          width: 111,
                          height: 44,
                        },
                        {
                          src: "/assets/proof/trustpilot-rating.svg",
                          alt: "Dynamic Dreamz on Trustpilot — 4.9 TrustScore",
                          href: "https://www.trustpilot.com/review/dynamicdreamz.com",
                          width: 148,
                          height: 50,
                        },
                      ]
                    : undefined;

              return {
                tag: card.tag,
                title: card.title,
                description: card.description,
                badges,
              };
            });

            return (
              <ShopifyMobileAppDtcSection
                key={blockKey}
                content={{
                  eyebrow: smdBlock.eyebrow,
                  heading: parseTextOrArray(smdBlock.heading),
                  paragraphs: paragraphs && paragraphs.length > 0 ? paragraphs : undefined,
                  cards,
                }}
              />
            );
          }

          case "shopify-mobile-app-experience": {
            const smeBlock = block as BlockShopifyMobileAppExperience;
            const moments = (smeBlock.moments ?? []).map((m) => ({
              step: m.step,
              title: m.title,
              description: m.description,
              points: (m.points ?? []).map((p) => (typeof p === "string" ? p : p.text || "")).filter(Boolean),
            }));

            const cols = (smeBlock.columns === "3" ? 3 : 4) as 3 | 4;

            return (
              <ShopifyMobileAppExperienceSection
                key={blockKey}
                id={smeBlock.sectionId || undefined}
                columns={cols}
                content={{
                  eyebrow: smeBlock.eyebrow,
                  heading: parseTextOrArray(smeBlock.heading),
                  description: smeBlock.description || "",
                  moments,
                }}
              />
            );
          }

          case "mobile-app-work": {
            const mawBlock = block as BlockMobileAppWork;
            const androidIconUrl =
              resolveMediaUrl(mawBlock.androidIcon) ||
              mawBlock.androidIconSrc ||
              "/assets/our-work/platforms/android-icon.svg";
            const iosIconUrl =
              resolveMediaUrl(mawBlock.iosIcon) ||
              mawBlock.iosIconSrc ||
              "/assets/our-work/platforms/app-store-ios.svg";

            const items = (mawBlock.items ?? []).map((item) => {
              const appLinks = [];
              if (item.playStoreUrl) {
                appLinks.push({
                  platform: "android" as const,
                  label: mobileAppSharedCopy.androidApp,
                  url: item.playStoreUrl,
                  href: item.playStoreUrl,
                  icon: androidIconUrl,
                  iconAlt: resolveMediaAlt(mawBlock.androidIcon, "Android"),
                });
              }
              if (item.appStoreUrl) {
                appLinks.push({
                  platform: "ios" as const,
                  label: mobileAppSharedCopy.iosApp,
                  url: item.appStoreUrl,
                  href: item.appStoreUrl,
                  icon: iosIconUrl,
                  iconAlt: resolveMediaAlt(mawBlock.iosIcon, "iOS"),
                });
              }

              return {
                name: item.name,
                category: item.category,
                image: resolveMediaUrl(item.image) || item.imageSrc || "",
                imageAlt: item.imageAlt || item.name,
                href: item.href && item.href !== "#" ? item.href : null,
                appLinks: appLinks.length > 0 ? appLinks : undefined,
              };
            });

            return (
              <ShopifyMobileAppWorkSection
                key={blockKey}
                className={shouldRemoveTopPadding ? "pt-0" : undefined}
                content={{
                  eyebrow: mawBlock.eyebrow,
                  heading: toText(mawBlock.heading),
                  description: toText(mawBlock.description) || undefined,
                  ctaLabel: mawBlock.ctaLabel || "View our work",
                  ctaHref: mawBlock.ctaHref || "/our-work/",
                  ctaAriaLabel: mawBlock.ctaAriaLabel,
                  secondaryCta:
                    mawBlock.secondaryCta?.label &&
                    mawBlock.secondaryCta?.href &&
                    mawBlock.secondaryCta.href !== "#"
                      ? {
                          label: mawBlock.secondaryCta.label,
                          href: mawBlock.secondaryCta.href,
                          ariaLabel: mawBlock.secondaryCta.ariaLabel,
                        }
                      : undefined,
                  items,
                }}
              />
            );
          }

          case "text-box": {
            const tb = block as BlockTextBox;
            const paragraphs = (tb.paragraphs ?? []).map((p) => p.text).filter(Boolean);
            const listItems = (tb.listItems ?? []).map((i) => i.item).filter(Boolean);
            return (
              <TextBoxSection
                key={blockKey}
                heading={parseTextOrArray(tb.heading) ?? tb.heading}
                subheading={tb.subheading}
                paragraphs={paragraphs.length > 0 ? paragraphs : undefined}
                listItems={listItems.length > 0 ? listItems : undefined}
                variant={tb.variant || "green"}
                hasBottomPadding={Boolean(context.shouldAddBottomPadding)}
                className={tb.className || undefined}
              />
            );
          }

          case "city-contact-cta": {
            const ccta = block as BlockCityContactCta;
            return (
              <CityContactCtaSection
                key={blockKey}
                sectionId={ccta.sectionId || undefined}
                content={{
                  heading: parseTextOrArray(ccta.heading) ?? ccta.heading,
                  paragraph: ccta.paragraph,
                  primaryCta: {
                    label: ccta.primaryCtaLabel,
                    href: ccta.primaryCtaHref,
                  },
                  secondaryCta: {
                    label: ccta.secondaryCtaLabel,
                    href: ccta.secondaryCtaHref,
                  },
                }}
              />
            );
          }

          case "architecture-patterns": {
            const ap = block as BlockArchitecturePatterns;
            return (
              <RecentArchitecturePatternsSection
                key={blockKey}
                content={{
                  eyebrow: ap.eyebrow,
                  heading: ap.heading,
                  description: ap.description,
                  items: (ap.items ?? []).map((i) => ({
                    label: i.label,
                    title: i.title,
                    description: i.description,
                    stack: i.stack,
                  })),
                }}
              />
            );
          }

          case "tech-keywords": {
            const tk = block as BlockTechKeywords;
            return (
              <TechKeywordSection
                key={blockKey}
                content={{
                  eyebrow: tk.eyebrow,
                  heading: tk.heading,
                  introText: tk.introText,
                  highlightedText: tk.highlightedText,
                  bodyText: tk.bodyText,
                }}
              />
            );
          }

          case "shopify-apps-directory": {
            const sad = block as BlockShopifyAppsDirectory;
            return (
              <div key={blockKey} className="overflow-x-clip font-sans" data-page="shopify-apps">
                <ShopifyAppsHeroSection title={sad.title} />
                <ShopifyAppsGridSection
                  apps={(sad.apps ?? []).map((app) => ({
                    id: (app as any).id || (app.href ? app.href.replace(/[^a-zA-Z0-9]/g, "-") : app.title),
                    title: app.title,
                    additionalInfo: app.additionalInfo || "",
                    description: app.description || "",
                    image: resolveMediaUrl(app.image) || app.imageSrc || "",
                    alt: app.alt || app.title,
                    href: app.href,
                  }))}
                />
              </div>
            );
          }

          case "risks-shopify-topics": {
            const rst = block as BlockRisksShopifyTopics;
            return (
              <RisksShopifyTopics
                key={blockKey}
                items={(rst.items ?? []).map((item) => ({
                  id: item.topicId,
                  label: item.label,
                  heading: item.heading,
                  introParagraphs: (item.introParagraphs ?? []).map((p) => p.text),
                  paragraphs: (item.paragraphs ?? []).map((p) => p.text),
                  bullets: (item.bullets ?? []).map((b) => ({ label: b.label, text: b.text })),
                  closingParagraphs: (item.closingParagraphs ?? []).map((p) => p.text),
                }))}
              />
            );
          }

          case "design-reasons": {
            const dr = block as BlockDesignReasons;
            return (
              <DesignReasonsSection
                key={blockKey}
                title={dr.title}
                description={dr.description}
                items={(dr.items ?? []).map((i) => ({
                  title: i.title,
                  description: i.description,
                }))}
              />
            );
          }

          case "white-label-services": {
            const wls = block as BlockWhiteLabelServices;
            return (
              <WhiteLabelServicesSection
                key={blockKey}
                eyebrow={wls.eyebrow}
                title={wls.title}
                description={wls.description}
                idPrefix={wls.idPrefix}
                showCta={wls.showCta ?? true}
                ctaLabel={wls.ctaLabel}
                services={(wls.services ?? []).map((s) => ({
                  title: s.title,
                  description: s.description,
                  icon: resolveMediaUrl(s.icon) || s.iconSrc || "/assets/icons/gradient-check.svg",
                  href: s.href || undefined,
                  linkLabel: s.linkLabel || undefined,
                }))}
              />
            );
          }

          case "white-label-stats": {
            const wlst = block as BlockWhiteLabelStats;
            return (
              <WhiteLabelCounterSection
                key={blockKey}
                counters={(wlst.stats ?? []).map((s) => ({
                  value: s.value,
                  label: s.label,
                }))}
              />
            );
          }

          case "white-label-why": {
            const wlw = block as BlockWhiteLabelWhy;
            return (
              <WhiteLabelWhySection
                key={blockKey}
                eyebrow={wlw.eyebrow}
                title={parseTextOrArray(wlw.title)}
                reasons={(wlw.reasons ?? []).map((r) => ({
                  title: r.title,
                  description: r.description,
                }))}
              />
            );
          }

          case "b2b-smart-b2b": {
            const sbBlock = block as BlockShopifyB2bSmartB2b;
            const paragraphs = (sbBlock.paragraphs ?? [])
              .map((p) => (typeof p === "string" ? p : p?.text || ""))
              .filter(Boolean);
            const features = (sbBlock.features ?? [])
              .map((f) => (typeof f === "string" ? f : f?.text || ""))
              .filter(Boolean);
            const meta = (sbBlock.meta ?? [])
              .map((m) => (typeof m === "string" ? m : m?.text || ""))
              .filter(Boolean);
            const buttons = (sbBlock.buttons ?? []).map((b) => ({
              label: b.label,
              href: b.href,
              ariaLabel: b.ariaLabel || undefined,
            }));

            return (
              <ShopifyB2BSmartB2BSection
                key={blockKey}
                id={sbBlock.sectionId || undefined}
                content={{
                  eyebrow: sbBlock.eyebrow || undefined,
                  heading: parseTextOrArray(sbBlock.heading),
                  paragraphs,
                  features,
                  buttons,
                  meta,
                  image: {
                    src:
                      resolveMediaUrl(sbBlock.image) ||
                      sbBlock.imageSrc ||
                      "/assets/shopify-b2b/smart-b2b-image.webp",
                    alt:
                      sbBlock.imageAlt ||
                      resolveMediaAlt(sbBlock.image, sbBlock.heading),
                    width: sbBlock.imageWidth || 1360,
                    height: sbBlock.imageHeight || 1480,
                  },
                }}
              />
            );
          }

          case "verified-knowledge": {
            const vkBlock = block as BlockVerifiedKnowledge;
            const items = (vkBlock.items ?? []).map((item) => ({
              title: item.title,
              description: item.description,
              icon: resolveMediaUrl(item.icon) || item.iconSrc || "",
              iconAlt:
                item.iconAlt || resolveMediaAlt(item.icon, item.title),
            }));

            return (
              <VerifiedKnowledgeSection
                key={blockKey}
                content={{
                  eyebrow: vkBlock.eyebrow || undefined,
                  heading: parseTextOrArray(vkBlock.heading),
                  description: parseTextOrArray(vkBlock.description || ""),
                  items,
                }}
              />
            );
          }

          case "certified-agency-support": {
            const casBlock = block as BlockCertifiedAgencySupport;
            const paragraphs = (casBlock.paragraphs ?? [])
              .map((p) => (typeof p === "string" ? p : p?.text || ""))
              .filter(Boolean);

            return (
              <CertifiedAgencySupportSection
                key={blockKey}
                content={{
                  eyebrow: casBlock.eyebrow || undefined,
                  heading: parseTextOrArray(casBlock.heading),
                  paragraphs: paragraphs.length > 0 ? paragraphs : undefined,
                  items: (casBlock.items ?? []).map((item) => ({
                    title: item.title,
                    description: item.description,
                  })),
                }}
              />
            );
          }

          case "certified-services": {
            const csrvBlock = block as BlockCertifiedServices;
            return (
              <CertifiedServicesSection
                key={blockKey}
                content={{
                  eyebrow: csrvBlock.eyebrow || undefined,
                  heading: parseTextOrArray(csrvBlock.heading),
                  description: parseTextOrArray(csrvBlock.description || ""),
                  items: (csrvBlock.items ?? []).map((item) => ({
                    eyebrow: item.eyebrow || undefined,
                    title: item.title,
                    description: item.description,
                  })),
                }}
              />
            );
          }

          case "cro-revenue-impact": {
            const criBlock = block as BlockShopifyCroRevenueImpact;
            const mapMetrics = (
              metrics?: BlockShopifyCroRevenueImpact["beforeMetrics"],
            ) =>
              (metrics ?? []).map((m) => ({
                label: m.label,
                value: m.value,
                icon: resolveMediaUrl(m.icon) || m.iconSrc || "",
                alt: m.alt || resolveMediaAlt(m.icon, m.label),
              }));

            const beforeMetrics = mapMetrics(criBlock.beforeMetrics);
            const afterMetrics = mapMetrics(criBlock.afterMetrics);

            return (
              <ShopifyCroRevenueImpactSection
                key={blockKey}
                content={{
                  eyebrow: criBlock.eyebrow || undefined,
                  heading: parseTextOrArray(criBlock.heading),
                  description: parseTextOrArray(criBlock.description || ""),
                  before: {
                    badge: criBlock.beforeBadge || "",
                    metrics: beforeMetrics,
                    totalLabel: criBlock.beforeTotalLabel || "",
                    totalValue: criBlock.beforeTotalValue || "",
                  },
                  after: {
                    badge: criBlock.afterBadge || "",
                    metrics: afterMetrics,
                    totalLabel: criBlock.afterTotalLabel || "",
                    totalValue: criBlock.afterTotalValue || "",
                  },
                  footer: {
                    text: criBlock.footerText || "",
                    highlight: criBlock.footerHighlight || "",
                    suffix: criBlock.footerSuffix || "",
                  },
                }}
              />
            );
          }

          case "cro-services": {
            const crosBlock = block as BlockShopifyCroServices;
            return (
              <ShopifyCroServicesSection
                key={blockKey}
                content={{
                  eyebrow: crosBlock.eyebrow || undefined,
                  heading: parseTextOrArray(crosBlock.heading),
                  description: parseTextOrArray(crosBlock.description || ""),
                  items: (crosBlock.items ?? []).map((item) => ({
                    title: item.title,
                    description: item.description,
                    icon: resolveMediaUrl(item.icon) || item.iconSrc || "",
                    alt: item.alt || resolveMediaAlt(item.icon, item.title),
                  })),
                }}
              />
            );
          }

          case "cro-process": {
            const cropBlock = block as BlockShopifyCroProcess;
            return (
              <ShopifyCroProcessSection
                key={blockKey}
                content={{
                  eyebrow: cropBlock.eyebrow || undefined,
                  heading: parseTextOrArray(cropBlock.heading),
                  description: parseTextOrArray(cropBlock.description || ""),
                  steps: (cropBlock.steps ?? []).map((step, idx) => ({
                    number:
                      step.number || String(idx + 1).padStart(2, "0"),
                    title: step.title,
                    description: step.description,
                    icon: resolveMediaUrl(step.icon) || step.iconSrc || "",
                  })),
                }}
              />
            );
          }

          case "cro-why": {
            const cwBlock = block as BlockShopifyCroWhy;
            const paragraphs = (cwBlock.paragraphs ?? [])
              .map((p) => (typeof p === "string" ? p : p?.text || ""))
              .filter(Boolean);
            const points = (cwBlock.points ?? [])
              .map((p) => (typeof p === "string" ? p : p?.text || ""))
              .filter(Boolean);

            return (
              <ShopifyCroWhySection
                key={blockKey}
                className={
                  cwBlock.removeTopPadding === false
                    ? "shopify-cro-dynamic-dreamz bg-white py-20 max-[992px]:py-15 max-[768px]:py-10"
                    : undefined
                }
                content={{
                  eyebrow: cwBlock.eyebrow || undefined,
                  heading: parseTextOrArray(cwBlock.heading),
                  paragraphs,
                  points,
                  tagline: cwBlock.tagline || undefined,
                }}
              />
            );
          }

          case "cro-engagement": {
            const ceBlock = block as BlockShopifyCroEngagement;
            return (
              <ShopifyCroEngagementSection
                key={blockKey}
                content={{
                  heading: parseTextOrArray(ceBlock.heading),
                  items: (ceBlock.items ?? []).map((item) => ({
                    title: item.title,
                    description: item.description,
                    icon: resolveMediaUrl(item.icon) || item.iconSrc || "",
                    alt: item.alt || resolveMediaAlt(item.icon, item.title),
                    features: (item.features ?? [])
                      .map((f) => (typeof f === "string" ? f : f?.text || ""))
                      .filter(Boolean),
                    cta: {
                      label: item.ctaLabel,
                      href: item.ctaHref,
                    },
                  })),
                }}
              />
            );
          }

          case "team-behind-it": {
            const tbiBlock = block as BlockShopifyTeamBehindIt;
            return (
              <ShopifyTeamBehindItSection
                key={blockKey}
                hideCtas={tbiBlock.hideCtas}
                content={{
                  eyebrow: tbiBlock.eyebrow || undefined,
                  heading: tbiBlock.heading,
                  description: tbiBlock.description || undefined,
                  cards: (tbiBlock.cards ?? []).map((c) => ({
                    title: c.title,
                    description: c.description,
                  })),
                  ctas:
                    tbiBlock.primaryCta?.label && tbiBlock.primaryCta?.href
                      ? {
                          primary: {
                            label: tbiBlock.primaryCta.label,
                            href: tbiBlock.primaryCta.href,
                          },
                          secondary:
                            tbiBlock.secondaryCta?.label &&
                            tbiBlock.secondaryCta?.href
                              ? {
                                  label: tbiBlock.secondaryCta.label,
                                  href: tbiBlock.secondaryCta.href,
                                  variant:
                                    tbiBlock.secondaryCta.variant || "arrowLink",
                                }
                              : undefined,
                        }
                      : undefined,
                }}
              />
            );
          }

          case "how-agencies-use": {
            const hauBlock = block as BlockHowAgenciesUse;
            return (
              <HowAgenciesUseSection
                key={blockKey}
                content={{
                  eyebrow: hauBlock.eyebrow || undefined,
                  heading: hauBlock.heading,
                  description: hauBlock.description || undefined,
                  cards: (hauBlock.cards ?? []).map((c) => ({
                    tag: c.tag,
                    heading: c.heading,
                    description: c.description,
                    pill: c.pill,
                    ctaLabel: c.ctaLabel,
                    ctaHref: c.ctaHref,
                  })),
                }}
              />
            );
          }

          case "portfolio-marquee": {
            const pmBlock = block as BlockPortfolioMarquee;
            return (
              <PortfolioMarqueeSection
                key={blockKey}
                sectionId={pmBlock.sectionId || undefined}
                content={{
                  eyebrow: pmBlock.eyebrow,
                  heading: pmBlock.heading,
                  description: pmBlock.description,
                  ctaLabel: pmBlock.ctaLabel,
                  ctaHref: pmBlock.ctaHref,
                  items: (pmBlock.items ?? []).map((item) => ({
                    name: item.name,
                    technology: item.technology,
                    location: item.location,
                    highlightLocation: Boolean(item.highlightLocation),
                    href: item.href,
                    image: resolveMediaUrl(item.image) || item.imageSrc || "",
                    imageAlt:
                      item.imageAlt || resolveMediaAlt(item.image, item.name),
                    width: item.width || 793,
                    height: item.height || 446,
                  })),
                }}
              />
            );
          }

          case "partner-tier-comparison": {
            const ptcBlock = block as BlockPartnerTierComparison;
            return (
              <PartnerTierComparisonSection
                key={blockKey}
                content={{
                  sectionId: ptcBlock.sectionId,
                  eyebrow: ptcBlock.eyebrow,
                  heading: ptcBlock.heading,
                  headingHighlight: ptcBlock.headingHighlight || "",
                  subheading: ptcBlock.subheading,
                  subheadingHighlight: ptcBlock.subheadingHighlight || "",
                  descriptionParts: {
                    beforeBold1: ptcBlock.descriptionParts?.beforeBold1 || "",
                    bold1: ptcBlock.descriptionParts?.bold1 || "",
                    between: ptcBlock.descriptionParts?.between || "",
                    bold2: ptcBlock.descriptionParts?.bold2 || "",
                    afterBold2: ptcBlock.descriptionParts?.afterBold2 || "",
                  },
                  rows: (ptcBlock.rows ?? []).map((r) => ({
                    metricPrefix: r.metricPrefix || undefined,
                    metricValue: r.metricValue || undefined,
                    countTo: r.countTo ?? undefined,
                    metricSuffix: r.metricSuffix || undefined,
                    label: r.label || undefined,
                    sublabel: r.sublabel || undefined,
                    accent: Boolean(r.accent),
                    isFeatured: Boolean(r.isFeatured),
                    featuredName: r.featuredName || undefined,
                    featuredBadge: r.featuredBadge || undefined,
                  })),
                  note: ptcBlock.note,
                }}
              />
            );
          }

          case "timezone-tradeoffs": {
            const ttBlock = block as BlockTimezoneTradeoffs;
            return (
              <TimezoneTradeoffsSection
                key={blockKey}
                content={{
                  sectionId: ttBlock.sectionId,
                  eyebrow: ttBlock.eyebrow,
                  heading: ttBlock.heading,
                  headingHighlight: ttBlock.headingHighlight || "",
                  description: ttBlock.description,
                  giveUpColumnLabel: ttBlock.giveUpColumnLabel,
                  insteadColumnLabel: ttBlock.insteadColumnLabel,
                  rows: (ttBlock.rows ?? []).map((r) => ({
                    giveUp: r.giveUp,
                    insteadTitle: r.insteadTitle,
                    insteadDescription: r.insteadDescription,
                  })),
                }}
              />
            );
          }

          case "fixed-price-capabilities": {
            const fpcBlock = block as BlockFixedPriceCapabilities;
            return (
              <FixedPriceCapabilitiesSection
                key={blockKey}
                content={{
                  sectionId: fpcBlock.sectionId,
                  eyebrow: fpcBlock.eyebrow,
                  heading: fpcBlock.heading,
                  headingHighlight: fpcBlock.headingHighlight || "",
                  chips: (fpcBlock.chips ?? [])
                    .map((c) => (typeof c === "string" ? c : c.label))
                    .filter(Boolean),
                  descriptionParts: {
                    beforeBold: fpcBlock.descriptionParts?.beforeBold || "",
                    bold: fpcBlock.descriptionParts?.bold || "",
                    afterBold: fpcBlock.descriptionParts?.afterBold || "",
                  },
                  ctaLabel: fpcBlock.ctaLabel,
                  ctaHref: fpcBlock.ctaHref,
                }}
              />
            );
          }

          case "sample-task": {
            const stBlock = block as BlockSampleTask;
            return (
              <SampleTaskSection
                key={blockKey}
                content={{
                  sectionId: stBlock.sectionId,
                  eyebrow: stBlock.eyebrow,
                  headingLine1: stBlock.headingLine1,
                  headingHighlight: stBlock.headingHighlight || "",
                  steps: (stBlock.steps ?? []).map((s) => ({
                    number: s.number,
                    title: s.title,
                    description: s.description,
                  })),
                  trustPoints: (stBlock.trustPoints ?? [])
                    .map((p) => (typeof p === "string" ? p : p.label))
                    .filter(Boolean),
                  cardTitle: stBlock.cardTitle,
                  thankYouHeading: stBlock.thankYouHeading,
                  thankYouDescription: stBlock.thankYouDescription,
                  redirectHref: stBlock.redirectHref,
                  pageName: stBlock.pageName,
                }}
              />
            );
          }

    default:
      return undefined;
  }
}
