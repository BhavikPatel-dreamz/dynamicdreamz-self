import React from "react";
import dynamic from "next/dynamic";
import { cn } from "@/lib/class-names";
import { isExternalHttpUrl } from "@/lib/link-utils";
import { getBlockBackgroundCategory, shouldCollapseTopPadding } from "@/lib/section-spacing";
import { mobileAppSharedCopy } from "@/content/common";

// Core Hero Components (statically imported for zero-delay above-the-fold LCP)
import { ContactHeroSection } from "@/components/sections/contact-page";
import { ServiceHeroSection } from "@/components/sections/service-hero-section";
import { ServiceHeroVideoSection } from "@/components/sections/service-hero-video-section";
import { CityPageHeroSection } from "@/components/sections/city-page-hero-section";
import { SplitImageHeroSection } from "@/components/sections/split-image-hero-section";
import { HomeHeroSection } from "@/components/sections/home/home-hero-section";

// Helpers & Types
import { normalizeFaqItem } from "@/lib/faq-content";
import type { HappyClientTestimonialItem } from "@/components/sections/happy-client-card";
import { getPayloadAdaptedTestimonials } from "@/lib/payload";
import { resolveMobileAppIcon, resolveServiceIcon, resolveThemeIcon } from "@/lib/theme-icon-resolver";
import { resolveMigrationIcon } from "@/lib/migration-icon-resolver";

