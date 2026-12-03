import { ShopifyCityLandingTemplate } from "@/components/sections/shopify-city-landing-template";
import { shopifyDevelopmentAhmedabadContent } from "@/content/shopify-development-in-ahmedabad";
import { shopifyDevelopmentChennaiContent } from "@/content/shopify-development-company-in-chennai";
import { shopifyDevelopmentBangaloreContent } from "@/content/shopify-development-in-bangalore";
import { shopifyDevelopmentBarcelonaContent } from "@/content/shopify-development-in-barcelona-spain";
import { shopifyDevelopmentDelhiContent } from "@/content/shopify-development-in-delhi";
import { shopifyDevelopmentHyderabadContent } from "@/content/shopify-development-in-hyderabad";
import { shopifyDevelopmentLosAngelesContent } from "@/content/shopify-development-in-los-angeles";
import { shopifyDevelopmentMiamiContent } from "@/content/shopify-development-in-miami";
import { shopifyDevelopmentMumbaiContent } from "@/content/shopify-development-in-mumbai";
import { shopifyDevelopmentNewYorkContent } from "@/content/shopify-development-in-new-york";
import { shopifyDevelopmentPuneContent } from "@/content/shopify-development-in-pune";
import { shopifyDevelopmentSuratContent } from "@/content/shopify-development-in-surat";
import { shopifyDevelopmentTexasContent } from "@/content/shopify-development-in-texas";
import { shopifyDevelopmentMelbourneContent } from "@/content/shopify-development-in-melbourne";
import { shopifyDevelopmentBrisbaneContent } from "@/content/shopify-development-in-brisbane";
import { shopifyDevelopmentLondonContent } from "@/content/shopify-development-in-london";
import { shopifyDevelopmentPerthContent } from "@/content/shopify-development-in-perth";
import { shopifyDevelopmentSydneyContent } from "@/content/shopify-development-in-sydney";
import { shopifyDevelopmentChicagoContent } from "@/content/shopify-development-in-chicago";
import { shopifyDevelopmentSanFranciscoContent } from "@/content/shopify-development-in-san-francisco";
import { shopifyDevelopmentUsaContent } from "@/content/shopify-development-usa";
import { pageMetadata } from "@/data/seo";
import {
  createShopifyDevelopmentInAhmedabadPageSchema,
  createShopifyDevelopmentCompanyInChennaiPageSchema,
  createShopifyDevelopmentInBangalorePageSchema,
  createShopifyDevelopmentBarcelonaPageSchema,
  createShopifyDevelopmentInDelhiPageSchema,
  createShopifyDevelopmentInHyderabadPageSchema,
  createShopifyDevelopmentInLosAngelesPageSchema,
  createShopifyDevelopmentInMiamiPageSchema,
  createShopifyDevelopmentInMumbaiPageSchema,
  createShopifyDevelopmentInNewYorkPageSchema,
  createShopifyDevelopmentInPunePageSchema,
  createShopifyDevelopmentInSuratPageSchema,
  createShopifyDevelopmentInTexasPageSchema,
  createShopifyDevelopmentInMelbournePageSchema,
  createShopifyDevelopmentInBrisbanePageSchema,
  createShopifyDevelopmentInLondonPageSchema,
  createShopifyDevelopmentInPerthPageSchema,
  createShopifyDevelopmentInSydneyPageSchema,
  createShopifyDevelopmentInChicagoPageSchema,
  createShopifyDevelopmentInSanFranciscoPageSchema,
  createShopifyDevelopmentUsaPageSchema,
} from "@/lib/schema";
import type { ServicePageEntry } from "@/lib/registry/types";

