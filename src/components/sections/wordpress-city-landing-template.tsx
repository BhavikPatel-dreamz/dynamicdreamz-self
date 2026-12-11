import type { ReactNode } from "react";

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
import { OurDevelopmentProcessSection } from "@/components/sections/our-development-process-section";
import { PortfolioShowcaseSection } from "@/components/sections/portfolio-showcase-section";
import { SplitFaqSection } from "@/components/sections/split-faq-section";
import { TextBoxSection } from "@/components/sections/shopify-plus-agency/text-box-section";
import type { CityTextBoxCopy } from "@/content/common";
import type { IndiaCityLocalSectionCopy } from "@/content/india-city-local-copy";
import type { ClientLogoSliderItem } from "@/components/ui/client-logo-slider";
import type { CityPageCounterContent } from "@/components/sections/city-page-counter-section";
import type { CityWhyChooseBoxesContent } from "@/components/sections/city-why-choose-boxes-section";
import type { OurDevelopmentProcessContent } from "@/components/sections/our-development-process-section";
import type { PortfolioShowcaseItem } from "@/components/sections/portfolio-showcase-section";
import type { FaqAccordionItem } from "@/components/ui/faq-accordion";

export type WordPressCityLandingContent = {
  sectionCopy: {
    faqHeading: string;
  };
  hero: CityPageHeroContent;
  brands: {
    title: string;
    items: readonly ClientLogoSliderItem[];
  };
  counter: CityPageCounterContent;
  process: OurDevelopmentProcessContent;
  whyDynamicDreamz: CityWhyChooseBoxesContent;
  contactCta?: CityTextBoxCopy;
  localContext?: IndiaCityLocalSectionCopy;
  portfolio: {
    eyebrow?: string;
    heading: string | readonly string[];
    description: string | readonly string[];
    items: readonly PortfolioShowcaseItem[];
  };
  testimonials: {
    heading: string | readonly string[];
    description: string | readonly string[];
    eyebrow?: string;
    items: readonly HappyClientTestimonialItem[];
  };
  faqs: readonly FaqAccordionItem[];
  ctaBanner: {
    heading: string;
    ctaLabel: string;
    ctaHref: string;
  };
};

export type WordPressCityLandingTemplateProps = {
  content: WordPressCityLandingContent;
  slug: string;
  faqIdPrefix: string;
  hidePortfolioCta?: boolean;
  children?: ReactNode;
};

export function WordPressCityLandingTemplate({
  content,
  slug,
  faqIdPrefix,
  hidePortfolioCta = false,
  children,
}: WordPressCityLandingTemplateProps) {
  const brandsContent = {
    heading: content.brands.title,
    slug,
  };

  const portfolioContent = {
    eyebrow: content.portfolio.eyebrow,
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
      <CityPageCounterSection
        content={content.counter}
        eyebrowVariant="dash"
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
      />
      <PortfolioShowcaseSection
        cardVariant="ourWorkRefresh"
        columns={4}
        content={portfolioContent}
        eyebrow={content.portfolio.eyebrow}
        headerLayout="split"
        hideCta={hidePortfolioCta}
      />
      <HappyClientSection
        description={content.testimonials.description}
        eyebrow={content.testimonials.eyebrow}
        heading={content.testimonials.heading}
        items={content.testimonials.items}
        variant="client-stories"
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
      <CtaBannerSection
        ctaHref={content.ctaBanner.ctaHref}
        ctaLabel={content.ctaBanner.ctaLabel}
        heading={content.ctaBanner.heading}
      />
      {children}
    </div>
  );
}
