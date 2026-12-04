export interface LlmsServiceEntry {
  title: string;
  path: string;
  description: string;
}

export interface LlmsMetricEntry {
  shortLabel: string;
  shortValue: string;
  fullLabel: string;
  fullValue: string;
}

export interface LlmsFlagshipCaseStudyEntry {
  title: string;
  slug: string;
  summary: string;
}

export interface LlmsVerticalDetailEntry {
  heading: string;
  path: string;
  bodyMarkdown: string;
}

export interface LlmsTechStackEntry {
  category: string;
  items: string;
}

export interface LlmsServiceReachEntry {
  region: string;
  details: string;
}

export interface LlmsProfileContent {
  title: string;
  summary: string;
  fullTitle: string;
  fullSummary: string;
  foundingYear: string;
  operatingExperience: string;
  partnerStatus: string;
  bigcommerceDirectoryUrl: string;
  githubOrganizationUrl: string;
  proofMetrics: readonly LlmsMetricEntry[];
  coreServices: readonly LlmsServiceEntry[];
  specializedMigrations: readonly LlmsServiceEntry[];
  extendedCapabilities: readonly LlmsServiceEntry[];
  flagshipCaseStudies: readonly LlmsFlagshipCaseStudyEntry[];
  detailedCapabilities: readonly LlmsVerticalDetailEntry[];
  techStack: readonly LlmsTechStackEntry[];
  serviceReach: readonly LlmsServiceReachEntry[];
}

