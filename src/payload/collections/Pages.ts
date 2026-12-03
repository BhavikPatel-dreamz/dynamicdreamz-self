import type { CollectionConfig, TextFieldSingleValidation } from "payload";
import { ContactHeroBlock } from "@/payload/blocks/ContactHeroBlock";
import { ContactFormBlock } from "@/payload/blocks/ContactFormBlock";
import { FormBlock } from "@/payload/blocks/FormBlock";
import { ContactOfficesBlock } from "@/payload/blocks/ContactOfficesBlock";
import { ContactDetailsBlock } from "@/payload/blocks/ContactDetailsBlock";
import { RequestQuoteHeroBlock } from "@/payload/blocks/RequestQuoteHeroBlock";
import { CareerApplyBlock } from "@/payload/blocks/CareerApplyBlock";
import { ServiceHeroBlock } from "@/payload/blocks/ServiceHeroBlock";
import { BrandPartnersBlock } from "@/payload/blocks/BrandPartnersBlock";
import { FaqAccordionBlock } from "@/payload/blocks/FaqAccordionBlock";
import { CtaBannerBlock } from "@/payload/blocks/CtaBannerBlock";
import { TestimonialsCarouselBlock } from "@/payload/blocks/TestimonialsCarouselBlock";
import { ServicesGridBlock } from "@/payload/blocks/ServicesGridBlock";
import { PortfolioShowcaseBlock } from "@/payload/blocks/PortfolioShowcaseBlock";
import { ProofStatsBlock } from "@/payload/blocks/ProofStatsBlock";
import { ProcessTimelineBlock } from "@/payload/blocks/ProcessTimelineBlock";
import { PricingTableBlock } from "@/payload/blocks/PricingTableBlock";
import { AboutTimelineBlock } from "@/payload/blocks/AboutTimelineBlock";
import { AboutFoundersBlock } from "@/payload/blocks/AboutFoundersBlock";
import { LifeGalleryBlock } from "@/payload/blocks/LifeGalleryBlock";
import { OurWorkProjectsBlock } from "@/payload/blocks/OurWorkProjectsBlock";
import { HoursComparisonBlock } from "@/payload/blocks/HoursComparisonBlock";
import { CroBarriersBlock } from "@/payload/blocks/CroBarriersBlock";
import { EvaluationFrameworkBlock } from "@/payload/blocks/EvaluationFrameworkBlock";
import { WhiteLabelDeliveryBlock } from "@/payload/blocks/WhiteLabelDeliveryBlock";
import { B2bArchitectureBlock } from "@/payload/blocks/B2bArchitectureBlock";
import { ResourcesHubBlock } from "@/payload/blocks/ResourcesHubBlock";
import { ThemeFeaturesBannerBlock } from "@/payload/blocks/ThemeFeaturesBannerBlock";
import { AiEmpoweredDeliveryBlock } from "@/payload/blocks/AiEmpoweredDeliveryBlock";
import { ShopifyPlusAgencySplitBlock } from "@/payload/blocks/ShopifyPlusAgencySplitBlock";
import { CommerceSolutionsAccordionBlock } from "@/payload/blocks/CommerceSolutionsAccordionBlock";
import { SelectedWorkVideoBlock } from "@/payload/blocks/SelectedWorkVideoBlock";
import { InsightsBlogGridBlock } from "@/payload/blocks/InsightsBlogGridBlock";
import { CredentialTabsBlock } from "@/payload/blocks/CredentialTabsBlock";
import { PartnerDirectoryProofBlock } from "@/payload/blocks/PartnerDirectoryProofBlock";
import { ShopifyCroAssessmentBlock } from "@/payload/blocks/ShopifyCroAssessmentBlock";
import { ShopifySupportScenariosBlock } from "@/payload/blocks/ShopifySupportScenariosBlock";
import { AboutStoryBlock } from "@/payload/blocks/AboutStoryBlock";
import { AboutValuesBlock } from "@/payload/blocks/AboutValuesBlock";
import { LifeCultureHiringBlock } from "@/payload/blocks/LifeCultureHiringBlock";
import { CareerOpportunitiesBlock } from "@/payload/blocks/CareerOpportunitiesBlock";
import { ShopifyHoursTasksBlock } from "@/payload/blocks/ShopifyHoursTasksBlock";
import { MobileAppComparisonBlock } from "@/payload/blocks/MobileAppComparisonBlock";
import { SeoSafeMigrationBlock } from "@/payload/blocks/SeoSafeMigrationBlock";
import { ThemeCustomizationApproachBlock } from "@/payload/blocks/ThemeCustomizationApproachBlock";
import { MigrationProcessBlock } from "@/payload/blocks/MigrationProcessBlock";
import { IndustryCustomDevelopmentBlock } from "@/payload/blocks/IndustryCustomDevelopmentBlock";
import { ShopifyAppBenefitsBlock } from "@/payload/blocks/ShopifyAppBenefitsBlock";
import { ShopifyMobileAppDtcBlock } from "@/payload/blocks/ShopifyMobileAppDtcBlock";
import { ShopifyMobileAppExperienceBlock } from "@/payload/blocks/ShopifyMobileAppExperienceBlock";
import { MobileAppWorkBlock } from "@/payload/blocks/MobileAppWorkBlock";
import { TextBoxBlock } from "@/payload/blocks/TextBoxBlock";
import { ArchitecturePatternsBlock } from "@/payload/blocks/ArchitecturePatternsBlock";
import { TechKeywordsBlock } from "@/payload/blocks/TechKeywordsBlock";
import { ShopifyAppsDirectoryBlock } from "@/payload/blocks/ShopifyAppsDirectoryBlock";
import { RisksShopifyTopicsBlock } from "@/payload/blocks/RisksShopifyTopicsBlock";
import { DesignReasonsBlock } from "@/payload/blocks/DesignReasonsBlock";
import { WhiteLabelServicesBlock } from "@/payload/blocks/WhiteLabelServicesBlock";
import { WhiteLabelStatsBlock } from "@/payload/blocks/WhiteLabelStatsBlock";
import { WhiteLabelWhyBlock } from "@/payload/blocks/WhiteLabelWhyBlock";
import { ShopifyB2bSmartB2bBlock } from "@/payload/blocks/ShopifyB2bSmartB2bBlock";
import { VerifiedKnowledgeBlock } from "@/payload/blocks/VerifiedKnowledgeBlock";
import { CertifiedAgencySupportBlock } from "@/payload/blocks/CertifiedAgencySupportBlock";
import { CertifiedServicesBlock } from "@/payload/blocks/CertifiedServicesBlock";
import { ShopifyCroRevenueImpactBlock } from "@/payload/blocks/ShopifyCroRevenueImpactBlock";
import { ShopifyCroServicesBlock } from "@/payload/blocks/ShopifyCroServicesBlock";
import { ShopifyCroProcessBlock } from "@/payload/blocks/ShopifyCroProcessBlock";
import { ShopifyCroWhyBlock } from "@/payload/blocks/ShopifyCroWhyBlock";
import { ShopifyCroEngagementBlock } from "@/payload/blocks/ShopifyCroEngagementBlock";
import { ShopifyTeamBehindItBlock } from "@/payload/blocks/ShopifyTeamBehindItBlock";
import { HowAgenciesUseBlock } from "@/payload/blocks/HowAgenciesUseBlock";
import { AboutTeamBlock } from "@/payload/blocks/AboutTeamBlock";
import { OurWorkCaseStudiesBlock } from "@/payload/blocks/OurWorkCaseStudiesBlock";
import { ResourcesBlogBlock } from "@/payload/blocks/ResourcesBlogBlock";
import { ResourcesStoryBlock } from "@/payload/blocks/ResourcesStoryBlock";
import { ResourcesTrustBlock } from "@/payload/blocks/ResourcesTrustBlock";
import { BookDiscoveryCallBlock } from "@/payload/blocks/BookDiscoveryCallBlock";
import { SiteMapBlock } from "@/payload/blocks/SiteMapBlock";
import { PrivacyPolicyBlock } from "@/payload/blocks/PrivacyPolicyBlock";
import { TermsOfServiceBlock } from "@/payload/blocks/TermsOfServiceBlock";
import { ThankYouBlock } from "@/payload/blocks/ThankYouBlock";
import { NationalLocationsBlock } from "@/payload/blocks/NationalLocationsBlock";
import { previewDraftPath } from "@/lib/preview-url";
import { safeRevalidatePath } from "@/lib/revalidate";

