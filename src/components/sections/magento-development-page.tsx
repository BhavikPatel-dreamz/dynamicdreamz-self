import { AgencyServicesSection } from "@/components/sections/agency-services-section";
import { CityPageHeroSection } from "@/components/sections/city-page-hero-section";
import { WhiteLabelPartnerSection } from "@/components/sections/home/white-label-partner-section";
import { IndustryBrandsSection } from "@/components/sections/industry/industry-brands-section";
import { MagentoServiceIcon } from "@/components/sections/magento/magento-service-icons";
import { PortfolioShowcaseSection } from "@/components/sections/portfolio-showcase-section";
import { EvaluationFrameworkSection } from "@/components/sections/shopify-plus-agency/evaluation-framework-section";
import { HappyClientSection } from "@/components/sections/happy-client-section";
import { PricingTableSection } from "@/components/sections/shopify-plus-agency/pricing-table-section";
import { SplitFaqSection } from "@/components/sections/split-faq-section";
import { ThemeCustomizationApproachSection } from "@/components/sections/theme-customization-approach-section";
import { ThemeCustomizationServicesSection } from "@/components/sections/theme-customization-services-section";
import {
  magentoDevelopmentApproach,
  magentoDevelopmentBrands,
  magentoDevelopmentCapabilities,
  magentoDevelopmentEngagements,
  magentoDevelopmentFaqs,
  magentoDevelopmentHero,
  magentoDevelopmentHyva,
  magentoDevelopmentMigrationBanner,
  magentoDevelopmentPortfolio,
  magentoDevelopmentServices,
  magentoDevelopmentTestimonials,
} from "@/content/magento-development";

export function MagentoDevelopmentPage() {
  const servicesContent = {
    ...magentoDevelopmentServices,
    items: magentoDevelopmentServices.items.map((item) => ({
      ...item,
      iconSvg: item.iconKey ? (
        <MagentoServiceIcon name={item.iconKey} />
      ) : undefined,
    })),
  };

  return (
    <div>
      <CityPageHeroSection
        content={magentoDevelopmentHero}
      />
      <IndustryBrandsSection
        content={{ slug: "magento-development" }}
        heading={magentoDevelopmentBrands.title}
        items={magentoDevelopmentBrands.items}
      />
      <WhiteLabelPartnerSection
        variant="flex-wrap"
        headingId="moving-off-magento-title"
        content={{
          title: magentoDevelopmentMigrationBanner.heading,
          description: magentoDevelopmentMigrationBanner.description,
          ctaLabel: magentoDevelopmentMigrationBanner.ctaLabel,
          ctaHref: magentoDevelopmentMigrationBanner.ctaHref,
        }}
      />
      <AgencyServicesSection
        cardVariant="services-box"
        columns={2}
        content={servicesContent}
        headerLayout="split"
        hideCta
        id="services"
      />
      <EvaluationFrameworkSection
        content={magentoDevelopmentCapabilities}
        id="magento-capabilities"
      />
      <ThemeCustomizationServicesSection
        boxLayout="bordered-flat"
        content={magentoDevelopmentHyva}
        id="hyva-development"
        variant="yellow"
      />
      <ThemeCustomizationApproachSection
        content={magentoDevelopmentApproach}
        id="choose_approach"
        variant="bordered-prose"
      />
      <PricingTableSection content={magentoDevelopmentEngagements} />
      <PortfolioShowcaseSection
        cardVariant="ourWorkRefresh"
        columns={4}
        content={magentoDevelopmentPortfolio}
        eyebrow={magentoDevelopmentPortfolio.eyebrow}
        headerLayout="split"
        sectionId="our_work"
      />
      <HappyClientSection
        description={magentoDevelopmentTestimonials.description}
        heading={magentoDevelopmentTestimonials.heading}
        items={magentoDevelopmentTestimonials.items}
      />
      <SplitFaqSection
        idPrefix="magento-dev-faq"
        items={magentoDevelopmentFaqs}
      />
    </div>
  );
}