// Dynamically Loaded Section Components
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
const AboutTimelineSection = dynamic(() =>
  import("@/components/sections/about/about-timeline-section").then((m) => m.AboutTimelineSection),
);
const AboutFoundersSection = dynamic(() =>
  import("@/components/sections/about/about-founders-section").then((m) => m.AboutFoundersSection),
);
const LifeGallerySection = dynamic(() =>
  import("@/components/sections/life-dynamicdreamz/life-gallery-section").then(
    (m) => m.LifeGallerySection,
  ),
);
const OurWorkProjectsSection = dynamic(() =>
  import("@/components/sections/our-work/our-work-projects-section").then(
    (m) => m.OurWorkProjectsSection,
  ),
);
const ShopifyHoursComparisonSection = dynamic(() =>
  import("@/components/sections/buy-shopify-development-hours/shopify-hours-content-sections").then(
    (m) => m.ShopifyHoursComparisonSection,
  ),
);
const ShopifyCroBarriersSection = dynamic(() =>
  import("@/components/sections/shopify-cro/shopify-cro-barriers-section").then(
    (m) => m.ShopifyCroBarriersSection,
  ),
);
const EvaluationFrameworkSection = dynamic(() =>
  import("@/components/sections/shopify-plus-agency/evaluation-framework-section").then(
    (m) => m.EvaluationFrameworkSection,
  ),
);
const DeliveryModelComparisonSection = dynamic(() =>
  import("@/components/sections/white-label-shopify/delivery-model-comparison-section").then(
    (m) => m.DeliveryModelComparisonSection,
  ),
);
const ShopifyB2BApproachSection = dynamic(() =>
  import("@/components/sections/shopify-b2b/shopify-b2b-approach-section").then(
    (m) => m.ShopifyB2BApproachSection,
  ),
);
const ResourcesHubSection = dynamic(() =>
  import("@/components/sections/resources/resources-hub-section").then((m) => m.ResourcesHubSection),
);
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
const ThemeFeaturesBannerSection = dynamic(() =>
  import("@/components/sections/theme-customization/theme-features-banner-section").then(
    (m) => m.ThemeFeaturesBannerSection,
  ),
);
const AiEmpoweredDeliverySection = dynamic(() =>
  import("@/components/sections/ai-empowered-delivery-section").then(
    (m) => m.AiEmpoweredDeliverySection,
  ),
);
const ShopifyPlusAgencySection = dynamic(() =>
  import("@/components/sections/home/shopify-plus-agency-section").then(
    (m) => m.ShopifyPlusAgencySection,
  ),
);
const CommerceSolutionsSection = dynamic(() =>
  import("@/components/sections/home/commerce-solutions-section").then(
    (m) => m.CommerceSolutionsSection,
  ),
);
const SelectedWorkSection = dynamic(() =>
  import("@/components/sections/home/selected-work-section").then((m) => m.SelectedWorkSection),
);
const InsightsSection = dynamic(() =>
  import("@/components/sections/home/insights-section").then((m) => m.InsightsSection),
);
const CredentialTabsSection = dynamic(() =>
  import("@/components/sections/shopify-certified-developers/credential-tabs-section").then(
    (m) => m.CredentialTabsSection,
  ),
);
const PartnerDirectoryProofSection = dynamic(() =>
  import("@/components/sections/shopify-certified-developers/partner-directory-proof-section").then(
    (m) => m.PartnerDirectoryProofSection,
  ),
);
const ShopifyCroAssessmentSection = dynamic(() =>
  import("@/components/sections/shopify-cro/shopify-cro-assessment-section").then(
    (m) => m.ShopifyCroAssessmentSection,
  ),
);
const ShopifySupportScenariosSection = dynamic(() =>
  import("@/components/sections/white-label-shopify/shopify-support-scenarios-section").then(
    (m) => m.ShopifySupportScenariosSection,
  ),
);
const AboutStorySection = dynamic(() =>
  import("@/components/sections/about/about-story-section").then((m) => m.AboutStorySection),
);
const AboutValuesSection = dynamic(() =>
  import("@/components/sections/about/about-values-section").then((m) => m.AboutValuesSection),
);
const WorkCultureSection = dynamic(() =>
  import("@/components/sections/life-dynamicdreamz/work-culture-section").then(
    (m) => m.WorkCultureSection,
  ),
);
const LifeHiringSection = dynamic(() =>
  import("@/components/sections/life-dynamicdreamz/life-hiring-section").then(
    (m) => m.LifeHiringSection,
  ),
);
const CareerOpportunitiesSection = dynamic(() =>
  import("@/components/sections/career/career-opportunities-section").then(
    (m) => m.CareerOpportunitiesSection,
  ),
);
const ShopifyHoursTasksSection = dynamic(() =>
  import("@/components/sections/buy-shopify-development-hours/shopify-hours-content-sections").then(
    (m) => m.ShopifyHoursTasksSection,
  ),
);
const ShopifyMobileAppComparisonSection = dynamic(() =>
  import("@/components/sections/shopify-mobile-app/shopify-mobile-app-comparison-section").then(
    (m) => m.ShopifyMobileAppComparisonSection,
  ),
);
const ShopifyMobileAppHeroSection = dynamic(() =>
  import("@/components/sections/shopify-mobile-app/shopify-mobile-app-hero-section").then(
    (m) => m.ShopifyMobileAppHeroSection,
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
const WhiteLabelProcessSection = dynamic(() =>
  import("@/components/sections/white-label/white-label-process-section").then(
    (m) => m.WhiteLabelProcessSection,
  ),
);
const TextBoxSection = dynamic(() =>
  import("@/components/sections/shopify-plus-agency/text-box-section").then(
    (m) => m.TextBoxSection,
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
const AboutTeamSection = dynamic(() =>
  import("@/components/sections/about/about-team-section").then((m) => m.AboutTeamSection),
);
const OurWorkCaseStudiesSection = dynamic(() =>
  import("@/components/sections/our-work/our-work-case-studies-section").then(
    (m) => m.OurWorkCaseStudiesSection,
  ),
);
const ResourcesBlogSection = dynamic(() =>
  import("@/components/sections/resources/resources-blog-section").then((m) => m.ResourcesBlogSection),
);
const ResourcesStorySection = dynamic(() =>
  import("@/components/sections/resources/resources-story-section").then(
    (m) => m.ResourcesStorySection,
  ),
);
const ResourcesTrustSection = dynamic(() =>
  import("@/components/sections/resources/resources-trust-section").then(
    (m) => m.ResourcesTrustSection,
  ),
);
const BookDiscoveryCallPage = dynamic(() =>
  import("@/components/sections/book-a-discovery-call-page").then((m) => m.BookDiscoveryCallPage),
);
const SiteMapPage = dynamic(() =>
  import("@/components/sections/site-map-page").then((m) => m.SiteMapPage),
);
const PrivacyPolicyPage = dynamic(() =>
  import("@/components/sections/privacy-policy-page").then((m) => m.PrivacyPolicyPage),
);
const TermsOfServicePage = dynamic(() =>
  import("@/components/sections/terms-of-service-page").then((m) => m.TermsOfServicePage),
);
const ThankYouPage = dynamic(() =>
  import("@/components/sections/thank-you-page").then((m) => m.ThankYouPage),
);
const NationalLocationsSection = dynamic(() =>
  import("@/components/sections/national-locations-section").then(
    (m) => m.NationalLocationsSection,
  ),
);
const BlogsPage = dynamic(() =>
  import("@/components/blog/BlogHubFeed").then((m) => m.BlogsPage),
);
const CaseStudiesListing = dynamic(() =>
  import("@/components/case-studies/CaseStudyHubFilterGrid").then((m) => m.CaseStudiesListing),
);
import {
  blogsPageContent,
  type BlogArchiveArticle,
  type BlogArchiveCategoryValue,
} from "@/content/blogs";
import { caseStudiesContent } from "@/content/case-studies";
import { caseStudiesUiCopy } from "@/content/case-studies-ui";

import type { CaseStudyItem } from "@/types/case-study";
import type { WorkPlatform } from "@/content/our-work";

// Common CMS Types
export type CmsMedia =
  | {
      id?: string | number;
      url?: string;
      alt?: string;
      width?: number;
      height?: number;
      mimeType?: string;
    }
  | string;

function resolveMediaUrl(media?: CmsMedia | null): string {
  if (!media) return "";
  if (typeof media === "string") return media;
  return media.url || "";
}

function resolveMediaAlt(media?: CmsMedia | null, fallback = ""): string {
  if (!media || typeof media === "string") return fallback;
  return media.alt?.trim() || fallback;
}

function parseTextOrArray(val: unknown): string | readonly string[] {
  if (!val) return "";
  if (Array.isArray(val)) return val;
  if (typeof val !== "string") return String(val);
  const trimmed = val.trim();
  if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) return parsed;
    } catch {}
  }
  if (trimmed.startsWith("{\"") && trimmed.endsWith("\"}")) {
    try {
      const parts = trimmed
        .slice(1, -1)
        .split(/","/)
        .map((p) => p.replace(/^"|"$/g, "").replace(/\\"/g, '"'));
      if (parts.length > 0) return parts.length === 1 ? parts[0] : parts;
    } catch {}
  }
  if (trimmed.startsWith("{\\\"") && trimmed.endsWith("\\\"}")) {
    try {
      const unescaped = trimmed.replace(/\\"/g, '"');
      const parts = unescaped
        .slice(1, -1)
        .split(/","/)
        .map((p) => p.replace(/^"|"$/g, ""));
      if (parts.length > 0) return parts.length === 1 ? parts[0] : parts;
    } catch {}
  }
  return val;
}

function toText(val: unknown): string {
  const parsed = parseTextOrArray(val);
  return Array.isArray(parsed) ? parsed.join(" ") : (parsed as string) || "";
}

// ---------------------------------------------------------------------------
// Block Interfaces (Matching Active Payload CMS Blocks in Pages.ts)
// ---------------------------------------------------------------------------

export interface BlockServiceHero {
  __component?: string;
  blockType?: string;
  id?: string | number;
  variant?:
    | "home"
    | "video"
    | "tablet-slider"
    | "image"
    | "reviews"
    | "centered"
    | "text-only"
    | "theme"
    | "about"
    | "career"
    | "life"
    | "our-work"
    | "resources"
    | "buy-hours"
    | "industry"
    | "mobile-app"
    | "default"
    | "shopify-plus-experts"
    | "migration";
  heroComponent?: "auto" | "service-hero" | "service-hero-video";
  bodyLayout?: "default" | "compact";
  tabletMediaVisibility?: "auto" | "hidden" | "inline" | "inline-70";
  mobileBadgeLayout?: "divided" | "row";
  backgroundColor?: "cream" | "white";
  containerVariant?: "default" | "compactMobile";
  wrapperClassName?: string;
  eyebrows?: readonly (string | { text?: string; id?: string | number })[];
  eyebrow?: string;
  eyebrowSpans?: readonly { text?: string }[];
  title: string;
  titleAccent?: string;
  titleAccentTag?: "i" | "span";
  titleAccentPosition?: "start" | "end";
  subtitle?: string;
  lead?: string;
  body?: string;
  description?: string;
  secondaryDescription?: string;
  paragraphs?: readonly (string | { text?: string; id?: string | number })[];
  cta?: string;
  ctaHref?: string;
  primaryCta?: {
    label?: string;
    href?: string;
  };
  secondaryCta?: {
    label?: string;
    href?: string;
    ariaLabel?: string;
    target?: string;
  };
  highlightsHeading?: string;
  highlights?: readonly (string | { text?: string })[];
  pricingHeading?: {
    prefix?: string;
    accent?: string;
    suffix?: string;
  };
  packages?: readonly {
    hours: number;
    rate: number;
    previousRate: number;
    cost: number;
    previousCost: number;
    purchaseHref: string;
  }[];
  deliveryTitle?: string;
  statistics?: readonly { label: string; value: string }[];
  titleBeforeTeamwork?: string;
  teamwork?: string;
  titleAfterTeamwork?: string;
  showcaseLayout?: "default" | "caseStudiesLive" | "ourWork";
  hideShowcaseOnMobile?: boolean;
  scrollingImages?: readonly {
    image?: CmsMedia;
    src?: string;
    alt?: string;
    width?: number;
    height?: number;
  }[];
  showcaseImages?: readonly {
    image?: CmsMedia;
    src?: string;
    alt?: string;
    width?: number;
    height?: number;
  }[];
  // Media - Video
  video?: CmsMedia;
  videoSrc?: string;
  videoPoster?: CmsMedia;
  videoPosterSrc?: string;
  videoLogo?: {
    logo?: CmsMedia;
    src?: string;
    alt?: string;
    width?: number;
    height?: number;
  };
  // Media - Image
  image?: CmsMedia;
  imageSrc?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageBlend?: "normal" | "darken";
  imageAlignment?: "center" | "bottom";
  // Media - Tablet Slider
  slides?: readonly {
    image?: CmsMedia;
    src?: string;
    alt?: string;
    width?: number;
    height?: number;
  }[];
  topBadge?: {
    image?: CmsMedia;
    src?: string;
    alt?: string;
    width?: number;
    height?: number;
  };
  bottomBadge?: {
    image?: CmsMedia;
    src?: string;
    alt?: string;
    width?: number;
    height?: number;
  };
  bgShape?: CmsMedia;
  bgShapeSrc?: string;
  // Media - Centered & Reviews
  showReviews?: boolean;
  maxWidth?: "default" | "wide";
  coBranding?: {
    enabled?: boolean;
    leftLogo?: { logo?: CmsMedia; src?: string; alt?: string; width?: number; height?: number };
    separator?: { logo?: CmsMedia; src?: string; alt?: string; width?: number; height?: number };
    rightLogo?: { logo?: CmsMedia; src?: string; alt?: string; width?: number; height?: number };
  };
  // Proof Badges
  badges?: readonly {
    logo?: CmsMedia;
    src?: string;
    name?: string;
    alt?: string;
    href?: string;
    width?: number;
    height?: number;
  }[];
}

export interface BlockContactHero {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  title: string;
  description: string;
  quickLinks?: readonly { label: string; href: string }[];
}

export interface BlockContactForm {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  title: string;
  description: string;
  form?: any;
}

export interface BlockForm {
  __component?: string;
  blockType?: string;
  id?: string | number;
  form?: any;
  enableIntro?: boolean;
  introContent?: any;
  eyebrow?: string;
  title?: string;
  description?: string;
  containerWidth?: "standard" | "narrow" | "wide";
}

export interface BlockContactOffices {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  title: string;
  description: string;
  directionsLabel?: string;
  offices?: readonly {
    city: string;
    address: string;
    phone: string;
    phoneHref: string;
    directionsHref: string;
  }[];
}

export interface BlockContactDetails {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  title: string;
  sales?: {
    label?: string;
    email?: string;
    phone?: string;
    phoneHref?: string;
  };
  hr?: {
    label?: string;
    email?: string;
    phone?: string;
    phoneHref?: string;
    actionLabel?: string;
    actionHref?: string;
  };
  discoveryCall?: {
    label?: string;
    actionLabel?: string;
    actionHref?: string;
    description?: string;
  };
  social?: {
    label?: string;
    profiles?: readonly {
      name: string;
      label: string;
      href: string;
    }[];
  };
}

export interface BlockRequestQuoteHero {
  __component?: string;
  blockType?: string;
  id?: string | number;
  heroTitle?: string;
  heroDescription?: string;
  formTitle?: string;
  form?: any;
  counters?: readonly {
    label: string;
    count: string;
    unit?: string;
  }[];
  badges?: readonly {
    href?: string;
    ariaLabel?: string;
    logo?: CmsMedia;
    src?: string;
    alt?: string;
    width?: number;
    height?: number;
  }[];
  testimonials?: readonly {
    name: string;
    quote: string;
    avatar?: CmsMedia;
  }[];
  budgetOptions?: readonly { option: string }[];
}

export interface BlockCareerApply {
  __component?: string;
  blockType?: string;
  id?: string | number;
  heading: string;
  phoneLabel?: string;
  phoneNumber?: string;
  phoneHref?: string;
  emailLabel?: string;
  emailAddress?: string;
  emailHref?: string;
  note?: string;
  form?: any;
}

export interface BlockBrandPartners {
  __component?: string;
  blockType?: string;
  id?: string | number;
  variant?: "slider" | "grid" | "home" | "shopify-hours" | "integrations" | "tools-grid" | "tech-stack";
  eyebrow?: string;
  heading?: string;
  description?: string;
  slug?: string;
  ariaLabel?: string;
  toolsStyle?: "boxed" | "unboxed";
  density?: "standard" | "compact" | "flexible";
  mobileSpacing?: "standard" | "spacious";
  showHeading?: boolean;
  brands?: readonly {
    name?: string;
    row?: "1" | "2" | "3";
    logo?: CmsMedia;
    src?: string;
    alt?: string;
    width?: number;
    height?: number;
    href?: string;
  }[];
  techCategories?: readonly {
    category: string;
    technologies?: readonly (string | { text?: string })[];
  }[];
}

export interface BlockFaqAccordion {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading?: string;
  description?: string;
  idPrefix?: string;
  sectionId?: string;
  containerVariant?: "default" | "compactMobile";
  variant?: "split" | "home";
  iconVariant?: "circle-cross" | "default";
  animateOnReveal?: boolean;
  lazyAccordion?: boolean;
  faqs?: readonly {
    question: string;
    answer: string;
    answerParts?: readonly {
      text?: string;
      strong?: boolean;
    }[];
    listPosition?: "before" | "after";
    listItems?: readonly {
      label?: string;
      text: string;
    }[];
    secondaryAnswer?: string;
  }[];
}

export interface BlockCtaBanner {
  __component?: string;
  blockType?: string;
  id?: string | number;
  variant?: "gradient" | "image" | "white-label" | "home-white-label" | "two-col-cta";
  eyebrow?: string;
  heading: string;
  description?: string;
  descriptionSize?: "default" | "compact";
  ctaLabel?: string;
  ctaHref?: string;
  secondaryCta?: {
    label?: string;
    href?: string;
    target?: string;
  };
  backgroundImage?: CmsMedia;
  backgroundImageSrc?: string;
  imagePosition?: "left" | "right";
  image?: CmsMedia;
  imageSrc?: string;
  imageAlt?: string;
  bullets?: readonly (string | { text?: string })[];
}

export interface BlockTestimonialsCarousel {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading?: string;
  description?: string;
  variant?: "classic" | "client-stories" | "home";
  hasTopPadding?: boolean;
  sectionId?: string;
  items?: readonly {
    name: string;
    company?: string;
    quote: string;
    videoId?: string;
    image?: CmsMedia;
    imageSrc?: string;
    imageAlt?: string;
    logo?: CmsMedia;
    logoSrc?: string;
    logoAlt?: string;
    logoWidth?: number;
    logoHeight?: number;
  }[];
}

export interface BlockServicesGrid {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  variant?:
    | "stage-services"
    | "theme-boxes"
    | "agency-services"
    | "migration-services"
    | "ai-services"
    | "app-features"
    | "industries-grid"
    | "theme-catalog";
  cardVariant?: "green" | "yellow" | "transparent" | "services-box";
  columns?: string;
  headerLayout?: "centered" | "split";
  className?: string;
  catalogTheme?: "pista" | "white";
  sharedIconName?: string;
  hideCta?: boolean;
  ctaLabel?: string;
  ctaHref?: string;
  ctaAriaLabel?: string;
  removeBottomPadding?: boolean;
  sectionId?: string;
  sixCards?: boolean;
  lastColFull?: boolean;
  isRoundedNumber?: boolean;
  bottomNote?: string;
  image?: CmsMedia;
  imageSrc?: string;
  imageAlt?: string;
  banner?: {
    badge?: string;
    title?: string;
    description?: string;
    ctaLabel?: string;
    ctaHref?: string;
  };
  services?: readonly {
    tag?: string;
    number?: string;
    badge?: string;
    title: string;
    description?: string;
    pills?: readonly (string | { text?: string })[];
    bullets?: readonly (string | { text?: string })[];
    iconName?: string;
    icon?: CmsMedia;
    iconSrc?: string;
    iconAlt?: string;
    ctaLabel?: string;
    ctaHref?: string;
  }[];
}

export interface BlockPortfolioShowcase {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  variant?: "default" | "liveGrid" | "case-studies-slider" | "case-studies-cards";
  columns?: "2" | "3" | "4";
  headerLayout?: "split" | "centered";
  cardVariant?: "default" | "ourWorkRefresh";
  sectionId?: string;
  removeTopPadding?: boolean;
  removeBottomPadding?: boolean;
  category?: string;
  hideCta?: boolean;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  platformMark?: {
    image?: CmsMedia;
    src?: string;
    width?: number;
    height?: number;
  };
  items?: readonly {
    name: string;
    href?: string;
    image?: CmsMedia;
    imageSrc?: string;
    imageAlt?: string;
    category?: string;
    description?: string;
    ctaLabel?: string;
    metrics?: string;
    tags?: string;
  }[];
}

export interface BlockProofStats {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading?: string;
  description?: string;
  secondaryDescription?: string;
  paragraphs?: readonly (string | { text?: string })[];
  cta?: {
    label?: string;
    href?: string;
  };
  secondaryCta?: {
    label?: string;
    href?: string;
  };
  sectionId?: string;
  variant?:
    | "counters-bar"
    | "city-counters"
    | "team-boxes"
    | "shopify-plus-proof"
    | "why-choose-migration"
    | "why-choose-boxes"
    | "white-label-counters"
    | "credential-evidence";
  columns?: string;
  theme?: "light" | "dark" | "white" | "warm" | string;
  eyebrowVariant?: "dash" | "pill";
  counters?: readonly {
    value: string;
    suffix?: string;
    label: string;
    subLabel?: string;
  }[];
  boxes?: readonly {
    number?: string;
    title: string;
    description?: string;
    badgeText?: string;
    iconName?: string;
    icon?: CmsMedia;
    iconSrc?: string;
    iconAlt?: string;
    href?: string;
  }[];
  note?: string;
  partnerHeading?: string;
  partnerDescription?: string;
  partnerLogo?: CmsMedia;
  partnerLogoSrc?: string;
  partnerLogoAlt?: string;
  logoHref?: string;
  partnerLink?: {
    label?: string;
    href?: string;
  };
}

export interface BlockProcessTimeline {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  note?: string;
  sectionId?: string;
  headingId?: string;
  className?: string;
  removeTopPadding?: boolean;
  removeBottomPadding?: boolean;
  cardVariant?: "white" | "pista";
  variant?:
    | "development-process"
    | "migration-grid"
    | "horizontal-process"
    | "numbered-timeline"
    | "migration-process"
    | "app-process"
    | "white-label-process";
  columns?: "3" | "4";
  eyebrowVariant?: "dash" | "pill";
  isBgTransparent?: boolean;
  steps?: readonly {
    step?: string;
    title: string;
    secondaryTitle?: string;
    description?: string;
    icon?: CmsMedia;
    iconSrc?: string;
    iconAlt?: string;
    bullets?: readonly (string | { text?: string })[];
  }[];
}

export interface BlockPricingTable {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  variant?: "tiers" | "hours";
  plans?: readonly {
    label: string;
    badge?: string;
    price: string;
    period?: string;
    description?: string;
    bullets?: readonly (string | { text?: string })[];
    ctaLabel?: string;
    ctaHref?: string;
  }[];
}

export interface BlockAboutTimeline {
  __component?: string;
  blockType?: string;
  id?: string | number;
  title?: string;
  description?: string;
  milestones?: {
    year?: string;
    description?: string;
    image?: CmsMedia;
    imageSrc?: string;
    alt?: string;
    width?: number;
    height?: number;
  }[];
}

export interface BlockAboutFounders {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  title?: string;
  description?: string;
  founders?: {
    name: string;
    role: string;
    bio?: string;
    image?: CmsMedia;
    imageSrc?: string;
    alt?: string;
    linkedin?: string;
  }[];
}

export interface BlockLifeGallery {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  title?: string;
  description?: string;
  images?: {
    caption?: string;
    image?: CmsMedia;
    src?: string;
    alt?: string;
    width?: number;
    height?: number;
  }[];
}

export interface BlockOurWorkProjects {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  title?: string;
  description?: string;
  filters?: readonly {
    filterId: string;
    label: string;
  }[];
  projects?: readonly {
    projectId: string;
    platform: "shopify" | "wordpress" | "apps" | "magento" | "bigCommerce" | "woocommerce" | "medusa";
    name: string;
    category: string;
    href?: string | null;
    image?: CmsMedia;
    imageSrc?: string;
    imageAlt?: string;
    platformMark?: {
      image?: CmsMedia;
      src?: string;
      width?: number;
      height?: number;
    };
    appLinks?: readonly {
      label: string;
      href: string;
      icon?: CmsMedia;
      iconSrc?: string;
    }[];
  }[];
}

export interface BlockHoursComparison {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading?: string;
  description?: string;
  badge?: string;
  items?: readonly {
    title: string;
    points?: readonly (string | { text?: string })[];
    note: string;
    cta: string;
    href: string;
  }[];
}

export interface BlockCroBarriers {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  items?: {
    title: string;
    icon?: CmsMedia;
    iconSrc?: string;
    alt?: string;
  }[];
}

export interface BlockEvaluationFramework {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  theme?: "white" | "cyan";
  items?: {
    number?: string;
    title: string;
    description: string;
  }[];
}

export interface BlockWhiteLabelDelivery {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  columns?: readonly {
    label: string;
    isWinner?: boolean;
    kicker?: string;
    pill?: string;
  }[];
  rows?: readonly {
    feature: string;
    inHouse: string;
    freelancer: string;
    partner: string;
  }[];
  primaryCta?: {
    label?: string;
    href?: string;
  };
  secondaryCta?: {
    label?: string;
    href?: string;
    target?: string;
  };
}

export interface BlockB2bArchitecture {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  sectionId?: string;
  approaches?: {
    badge?: string;
    title: string;
    description?: string;
    points?: { text: string }[];
    isHighlighted?: boolean;
  }[];
  proofs?: {
    title: string;
    description?: string;
  }[];
}

export interface BlockResourcesHub {
  __component?: string;
  blockType?: string;
  id?: string | number;
  title?: string;
  description?: string;
  points?: { text: string }[];
  categories?: readonly {
    title: string;
    links?: readonly {
      title: string;
      href: string;
    }[];
  }[];
}

export interface BlockThemeFeaturesBanner {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  items?: readonly (string | { text?: string })[];
}

export interface BlockAiEmpoweredDelivery {
  __component?: string;
  blockType?: string;
  id?: string | number;
  variant?: "default" | "dark-green";
  eyebrow?: string;
  heading: string;
  description: string;
  callout?: string;
  cta?: {
    label?: string;
    href?: string;
  };
  address?: {
    title?: string;
    address?: string;
    link?: {
      label?: string;
      href?: string;
    };
  };
  tools?: readonly {
    name: string;
    description: string;
  }[];
}

export interface BlockShopifyPlusAgencySplit {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  title: string;
  intro?: string;
  paragraphs?: readonly (string | { text?: string })[];
  video?: CmsMedia;
  videoSrc?: string;
  poster?: CmsMedia;
  posterSrc?: string;
  counters?: readonly {
    value: string;
    label: string;
    note?: string;
    tone?: "green" | "stone" | "peach" | "lime";
  }[];
}

export interface BlockCommerceSolutionsAccordion {
  __component?: string;
  blockType?: string;
  id?: string | number;
  title: string;
  description?: string;
  solutions?: readonly {
    title: string;
    summary: string;
    body: string;
    href: string;
    cta: string;
  }[];
}

export interface BlockSelectedWorkVideo {
  __component?: string;
  blockType?: string;
  id?: string | number;
  title: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  projects?: readonly {
    name: string;
    technology: string;
    href: string;
    mediaType?: "image" | "video";
    image?: CmsMedia;
    imageSrc?: string;
    imageAlt?: string;
    video?: CmsMedia;
    videoSrc?: string;
    videoPoster?: CmsMedia;
    videoPosterSrc?: string;
  }[];
}

export interface BlockInsightsBlogGrid {
  __component?: string;
  blockType?: string;
  id?: string | number;
  title: string;
  ctaLabel?: string;
  ctaHref?: string;
  insights?: readonly {
    title: string;
    href: string;
    image?: CmsMedia;
    imageSrc?: string;
    width?: number;
    height?: number;
    date: string;
    displayDate: string;
    category?: string;
    categoryHref?: string;
  }[];
}

export interface BlockCredentialTabs {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  items?: readonly {
    tabId?: string;
    label: string;
    eyebrow?: string;
    title: string;
    description: string;
    details?: readonly {
      label: string;
      value: string;
    }[];
  }[];
}

export interface BlockPartnerDirectoryProof {
  __component?: string;
  blockType?: string;
  id?: string | number;
  heading: string;
  description?: string;
  href?: string;
  items?: readonly {
    kind?: "text" | "rating" | "image";
    label: string;
    value?: string;
    image?: CmsMedia;
    imageSrc?: string;
    imageAlt?: string;
  }[];
}

export interface BlockShopifyCroAssessment {
  __component?: string;
  blockType?: string;
  id?: string | number;
  heading: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  points?: readonly (string | { text?: string })[];
}

export interface BlockShopifySupportScenarios {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  items?: readonly {
    scenarioId?: string;
    title?: string;
    subtitle?: string;
    kicker?: string;
    heading: string;
    description: string;
    features?: readonly (string | { text?: string })[];
    meta?: string;
    primaryCtaLabel?: string;
    primaryCtaHref?: string;
    secondaryCtaLabel?: string;
    secondaryCtaHref?: string;
  }[];
}

export interface BlockAboutStory {
  __component?: string;
  blockType?: string;
  id?: string | number;
  title: string;
  description?: string;
  caption?: string;
  videoId?: string;
  videoTitle?: string;
  poster?: CmsMedia;
  posterSrc?: string;
  posterAlt?: string;
  overlay?: CmsMedia;
  overlaySrc?: string;
}

export interface BlockAboutValues {
  __component?: string;
  blockType?: string;
  id?: string | number;
  title: string;
  description?: string;
  values?: readonly {
    title: string;
    description: string;
    iconName: string;
    icon?: CmsMedia;
    iconSrc?: string;
  }[];
}

export interface BlockLifeCultureHiring {
  __component?: string;
  blockType?: string;
  id?: string | number;
  variant?: "culture" | "hiring";
  title: string;
  description?: string;
  cta?: string;
  href?: string;
  image?: CmsMedia;
  imageSrc?: string;
  imageAlt?: string;
  values?: readonly {
    title: string;
    description: string;
    icon?: CmsMedia;
    iconSrc?: string;
    iconAlt?: string;
    href?: string;
  }[];
  note?: string;
}

export interface BlockCareerOpportunities {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  title: string;
  description?: string;
  locations?: readonly {
    slug: string;
    label: string;
  }[];
  jobs?: readonly {
    slug: string;
    title: string;
    applicationTitle: string;
    experience: string;
    jobType: string;
    postedOn: string;
    postedDate: string;
    positions: number;
    locations?: readonly (string | { text?: string })[];
    icon?: CmsMedia;
    iconSrc?: string;
    iconAlt?: string;
    summary: string;
    jobDescriptionPdf?: CmsMedia | null;
    jobDescription?: string;
  }[];
}

export interface BlockShopifyHoursTasks {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  items?: readonly (string | { text?: string })[];
}

export interface BlockMobileAppComparison {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  tableHeaders?: readonly (string | { text?: string })[];
  rows?: readonly {
    title: string;
    subtitle?: string;
    appBuilder: string;
    custom: string;
  }[];
}

export interface BlockSeoSafeMigration {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  sectionId?: string;
  tags?: readonly (string | { tag?: string })[];
  urlMappings?: readonly {
    source: string;
    statusCode?: string;
    target: string;
  }[];
  checks?: readonly (string | { text?: string })[];
}

export interface BlockThemeCustomizationApproach {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  sectionId?: string;
  approaches?: readonly {
    badge?: string;
    title?: string;
    description?: string;
    logo?: CmsMedia | null;
    logoSrc?: string;
    logoAlt?: string;
    isHighlighted?: boolean;
    points?: readonly (
      | string
      | {
          text?: string;
          label?: string;
          value?: string;
          ratingImage?: CmsMedia | null;
          ratingImageSrc?: string;
        }
    )[];
  }[];
}

export interface BlockMigrationProcess {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  sectionId?: string;
  titleAlign?: "left" | "center";
  variant?: "cards" | "default";
  steps?: readonly {
    stepNumber: string;
    title: string;
    description?: string;
    subBoxes?: readonly {
      title?: string;
      description?: string;
      items?: readonly (string | { text?: string })[];
    }[];
    categories?: readonly {
      title?: string;
      items?: readonly (string | { text?: string })[];
    }[];
  }[];
}

export interface BlockIndustryCustomDevelopment {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description: string;
  items?: readonly (string | { text?: string })[];
}

export interface BlockShopifyAppBenefits {
  __component?: string;
  blockType?: string;
  id?: string | number;
  heading: string;
  description?: string;
  items?: readonly {
    title?: string;
    description: string;
    icon?: CmsMedia;
    iconSrc?: string;
    iconAlt?: string;
    href?: string;
  }[];
  note?: string;
}

export interface BlockShopifyMobileAppDtc {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  cards?: readonly {
    tag?: string;
    title: string;
    description: string;
    showBadges?: boolean;
    badges?: readonly {
      logo?: CmsMedia;
      src?: string;
      alt?: string;
      href?: string;
      width?: number;
      height?: number;
    }[];
  }[];
}

export interface BlockShopifyMobileAppExperience {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  columns?: "3" | "4";
  sectionId?: string;
  moments?: readonly {
    step: string;
    title: string;
    description: string;
    points?: readonly (string | { text?: string })[];
  }[];
}

export interface BlockMobileAppWork {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  ctaAriaLabel?: string;
  secondaryCta?: {
    label?: string;
    href?: string;
    ariaLabel?: string;
  };
  androidIcon?: CmsMedia;
  androidIconSrc?: string;
  iosIcon?: CmsMedia;
  iosIconSrc?: string;
  items?: readonly {
    name: string;
    category?: string;
    image?: CmsMedia;
    imageSrc?: string;
    imageAlt?: string;
    href?: string;
    appStoreUrl?: string;
    playStoreUrl?: string;
  }[];
}

export interface BlockTextBox {
  __component?: string;
  blockType?: "text-box";
  id?: string | number;
  heading: string;
  subheading?: string;
  paragraphs?: readonly { text: string }[];
  listItems?: readonly { item: string }[];
  variant?: "green" | "cream";
}

export interface BlockArchitecturePatterns {
  __component?: string;
  blockType?: "architecture-patterns";
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  items?: readonly {
    label: string;
    title: string;
    description: string;
    stack: string;
  }[];
}

export interface BlockTechKeywords {
  __component?: string;
  blockType?: "tech-keywords";
  id?: string | number;
  eyebrow?: string;
  heading: string;
  introText?: string;
  highlightedText?: string;
  bodyText?: string;
}

export interface BlockShopifyAppsDirectory {
  __component?: string;
  blockType?: "shopify-apps-directory";
  id?: string | number;
  title?: string;
  apps?: readonly {
    title: string;
    additionalInfo?: string;
    description?: string;
    image?: CmsMedia;
    imageSrc?: string;
    alt?: string;
    href: string;
  }[];
}

export interface BlockRisksShopifyTopics {
  __component?: string;
  blockType?: "risks-shopify-topics";
  id?: string | number;
  items?: readonly {
    topicId: string;
    label: string;
    heading: string;
    introParagraphs?: readonly { text: string }[];
    paragraphs?: readonly { text: string }[];
    bullets?: readonly { label: string; text: string }[];
    closingParagraphs?: readonly { text: string }[];
  }[];
}

export interface BlockDesignReasons {
  __component?: string;
  blockType?: "design-reasons";
  id?: string | number;
  title: string;
  description: string;
  items?: readonly {
    title: string;
    description: string;
  }[];
}

export interface BlockWhiteLabelServices {
  __component?: string;
  blockType?: "white-label-services";
  id?: string | number;
  eyebrow?: string;
  title: string;
  description?: string;
  idPrefix?: string;
  showCta?: boolean;
  ctaLabel?: string;
  services?: readonly {
    title: string;
    description: string;
    icon?: CmsMedia;
    iconSrc?: string;
    href?: string;
    linkLabel?: string;
  }[];
}

export interface BlockWhiteLabelStats {
  __component?: string;
  blockType?: "white-label-stats";
  id?: string | number;
  stats?: readonly {
    value: string;
    label: string;
  }[];
}

export interface BlockWhiteLabelWhy {
  __component?: string;
  blockType?: "white-label-why";
  id?: string | number;
  eyebrow?: string;
  title: string;
  reasons?: readonly {
    title: string;
    description: string;
  }[];
}

export interface BlockShopifyB2bSmartB2b {
  __component?: string;
  blockType?: "b2b-smart-b2b";
  id?: string | number;
  sectionId?: string;
  eyebrow?: string;
  heading: string;
  paragraphs?: readonly (string | { text?: string })[];
  features?: readonly (string | { text?: string })[];
  buttons?: readonly {
    label: string;
    href: string;
    ariaLabel?: string;
  }[];
  meta?: readonly (string | { text?: string })[];
  image?: CmsMedia;
  imageSrc?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
}

export interface BlockVerifiedKnowledge {
  __component?: string;
  blockType?: "verified-knowledge";
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  items?: readonly {
    title: string;
    description: string;
    icon?: CmsMedia;
    iconSrc?: string;
    iconAlt?: string;
  }[];
}

export interface BlockCertifiedAgencySupport {
  __component?: string;
  blockType?: "certified-agency-support";
  id?: string | number;
  eyebrow?: string;
  heading: string;
  paragraphs?: readonly (string | { text?: string })[];
  items?: readonly {
    title: string;
    description: string;
  }[];
}

export interface BlockCertifiedServices {
  __component?: string;
  blockType?: "certified-services";
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  items?: readonly {
    eyebrow?: string;
    title: string;
    description: string;
  }[];
}

export interface BlockShopifyCroRevenueImpact {
  __component?: string;
  blockType?: "cro-revenue-impact";
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  beforeBadge?: string;
  beforeMetrics?: readonly {
    label: string;
    value: string;
    icon?: CmsMedia;
    iconSrc?: string;
    alt?: string;
  }[];
  beforeTotalLabel?: string;
  beforeTotalValue?: string;
  afterBadge?: string;
  afterMetrics?: readonly {
    label: string;
    value: string;
    icon?: CmsMedia;
    iconSrc?: string;
    alt?: string;
  }[];
  afterTotalLabel?: string;
  afterTotalValue?: string;
  footerText?: string;
  footerHighlight?: string;
  footerSuffix?: string;
}

export interface BlockShopifyCroServices {
  __component?: string;
  blockType?: "cro-services";
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  items?: readonly {
    title: string;
    description: string;
    icon?: CmsMedia;
    iconSrc?: string;
    alt?: string;
  }[];
}

export interface BlockShopifyCroProcess {
  __component?: string;
  blockType?: "cro-process";
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  steps?: readonly {
    number?: string;
    title: string;
    description: string;
    icon?: CmsMedia;
    iconSrc?: string;
  }[];
}

export interface BlockShopifyCroWhy {
  __component?: string;
  blockType?: "cro-why";
  id?: string | number;
  eyebrow?: string;
  heading: string;
  paragraphs?: readonly (string | { text?: string })[];
  points?: readonly (string | { text?: string })[];
  tagline?: string;
  removeTopPadding?: boolean;
}

export interface BlockShopifyCroEngagement {
  __component?: string;
  blockType?: "cro-engagement";
  id?: string | number;
  heading: string;
  items?: readonly {
    title: string;
    description: string;
    icon?: CmsMedia;
    iconSrc?: string;
    alt?: string;
    features?: readonly (string | { text?: string })[];
    ctaLabel: string;
    ctaHref: string;
  }[];
}

export interface BlockShopifyTeamBehindIt {
  __component?: string;
  blockType?: "team-behind-it";
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  cards?: readonly {
    title: string;
    description: string;
  }[];
  hideCtas?: boolean;
  primaryCta?: {
    label?: string;
    href?: string;
  };
  secondaryCta?: {
    label?: string;
    href?: string;
    variant?: "outline" | "arrowLink";
  };
}

export interface BlockHowAgenciesUse {
  __component?: string;
  blockType?: "how-agencies-use";
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  cards?: readonly {
    tag: string;
    heading: string;
    description: string;
    pill: string;
    ctaLabel: string;
    ctaHref: string;
  }[];
}

export interface BlockAboutTeam {
  __component?: string;
  blockType?: "about-team";
  id?: string | number;
  keyManagers?: readonly {
    name: string;
    role: string;
    image?: CmsMedia;
    imageSrc?: string;
    alt?: string;
  }[];
  departmentLeaders?: readonly {
    name: string;
    role: string;
    image?: CmsMedia;
    imageSrc?: string;
    alt?: string;
  }[];
}

export interface BlockOurWorkCaseStudies {
  __component?: string;
  blockType?: "our-work-case-studies";
  id?: string | number;
  eyebrow?: string;
  title: string;
  description?: string;
  viewCaseStudyLabel?: string;
  items?: readonly {
    slug: string;
    category: string;
    industry?: string;
    title: string;
    excerpt?: string;
    chips?: readonly (string | { text?: string })[];
    image?: CmsMedia;
    imageSrc?: string;
    imageAlt?: string;
  }[];
}

export interface BlockResourcesBlog {
  __component?: string;
  blockType?: "resources-blog";
  id?: string | number;
  title: string;
  articles?: readonly {
    title: string;
    href: string;
    image?: CmsMedia;
    imageSrc?: string;
    width?: number;
    height?: number;
    date: string;
    displayDate: string;
    category?: string;
    categoryHref?: string;
  }[];
}

export interface BlockResourcesStory {
  __component?: string;
  blockType?: "resources-story";
  id?: string | number;
  title: string;
  subtitle?: string;
  paragraphs?: readonly (string | { text?: string })[];
  videoId?: string;
  videoTitle?: string;
  poster?: CmsMedia;
  posterSrc?: string;
  videoPosterAlt?: string;
  overlay?: CmsMedia;
  overlaySrc?: string;
  starIcon?: CmsMedia;
  starIconSrc?: string;
  reviews?: readonly {
    name: string;
    href: string;
    reviews: string;
    rating: string;
    logo?: CmsMedia;
    logoSrc?: string;
    logoWidth?: number;
    logoHeight?: number;
    logoClassName?: string;
  }[];
}

export interface BlockResourcesTrust {
  __component?: string;
  blockType?: "resources-trust";
  id?: string | number;
  title: string;
  description?: string;
  stats?: readonly {
    value: number;
    suffix?: string;
    label: string;
  }[];
}

export interface BlockBookDiscoveryCall {
  __component?: string;
  blockType?: "book-discovery-call";
  id?: string | number;
  eyebrow?: string;
  title: string;
  description?: string;
  host?: {
    name?: string;
    role?: string;
    image?: CmsMedia;
    imageSrc?: string;
    imageAlt?: string;
  };
  benefits?: readonly {
    icon: string;
    title: string;
    description: string;
  }[];
  calendar?: {
    heading?: string;
    details?: string;
    iframeTitle?: string;
    src?: string;
  };
}

export interface BlockSiteMap {
  __component?: string;
  blockType?: string;
  id?: string | number;
  title?: string;
  checkIcon?: CmsMedia;
  checkIconSrc?: string;
  links?: readonly {
    label: string;
    href: string;
    children?: readonly {
      label: string;
      href: string;
    }[];
  }[];
}

export interface BlockPrivacyPolicy {
  __component?: string;
  blockType?: "privacy-policy";
  id?: string | number;
  heroTitle: string;
  sections?: readonly {
    title: string;
    level?: "2" | "3";
    paragraphs?: readonly (string | { text?: string })[];
    items?: readonly {
      parts?: readonly {
        text: string;
        strong?: boolean;
      }[];
    }[];
  }[];
  contactLabels?: {
    email?: string;
    phone?: string;
    address?: string;
  };
  contact?: {
    name?: string;
    email?: string;
    phone?: string;
    phoneHref?: string;
    address?: string;
    addressHref?: string;
  };
}

export interface BlockTermsOfService {
  __component?: string;
  blockType?: "terms-of-service";
  id?: string | number;
  heroTitle: string;
  intro: string;
  sections?: readonly {
    title: string;
    paragraphs?: readonly (string | { text?: string })[];
    items?: readonly (string | { text?: string })[];
    closingParagraphs?: readonly (string | { text?: string })[];
  }[];
  contactEmail: string;
}

export interface BlockThankYou {
  __component?: string;
  blockType?: "thank-you";
  id?: string | number;
  buttonPlacement?: "above-contact" | "below-contact";
  heading: string;
  descriptionLine1: string;
  descriptionLine2: string;
  homeCta?: {
    label?: string;
    href?: string;
  };
  contactPhone?: {
    label?: string;
    href?: string;
    icon?: CmsMedia;
    iconSrc?: string;
    iconAlt?: string;
  };
  contactEmail?: {
    label?: string;
    href?: string;
    icon?: CmsMedia;
    iconSrc?: string;
    iconAlt?: string;
  };
}

export interface BlockNationalLocations {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string | null;
  heading: string;
  description?: string | null;
  sectionId?: string | null;
  locations?: readonly {
    region: string;
    label: string;
    href: string;
  }[];
}

export type CmsSectionBlock =
  | BlockServiceHero
  | BlockBrandPartners
  | BlockFaqAccordion
  | BlockCtaBanner
  | BlockTestimonialsCarousel
  | BlockServicesGrid
  | BlockPortfolioShowcase
  | BlockProofStats
  | BlockProcessTimeline
  | BlockPricingTable
  | BlockAboutTimeline
  | BlockAboutFounders
  | BlockLifeGallery
  | BlockOurWorkProjects
  | BlockHoursComparison
  | BlockCroBarriers
  | BlockEvaluationFramework
  | BlockWhiteLabelDelivery
  | BlockB2bArchitecture
  | BlockResourcesHub
  | BlockThemeFeaturesBanner
  | BlockAiEmpoweredDelivery
  | BlockShopifyPlusAgencySplit
  | BlockCommerceSolutionsAccordion
  | BlockSelectedWorkVideo
  | BlockInsightsBlogGrid
  | BlockCredentialTabs
  | BlockPartnerDirectoryProof
  | BlockShopifyCroAssessment
  | BlockShopifySupportScenarios
  | BlockAboutStory
  | BlockAboutValues
  | BlockLifeCultureHiring
  | BlockCareerOpportunities
  | BlockShopifyHoursTasks
  | BlockMobileAppComparison
  | BlockSeoSafeMigration
  | BlockThemeCustomizationApproach
  | BlockMigrationProcess
  | BlockIndustryCustomDevelopment
  | BlockShopifyAppBenefits
  | BlockShopifyMobileAppDtc
  | BlockShopifyMobileAppExperience
  | BlockMobileAppWork
  | BlockTextBox
  | BlockArchitecturePatterns
  | BlockTechKeywords
  | BlockShopifyAppsDirectory
  | BlockRisksShopifyTopics
  | BlockDesignReasons
  | BlockWhiteLabelServices
  | BlockWhiteLabelStats
  | BlockWhiteLabelWhy
  | BlockShopifyB2bSmartB2b
  | BlockVerifiedKnowledge
  | BlockCertifiedAgencySupport
  | BlockCertifiedServices
  | BlockShopifyCroRevenueImpact
  | BlockShopifyCroServices
  | BlockShopifyCroProcess
  | BlockShopifyCroWhy
  | BlockShopifyCroEngagement
  | BlockShopifyTeamBehindIt
  | BlockHowAgenciesUse
  | BlockContactHero
  | BlockContactForm
  | BlockForm
  | BlockContactOffices
  | BlockContactDetails
  | BlockRequestQuoteHero
  | BlockCareerApply
  | BlockAboutTeam
  | BlockOurWorkCaseStudies
  | BlockResourcesBlog
  | BlockResourcesStory
  | BlockResourcesTrust
  | BlockBookDiscoveryCall
  | BlockSiteMap
  | BlockPrivacyPolicy
  | BlockTermsOfService
  | BlockThankYou
  | BlockNationalLocations
  | BlockCaseStudiesArchive
  | BlockBlogsArchive;

export interface BlockCaseStudiesArchive {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading?: string;
  description?: string;
  technologies?: readonly { label: string; id?: string }[];
  industries?: readonly { label: string; id?: string }[];
  ui?: {
    searchPlaceholder?: string;
    allTechnologies?: string;
    allIndustries?: string;
    clearFilters?: string;
    viewCaseStudy?: string;
    empty?: string;
  };
}

export interface BlockBlogsArchive {
  __component?: string;
  blockType?: string;
  id?: string | number;
  heroTitle?: string;
  allCategoryLabel?: string;
  categoriesLabel?: string;
  categories?: readonly {
    label: string;
    value: BlogArchiveCategoryValue;
    id?: string;
  }[];
  search?: {
    label?: string;
    placeholder?: string;
    submitLabel?: string;
    noResults?: string;
  };
  paginationLabel?: string;
}

// ---------------------------------------------------------------------------
// BlockRenderer Component
// ---------------------------------------------------------------------------

export interface BlockRendererProps {
  sections?: readonly CmsSectionBlock[] | null;
  testimonials?: readonly HappyClientTestimonialItem[];
  caseStudiesItems?: readonly CaseStudyItem[];
  blogsArchiveProps?: {
    allArticles: readonly BlogArchiveArticle[];
    query: string;
    activeCategory?: BlogArchiveCategoryValue;
    currentPage: number;
  };
}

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
      description={parseTextOrArray(block.description) || undefined}
      variant={block.variant === "client-stories" ? "client-stories" : undefined}
      hasTopPadding={block.hasTopPadding || block.variant === "home"}
      items={items}
    />
  );
}

function mapHeroGalleryMedia(
  items: readonly {
    image?: CmsMedia;
    src?: string;
    alt?: string;
    width?: number;
    height?: number;
  }[] | undefined,
  defaultWidth: number,
  defaultHeight: number,
) {
  return (items ?? [])
    .map((item) => {
      const src = resolveMediaUrl(item.image) || item.src || "";
      if (!src) return null;
      return {
        src,
        alt: item.alt ?? resolveMediaAlt(item.image, ""),
        width: item.width || defaultWidth,
        height: item.height || defaultHeight,
      };
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
}

export function BlockRenderer({
  sections,
  testimonials,
  caseStudiesItems,
  blogsArchiveProps,
}: BlockRendererProps) {
  if (!sections || !Array.isArray(sections) || sections.length === 0) {
    return null;
  }

  return (
    <>
      {sections.map((block, index) => {
        const rawType =
          (block as { blockType?: string }).blockType ||
          (block as { __component?: string }).__component ||
          "";
        const normalizedType = rawType.replace(/^sections\./, "");
        const blockKey = `${rawType || "block"}-${(block as { id?: string | number }).id || index}`;

        const prevBlock = index > 0 ? sections[index - 1] : undefined;
        const currentBg = getBlockBackgroundCategory(block);

        // Intelligently drop redundant top padding only when appropriate (never after heroes or for standalone sections)
        const shouldRemoveTopPadding = shouldCollapseTopPadding(block, prevBlock, index);

        const renderedBlock = (() => {
          switch (normalizedType) {
          // Master Service Hero (and legacy video alias)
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
                href: b.href || "#",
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

          // Block 2: Brand Partners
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

            if (cbBlock.variant === "home-white-label") {
              const bullets = (cbBlock.bullets ?? [])
                .map((b) => (typeof b === "string" ? b : b?.text || ""))
                .filter(Boolean);
              return (
                <WhiteLabelPartnerSection
                  key={blockKey}
                  content={{
                    eyebrow: cbBlock.eyebrow,
                    title: cbBlock.heading,
                    description: cbBlock.description,
                    bullets: bullets.length > 0 ? bullets : undefined,
                    ctaLabel: ctaLabel,
                    ctaHref: ctaHref,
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
                href: s.ctaHref || "#",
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
                      href: item.href || "#",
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
                        href: item.href || "#",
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
                      href: b.href || "#",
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
                    href: b.href || "#",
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
          case "about-timeline": {
            const atBlock = block as BlockAboutTimeline;
            const milestones = atBlock.milestones?.map((m) => {
              const mediaUrl = resolveMediaUrl(m.image);
              return {
                year: m.year || "",
                description: m.description || "",
                image: mediaUrl || m.imageSrc || "",
                alt: m.alt || resolveMediaAlt(m.image, m.year || "Milestone"),
                width: m.width || 400,
                height: m.height || 260,
              };
            });

            return (
              <AboutTimelineSection
                key={blockKey}
                title={atBlock.title || ""}
                description={atBlock.description || ""}
                milestones={milestones ?? []}
              />
            );
          }

          case "about-founders": {
            const afBlock = block as BlockAboutFounders;
            const founders = afBlock.founders?.map((f) => {
              const mediaUrl = resolveMediaUrl(f.image);
              return {
                name: f.name,
                role: f.role,
                biography: f.bio || "",
                image: mediaUrl || f.imageSrc || "",
                alt: f.alt || resolveMediaAlt(f.image, f.name),
                linkedIn: f.linkedin || "",
              };
            });

            return (
              <AboutFoundersSection
                key={blockKey}
                eyebrow={afBlock.eyebrow || undefined}
                title={afBlock.title || ""}
                descriptions={afBlock.description ? [afBlock.description] : []}
                founders={founders ?? []}
              />
            );
          }

          case "life-gallery": {
            const lgBlock = block as BlockLifeGallery;
            const images = lgBlock.images?.map((item) => {
              const mediaUrl = resolveMediaUrl(item.image);
              return {
                src: mediaUrl || item.src || "",
                alt: item.alt || resolveMediaAlt(item.image, item.caption || ""),
                width: item.width || 334,
                height: item.height || 406,
              };
            });

            return (
              <LifeGallerySection
                key={blockKey}
                images={images ?? []}
              />
            );
          }

          case "our-work-projects": {
            const owpBlock = block as BlockOurWorkProjects;
            const filters = (owpBlock.filters ?? [])
              .filter((f) => Boolean(f?.filterId && f?.label))
              .map((f) => ({
                id: f.filterId as WorkPlatform,
                label: f.label,
              }));
            const projects = (owpBlock.projects ?? []).map((p) => {
              const pmSrc =
                resolveMediaUrl(p.platformMark?.image) ||
                p.platformMark?.src ||
                "";
              const appLinks = (p.appLinks ?? [])
                .map((a) => ({
                  label: a.label,
                  href: a.href,
                  icon: resolveMediaUrl(a.icon) || a.iconSrc || "",
                }))
                .filter((a) => Boolean(a.icon));

              return {
                id: p.projectId,
                platform: p.platform,
                name: p.name,
                category: p.category,
                href: p.href || null,
                image: resolveMediaUrl(p.image) || p.imageSrc || "",
                imageAlt: p.imageAlt || resolveMediaAlt(p.image, p.name),
                platformMark: pmSrc
                  ? {
                      src: pmSrc,
                      width: p.platformMark?.width || 89,
                      height: p.platformMark?.height || 24,
                    }
                  : undefined,
                appLinks: appLinks.length > 0 ? appLinks : undefined,
              };
            });

            return (
              <OurWorkProjectsSection
                key={blockKey}
                eyebrow={owpBlock.eyebrow || undefined}
                title={owpBlock.title || ""}
                description={owpBlock.description || ""}
                filters={filters}
                projects={projects}
              />
            );
          }

          case "hours-comparison": {
            const hcBlock = block as BlockHoursComparison;
            const items = (hcBlock.items ?? []).map((item) => ({
              title: item.title,
              points: (item.points ?? [])
                .map((p) => (typeof p === "string" ? p : p?.text || ""))
                .filter(Boolean),
              note: item.note,
              cta: item.cta,
              href: item.href,
            }));

            return (
              <ShopifyHoursComparisonSection
                key={blockKey}
                eyebrow={hcBlock.eyebrow || undefined}
                heading={hcBlock.heading || ""}
                description={hcBlock.description || ""}
                badge={hcBlock.badge || ""}
                items={items}
              />
            );
          }

          case "cro-barriers": {
            const cbBlock = block as BlockCroBarriers;
            const items = cbBlock.items?.map((item) => {
              const iconUrl = resolveMediaUrl(item.icon);
              return {
                title: item.title,
                icon: iconUrl || item.iconSrc || "",
                alt: item.alt || resolveMediaAlt(item.icon, item.title),
              };
            });

            return (
              <ShopifyCroBarriersSection
                key={blockKey}
                content={{
                  eyebrow: cbBlock.eyebrow || undefined,
                  heading: cbBlock.heading,
                  description: cbBlock.description || "",
                  items: items && items.length > 0 ? items : [],
                }}
              />
            );
          }

          case "evaluation-framework": {
            const efBlock = block as BlockEvaluationFramework;
            const items = efBlock.items?.map((item) => ({
              number: item.number || undefined,
              title: item.title,
              description: item.description,
            }));

            return (
              <EvaluationFrameworkSection
                key={blockKey}
                id={(efBlock as { sectionId?: string }).sectionId || undefined}
                className={(efBlock as { className?: string }).className || undefined}
                theme={efBlock.theme || "white"}
                content={{
                  eyebrow: efBlock.eyebrow || undefined,
                  heading: efBlock.heading,
                  description: efBlock.description || undefined,
                  items: items && items.length > 0 ? items : [],
                }}
              />
            );
          }

          case "white-label-delivery": {
            const wldBlock = block as BlockWhiteLabelDelivery;
            const columns = (wldBlock.columns ?? []).map((c) => ({
              label: c.label,
              isWinner: Boolean(c.isWinner),
              kicker: c.kicker || undefined,
              pill: c.pill || undefined,
            }));
            const rows = (wldBlock.rows ?? []).map((r) => ({
              feature: r.feature,
              inHouse: r.inHouse,
              freelancer: r.freelancer,
              partner: r.partner,
            }));

            return (
              <DeliveryModelComparisonSection
                key={blockKey}
                eyebrow={wldBlock.eyebrow || undefined}
                heading={wldBlock.heading || undefined}
                description={wldBlock.description || undefined}
                columns={columns.length > 0 ? columns : undefined}
                rows={rows.length > 0 ? rows : undefined}
                primaryCta={
                  wldBlock.primaryCta?.label && wldBlock.primaryCta?.href
                    ? { label: wldBlock.primaryCta.label, href: wldBlock.primaryCta.href }
                    : undefined
                }
                secondaryCta={
                  wldBlock.secondaryCta?.label && wldBlock.secondaryCta?.href
                    ? { label: wldBlock.secondaryCta.label, href: wldBlock.secondaryCta.href }
                    : undefined
                }
              />
            );
          }

          case "b2b-architecture": {
            const b2bBlock = block as BlockB2bArchitecture;
            const approaches = b2bBlock.approaches?.map((app) => ({
              badge: app.badge || undefined,
              title: app.title,
              description: app.description || "",
              points: app.points?.map((p) => p.text) || [],
              isHighlighted: app.isHighlighted ?? false,
            }));
            const proofs = b2bBlock.proofs?.map((prf) => ({
              title: prf.title,
              description: prf.description || "",
            }));

            return (
              <ShopifyB2BApproachSection
                key={blockKey}
                id={b2bBlock.sectionId || undefined}
                content={{
                  eyebrow: b2bBlock.eyebrow || undefined,
                  heading: b2bBlock.heading,
                  description: b2bBlock.description || "",
                  approaches: approaches && approaches.length > 0 ? approaches : [],
                  proofs: proofs && proofs.length > 0 ? proofs : [],
                }}
              />
            );
          }

          case "resources-hub": {
            const rhBlock = block as BlockResourcesHub;
            const points = rhBlock.points?.map((p) => p.text);
            const categories = (rhBlock.categories ?? [])
              .filter((c) => Boolean(c?.title))
              .map((c) => ({
                title: c.title,
                links: (c.links ?? []).map((l) => ({
                  title: l.title,
                  href: l.href,
                })),
              }));

            return (
              <ResourcesHubSection
                key={blockKey}
                title={rhBlock.title || undefined}
                description={rhBlock.description || undefined}
                points={points && points.length > 0 ? points : undefined}
                categories={categories.length > 0 ? categories : undefined}
              />
            );
          }

          case "theme-features-banner": {
            const tfBlock = block as BlockThemeFeaturesBanner;
            const items = (tfBlock.items ?? [])
              .map((i) => (typeof i === "string" ? i : i?.text || ""))
              .filter(Boolean);

            return (
              <ThemeFeaturesBannerSection
                key={blockKey}
                content={{
                  eyebrow: tfBlock.eyebrow,
                  title: tfBlock.heading,
                  heading: tfBlock.heading,
                  description: tfBlock.description,
                  items,
                }}
              />
            );
          }

          case "ai-empowered-delivery": {
            const aedBlock = block as BlockAiEmpoweredDelivery;
            const tools = (aedBlock.tools ?? []).map((t) => ({
              name: t.name,
              description: t.description,
            }));

            const address = aedBlock.address?.title
              ? {
                  title: aedBlock.address.title,
                  address: aedBlock.address.address || "",
                  link: {
                    label: aedBlock.address.link?.label || "View contact details",
                    href: aedBlock.address.link?.href || "/contact-us/",
                  },
                }
              : undefined;

            return (
              <AiEmpoweredDeliverySection
                key={blockKey}
                variant={aedBlock.variant || "default"}
                content={{
                  eyebrow: aedBlock.eyebrow,
                  heading: aedBlock.heading,
                  description: aedBlock.description,
                  callout: aedBlock.callout,
                  cta:
                    aedBlock.cta?.label && aedBlock.cta?.href
                      ? { label: aedBlock.cta.label, href: aedBlock.cta.href }
                      : undefined,
                  tools,
                  address,
                }}
              />
            );
          }

          case "home-shopify-plus-agency": {
            const hspaBlock = block as BlockShopifyPlusAgencySplit;
            const paragraphs = (hspaBlock.paragraphs ?? [])
              .map((p) => (typeof p === "string" ? p : p?.text || ""))
              .filter(Boolean);
            const counters = (hspaBlock.counters ?? []).map((c) => ({
              value: c.value,
              label: c.label,
              note: c.note,
              tone: c.tone || "green",
            }));

            const poster =
              resolveMediaUrl(hspaBlock.poster) ||
              hspaBlock.posterSrc ||
              undefined;

            return (
              <ShopifyPlusAgencySection
                key={blockKey}
                content={{
                  eyebrow: hspaBlock.eyebrow || "",
                  title: hspaBlock.title || "",
                  intro: hspaBlock.intro || "",
                  paragraphs,
                  counters,
                  videoSrc:
                    resolveMediaUrl(hspaBlock.video) ||
                    hspaBlock.videoSrc ||
                    "",
                  poster,
                }}
              />
            );
          }

          case "home-commerce-solutions": {
            const hcsBlock = block as BlockCommerceSolutionsAccordion;
            const solutions = (hcsBlock.solutions ?? []).map((s) => ({
              title: s.title,
              summary: s.summary,
              body: s.body,
              href: s.href,
              cta: s.cta || "Learn More",
            }));

            return (
              <CommerceSolutionsSection
                key={blockKey}
                title={hcsBlock.title || ""}
                description={hcsBlock.description || ""}
                solutions={solutions}
              />
            );
          }

          case "home-selected-work": {
            const hswBlock = block as BlockSelectedWorkVideo;
            const projects = (hswBlock.projects ?? []).map((p) => ({
              name: p.name,
              technology: p.technology,
              href: p.href,
              media:
                p.mediaType === "video"
                  ? {
                      type: "video" as const,
                      src: resolveMediaUrl(p.video) || p.videoSrc || "",
                      poster:
                        resolveMediaUrl(p.videoPoster) ||
                        p.videoPosterSrc ||
                        undefined,
                    }
                  : {
                      type: "image" as const,
                      src: resolveMediaUrl(p.image) || p.imageSrc || "",
                      alt: p.imageAlt || resolveMediaAlt(p.image, p.name),
                    },
            }));

            return (
              <SelectedWorkSection
                key={blockKey}
                title={hswBlock.title || ""}
                description={hswBlock.description || ""}
                ctaLabel={hswBlock.ctaLabel || ""}
                ctaHref={hswBlock.ctaHref || "/our-work/"}
                projects={projects}
              />
            );
          }

          case "home-insights": {
            const hiBlock = block as BlockInsightsBlogGrid;
            const items = (hiBlock.insights ?? []).map((i) => ({
              title: i.title,
              href: i.href,
              image: resolveMediaUrl(i.image) || i.imageSrc || undefined,
              width: i.width || 1024,
              height: i.height || 774,
              date: i.date,
              displayDate: i.displayDate,
              category: i.category,
              categoryHref: i.categoryHref,
            }));

            return (
              <InsightsSection
                key={blockKey}
                title={hiBlock.title || ""}
                ctaLabel={hiBlock.ctaLabel || ""}
                ctaHref={hiBlock.ctaHref || "/blogs/"}
                items={items}
              />
            );
          }

          case "credential-tabs": {
            const ctBlock = block as BlockCredentialTabs;
            const items = (ctBlock.items ?? []).map((item) => ({
              id: item.tabId || item.title.toLowerCase().replace(/\s+/g, "-"),
              label: item.label,
              eyebrow: item.eyebrow || "",
              title: item.title,
              description: item.description,
              details: (item.details ?? []).map((d) => ({
                label: d.label,
                value: d.value,
              })),
            }));

            return (
              <CredentialTabsSection
                key={blockKey}
                content={{
                  eyebrow: ctBlock.eyebrow,
                  heading: ctBlock.heading,
                  description: ctBlock.description || "",
                  items,
                }}
              />
            );
          }

          case "partner-directory-proof": {
            const pdpBlock = block as BlockPartnerDirectoryProof;
            const items = (pdpBlock.items ?? []).map((item) => {
              if (item.kind === "image") {
                return {
                  kind: "image" as const,
                  image:
                    resolveMediaUrl(item.image) ||
                    item.imageSrc ||
                    "/assets/proof/shopify-badge.webp",
                  imageAlt: item.imageAlt || item.label,
                  label: item.label,
                };
              }
              return {
                kind: (item.kind || "text") as "rating" | "text",
                value: item.value || "",
                label: item.label,
              };
            });

            return (
              <PartnerDirectoryProofSection
                key={blockKey}
                content={{
                  heading: pdpBlock.heading,
                  description: pdpBlock.description || "",
                  href: pdpBlock.href || "#",
                  items,
                }}
              />
            );
          }

          case "cro-assessment": {
            const caBlock = block as BlockShopifyCroAssessment;
            const points = (caBlock.points ?? [])
              .map((p) => (typeof p === "string" ? p : p?.text || ""))
              .filter(Boolean);

            return (
              <ShopifyCroAssessmentSection
                key={blockKey}
                content={{
                  heading: caBlock.heading,
                  description: caBlock.description || "",
                  points,
                  cta: {
                    label: caBlock.ctaLabel || "",
                    href: caBlock.ctaHref || "/request-quote/",
                  },
                }}
              />
            );
          }

          case "support-scenarios": {
            const ssBlock = block as BlockShopifySupportScenarios;
            const items = (ssBlock.items ?? []).map((item) => ({
              id: item.scenarioId || item.heading.toLowerCase().replace(/\s+/g, "-"),
              title: item.title || item.heading,
              subtitle: item.subtitle || undefined,
              kicker: item.kicker,
              heading: item.heading,
              description: item.description,
              features: (item.features ?? [])
                .map((f) => (typeof f === "string" ? f : f?.text || ""))
                .filter(Boolean),
              meta: item.meta || undefined,
              primaryCta: {
                label: item.primaryCtaLabel || "Discuss Scenario",
                href: item.primaryCtaHref || "/request-quote/",
              },
              secondaryCta: {
                label: item.secondaryCtaLabel || "View Details",
                href: item.secondaryCtaHref || "/contact-us/",
              },
            }));

            return (
              <ShopifySupportScenariosSection
                key={blockKey}
                content={{
                  eyebrow: ssBlock.eyebrow,
                  heading: ssBlock.heading,
                  description: ssBlock.description,
                  items,
                }}
              />
            );
          }

          case "about-story": {
            const asBlock = block as BlockAboutStory;
            const poster =
              resolveMediaUrl(asBlock.poster) ||
              asBlock.posterSrc ||
              "/assets/about/hero-video-poster.webp";
            const overlay =
              resolveMediaUrl(asBlock.overlay) ||
              asBlock.overlaySrc ||
              "";

            return (
              <AboutStorySection
                key={blockKey}
                title={asBlock.title || ""}
                description={asBlock.description || ""}
                caption={asBlock.caption || ""}
                videoId={asBlock.videoId || ""}
                videoTitle={asBlock.videoTitle || ""}
                poster={poster}
                posterAlt={asBlock.posterAlt || resolveMediaAlt(asBlock.poster, asBlock.title || "")}
                overlay={overlay}
              />
            );
          }

          case "about-values": {
            const avBlock = block as BlockAboutValues;
            const values = (avBlock.values ?? []).map((v) => ({
              title: v.title,
              description: v.description,
              iconName: v.iconName,
              icon: resolveMediaUrl(v.icon) || v.iconSrc || undefined,
            }));

            return (
              <AboutValuesSection
                key={blockKey}
                title={avBlock.title || ""}
                description={avBlock.description || ""}
                values={values}
              />
            );
          }

          case "life-culture-hiring": {
            const lchBlock = block as BlockLifeCultureHiring;

            if (lchBlock.variant === "hiring") {
              const imageUrl =
                resolveMediaUrl(lchBlock.image) ||
                lchBlock.imageSrc ||
                "";

              return (
                <LifeHiringSection
                  key={blockKey}
                  title={lchBlock.title || ""}
                  description={lchBlock.description || ""}
                  cta={lchBlock.cta || ""}
                  href={lchBlock.href || "/career/"}
                  image={imageUrl}
                  imageAlt={lchBlock.imageAlt || resolveMediaAlt(lchBlock.image, lchBlock.title || "")}
                />
              );
            }

            const values = (lchBlock.values ?? []).map((v) => ({
              title: v.title,
              description: v.description,
              icon: resolveMediaUrl(v.icon) || v.iconSrc,
              alt: v.iconAlt,
            }));

            return (
              <WorkCultureSection
                key={blockKey}
                title={lchBlock.title || ""}
                description={lchBlock.description || ""}
                values={values}
              />
            );
          }

          case "career-opportunities": {
            const coBlock = block as BlockCareerOpportunities;
            const locations = (coBlock.locations ?? []).map((loc) => ({
              slug: loc.slug,
              label: loc.label,
            }));
            const jobs = (coBlock.jobs ?? []).map((j) => ({
              slug: j.slug,
              title: j.title,
              applicationTitle: j.applicationTitle,
              experience: j.experience,
              jobType: j.jobType,
              postedOn: j.postedOn,
              postedDate: j.postedDate,
              positions: j.positions,
              locations: (j.locations ?? [])
                .map((l) => (typeof l === "string" ? l : l?.text || ""))
                .filter(Boolean),
              icon: resolveMediaUrl(j.icon) || j.iconSrc || "",
              iconAlt: j.iconAlt || undefined,
              summary: j.summary,
              jobDescription: resolveMediaUrl(j.jobDescriptionPdf) || j.jobDescription || "",
            }));

            return (
              <CareerOpportunitiesSection
                key={blockKey}
                eyebrow={coBlock.eyebrow || ""}
                title={coBlock.title || ""}
                description={coBlock.description || ""}
                locations={locations}
                jobs={jobs}
              />
            );
          }

          case "hours-tasks": {
            const htBlock = block as BlockShopifyHoursTasks;
            const items = (htBlock.items ?? [])
              .map((i) => (typeof i === "string" ? i : i?.text || ""))
              .filter(Boolean);

            return (
              <ShopifyHoursTasksSection
                key={blockKey}
                eyebrow={htBlock.eyebrow || undefined}
                heading={htBlock.heading || ""}
                description={htBlock.description || ""}
                items={items}
              />
            );
          }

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

            return (
              <ThemeCustomizationApproachSection
                key={blockKey}
                id={tcaBlock.sectionId || undefined}
                content={{
                  eyebrow: tcaBlock.eyebrow || undefined,
                  heading: tcaBlock.heading,
                  description: tcaBlock.description || "",
                  approaches,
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
                href: item.href || (appLinks.length > 0 ? null : "#"),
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
                  secondaryCta: mawBlock.secondaryCta?.label
                    ? {
                        label: mawBlock.secondaryCta.label,
                        href: mawBlock.secondaryCta.href || "#",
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

          case "about-team": {
            const atBlock = block as BlockAboutTeam;
            const mapPeople = (
              list: BlockAboutTeam["keyManagers"],
            ) =>
              (list ?? []).map((p) => ({
                name: p.name,
                role: p.role,
                image: resolveMediaUrl(p.image) || p.imageSrc || "",
                alt: p.alt || resolveMediaAlt(p.image, p.name),
              }));
            const km = mapPeople(atBlock.keyManagers);
            const dl = mapPeople(atBlock.departmentLeaders);

            return (
              <AboutTeamSection
                key={blockKey}
                keyManagers={km}
                departmentLeaders={dl}
              />
            );
          }

          case "our-work-case-studies": {
            const owcsBlock = block as BlockOurWorkCaseStudies;
            const items = (owcsBlock.items ?? []).map((item) => ({
              slug: item.slug,
              category: item.category,
              industry: item.industry || "",
              title: item.title,
              excerpt: item.excerpt || "",
              chips: (item.chips ?? [])
                .map((c) => (typeof c === "string" ? c : c?.text || ""))
                .filter(Boolean),
              image: resolveMediaUrl(item.image) || item.imageSrc || "",
              imageAlt: item.imageAlt || resolveMediaAlt(item.image, item.title),
            }));

            return (
              <OurWorkCaseStudiesSection
                key={blockKey}
                eyebrow={owcsBlock.eyebrow || undefined}
                title={owcsBlock.title || ""}
                description={owcsBlock.description || ""}
                viewCaseStudyLabel={owcsBlock.viewCaseStudyLabel || ""}
                items={items}
              />
            );
          }

          case "resources-blog": {
            const rbBlock = block as BlockResourcesBlog;
            const articles = (rbBlock.articles ?? []).map((a) => ({
              title: a.title,
              href: a.href,
              image: resolveMediaUrl(a.image) || a.imageSrc || undefined,
              width: a.width || 1024,
              height: a.height || 515,
              date: a.date,
              displayDate: a.displayDate,
              category: a.category,
              categoryHref: a.categoryHref,
            }));

            return (
              <ResourcesBlogSection
                key={blockKey}
                title={rbBlock.title || ""}
                articles={articles}
              />
            );
          }

          case "resources-story": {
            const rsBlock = block as BlockResourcesStory;
            const paragraphs = (rsBlock.paragraphs ?? [])
              .map((p) => (typeof p === "string" ? p : p?.text || ""))
              .filter(Boolean);
            const reviews = (rsBlock.reviews ?? []).map((r) => ({
              name: r.name,
              href: r.href,
              reviews: r.reviews,
              rating: r.rating,
              logo: resolveMediaUrl(r.logo) || r.logoSrc || "",
              logoWidth: r.logoWidth || 78,
              logoHeight: r.logoHeight || 23,
              logoClassName: r.logoClassName || undefined,
            }));

            return (
              <ResourcesStorySection
                key={blockKey}
                title={rsBlock.title || ""}
                subtitle={rsBlock.subtitle || ""}
                paragraphs={paragraphs}
                videoId={rsBlock.videoId || ""}
                videoTitle={rsBlock.videoTitle || ""}
                poster={
                  resolveMediaUrl(rsBlock.poster) || rsBlock.posterSrc || undefined
                }
                videoPosterAlt={rsBlock.videoPosterAlt || ""}
                overlay={
                  resolveMediaUrl(rsBlock.overlay) || rsBlock.overlaySrc || undefined
                }
                starIcon={
                  resolveMediaUrl(rsBlock.starIcon) || rsBlock.starIconSrc || undefined
                }
                reviews={reviews}
              />
            );
          }

          case "resources-trust": {
            const rtBlock = block as BlockResourcesTrust;
            const stats = (rtBlock.stats ?? []).map((s) => ({
              value: s.value,
              suffix: s.suffix ?? "+",
              label: s.label,
            }));

            return (
              <ResourcesTrustSection
                key={blockKey}
                title={rtBlock.title || ""}
                description={rtBlock.description || ""}
                stats={stats}
              />
            );
          }

          case "book-discovery-call": {
            const bdcBlock = block as BlockBookDiscoveryCall;
            const hostImage =
              resolveMediaUrl(bdcBlock.host?.image) ||
              bdcBlock.host?.imageSrc ||
              "";

            return (
              <BookDiscoveryCallPage
                key={blockKey}
                content={{
                  eyebrow: bdcBlock.eyebrow || "",
                  title: bdcBlock.title || "",
                  description: bdcBlock.description || "",
                  host: {
                    name: bdcBlock.host?.name || "",
                    role: bdcBlock.host?.role || "",
                    image: hostImage,
                    imageAlt:
                      bdcBlock.host?.imageAlt ||
                      resolveMediaAlt(bdcBlock.host?.image, bdcBlock.host?.name || ""),
                  },
                  benefits: bdcBlock.benefits ?? [],
                  calendar: {
                    heading: bdcBlock.calendar?.heading || "",
                    details: bdcBlock.calendar?.details || "",
                    iframeTitle: bdcBlock.calendar?.iframeTitle || "",
                    src: bdcBlock.calendar?.src || "",
                  },
                }}
              />
            );
          }

          case "site-map": {
            const smBlock = block as BlockSiteMap;
            const checkIcon =
              resolveMediaUrl(smBlock.checkIcon) ||
              smBlock.checkIconSrc ||
              undefined;
            const links = (smBlock.links ?? []).map((l) => ({
              label: l.label,
              href: l.href,
              children:
                l.children && l.children.length > 0
                  ? l.children.map((c) => ({ label: c.label, href: c.href }))
                  : undefined,
            }));

            return (
              <SiteMapPage
                key={blockKey}
                title={smBlock.title || ""}
                checkIcon={checkIcon}
                links={links}
              />
            );
          }

          case "privacy-policy": {
            const ppBlock = block as BlockPrivacyPolicy;
            const sectionsData = (ppBlock.sections ?? []).map((sec) => ({
              title: sec.title,
              level: (sec.level === "3" ? 3 : 2) as 2 | 3,
              paragraphs:
                sec.paragraphs && sec.paragraphs.length > 0
                  ? sec.paragraphs
                      .map((p) => (typeof p === "string" ? p : p?.text || ""))
                      .filter(Boolean)
                  : undefined,
              items:
                sec.items && sec.items.length > 0
                  ? sec.items.map((item) =>
                      (item.parts ?? []).map((part) => ({
                        text: part.text,
                        strong: part.strong,
                      })),
                    )
                  : undefined,
            }));

            return (
              <PrivacyPolicyPage
                key={blockKey}
                content={{
                  heroTitle: ppBlock.heroTitle || "",
                  contactLabels: {
                    email: ppBlock.contactLabels?.email || "",
                    phone: ppBlock.contactLabels?.phone || "",
                    address: ppBlock.contactLabels?.address || "",
                  },
                  contact: ppBlock.contact,
                  sections: sectionsData,
                }}
              />
            );
          }

          case "terms-of-service": {
            const tosBlock = block as BlockTermsOfService;
            const sectionsData = (tosBlock.sections ?? []).map((sec) => ({
              title: sec.title,
              paragraphs:
                sec.paragraphs && sec.paragraphs.length > 0
                  ? sec.paragraphs
                      .map((p) => (typeof p === "string" ? p : p?.text || ""))
                      .filter(Boolean)
                  : undefined,
              items:
                sec.items && sec.items.length > 0
                  ? sec.items
                      .map((it) => (typeof it === "string" ? it : it?.text || ""))
                      .filter(Boolean)
                  : undefined,
              closingParagraphs:
                sec.closingParagraphs && sec.closingParagraphs.length > 0
                  ? sec.closingParagraphs
                      .map((p) => (typeof p === "string" ? p : p?.text || ""))
                      .filter(Boolean)
                  : undefined,
            }));

            return (
              <TermsOfServicePage
                key={blockKey}
                content={{
                  heroTitle: tosBlock.heroTitle || "",
                  intro: tosBlock.intro || "",
                  sections: sectionsData,
                  contactEmail: tosBlock.contactEmail || "",
                }}
              />
            );
          }

          case "thank-you": {
            const tyBlock = block as BlockThankYou;
            const phoneIcon =
              resolveMediaUrl(tyBlock.contactPhone?.icon) ||
              tyBlock.contactPhone?.iconSrc ||
              "/assets/thank-you/call-icon.svg";
            const emailIcon =
              resolveMediaUrl(tyBlock.contactEmail?.icon) ||
              tyBlock.contactEmail?.iconSrc ||
              "/assets/thank-you/mail-icon.svg";

            return (
              <ThankYouPage
                key={blockKey}
                buttonPlacement={tyBlock.buttonPlacement || "above-contact"}
                content={{
                  heading: tyBlock.heading || "",
                  descriptionLine1: tyBlock.descriptionLine1 || "",
                  descriptionLine2: tyBlock.descriptionLine2 || "",
                  homeCta: {
                    label: tyBlock.homeCta?.label || "",
                    href: tyBlock.homeCta?.href || "/",
                  },
                  contact: {
                    phone: {
                      label: tyBlock.contactPhone?.label || "",
                      href: tyBlock.contactPhone?.href || "",
                      icon: phoneIcon,
                      iconAlt:
                        tyBlock.contactPhone?.iconAlt ||
                        resolveMediaAlt(
                          tyBlock.contactPhone?.icon,
                          "Call Icon",
                        ),
                    },
                    email: {
                      label: tyBlock.contactEmail?.label || "",
                      href: tyBlock.contactEmail?.href || "",
                      icon: emailIcon,
                      iconAlt:
                        tyBlock.contactEmail?.iconAlt ||
                        resolveMediaAlt(
                          tyBlock.contactEmail?.icon,
                          "Mail Icon",
                        ),
                    },
                  },
                }}
              />
            );
          }

          case "national-locations": {
            const nlBlock = block as BlockNationalLocations;
            const locations = (nlBlock.locations ?? []).map((item) => ({
              region: item.region,
              label: item.label,
              href: item.href,
            }));

            if (locations.length === 0) return null;

            return (
              <NationalLocationsSection
                key={blockKey}
                sectionId={nlBlock.sectionId || undefined}
                content={{
                  eyebrow: nlBlock.eyebrow || undefined,
                  heading: parseTextOrArray(nlBlock.heading),
                  description: nlBlock.description
                    ? parseTextOrArray(nlBlock.description)
                    : undefined,
                  sectionId: nlBlock.sectionId || undefined,
                  items: locations,
                }}
              />
            );
          }

          case "case-studies-archive": {
            const csArchiveBlock = block as BlockCaseStudiesArchive;
            const blockTechs = (csArchiveBlock.technologies ?? [])
              .map((t) => t.label?.trim())
              .filter((v): v is string => Boolean(v));
            const blockInds = (csArchiveBlock.industries ?? [])
              .map((i) => i.label?.trim())
              .filter((v): v is string => Boolean(v));

            return (
              <CaseStudiesListing
                key={blockKey}
                content={{
                  sectionTitle: {
                    eyebrow:
                      csArchiveBlock.eyebrow?.trim() ||
                      caseStudiesContent.sectionTitle.eyebrow,
                    heading:
                      csArchiveBlock.heading?.trim() ||
                      caseStudiesContent.sectionTitle.heading,
                    description:
                      csArchiveBlock.description?.trim() ||
                      caseStudiesContent.sectionTitle.description,
                  },
                  filter: {
                    technologies:
                      blockTechs.length > 0
                        ? blockTechs
                        : caseStudiesContent.filter.technologies,
                    industries:
                      blockInds.length > 0
                        ? blockInds
                        : caseStudiesContent.filter.industries,
                  },
                  items: caseStudiesItems ?? caseStudiesContent.items,
                }}
                ui={{
                  ...caseStudiesUiCopy,
                  searchPlaceholder:
                    csArchiveBlock.ui?.searchPlaceholder?.trim() ||
                    caseStudiesUiCopy.searchPlaceholder,
                  allTechnologies:
                    csArchiveBlock.ui?.allTechnologies?.trim() ||
                    caseStudiesUiCopy.allTechnologies,
                  allIndustries:
                    csArchiveBlock.ui?.allIndustries?.trim() ||
                    caseStudiesUiCopy.allIndustries,
                  clearFilters:
                    csArchiveBlock.ui?.clearFilters?.trim() ||
                    caseStudiesUiCopy.clearFilters,
                  viewCaseStudy:
                    csArchiveBlock.ui?.viewCaseStudy?.trim() ||
                    caseStudiesUiCopy.viewCaseStudy,
                  empty:
                    csArchiveBlock.ui?.empty?.trim() || caseStudiesUiCopy.empty,
                }}
              />
            );
          }

          case "blogs-archive": {
            const bArchiveBlock = block as BlockBlogsArchive;
            const cmsCategories = (bArchiveBlock.categories ?? [])
              .filter((c) => Boolean(c?.label?.trim() && c?.value))
              .map((c) => ({
                label: c.label.trim(),
                value: c.value,
                href: `/blogs/?category=${c.value}`,
              }));

            return (
              <BlogsPage
                key={blockKey}
                allArticles={blogsArchiveProps?.allArticles ?? []}
                query={blogsArchiveProps?.query ?? ""}
                activeCategory={blogsArchiveProps?.activeCategory}
                currentPage={blogsArchiveProps?.currentPage ?? 1}
                pageContent={{
                  heroTitle:
                    bArchiveBlock.heroTitle?.trim() ||
                    blogsPageContent.heroTitle,
                  allCategoryLabel:
                    bArchiveBlock.allCategoryLabel?.trim() ||
                    blogsPageContent.allCategoryLabel,
                  categoriesLabel:
                    bArchiveBlock.categoriesLabel?.trim() ||
                    blogsPageContent.categoriesLabel,
                  categories:
                    cmsCategories.length > 0
                      ? cmsCategories
                      : blogsPageContent.categories,
                  search: {
                    action: blogsPageContent.search.action,
                    label:
                      bArchiveBlock.search?.label?.trim() ||
                      blogsPageContent.search.label,
                    placeholder:
                      bArchiveBlock.search?.placeholder?.trim() ||
                      blogsPageContent.search.placeholder,
                    submitLabel:
                      bArchiveBlock.search?.submitLabel?.trim() ||
                      blogsPageContent.search.submitLabel,
                    noResults:
                      bArchiveBlock.search?.noResults?.trim() ||
                      blogsPageContent.search.noResults,
                  },
                  paginationLabel:
                    bArchiveBlock.paginationLabel?.trim() ||
                    blogsPageContent.paginationLabel,
                }}
              />
            );
          }

          default:
            return null;
        }
      })();

      if (!renderedBlock) return null;

      return (
        <div
          key={blockKey}
          data-block-type={normalizedType}
          data-block-bg={currentBg}
          className={cn(
            shouldRemoveTopPadding &&
              "[&>section]:!pt-0 [&>div>section]:!pt-0 [&>section]:max-[992px]:!pt-0 [&>section]:max-[768px]:!pt-0",
          )}
        >
          {renderedBlock}
        </div>
      );
    })}
    </>
  );
}

export const RenderBlocks = BlockRenderer;
export type RenderBlocksProps = BlockRendererProps;