export const shopifyCitiesRegistry: readonly ServicePageEntry[] = [
  {
    slug: "shopify-development-in-ahmedabad",
    metadata: pageMetadata.shopifyDevelopmentInAhmedabad,
    getSchema: createShopifyDevelopmentInAhmedabadPageSchema,
    render: () => (
      <ShopifyCityLandingTemplate
        content={shopifyDevelopmentAhmedabadContent}
        faqIdPrefix="ahmedabad-faq"
        slug="shopify-development-in-ahmedabad"
      />
    ),
  },
  {
    slug: "shopify-development-company-in-chennai",
    metadata: pageMetadata.shopifyDevelopmentCompanyInChennai,
    getSchema: createShopifyDevelopmentCompanyInChennaiPageSchema,
    render: () => (
      <ShopifyCityLandingTemplate
        content={shopifyDevelopmentChennaiContent}
        faqIdPrefix="chennai-faq"
        slug="shopify-development-company-in-chennai"
      />
    ),
  },
  {
    slug: "shopify-development-in-bangalore",
    metadata: pageMetadata.shopifyDevelopmentInBangalore,
    getSchema: createShopifyDevelopmentInBangalorePageSchema,
    render: () => (
      <ShopifyCityLandingTemplate
        content={shopifyDevelopmentBangaloreContent}
        faqIdPrefix="bangalore-faq"
        slug="shopify-development-in-bangalore"
      />
    ),
  },
  {
    slug: "shopify-development-in-barcelona-spain",
    metadata: pageMetadata.shopifyDevelopmentBarcelona,
    getSchema: createShopifyDevelopmentBarcelonaPageSchema,
    render: () => (
      <ShopifyCityLandingTemplate
        content={shopifyDevelopmentBarcelonaContent}
        faqIdPrefix="barcelona-spain-faq"
        slug="shopify-development-in-barcelona-spain"
      />
    ),
  },
  {
    slug: "shopify-development-in-delhi",
    metadata: pageMetadata.shopifyDevelopmentInDelhi,
    getSchema: createShopifyDevelopmentInDelhiPageSchema,
    render: () => (
      <ShopifyCityLandingTemplate
        content={shopifyDevelopmentDelhiContent}
        faqIdPrefix="delhi-faq"
        slug="shopify-development-in-delhi"
      />
    ),
  },
  {
    slug: "shopify-development-in-hyderabad",
    metadata: pageMetadata.shopifyDevelopmentInHyderabad,
    getSchema: createShopifyDevelopmentInHyderabadPageSchema,
    render: () => (
      <ShopifyCityLandingTemplate
        content={shopifyDevelopmentHyderabadContent}
        faqIdPrefix="hyderabad-faq"
        slug="shopify-development-in-hyderabad"
      />
    ),
  },
  {
    slug: "shopify-development-in-los-angeles",
    metadata: pageMetadata.shopifyDevelopmentInLosAngeles,
    getSchema: createShopifyDevelopmentInLosAngelesPageSchema,
    render: () => (
      <ShopifyCityLandingTemplate
        content={shopifyDevelopmentLosAngelesContent}
        faqIdPrefix="los-angeles-faq"
        slug="shopify-development-in-los-angeles"
      />
    ),
  },
  {
    slug: "shopify-development-in-miami",
    metadata: pageMetadata.shopifyDevelopmentInMiami,
    getSchema: createShopifyDevelopmentInMiamiPageSchema,
    render: () => (
      <ShopifyCityLandingTemplate
        content={shopifyDevelopmentMiamiContent}
        faqIdPrefix="miami-faq"
        slug="shopify-development-in-miami"
      />
    ),
  },
  {
    slug: "shopify-development-in-mumbai",
    metadata: pageMetadata.shopifyDevelopmentInMumbai,
    getSchema: createShopifyDevelopmentInMumbaiPageSchema,
    render: () => (
      <ShopifyCityLandingTemplate
        content={shopifyDevelopmentMumbaiContent}
        faqIdPrefix="mumbai-faq"
        slug="shopify-development-in-mumbai"
      />
    ),
  },
  {
    slug: "shopify-development-in-new-york",
    metadata: pageMetadata.shopifyDevelopmentInNewYork,
    getSchema: createShopifyDevelopmentInNewYorkPageSchema,
    render: () => (
      <ShopifyCityLandingTemplate
        content={shopifyDevelopmentNewYorkContent}
        faqIdPrefix="new-york-faq"
        slug="shopify-development-in-new-york"
      />
    ),
  },
  {
    slug: "shopify-development-in-pune",
    metadata: pageMetadata.shopifyDevelopmentInPune,
    getSchema: createShopifyDevelopmentInPunePageSchema,
    render: () => (
      <ShopifyCityLandingTemplate
        content={shopifyDevelopmentPuneContent}
        faqIdPrefix="pune-faq"
        slug="shopify-development-in-pune"
      />
    ),
  },
  {
    slug: "shopify-development-in-surat",
    metadata: pageMetadata.shopifyDevelopmentInSurat,
    getSchema: createShopifyDevelopmentInSuratPageSchema,
    render: () => (
      <ShopifyCityLandingTemplate
        content={shopifyDevelopmentSuratContent}
        faqIdPrefix="surat-faq"
        slug="shopify-development-in-surat"
      />
    ),
  },
  {
    slug: "shopify-development-in-texas",
    metadata: pageMetadata.shopifyDevelopmentInTexas,
    getSchema: createShopifyDevelopmentInTexasPageSchema,
    render: () => (
      <ShopifyCityLandingTemplate
        content={shopifyDevelopmentTexasContent}
        faqIdPrefix="texas-faq"
        slug="shopify-development-in-texas"
      />
    ),
  },
  {
    slug: "shopify-development-in-melbourne",
    metadata: pageMetadata.shopifyDevelopmentInMelbourne,
    getSchema: createShopifyDevelopmentInMelbournePageSchema,
    render: () => (
      <ShopifyCityLandingTemplate
        content={shopifyDevelopmentMelbourneContent}
        faqIdPrefix="melbourne-faq"
        slug="shopify-development-in-melbourne"
      />
    ),
  },
  {
    slug: "shopify-development-in-brisbane",
    metadata: pageMetadata.shopifyDevelopmentInBrisbane,
    getSchema: createShopifyDevelopmentInBrisbanePageSchema,
    render: () => (
      <ShopifyCityLandingTemplate
        content={shopifyDevelopmentBrisbaneContent}
        faqIdPrefix="brisbane-faq"
        slug="shopify-development-in-brisbane"
      />
    ),
  },
  {
    slug: "shopify-development-in-london",
    metadata: pageMetadata.shopifyDevelopmentInLondon,
    getSchema: createShopifyDevelopmentInLondonPageSchema,
    render: () => (
      <ShopifyCityLandingTemplate
        content={shopifyDevelopmentLondonContent}
        faqIdPrefix="london-faq"
        slug="shopify-development-in-london"
      />
    ),
  },
  {
    slug: "shopify-development-in-perth",
    metadata: pageMetadata.shopifyDevelopmentInPerth,
    getSchema: createShopifyDevelopmentInPerthPageSchema,
    render: () => (
      <ShopifyCityLandingTemplate
        content={shopifyDevelopmentPerthContent}
        faqIdPrefix="perth-faq"
        slug="shopify-development-in-perth"
      />
    ),
  },
  {
    slug: "shopify-development-in-sydney",
    metadata: pageMetadata.shopifyDevelopmentInSydney,
    getSchema: createShopifyDevelopmentInSydneyPageSchema,
    render: () => (
      <ShopifyCityLandingTemplate
        content={shopifyDevelopmentSydneyContent}
        faqIdPrefix="sydney-faq"
        slug="shopify-development-in-sydney"
      />
    ),
  },
  {
    slug: "shopify-development-in-chicago",
    metadata: pageMetadata.shopifyDevelopmentInChicago,
    getSchema: createShopifyDevelopmentInChicagoPageSchema,
    render: () => (
      <ShopifyCityLandingTemplate
        content={shopifyDevelopmentChicagoContent}
        faqIdPrefix="chicago-faq"
        slug="shopify-development-in-chicago"
      />
    ),
  },
  {
    slug: "shopify-development-in-san-francisco",
    metadata: pageMetadata.shopifyDevelopmentInSanFrancisco,
    getSchema: createShopifyDevelopmentInSanFranciscoPageSchema,
    render: () => (
      <ShopifyCityLandingTemplate
        content={shopifyDevelopmentSanFranciscoContent}
        faqIdPrefix="san-francisco-faq"
        slug="shopify-development-in-san-francisco"
      />
    ),
  },
  {
    slug: "shopify-development-usa",
    metadata: pageMetadata.shopifyDevelopmentUsa,
    getSchema: createShopifyDevelopmentUsaPageSchema,
    render: () => (
      <ShopifyCityLandingTemplate
        content={shopifyDevelopmentUsaContent}
        faqIdPrefix="usa-faq"
        slug="shopify-development-usa"
      />
    ),
  },
];
