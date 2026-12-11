import type { ReactNode } from "react";

import { AgencyServicesSection } from "@/components/sections/agency-services-section";
import {
  AiEmpoweredDeliverySection,
  type AiEmpoweredDeliveryContent,
} from "@/components/sections/ai-empowered-delivery-section";
import { CityPageCounterSection } from "@/components/sections/city-page-counter-section";
import {
  CityPageHeroSection,
  type CityPageHeroContent,
} from "@/components/sections/city-page-hero-section";
import { CityWhyChooseBoxesSection } from "@/components/sections/city-why-choose-boxes-section";
import { CtaBannerSection } from "@/components/sections/cta-banner-section";
import {
  HappyClientSection,
  type HappyClientTestimonialItem,
} from "@/components/sections/happy-client-section";
import { IndustryBrandsSection } from "@/components/sections/industry/industry-brands-section";
import {
  NationalLocationsSection,
  type NationalLocationsContent,
} from "@/components/sections/national-locations-section";
import { OurDevelopmentProcessSection } from "@/components/sections/our-development-process-section";
import { PortfolioShowcaseSection } from "@/components/sections/portfolio-showcase-section";
import { SplitFaqSection } from "@/components/sections/split-faq-section";
import { TextBoxSection } from "@/components/sections/shopify-plus-agency/text-box-section";
import {
  WhyChooseShopifyMigrationSection,
  type WhyChooseMigrationContent,
} from "@/components/sections/why-choose-shopify-migration-section";
import type { CityTextBoxCopy } from "@/content/common";
import type { IndiaCityLocalSectionCopy } from "@/content/india-city-local-copy";
import type { ClientLogoSliderItem } from "@/components/ui/client-logo-slider";
import type { CityPageCounterContent } from "@/components/sections/city-page-counter-section";
import type { CityWhyChooseBoxesContent } from "@/components/sections/city-why-choose-boxes-section";
import type { AgencyServicesContent } from "@/components/sections/agency-services-section";
import type { OurDevelopmentProcessContent } from "@/components/sections/our-development-process-section";
import type { PortfolioShowcaseItem } from "@/components/sections/portfolio-showcase-section";
import type { FaqAccordionItem } from "@/components/ui/faq-accordion";

export type ShopifyCityLandingContent = {
  sectionCopy: {
    faqHeading: string;
    portfolioCta: string;
    portfolioEyebrow: string;
    testimonialsEyebrow: string;
  };
  hero: CityPageHeroContent;
  brands: {
    title: string;
    items: readonly ClientLogoSliderItem[];
  };
  counter?: CityPageCounterContent;
  officeTeam?: AiEmpoweredDeliveryContent;
  locations?: NationalLocationsContent;
  whyChoose: CityWhyChooseBoxesContent & { columns?: 3 | 4 | 5 };
  services: AgencyServicesContent;
  process: OurDevelopmentProcessContent;
  whyDynamicDreamz: CityWhyChooseBoxesContent;
  whyChooseMigration?: WhyChooseMigrationContent;
  contactCta?: CityTextBoxCopy;
  localContext?: IndiaCityLocalSectionCopy;
  portfolio: {
    heading: string | readonly string[];
    description: string | readonly string[];
    items: readonly PortfolioShowcaseItem[];
    ctaHref?: string;
  };
  testimonials: {
    heading: string | readonly string[];
    description: string | readonly string[];
    items: readonly HappyClientTestimonialItem[];
  };
  faqs: readonly FaqAccordionItem[];
  ctaBanner?: {
    heading: string;
    ctaLabel: string;
    ctaHref: string;
  };
};

export type ShopifyCityLandingTemplateProps = {
  content: ShopifyCityLandingContent;
  slug: string;
  faqIdPrefix: string;
  children?: ReactNode;
};

export function ShopifyCityLandingTemplate({
  content,
  slug,
  faqIdPrefix,
  children,
}: ShopifyCityLandingTemplateProps) {
  const brandsContent = {
    heading: content.brands.title,
    slug,
  };

  const portfolioContent = {
    heading: content.portfolio.heading,
    description: content.portfolio.description,
    items: content.portfolio.items,
  };

  return (
    <div>
      <CityPageHeroSection content={content.hero} />
      <IndustryBrandsSection
        content={brandsContent}
        heading={content.brands.title}
        items={content.brands.items}
        density="compact"
      />
      {content.officeTeam ? (
        <AiEmpoweredDeliverySection
          content={content.officeTeam}
          variant="dark-green"
        />
      ) : content.counter ? (
        <CityPageCounterSection
          content={content.counter}
          eyebrowVariant="dash"
        />
      ) : null}
      {content.locations ? (
        <NationalLocationsSection content={content.locations} />
      ) : null}
      <CityWhyChooseBoxesSection
        columns={content.whyChoose.columns ?? 5}
        content={content.whyChoose}
        eyebrowVariant="dash"
      />
      <AgencyServicesSection
        cardVariant="services-box"
        className="pb-20"
        columns={2}
        content={content.services}
        eyebrow={content.services.eyebrow}
        hideCta={true}
        id="services"
        showDescription={true}
      />
      <OurDevelopmentProcessSection
        content={content.process}
        eyebrowVariant="dash"
      />
      {content.localContext ? (
        <TextBoxSection
          heading={content.localContext.heading}
          paragraphs={[content.localContext.paragraph]}
          variant="green"
        />
      ) : null}
      <CityWhyChooseBoxesSection
        columns={3}
        content={content.whyDynamicDreamz}
        eyebrowVariant="dash"
        theme="white"
        className={content.whyChooseMigration && "!py-20 !max-[992px]:py-15 !max-[768px]:py-10"}
      />
      {content.whyChooseMigration ? (
        <WhyChooseShopifyMigrationSection
          content={content.whyChooseMigration}
        />
      ) : null}
      <PortfolioShowcaseSection
        cardVariant="ourWorkRefresh"
        columns={4}
        content={portfolioContent}
        ctaHref={content.portfolio.ctaHref}
        ctaLabel={content.sectionCopy.portfolioCta}
        eyebrow={content.sectionCopy.portfolioEyebrow}
        headerLayout="split"
      />
      <HappyClientSection
        description={content.testimonials.description}
        eyebrow={content.sectionCopy.testimonialsEyebrow}
        heading={content.testimonials.heading}
        items={content.testimonials.items}
      />
      <SplitFaqSection
        heading={content.sectionCopy.faqHeading}
        idPrefix={faqIdPrefix}
        items={content.faqs}
      />
      {content.contactCta ? (
        <TextBoxSection
          hasBottomPadding
          heading={content.contactCta.heading}
          paragraphs={content.contactCta.paragraphs}
          variant={content.contactCta.variant}
        />
      ) : null}
      {content.ctaBanner ? (
        <CtaBannerSection
          ctaHref={content.ctaBanner.ctaHref}
          ctaLabel={content.ctaBanner.ctaLabel}
          heading={content.ctaBanner.heading}
        />
      ) : null}
      {children}
    </div>
  );
}
