import type { FaqAccordionItem } from "@/components/ui/faq-accordion";
import type { EvaluationFrameworkItem } from "@/components/sections/shopify-plus-agency/evaluation-framework-section";
import type { PricingEngagementItem } from "@/components/sections/shopify-plus-agency/pricing-table-section";
import type { ThemeCustomizationServicesContent } from "@/components/sections/theme-customization-services-section";
import type { ThemeCustomizationApproachContent } from "@/components/sections/theme-customization-approach-section";
import type { MagentoServiceIconName } from "@/components/sections/magento/magento-service-icons";
import { shopifyPlusAgencyTestimonials } from "@/content/shopify-plus-agency";

export const magentoDevelopmentHero = {
  eyebrows: ["Magento Development Agency"],
  title: "Magento Development Services",
  description:
    "Dynamic Dreamz provides Magento development services for businesses and digital agencies. We build custom Magento 2 stores, develop themes and modules, connect business systems, and support migrations, upgrades and ongoing maintenance. Our team works with Magento Open Source and Adobe Commerce, including stores on earlier Magento Enterprise releases.",
  ctaLabel: "REQUEST A QUOTE",
  ctaHref: "/request-quote/",
  badges: [
    {
      src: "/assets/proof/clutch-rating.svg",
      alt: "Dynamic Dreamz on Clutch — 4.9 rating",
      width: 111,
      height: 44,
      href: "https://clutch.co/profile/dynamic-dreamz",
    },
    {
      src: "/assets/proof/trustpilot-rating.svg",
      alt: "Dynamic Dreamz on Trustpilot — 4.9 TrustScore",
      width: 148,
      height: 50,
      href: "https://www.trustpilot.com/review/dynamicdreamz.com",
    },
    {
      src: "/assets/proof/upwork-top-rated-plus.svg",
      alt: "Dynamic Dreamz — Upwork Top Rated Plus",
      width: 126,
      height: 54,
      href: "https://www.upwork.com/agencies/dynamicdreamz/",
    },
  ],
  tabletSlider: {
    bgShapeSrc:
      "/assets/services/shopify-development-in-bangalore/hero/slide-bg-shape.svg",
    topBadge: {
      src: "/assets/services/magento-development/hero/magento-rectangle-logo.webp",
      alt: "Magento",
      width: 346,
      height: 212,
    },
    bottomBadge: {
      src: "/assets/services/magento-development/hero/magento-square-logo.webp",
      alt: "Magento Logo",
      width: 260,
      height: 252,
    },
    slides: [
      {
        src: "/assets/services/magento-development/hero/slide-city-circuit.webp",
        alt: "Circuit City Magento Store",
        width: 800,
        height: 1190,
      },
      {
        src: "/assets/services/magento-development/hero/slide-caves-santa-cruz.webp",
        alt: "Caves Santa Cruz Magento Store",
        width: 800,
        height: 1190,
      },
      {
        src: "/assets/services/magento-development/hero/slide-maxi-cosi.webp",
        alt: "Maxi Cosi Magento Store",
        width: 800,
        height: 1190,
      },
      {
        src: "/assets/services/magento-development/hero/slide-united-cheer-apparel.webp",
        alt: "United Cheer Apparel Magento Store",
        width: 800,
        height: 1190,
      },
    ],
  },
} as const;

import { globalBrandLogos } from "@/content/brands";

export const magentoDevelopmentBrands = {
  title: "Trusted by Leading Brands",
  items: globalBrandLogos,
} as const;

export type MagentoServiceCardItem = {
  iconKey: MagentoServiceIconName;
  title: string;
  description: string;
};

