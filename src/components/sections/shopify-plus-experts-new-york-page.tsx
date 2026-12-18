import { HappyClientSection } from "@/components/sections/happy-client-section";
import { FixedPriceCapabilitiesSection } from "@/components/sections/lp/fixed-price-capabilities-section";
import { PartnerCheckHeroSection } from "@/components/sections/lp/partner-check-hero-section";
import { PartnerTierComparisonSection } from "@/components/sections/lp/partner-tier-comparison-section";
import { SampleTaskSection } from "@/components/sections/lp/sample-task-section";
import { TimezoneTradeoffsSection } from "@/components/sections/lp/timezone-tradeoffs-section";
import { PortfolioMarqueeSection } from "@/components/sections/portfolio-marquee-section";
import {
  shopifyPlusExpertsNewYorkCatch,
  shopifyPlusExpertsNewYorkHero,
  shopifyPlusExpertsNewYorkPortfolio,
  shopifyPlusExpertsNewYorkSampleTask,
  shopifyPlusExpertsNewYorkServices,
  shopifyPlusExpertsNewYorkTestimonials,
  shopifyPlusExpertsNewYorkWhy,
} from "@/content/shopify-plus-experts-new-york";

export function ShopifyPlusExpertsNewYorkPage() {
  return (
    <>
      <PartnerCheckHeroSection content={shopifyPlusExpertsNewYorkHero} />
      <PortfolioMarqueeSection content={shopifyPlusExpertsNewYorkPortfolio} />
      <PartnerTierComparisonSection content={shopifyPlusExpertsNewYorkWhy} />
      <TimezoneTradeoffsSection content={shopifyPlusExpertsNewYorkCatch} />
      <FixedPriceCapabilitiesSection
        content={shopifyPlusExpertsNewYorkServices}
      />
      <HappyClientSection
        description={shopifyPlusExpertsNewYorkTestimonials.description}
        eyebrow={shopifyPlusExpertsNewYorkTestimonials.eyebrow}
        heading={shopifyPlusExpertsNewYorkTestimonials.heading}
        headingHighlight={
          shopifyPlusExpertsNewYorkTestimonials.headingHighlight
        }
        items={shopifyPlusExpertsNewYorkTestimonials.items}
        variant="founder-stories"
      />
      <SampleTaskSection content={shopifyPlusExpertsNewYorkSampleTask} />
    </>
  );
}