const validatePageSlug: TextFieldSingleValidation = (value) => {
  if (typeof value !== "string" || !value.trim()) {
    return "Slug is required.";
  }
  const cleaned = value.trim().replace(/^\/+|\/+$/g, "");
  if (cleaned === "index") {
    return 'The "index" slug is reserved. Use "home" for the homepage (/).';
  }
  return true;
};

export const Pages: CollectionConfig = {
  slug: "pages",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "slug", "updatedAt"],
    livePreview: {
      url: ({ data }) => {
        const rawSlug = typeof data?.slug === "string" ? data.slug.trim() : "";
        const slug = rawSlug.replace(/^\/+|\/+$/g, "");
        const path = !slug || slug === "home" ? "/" : `/${slug}/`;
        return previewDraftPath(path, slug || "home");
      },
    },
    preview: (doc) => {
      const rawSlug = typeof doc?.slug === "string" ? doc.slug.trim() : "";
      const slug = rawSlug.replace(/^\/+|\/+$/g, "");
      const path = !slug || slug === "home" ? "/" : `/${slug}/`;
      return previewDraftPath(path, slug || "home");
    },
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [
      ({ doc, previousDoc }) => {
        if (doc?.slug) {
          const routePath = doc.slug === "home" ? "/" : `/${doc.slug}/`;
          safeRevalidatePath(routePath);
        }
        if (previousDoc?.slug && previousDoc.slug !== doc?.slug) {
          const prevRoutePath =
            previousDoc.slug === "home" ? "/" : `/${previousDoc.slug}/`;
          safeRevalidatePath(prevRoutePath);
        }
      },
    ],
    afterDelete: [
      ({ doc }) => {
        if (doc?.slug) {
          const routePath = doc.slug === "home" ? "/" : `/${doc.slug}/`;
          safeRevalidatePath(routePath);
        }
      },
    ],
  },
  fields: [
    { name: "title", type: "text", required: true },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      validate: validatePageSlug,
    },
    {
      name: "sections",
      type: "blocks",
      label: "Page Layout Sections (Drag & Drop)",
      blocks: [
        ServiceHeroBlock,
        BrandPartnersBlock,
        FaqAccordionBlock,
        CtaBannerBlock,
        TestimonialsCarouselBlock,
        ServicesGridBlock,
        PortfolioShowcaseBlock,
        ProofStatsBlock,
        ProcessTimelineBlock,
        PricingTableBlock,
        ContactHeroBlock,
        ContactFormBlock,
        FormBlock,
        ContactOfficesBlock,
        ContactDetailsBlock,
        RequestQuoteHeroBlock,
        CareerApplyBlock,
        AboutTimelineBlock,
        AboutFoundersBlock,
        LifeGalleryBlock,
        OurWorkProjectsBlock,
        HoursComparisonBlock,
        CroBarriersBlock,
        EvaluationFrameworkBlock,
        WhiteLabelDeliveryBlock,
        B2bArchitectureBlock,
        ResourcesHubBlock,
        ThemeFeaturesBannerBlock,
        AiEmpoweredDeliveryBlock,
        ShopifyPlusAgencySplitBlock,
        CommerceSolutionsAccordionBlock,
        SelectedWorkVideoBlock,
        InsightsBlogGridBlock,
        CredentialTabsBlock,
        PartnerDirectoryProofBlock,
        ShopifyCroAssessmentBlock,
        ShopifySupportScenariosBlock,
        AboutStoryBlock,
        AboutValuesBlock,
        LifeCultureHiringBlock,
        CareerOpportunitiesBlock,
        ShopifyHoursTasksBlock,
        MobileAppComparisonBlock,
        SeoSafeMigrationBlock,
        ThemeCustomizationApproachBlock,
        MigrationProcessBlock,
        IndustryCustomDevelopmentBlock,
        ShopifyAppBenefitsBlock,
        ShopifyMobileAppDtcBlock,
        ShopifyMobileAppExperienceBlock,
        MobileAppWorkBlock,
        TextBoxBlock,
        ArchitecturePatternsBlock,
        TechKeywordsBlock,
        ShopifyAppsDirectoryBlock,
        RisksShopifyTopicsBlock,
        DesignReasonsBlock,
        WhiteLabelServicesBlock,
        WhiteLabelStatsBlock,
        WhiteLabelWhyBlock,
        ShopifyB2bSmartB2bBlock,
        VerifiedKnowledgeBlock,
        CertifiedAgencySupportBlock,
        CertifiedServicesBlock,
        ShopifyCroRevenueImpactBlock,
        ShopifyCroServicesBlock,
        ShopifyCroProcessBlock,
        ShopifyCroWhyBlock,
        ShopifyCroEngagementBlock,
        ShopifyTeamBehindItBlock,
        HowAgenciesUseBlock,
        AboutTeamBlock,
        OurWorkCaseStudiesBlock,
        ResourcesBlogBlock,
        ResourcesStoryBlock,
        ResourcesTrustBlock,
        BookDiscoveryCallBlock,
        SiteMapBlock,
        PrivacyPolicyBlock,
        TermsOfServiceBlock,
        ThankYouBlock,
        NationalLocationsBlock,
      ],
    },
    {
      name: "seo",
      type: "group",
      fields: [
        { name: "metaTitle", type: "text" },
        { name: "metaDescription", type: "textarea" },
        {
          name: "canonicalUrl",
          type: "text",
          label: "Canonical Path / Slug (e.g. /beauty-cosmetics)",
          admin: {
            description: "Stores only the relative page path (e.g. /beauty-cosmetics/). Domains like https://www.dynamicdreamz.com or localhost are automatically stripped.",
            placeholder: "/page-slug/",
          },
          hooks: {
            beforeChange: [
              ({ value, data }) => {
                if (!value) {
                  const slug = typeof data?.slug === "string" ? data.slug.trim().replace(/^\/+|\/+$/g, "") : "";
                  return slug ? (slug === "home" ? "/" : `/${slug}/`) : "/";
                }
                let cleaned = String(value).trim();
                if (cleaned.startsWith("http://") || cleaned.startsWith("https://")) {
                  try {
                    const u = new URL(cleaned);
                    cleaned = u.pathname || "/";
                  } catch {
                    cleaned = cleaned.replace(/^https?:\/\/[^/]+/i, "") || "/";
                  }
                }
                const normalized = cleaned.startsWith("/") ? cleaned : `/${cleaned}/`;
                return normalized === "/" ? "/" : normalized.endsWith("/") ? normalized : `${normalized}/`;
              },
            ],
          },
        },
        { name: "metaImage", type: "upload", relationTo: "media" },
        {
          name: "preventIndexing",
          type: "checkbox",
          defaultValue: false,
          label: "Prevent Search Indexing (noindex, nofollow)",
        },
      ],
    },
  ],
};
