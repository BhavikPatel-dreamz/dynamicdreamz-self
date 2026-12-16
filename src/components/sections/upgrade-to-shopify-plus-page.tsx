import { AiEmpoweredDeliverySection } from "@/components/sections/ai-empowered-delivery-section";
import { CtaBannerSection } from "@/components/sections/cta-banner-section";
import { IndustryBrandsSection } from "@/components/sections/industry/industry-brands-section";
import { OurDevelopmentProcessSection } from "@/components/sections/our-development-process-section";
import { PortfolioShowcaseSection } from "@/components/sections/portfolio-showcase-section";
import { ServiceHeroVideoSection } from "@/components/sections/service-hero-video-section";
import { ServicesCaseStudiesSection } from "@/components/sections/services-case-studies-section";
import { PricingTableSection } from "@/components/sections/shopify-plus-agency/pricing-table-section";
import { SplitFaqSection } from "@/components/sections/split-faq-section";
import { ThemeCustomizationServicesSection } from "@/components/sections/theme-customization-services-section";
import { ShopifyPlusServiceIcon } from "@/components/sections/upgrade-to-shopify-plus/shopify-plus-services-icons";
import { WhyChooseShopifyMigrationSection } from "@/components/sections/why-choose-shopify-migration-section";
import { longServiceCtaBanners } from "@/content/common";
import {
  upgradeShopifyPlusAdvantage,
  upgradeShopifyPlusBrands,
  upgradeShopifyPlusCaseStudies,
  upgradeShopifyPlusFaqCopy,
  upgradeShopifyPlusFaqs,
  upgradeShopifyPlusHero,
  upgradeShopifyPlusKeepWhatWorks,
  upgradeShopifyPlusPortfolio,
  upgradeShopifyPlusPricing,
  upgradeShopifyPlusTurnCapabilities,
  upgradeShopifyPlusWhatWeImplement,
  upgradeShopifyPlusWhenPlusMakesSense,
  upgradeShopifyPlusWhyWorkWithUs,
} from "@/content/upgrade-to-shopify-plus";

export function UpgradeToShopifyPlusPage() {
  const whenPlusMakesSenseBoxes = upgradeShopifyPlusWhenPlusMakesSense.boxes.map((box) => ({
    icon: <ShopifyPlusServiceIcon name={box.iconName} />,
    title: box.title,
    description: box.description,
  }));

  const whatWeImplementBoxes = upgradeShopifyPlusWhatWeImplement.boxes.map((box) => ({
    icon: <ShopifyPlusServiceIcon name={box.iconName} />,
    title: box.title,
    description: box.description,
  }));

  return (
    <div>
      {/* 1. Hero */}
      <ServiceHeroVideoSection
        content={upgradeShopifyPlusHero}
        titleAccentTag="span"
        titleAccentClassName="text-[#ad5151] font-normal not-italic"
      />

      {/* 2. Trusted by Leading Brands */}
      <IndustryBrandsSection
        content={{ slug: "upgrade-to-shopify-plus" }}
        heading={upgradeShopifyPlusBrands.heading}
        items={upgradeShopifyPlusBrands.items}
      />

      {/* 3. Keep what works. Upgrade the capabilities that matter. */}
      <AiEmpoweredDeliverySection
        content={upgradeShopifyPlusKeepWhatWorks}
        variant="dark-green"
      />

      {/* 4. When Shopify Plus Makes Sense */}
      <ThemeCustomizationServicesSection
        content={{
          eyebrow: upgradeShopifyPlusWhenPlusMakesSense.eyebrow,
          heading: upgradeShopifyPlusWhenPlusMakesSense.heading,
          description: upgradeShopifyPlusWhenPlusMakesSense.description,
          boxes: whenPlusMakesSenseBoxes,
        }}
        id="plus-fit"
        variant="yellow"
      />

      {/* 5. Why Upgrade to Shopify Plus? / Advantages */}
      <OurDevelopmentProcessSection isBgTransparent content={upgradeShopifyPlusAdvantage} />

      {/* 6. What Dynamic Dreamz can implement after the decision to upgrade */}
      <ThemeCustomizationServicesSection
        content={{
          eyebrow: upgradeShopifyPlusWhatWeImplement.eyebrow,
          heading: upgradeShopifyPlusWhatWeImplement.heading,
          description: upgradeShopifyPlusWhatWeImplement.description,
          boxes: whatWeImplementBoxes,
        }}
        id="plus-services"
        variant="green"
      />

      <CtaBannerSection {...longServiceCtaBanners.upgradeToShopifyPlus} />

      {/* 7. Turn Plus capabilities into practical workflows */}
      <AiEmpoweredDeliverySection
        content={upgradeShopifyPlusTurnCapabilities}
        variant="default"
      />

      {/* 8. Why work with us on a Shopify Plus upgrade? */}
      <WhyChooseShopifyMigrationSection
        content={upgradeShopifyPlusWhyWorkWithUs}
        id="why-work-with-us"
      />

      {/* 9. Case Studies: Selected work where Shopify supports more complex commerce */}
      <ServicesCaseStudiesSection
        eyebrow={upgradeShopifyPlusCaseStudies.eyebrow}
        heading={upgradeShopifyPlusCaseStudies.heading}
        description={upgradeShopifyPlusCaseStudies.description}
        items={upgradeShopifyPlusCaseStudies.items}
      />

      {/* 10. Portfolio: Selected Shopify Experience */}
      <PortfolioShowcaseSection
        cardVariant="ourWorkRefresh"
        columns={4}
        content={upgradeShopifyPlusPortfolio}
        headerLayout="split"
        hideCta={false}
        sectionId="our_work"
      />

      {/* 11. Flexible Shopify Engagements */}
      <PricingTableSection content={upgradeShopifyPlusPricing} />

      {/* 12. Questions growing Shopify brands ask before moving to Plus */}
      <SplitFaqSection
        eyebrow={upgradeShopifyPlusFaqCopy.eyebrow}
        heading={upgradeShopifyPlusFaqCopy.heading}
        idPrefix="upgrade-shopify-plus-faq"
        items={upgradeShopifyPlusFaqs}
      />
    </div>
  );
}