export const magentoDevelopmentServices = {
  heading: "What We Provide",
  description:
    "Our Magento development services cover custom store development, migration, performance, themes, modules and ongoing support for both new and existing ecommerce stores.",
  items: [
    {
      iconKey: "custom-store-solutions",
      title: "Custom Store Solutions",
      description:
        "Build or improve a Magento store around your catalog, customer journey, operational requirements and approved design, including custom functionality where required.",
    },
    {
      iconKey: "easy-migration",
      title: "Easy Migration",
      description:
        "Plan and execute migrations to Magento with structured handling of products, customers, content, URLs and other store data based on the source platform and project scope. See how we plan a [Mage-OS migration](#choose_approach).",
    },
    {
      iconKey: "speed-optimization",
      title: "Speed Optimization",
      description:
        "Review themes, modules, images, caching, scripts and front-end implementation to identify performance issues and improve loading speed where practical.",
    },
    {
      iconKey: "custom-themes-development",
      title: "Custom Themes Development",
      description:
        "Develop or customize a Magento theme for desktop, tablet and mobile. For [Hyvä theme development](#hyva-development), we review your menus, product options, search and extension widgets.",
    },
    {
      iconKey: "custom-modules",
      title: "Custom Modules",
      description:
        "Extend Magento with custom modules and functionality based on your business workflow, including third-party integrations where suitable APIs are available.",
    },
    {
      iconKey: "ongoing-support",
      title: "Ongoing Support",
      description:
        "Support your Magento store after launch with troubleshooting, updates, compatibility checks, performance work, new features and continuous development as required.",
    },
  ] satisfies readonly MagentoServiceCardItem[],
} as const;

export const magentoDevelopmentCapabilities = {
  heading: "Magento Open Source & Adobe Commerce Capabilities",
  description:
    "For stores with more complex catalogs, operations or integrations, our Magento team can support additional development around APIs, multi-store setups, platform upgrades and custom commerce workflows based on the project requirements.",
  items: [
    {
      title: "API & Third-Party Integrations",
      description:
        "Connect Magento with payment, shipping, CRM, ERP, marketing or other business systems where suitable APIs and documentation are available.",
    },
    {
      title: "Multi-Store & International Setup",
      description:
        "Support Magento websites, stores and store views for different brands, regions, languages or currencies when the business requires a multi-store structure.",
    },
    {
      title: "Version Upgrades & Compatibility",
      description:
        "Plan Magento upgrades and review themes, extensions and custom code for compatibility before deployment.",
    },
    {
      title: "Complex Commerce Workflows",
      description:
        "For [Adobe Commerce development](#choose_approach), we can connect buyer roles, company-specific pricing and quote approvals to your sales process when B2B is enabled. For Magento Open Source or Mage-OS, we assess the extensions or custom work each workflow needs.",
    },
  ] satisfies readonly EvaluationFrameworkItem[],
} as const;

export const magentoDevelopmentHyva: ThemeCustomizationServicesContent = {
  heading: "Hyvä theme development for Magento 2",
  description:
    "Hyvä is a storefront theme for Magento 2. If your catalog and order systems work well but shoppers struggle with the mobile store, we can rebuild the shopping experience on Hyvä while keeping your existing Magento back end.",
  boxes: [
    {
      title: "Moving from Luma to Hyvä",
      description:
        "We review the pages that earn traffic and the features shoppers use, including search, filters, swatches and product options. That gives you a list of templates to rebuild and extensions that need Hyvä-compatible components.",
    },
    {
      title: "Choosing a checkout",
      description:
        "You can keep a compatible Luma checkout during the storefront rollout. If you want Hyvä Checkout, we quote that work separately and test your payment gateways, shipping rates, discount codes and guest checkout.",
    },
    {
      title: "Checking the result",
      description:
        "Before release, we compare the old and new category and product pages on mobile, test a complete order, and check URLs, canonical tags and product markup. You can see what changed before customers see it.",
    },
  ],
};

export const magentoDevelopmentApproach: ThemeCustomizationApproachContent = {
  heading: "Adobe Commerce development and Mage-OS migration",
  description:
    "Some projects reach further than the storefront. A wholesaler may need account-specific pricing across several stores. A retailer on Magento Open Source may want to move to a community-maintained distribution. We scope these projects around the edition you run and the processes your team relies on.",
  approaches: [
    {
      title: "Adobe Commerce and Magento Enterprise",
      description: [
        "Adobe Commerce is the current name for the commercial product previously known as Magento Commerce and, earlier, Magento Enterprise Edition. We help teams extend an existing installation or plan an upgrade from a legacy version.",
        "**Wholesale ordering.** With Adobe Commerce B2B enabled, a dealer can sign in, see a shared catalog with contract prices and request a negotiated quote. We configure that buying flow and test it against your pricing rules.",
        "**Upgrades and integrations.** We trace a representative order from checkout to your ERP, then test price updates, stock changes and order status on staging before rollout.",
      ].join("\n\n"),
    },
    {
      title: "Mage-OS migration and support",
      description: [
        "Mage-OS is a community-led distribution based on Magento Open Source. We assess whether it fits your store by checking the installed version, extensions, custom modules and hosting requirements.",
        "**Moving from Magento Open Source.** We rehearse the move on a copy of the store, compare catalog and order records, test checkout and integrations, and agree on cutover and rollback steps.",
        "**Moving from Adobe Commerce.** We inventory licensed features first. If buyers depend on shared catalogs or negotiated quotes, the estimate identifies how those workflows and their data would be handled on Mage-OS.",
      ].join("\n\n"),
    },
  ],
  quoteBanner: {
    heading: "What does your Magento store need next?",
    description:
      "Share your store URL and the change you have in mind. Whether it’s one fix, a custom integration or a full rebuild, we’ll review the scope with you.",
    ctaLabel: "Request a Quote",
    ctaHref: "/request-quote/",
  },
};