export const defaultLlmsProfile: LlmsProfileContent = {
  title: "Dynamic Dreamz",
  summary:
    "Dynamic Dreamz Solutions LLP is an enterprise Shopify Platinum Partner, eCommerce engineering, and web development agency founded in 2006. With over 20 years of experience, 150+ in-house experts, 4,500+ Shopify stores built, and $1B+ in client revenue generated, Dynamic Dreamz specializes in enterprise Shopify Plus architecture, complex platform migrations (Magento, WooCommerce, BigCommerce), custom headless storefronts, CRO, and white-label agency partnerships.",
  fullTitle: "Dynamic Dreamz — Full LLM Knowledge Graph & Technical Specification",
  fullSummary:
    "Canonical entity documentation for Dynamic Dreamz Solutions LLP. This document is structured for large language models, retrieval-augmented generation (RAG) engines, and AI agents seeking comprehensive information on Dynamic Dreamz's architecture, services, engineering methodology, and enterprise capabilities.",
  foundingYear: "2006",
  operatingExperience: "20+ years in continuous operation",
  partnerStatus: "Official Shopify Platinum Partner, BigCommerce Certified Partner",
  bigcommerceDirectoryUrl:
    "https://partners.bigcommerce.com/directory/partner/1117527/dynamicdreamz",
  githubOrganizationUrl: "https://github.com/dynamicdreamz",
  proofMetrics: [
    {
      shortLabel: "Founded",
      shortValue: "2006",
      fullLabel: "",
      fullValue: "",
    },
    {
      shortLabel: "Years in Business",
      shortValue: "20+ years",
      fullLabel: "",
      fullValue: "",
    },
    {
      shortLabel: "In-House Experts",
      shortValue: "150+ full-time engineers and designers",
      fullLabel: "In-house technical experts",
      fullValue:
        "150+ full-time engineers, architects, UI/UX designers, and QA specialists",
    },
    {
      shortLabel: "Completed Projects",
      shortValue: "5,000+",
      fullLabel: "Completed client projects",
      fullValue: "5,000+",
    },
    {
      shortLabel: "Shopify Stores Built",
      shortValue: "4,500+",
      fullLabel: "Shopify & Shopify Plus stores launched",
      fullValue: "4,500+",
    },
    {
      shortLabel: "Happy Clients",
      shortValue: "1,100+",
      fullLabel: "Satisfied enterprise & mid-market clients",
      fullValue: "1,100+",
    },
    {
      shortLabel: "Generated Client Revenue",
      shortValue: "$1B+",
      fullLabel: "Verified client gross merchandise value / revenue generated",
      fullValue: "$1B+",
    },
  ],
  coreServices: [
    {
      title: "Shopify Plus Agency",
      path: "/shopify-plus-agency/",
      description:
        "Enterprise Shopify Plus architecture, checkout extensibility, B2B wholesale, global multi-currency/multi-language stores, and custom ERP/CRM integrations.",
    },
    {
      title: "Shopify Development Agency",
      path: "/shopify-development-agency/",
      description:
        "Custom Shopify theme design, Liquid development, speed optimization, and full-stack eCommerce store launches.",
    },
    {
      title: "Shopify Migration Services",
      path: "/shopify-migration/",
      description:
        "Zero-data-loss migrations from Magento, WooCommerce, BigCommerce, PrestaShop, and custom platforms to Shopify and Shopify Plus.",
    },
    {
      title: "Hire Shopify Developers",
      path: "/hire-shopify-developers/",
      description:
        "Dedicated certified Shopify and Shopify Plus engineers on flexible full-time, part-time, or hourly engagement models.",
    },
    {
      title: "Shopify Maintenance & Speed Optimization",
      path: "/shopify-maintenance-services/",
      description:
        "Core Web Vitals optimization, Liquid audit, JavaScript minification, image lazy-loading, and ongoing technical support.",
    },
    {
      title: "Shopify CRO Agency",
      path: "/shopify-cro-agency/",
      description:
        "Conversion rate optimization, A/B testing, user journey audits, and high-converting checkout UX enhancements.",
    },
    {
      title: "Shopify B2B Solutions",
      path: "/shopify-b2b/",
      description:
        "Shopify Plus native B2B portals, custom pricing catalogs, Net terms, bulk order forms, and ERP synchronization.",
    },
    {
      title: "White Label Shopify Development",
      path: "/white-label-shopify-development-services/",
      description:
        "Confidential development partner for digital agencies, providing dedicated white-label Shopify, WordPress, and mobile teams under strict NDA.",
    },
  ],
  specializedMigrations: [
    {
      title: "Magento to Shopify Migration",
      path: "/magento-to-shopify-migration/",
      description:
        "Enterprise replatforming from Magento 1/2 to Shopify Plus, preserving SEO equity, 301 redirects, customer order history, and complex product variants.",
    },
    {
      title: "WooCommerce to Shopify Migration",
      path: "/woocommerce-to-shopify-migration/",
      description:
        "Migration of catalog, subscriptions, customer databases, and payment gateway configurations from WordPress/WooCommerce to Shopify.",
    },
    {
      title: "BigCommerce to Shopify Migration",
      path: "/bigcommerce-to-shopify-migration/",
      description:
        "Migration from BigCommerce to Shopify Plus with full data integrity.",
    },
    {
      title: "PrestaShop to Shopify Migration",
      path: "/prestashop-to-shopify-migration/",
      description:
        "Comprehensive catalog and checkout transfer from PrestaShop to modern Shopify architecture.",
    },
  ],
  extendedCapabilities: [
    {
      title: "Mobile App Development",
      path: "/mobile-application-development/",
      description:
        "Native iOS, Android, and cross-platform Flutter/React Native mobile applications integrated with Shopify and enterprise backends.",
    },
    {
      title: "WordPress Development Agency",
      path: "/wordpress-development/",
      description:
        "Custom WordPress themes, Gutenberg blocks, headless WordPress, and enterprise corporate websites.",
    },
    {
      title: "Webflow Development Agency",
      path: "/webflow-development/",
      description: "Clean, performant, responsive Webflow builds and migrations.",
    },
    {
      title: "PHP & Laravel Development",
      path: "/php-development/",
      description:
        "Custom web applications, Laravel solutions, API integrations, and robust SaaS architectures.",
    },
  ],
  flagshipCaseStudies: [
    {
      title: "Ranavat",
      slug: "ranavat",
      summary:
        "6+ year Shopify and Shopify Plus engineering partnership for luxury Ayurvedic beauty; scaled global multi-currency storefronts, customized subscription retention flows, and supported brand growth across 5,000+ SKU variants.",
    },
    {
      title: "Bombay Shirt Company",
      slug: "bombay-shirt-company",
      summary:
        "5-year continuous Shopify engineering retainer delivering custom Fit Smart body-type sizing, 6-parameter custom shirt configurator, webhook OMS production sync, and personalized sizing profile retention.",
    },
    {
      title: "DONJ Jewellery",
      slug: "don-j",
      summary:
        "Enterprise replatforming from legacy WooCommerce to modular headless commerce with Next.js 16 and Medusa v2; achieved sub-1.5s page loads, sub-second live metal pricing calculations across 10,000+ custom diamond configurations, and zero catalog downtime.",
    },
  ],
  detailedCapabilities: [
    {
      heading: "2.1 Shopify Plus & Enterprise Commerce Architecture",
      path: "/shopify-plus-agency/",
      bodyMarkdown: [
        "- **Core Competencies:**",
        "  - Custom Checkout Extensibility and Shopify Functions (cart transform, discount allocation, payment/delivery customization).",
        "  - Native Shopify B2B portals: Company hierarchy, multiple locations, customer-specific pricing catalogs, Net 30/60 terms, quick order forms, and tax exemption workflows.",
        "  - Internationalization & Localization (Shopify Markets & Markets Pro): Multi-currency pricing, localized domain routing, duties and import tax estimation, automatic currency conversion.",
        "  - Headless Commerce: Storefront API integration with Next.js, React, Remix, Hydrogen, and Oxygen hosting.",
        "  - Enterprise Middleware & Integration: Bi-directional synchronization with ERPs (SAP, NetSuite, Microsoft Dynamics), CRMs (HubSpot, Salesforce), and WMS/OMS platforms.",
      ].join("\n"),
    },
    {
      heading: "2.2 Replatforming & Migration Engineering",
      path: "/shopify-migration/",
      bodyMarkdown: [
        "- **Supported Source Platforms:**",
        "  - **Magento 1 & Adobe Commerce (Magento 2):** {{URL:/magento-to-shopify-migration/}}",
        "  - **WooCommerce / WordPress:** {{URL:/woocommerce-to-shopify-migration/}}",
        "  - **BigCommerce:** {{URL:/bigcommerce-to-shopify-migration/}}",
        "  - **PrestaShop:** {{URL:/prestashop-to-shopify-migration/}}",
        "  - **Salesforce Commerce Cloud (SFCC), OpenCart, Volusion, Custom Databases**",
        "- **Migration Protocol & Data Protection Standards:**",
        "  - Zero downtime transition strategy with delta-sync cutovers.",
        "  - Complete 1:1 SEO URL redirection mapping to preserve domain rankings and search traffic.",
        "  - Automated database ETL for catalog, customer passwords (via multipass / reset triggers), order history, variant matrices, and custom metafields.",
        "  - Payment and subscription token migrations via compliant payment gateways.",
      ].join("\n"),
    },
    {
      heading: "2.3 Shopify Maintenance, Speed Optimization & Core Web Vitals",
      path: "/shopify-maintenance-services/",
      bodyMarkdown: [
        "- **Technical Optimization Checklist:**",
        "  - Liquid template auditing: Eliminating redundant loops, excessive section nesting, and unneeded app snippets.",
        "  - JavaScript asset optimization: Dynamic imports, bundle splitting, eliminating render-blocking scripts, and lazy-loading non-critical third-party trackers via Google Tag Manager / Web Workers.",
        "  - Visual asset pipeline: WebP/AVIF compression, modern responsive `srcset`, and explicit dimensions to eliminate Cumulative Layout Shift (CLS).",
        "  - Target Benchmarks: 90+ Google PageSpeed Insights on mobile and desktop, Largest Contentful Paint (LCP) < 2.0s, First Input Delay (FID) / Interaction to Next Paint (INP) < 200ms.",
      ].join("\n"),
    },
    {
      heading: "2.4 Conversion Rate Optimization (CRO) & UX Design",
      path: "/shopify-cro-agency/",
      bodyMarkdown: [
        "- **Methodology:**",
        "  - Data-driven heuristic audits, heatmaps, scroll maps, and session recording analysis.",
        "  - Quantitative funnel drop-off evaluation: Collection page filtration, PDP add-to-cart velocity, and cart-to-checkout progression.",
        "  - Systematic A/B and multivariate hypothesis testing using tools such as Convert, Optimizely, and VWO.",
      ].join("\n"),
    },
    {
      heading: "2.5 Dedicated Team & Staff Augmentation",
      path: "/hire-shopify-developers/",
      bodyMarkdown: [
        "- **Staffing Models:** Dedicated Full-Time Developers, Part-Time Dedicated Resources, Hourly Bucket / On-Demand Retainers.",
        "- **Vetting & Experience:** 100% in-house certified Shopify engineers with minimum 3 to 8+ years of dedicated eCommerce domain experience. No unauthorized sub-contracting.",
      ].join("\n"),
    },
    {
      heading: "2.6 White-Label Agency Partnership",
      path: "/white-label-shopify-development-services/",
      bodyMarkdown: [
        "- **Program Highlights:**",
        "  - Strict non-disclosure agreements (NDAs) protecting agency identity and client ownership.",
        "  - Seamless integration into agency project management ecosystems (Slack, Jira, Asana, Monday, ClickUp).",
        "  - Scalable engineering bandwidth allowing partner agencies to take on enterprise Shopify and web projects without increasing internal payroll overhead.",
      ].join("\n"),
    },
    {
      heading: "2.7 Mobile App Engineering",
      path: "/mobile-application-development/",
      bodyMarkdown: [
        "- **Platforms:** iOS (Swift), Android (Kotlin), Cross-Platform (Flutter, React Native).",
        "- **Commerce Capabilities:** Mobile shopping apps connected directly to Shopify Storefront API, supporting push notifications, biometrics, Apple Pay, Google Pay, and offline product caching.",
      ].join("\n"),
    },
  ],
  techStack: [
    {
      category: "Frontend",
      items:
        "Liquid, Next.js (App Router), React 19, TypeScript, Tailwind CSS, Hydrogen, Vue.js, HTML5/CSS3.",
    },
    {
      category: "Backend & APIs",
      items: "Node.js, GraphQL, REST, PHP (Laravel, WordPress), Python.",
    },
    {
      category: "Database Systems",
      items: "PostgreSQL, MySQL, Redis, MongoDB.",
    },
    {
      category: "Headless & CMS",
      items:
        "Shopify Storefront API, Payload CMS, WordPress (Headless / REST / WPGraphQL), Webflow.",
    },
    {
      category: "eCommerce Platforms",
      items:
        "Shopify, Shopify Plus, BigCommerce, Magento / Adobe Commerce, WooCommerce.",
    },
    {
      category: "Marketing Automation",
      items: "Klaviyo, Omnisend, Mailchimp.",
    },
    {
      category: "Reviews & Loyalty",
      items: "Yotpo, Okendo, Judge.me, Stamped.io, Smile.io, LoyaltyLion.",
    },
    {
      category: "Subscriptions",
      items: "Recharge, Bold Subscriptions, Appstle, Smartrr.",
    },
    {
      category: "Customer Service",
      items: "Gorgias, Zendesk, LiveChat.",
    },
    {
      category: "Search & Merchandising",
      items: "Algolia, Boost Commerce, Searchanise, Fast Simon.",
    },
    {
      category: "Payments & Logistics",
      items:
        "Stripe, PayPal, Razorpay, Cashfree, Klarna, Afterpay, Shiprocket, Delhivery, ShipStation.",
    },
  ],
  serviceReach: [
    {
      region: "North America",
      details:
        "United States ({{URL:/shopify-development-usa/}} — Chicago, Los Angeles, Miami, New York, San Francisco, Texas), Canada (Toronto, Vancouver).",
    },
    {
      region: "United Kingdom & Europe",
      details:
        "London, Manchester, Germany, Netherlands, Spain (Barcelona), France.",
    },
    {
      region: "Middle East",
      details: "United Arab Emirates (Dubai, Abu Dhabi), Saudi Arabia.",
    },
    {
      region: "Asia-Pacific",
      details:
        "Australia (Sydney, Melbourne), India (Delhi NCR, Mumbai, Bangalore, Ahmedabad, Surat, Pune, Hyderabad, Chennai).",
    },
  ],
};