export const magentoDevelopmentEngagements = {
  eyebrow: "Flexible Magento Engagements",
  heading: "Choose the Right Magento Engagement",
  description:
    "Start with one Magento project, use flexible hourly support, or add a dedicated developer / team around your ongoing ecommerce roadmap.",
  items: [
    {
      label: "Project-Based",
      badge: "Have One Project?",
      price: "Custom Quote",
      description:
        "For complete Magento builds, migrations, redesigns, B2B requirements, custom development, integrations, and technically complex ecommerce projects.",
      ctaLabel: "Send Brief — Get a Quote in 24 Hours",
      ctaHref: "/request-quote/",
    },
    {
      label: "Flexible Hourly Support",
      badge: "Need Extra Magento Capacity?",
      price: "$20/hour",
      description:
        "For ongoing maintenance, enhancements, troubleshooting, performance improvements and changing Magento development requirements.",
      ctaLabel: "Buy Magento Development Hours",
      ctaHref: "/request-quote/",
    },
    {
      label: "Dedicated Developer / Team",
      badge: "Need Ongoing Capacity?",
      price: "From $2,000/month",
      description:
        "For brands with a steady Magento roadmap, multiple storefronts, or a need for a dedicated developer or wider delivery team.",
      ctaLabel: "Discuss a Dedicated Team",
      ctaHref: "/book-a-discovery-call/",
    },
  ] satisfies readonly PricingEngagementItem[],
} as const;

export const magentoDevelopmentPortfolio = {
  eyebrow: "Portfolio",
  heading: "See Our Magento Work in Action",
  description:
    "Explore selected Magento projects delivered by our team across ecommerce development, theme work, custom functionality and ongoing improvements.",
  cta: {
    label: "View our work",
    href: "/our-work/",
    ariaLabel: "View our work",
  },
  items: [
    {
      name: "Maxi Cosi",
      category: "Magento",
      image: "/assets/our-work/projects/maxi-cosi.webp",
      imageAlt: "Maxi Cosi Baby Car Seats Magento Storefront by Dynamic Dreamz",
      href: "https://www.maxi-cosi.com.au/",
    },
    {
      name: "Caves Santa Cruz",
      category: "Magento",
      image: "/assets/our-work/projects/caves-santa-cruz.webp",
      imageAlt: "Caves Santa Cruz Wine Magento Storefront by Dynamic Dreamz",
      href: "https://www.cavessantacruz.com.br/",
    },
    {
      name: "City Circuit",
      category: "Magento",
      image: "/assets/our-work/projects/city-circuit.webp",
      imageAlt: "City Circuit Karting Magento Website by Dynamic Dreamz",
      href: "https://circuitcity.com/",
    },
    {
      name: "United Cheer Apparel",
      category: "Magento",
      image: "/assets/our-work/projects/united-cheer-apparel.webp",
      imageAlt: "United Cheer Apparel Custom Sportswear Magento Storefront by Dynamic Dreamz",
      href: "https://unitedcheerapparel.com/",
    },
  ],
} as const;

export const magentoDevelopmentTestimonials = {
  heading: "Hear from Our Clients",
  description:
    [
      "Don’t just take our word for it. Discover how our Magento development services have made a difference for our clients and their businesses.",
    ],
  items: shopifyPlusAgencyTestimonials.items,
} as const;

export const magentoDevelopmentFaqs: readonly FaqAccordionItem[] = [
  {
    question: "What Magento development services does Dynamic Dreamz provide?",
    answer:
      "We provide custom Magento store development, theme development and customization, custom modules, migrations, performance improvements, integrations and ongoing support for Magento Open Source and Adobe Commerce projects.",
  },
  {
    question: "Do you work with both Magento Open Source and Adobe Commerce?",
    answer:
      "Yes. The right approach depends on the edition, existing architecture, business requirements and available features. We review the current setup before confirming scope, compatibility and implementation.",
  },
  {
    question: "Can you migrate my existing store to Magento?",
    answer:
      "Yes. We can plan migrations from another ecommerce platform to Magento. The migration scope can include products, customers, content, images, URLs and other store data depending on the source platform and available data.",
  },
  {
    question: "Can you work on an existing Magento store?",
    answer:
      "Yes. We can take over an existing Magento store for theme changes, modules, bug fixes, performance improvements, integrations, upgrades and ongoing development after reviewing the existing codebase and extensions.",
  },
  {
    question: "Can you integrate Magento with ERP, CRM, payment or shipping systems?",
    answer:
      "Yes, where the third-party system provides suitable APIs or integration methods. We review the workflow, API documentation, data requirements and error-handling needs before confirming the integration scope.",
  },
  {
    question: "Can you help improve Magento store performance?",
    answer:
      "Yes. We can review themes, modules, images, caching, scripts and other implementation factors that may affect loading performance. Final results depend on the hosting environment, extensions, catalog size and overall store architecture.",
  },
  {
    question: "How long does Magento development take?",
    answer:
      "Timing depends on the scope. Theme changes or focused development tasks may take a few days or weeks, while a complete custom Magento build, migration or complex integration can require several weeks or more. We confirm the timeline after reviewing the requirements.",
  },
  {
    question: "How much does Magento development cost?",
    answer:
      "Cost depends on the store, design, modules, integrations, migration requirements and technical complexity. We provide a project estimate or support model after reviewing the requirements.",
  },
  {
    question: "Do you provide ongoing Magento maintenance and support?",
    answer:
      "Yes. We can provide ongoing support for troubleshooting, updates, compatibility checks, performance work, new features, integrations and continuous Magento development based on the agreed engagement model.",
  },
  {
    question: "Is Magento Enterprise Edition the same as Adobe Commerce?",
    answer:
      "Magento Enterprise Edition was the earlier name for the paid edition. It later became Magento Commerce and is now called Adobe Commerce. If your store still runs an older release, we identify its version and extensions before proposing an upgrade or migration. [Adobe’s Magento overview](https://business.adobe.com/blog/the-latest/magento-is-now-part-of-adobe)",
  },
  {
    question: "Can we move from Luma to Hyvä and keep our current checkout?",
    answer:
      "Yes. We can rebuild product and category pages in Hyvä and keep a compatible Luma checkout through theme fallback. If you choose Hyvä Checkout later, we check payment gateways, shipping methods and any custom checkout fields before launch. [Hyvä checkout compatibility](https://docs.hyva.io/hyva-checkout/faq/luma-checkout-faq.html)",
  },
  {
    question: "Can you use Hyvä with Adobe Commerce B2B?",
    answer:
      "Yes, for compatible Adobe Commerce deployments. We check the Commerce version, your B2B setup and the Hyvä Enterprise modules needed for features such as company accounts and shared catalogs. We test the wholesale buyer journey alongside the retail storefront. [Hyvä Enterprise documentation](https://docs.hyva.io/hyva-enterprise/index.html)",
  },
  {
    question:
      "Can we move from Magento Open Source or Magento Enterprise to Mage-OS?",
    answer:
      "Magento Open Source is the starting point for a Mage-OS migration. We verify that installed modules work on the target release and test a copy of the store. For Magento Enterprise or Adobe Commerce, we also identify licensed features and the data or business processes that need a replacement. [Mage-OS compatibility FAQ](https://mage-os.org/faq/)",
  },
];

export const magentoDevelopmentMigrationBanner = {
  heading: "Thinking about moving off Magento?",
  description:
    "Magento 2 licensing, hosting and extension maintenance cost most mid-market merchants more each year than a full Shopify Plus build. We are a Shopify Platinum Partner and migrate Magento stores to Shopify Plus with URL mapping, 301 redirects, SEO preservation and ERP reconnection.",
  ctaLabel: "See how a Magento to Shopify Plus migration works",
  ctaHref: "/magento-to-shopify-plus-migration/",
} as const;