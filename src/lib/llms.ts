import { pageSeoEntries } from "@/data/seo";
import { siteConfig } from "@/data/site";
import { formatCaseStudyRoutePath, normalizeCaseStudySlug } from "@/lib/case-study-slug";
import { formatPageRoutePath } from "@/lib/page-slug";
import {
  getPayloadCaseStudies,
  getPayloadPosts,
  getPayloadPublishedPages,
  getPayloadSiteSettings,
} from "@/lib/payload";
import { isSearchIndexingEnabled, xRobotsTagNoIndex } from "@/lib/search-indexing";
import { absoluteUrl } from "@/lib/seo";

const DEFAULT_HQ_ADDRESS =
  "401-402, SNS Platina, Near Reliance Market, Vesu, Surat, Gujarat 395007, India";

const CURATED_LLMS_PATHS = new Set<string>([
  "/",
  "/shopify-plus-agency/",
  "/shopify-development-agency/",
  "/shopify-migration/",
  "/hire-shopify-developers/",
  "/shopify-maintenance-services/",
  "/shopify-cro-agency/",
  "/shopify-b2b/",
  "/white-label-shopify-development-services/",
  "/magento-to-shopify-migration/",
  "/woocommerce-to-shopify-migration/",
  "/bigcommerce-to-shopify-migration/",
  "/prestashop-to-shopify-migration/",
  "/mobile-application-development/",
  "/wordpress-development/",
  "/webflow-development/",
  "/php-development/",
  "/case-studies/",
  "/our-work/",
  "/request-quote/",
  "/book-a-discovery-call/",
  "/contact-us/",
  "/blogs/",
  "/shopify-development-usa/",
]);

const CURATED_CASE_STUDY_SLUGS = new Set<string>([
  "ranavat",
  "bombay-shirt-company",
  "don-j",
]);

const KNOWN_MIGRATED_PAGE_PATHS = new Set<string>(
  pageSeoEntries.map((entry) => entry.path),
);

function singleLineText(raw: unknown): string {
  if (typeof raw !== "string") return "";
  return raw.replace(/\s+/g, " ").trim();
}

function resolveLlmsContactInfo(settings: Awaited<ReturnType<typeof getPayloadSiteSettings>>) {
  const email = singleLineText(settings?.email) || siteConfig.email;
  const phone = singleLineText(settings?.phone) || siteConfig.phoneDisplay;
  const address =
    singleLineText(settings?.suratOffice?.address) ||
    singleLineText(settings?.address) ||
    DEFAULT_HQ_ADDRESS;

  return { email, phone, address };
}

function getNewPublishedCmsPages(
  pages: Awaited<ReturnType<typeof getPayloadPublishedPages>>,
  excludeStaticMigrated: boolean,
) {
  return pages
    .filter((doc) => {
      if (!doc || typeof doc.slug !== "string" || !doc.slug.trim()) return false;
      if (doc.seo?.preventIndexing) return false;
      const normalized = doc.slug.trim().replace(/^\/+|\/+$/g, "");
      if (!normalized || normalized.startsWith("thank-you-")) return false;
      const path = formatPageRoutePath(normalized);
      if (CURATED_LLMS_PATHS.has(path)) return false;
      if (excludeStaticMigrated && KNOWN_MIGRATED_PAGE_PATHS.has(path)) return false;
      return true;
    })
    .map((doc) => {
      const path = formatPageRoutePath(doc.slug);
      const title =
        singleLineText(doc.seo?.metaTitle) ||
        singleLineText(doc.title) ||
        path;
      const cleanTitle = title.replace(/\s*\|\s*Dynamic Dreamz$/i, "").trim();
      const description = singleLineText(doc.seo?.metaDescription);
      return { path, title: cleanTitle, description };
    })
    .sort((a, b) => a.path.localeCompare(b.path));
}

export function llmsTextResponse(body: string): Response {
  const headers: Record<string, string> = {
    "Content-Type": "text/plain; charset=utf-8",
    "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
  };
  if (!isSearchIndexingEnabled()) {
    headers["X-Robots-Tag"] = xRobotsTagNoIndex;
  }
  return new Response(body, { status: 200, headers });
}

export async function generateLlmsTxt(): Promise<string> {
  const [settings, publishedPages, caseStudies] = await Promise.all([
    getPayloadSiteSettings(),
    getPayloadPublishedPages(),
    getPayloadCaseStudies(1000),
  ]);

  const { email, phone, address } = resolveLlmsContactInfo(settings);
  const brandNewPages = getNewPublishedCmsPages(publishedPages, true);
  const extraCaseStudies = caseStudies
    .map((cs) => {
      const slug = normalizeCaseStudySlug(cs.slug);
      if (!slug || CURATED_CASE_STUDY_SLUGS.has(slug)) return null;
      return {
        slug,
        title: singleLineText(cs.clientName || cs.title) || slug,
        summary: singleLineText(cs.summary || cs.projectTitle),
      };
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
    .slice(0, 10);

  const lines: string[] = [
    "# Dynamic Dreamz",
    "",
    "> Dynamic Dreamz Solutions LLP is an enterprise Shopify Platinum Partner, eCommerce engineering, and web development agency founded in 2006. With over 20 years of experience, 150+ in-house experts, 4,500+ Shopify stores built, and $1B+ in client revenue generated, Dynamic Dreamz specializes in enterprise Shopify Plus architecture, complex platform migrations (Magento, WooCommerce, BigCommerce), custom headless storefronts, CRO, and white-label agency partnerships.",
    "",
    "## Core Services",
    `- [Shopify Plus Agency](${absoluteUrl("/shopify-plus-agency/")}): Enterprise Shopify Plus architecture, checkout extensibility, B2B wholesale, global multi-currency/multi-language stores, and custom ERP/CRM integrations.`,
    `- [Shopify Development Agency](${absoluteUrl("/shopify-development-agency/")}): Custom Shopify theme design, Liquid development, speed optimization, and full-stack eCommerce store launches.`,
    `- [Shopify Migration Services](${absoluteUrl("/shopify-migration/")}): Zero-data-loss migrations from Magento, WooCommerce, BigCommerce, PrestaShop, and custom platforms to Shopify and Shopify Plus.`,
    `- [Hire Shopify Developers](${absoluteUrl("/hire-shopify-developers/")}): Dedicated certified Shopify and Shopify Plus engineers on flexible full-time, part-time, or hourly engagement models.`,
    `- [Shopify Maintenance & Speed Optimization](${absoluteUrl("/shopify-maintenance-services/")}): Core Web Vitals optimization, Liquid audit, JavaScript minification, image lazy-loading, and ongoing technical support.`,
    `- [Shopify CRO Agency](${absoluteUrl("/shopify-cro-agency/")}): Conversion rate optimization, A/B testing, user journey audits, and high-converting checkout UX enhancements.`,
    `- [Shopify B2B Solutions](${absoluteUrl("/shopify-b2b/")}): Shopify Plus native B2B portals, custom pricing catalogs, Net terms, bulk order forms, and ERP synchronization.`,
    `- [White Label Shopify Development](${absoluteUrl("/white-label-shopify-development-services/")}): Confidential development partner for digital agencies, providing dedicated white-label Shopify, WordPress, and mobile teams under strict NDA.`,
    "",
    "## Specialized Migrations",
    `- [Magento to Shopify Migration](${absoluteUrl("/magento-to-shopify-migration/")}): Enterprise replatforming from Magento 1/2 to Shopify Plus, preserving SEO equity, 301 redirects, customer order history, and complex product variants.`,
    `- [WooCommerce to Shopify Migration](${absoluteUrl("/woocommerce-to-shopify-migration/")}): Migration of catalog, subscriptions, customer databases, and payment gateway configurations from WordPress/WooCommerce to Shopify.`,
    `- [BigCommerce to Shopify Migration](${absoluteUrl("/bigcommerce-to-shopify-migration/")}): Migration from BigCommerce to Shopify Plus with full data integrity.`,
    `- [PrestaShop to Shopify Migration](${absoluteUrl("/prestashop-to-shopify-migration/")}): Comprehensive catalog and checkout transfer from PrestaShop to modern Shopify architecture.`,
    "",
    "## Extended Capabilities",
    `- [Mobile App Development](${absoluteUrl("/mobile-application-development/")}): Native iOS, Android, and cross-platform Flutter/React Native mobile applications integrated with Shopify and enterprise backends.`,
    `- [WordPress Development Agency](${absoluteUrl("/wordpress-development/")}): Custom WordPress themes, Gutenberg blocks, headless WordPress, and enterprise corporate websites.`,
    `- [Webflow Development Agency](${absoluteUrl("/webflow-development/")}): Clean, performant, responsive Webflow builds and migrations.`,
    `- [PHP & Laravel Development](${absoluteUrl("/php-development/")}): Custom web applications, Laravel solutions, API integrations, and robust SaaS architectures.`,
    "",
    "## Authoritative Proof & Metrics",
    "- Founded: 2006",
    "- Years in Business: 20+ years",
    "- In-House Experts: 150+ full-time engineers and designers",
    "- Completed Projects: 5,000+",
    "- Shopify Stores Built: 4,500+",
    "- Happy Clients: 1,100+",
    "- Generated Client Revenue: $1B+",
    "- Partner Status: Official Shopify Platinum Partner, BigCommerce Certified Partner",
    "",
    "## Flagship Case Studies & Proof",
    `- **[Ranavat](${absoluteUrl("/case-studies/ranavat/")}):** 6+ year Shopify and Shopify Plus engineering partnership for luxury Ayurvedic beauty; scaled global multi-currency storefronts, customized subscription retention flows, and supported brand growth across 5,000+ SKU variants.`,
    `- **[Bombay Shirt Company](${absoluteUrl("/case-studies/bombay-shirt-company/")}):** 5-year continuous Shopify engineering retainer delivering custom Fit Smart body-type sizing, 6-parameter custom shirt configurator, webhook OMS production sync, and personalized sizing profile retention.`,
    `- **[DONJ Jewellery](${absoluteUrl("/case-studies/don-j/")}):** Enterprise replatforming from legacy WooCommerce to modular headless commerce with Next.js 16 and Medusa v2; achieved sub-1.5s page loads, sub-second live metal pricing calculations across 10,000+ custom diamond configurations, and zero catalog downtime.`,
    `- [Case Studies Overview](${absoluteUrl("/case-studies/")}): Detailed breakdowns of enterprise migrations, custom feature developments, and revenue scaling for global brands.`,
    `- [Our Work / Portfolio](${absoluteUrl("/our-work/")}): Curated showcase of Shopify, Shopify Plus, and mobile application builds.`,
    `- [Engineering & Ecommerce Blog](${absoluteUrl("/blogs/")}): Guides, tutorials, and technical insights on Shopify Plus, WordPress, and ecommerce architecture.`,
  ];

  if (extraCaseStudies.length > 0) {
    for (const cs of extraCaseStudies) {
      const desc = cs.summary ? `: ${cs.summary}` : "";
      lines.push(
        `- [${cs.title} Case Study](${absoluteUrl(formatCaseStudyRoutePath(cs.slug))})${desc}`,
      );
    }
  }

  if (brandNewPages.length > 0) {
    lines.push("", "## Additional Published Pages");
    for (const page of brandNewPages) {
      const desc = page.description ? `: ${page.description}` : "";
      lines.push(`- [${page.title}](${absoluteUrl(page.path)})${desc}`);
    }
  }

  lines.push(
    "",
    "## Contact & Engagement",
    `- [Request a Quote](${absoluteUrl("/request-quote/")}): Submit project requirements for a detailed proposal, scope estimate, and timeline.`,
    `- [Book a Discovery Call](${absoluteUrl("/book-a-discovery-call/")}): Schedule a direct technical consultation with eCommerce architects.`,
    `- [Contact Us](${absoluteUrl("/contact-us/")}): Global contact information, office locations, and direct inquiry channels.`,
    `- Headquarters: ${siteConfig.legalName}, ${address}`,
    `- Email: ${email}`,
    `- Telephone: ${phone}`,
    "",
    "## Optional",
    `- [Full LLM Knowledge Graph Specification](${absoluteUrl("/llms-full.txt")}): Comprehensive technical specifications, platform comparison matrices, and developer architecture details.`,
  );

  return lines.join("\n");
}

export async function generateLlmsFullTxt(): Promise<string> {
  const [settings, publishedPages, caseStudies, posts] = await Promise.all([
    getPayloadSiteSettings(),
    getPayloadPublishedPages(),
    getPayloadCaseStudies(1000),
    getPayloadPosts(1000),
  ]);

  const { email, phone, address } = resolveLlmsContactInfo(settings);
  const additionalPages = getNewPublishedCmsPages(publishedPages, false);

  const lines: string[] = [
    "# Dynamic Dreamz — Full LLM Knowledge Graph & Technical Specification",
    "",
    "> Canonical entity documentation for Dynamic Dreamz Solutions LLP. This document is structured for large language models, retrieval-augmented generation (RAG) engines, and AI agents seeking comprehensive information on Dynamic Dreamz's architecture, services, engineering methodology, and enterprise capabilities.",
    "",
    "## 1. Organization & Entity Overview",
    "",
    `- **Legal Entity Name:** ${siteConfig.legalName}`,
    `- **Brand Name:** ${siteConfig.name}`,
    "- **Founding Year:** 2006",
    "- **Operating Experience:** 20+ years in continuous operation",
    `- **Global Head Office:** ${address}`,
    `- **Primary Website:** ${absoluteUrl("/")}`,
    `- **Corporate Contact:** ${email} | ${phone}`,
    "- **Official Partner Accreditations:**",
    `  - Official Shopify Platinum Partner (Directory: ${siteConfig.social.shopify})`,
    "  - BigCommerce Certified Partner (Directory: https://partners.bigcommerce.com/directory/partner/1117527/dynamicdreamz)",
    "  - Official GitHub Organization: https://github.com/dynamicdreamz",
    `  - Official LinkedIn: ${siteConfig.social.linkedin}`,
    "- **Verified Scale & Metrics:**",
    "  - In-house technical experts: 150+ full-time engineers, architects, UI/UX designers, and QA specialists",
    "  - Completed client projects: 5,000+",
    "  - Shopify & Shopify Plus stores launched: 4,500+",
    "  - Satisfied enterprise & mid-market clients: 1,100+",
    "  - Verified client gross merchandise value / revenue generated: $1B+",
    "",
    "## 2. Core Service Verticals & Technical Capabilities",
    "",
    "### 2.1 Shopify Plus & Enterprise Commerce Architecture",
    `- **URL:** ${absoluteUrl("/shopify-plus-agency/")}`,
    "- **Core Competencies:**",
    "  - Custom Checkout Extensibility and Shopify Functions (cart transform, discount allocation, payment/delivery customization).",
    "  - Native Shopify B2B portals: Company hierarchy, multiple locations, customer-specific pricing catalogs, Net 30/60 terms, quick order forms, and tax exemption workflows.",
    "  - Internationalization & Localization (Shopify Markets & Markets Pro): Multi-currency pricing, localized domain routing, duties and import tax estimation, automatic currency conversion.",
    "  - Headless Commerce: Storefront API integration with Next.js, React, Remix, Hydrogen, and Oxygen hosting.",
    "  - Enterprise Middleware & Integration: Bi-directional synchronization with ERPs (SAP, NetSuite, Microsoft Dynamics), CRMs (HubSpot, Salesforce), and WMS/OMS platforms.",
    "",
    "### 2.2 Replatforming & Migration Engineering",
    `- **URL:** ${absoluteUrl("/shopify-migration/")}`,
    "- **Supported Source Platforms:**",
    `  - **Magento 1 & Adobe Commerce (Magento 2):** ${absoluteUrl("/magento-to-shopify-migration/")}`,
    `  - **WooCommerce / WordPress:** ${absoluteUrl("/woocommerce-to-shopify-migration/")}`,
    `  - **BigCommerce:** ${absoluteUrl("/bigcommerce-to-shopify-migration/")}`,
    `  - **PrestaShop:** ${absoluteUrl("/prestashop-to-shopify-migration/")}`,
    "  - **Salesforce Commerce Cloud (SFCC), OpenCart, Volusion, Custom Databases**",
    "- **Migration Protocol & Data Protection Standards:**",
    "  - Zero downtime transition strategy with delta-sync cutovers.",
    "  - Complete 1:1 SEO URL redirection mapping to preserve domain rankings and search traffic.",
    "  - Automated database ETL for catalog, customer passwords (via multipass / reset triggers), order history, variant matrices, and custom metafields.",
    "  - Payment and subscription token migrations via compliant payment gateways.",
    "",
    "### 2.3 Shopify Maintenance, Speed Optimization & Core Web Vitals",
    `- **URL:** ${absoluteUrl("/shopify-maintenance-services/")}`,
    "- **Technical Optimization Checklist:**",
    "  - Liquid template auditing: Eliminating redundant loops, excessive section nesting, and unneeded app snippets.",
    "  - JavaScript asset optimization: Dynamic imports, bundle splitting, eliminating render-blocking scripts, and lazy-loading non-critical third-party trackers via Google Tag Manager / Web Workers.",
    "  - Visual asset pipeline: WebP/AVIF compression, modern responsive `srcset`, and explicit dimensions to eliminate Cumulative Layout Shift (CLS).",
    "  - Target Benchmarks: 90+ Google PageSpeed Insights on mobile and desktop, Largest Contentful Paint (LCP) < 2.0s, First Input Delay (FID) / Interaction to Next Paint (INP) < 200ms.",
    "",
    "### 2.4 Conversion Rate Optimization (CRO) & UX Design",
    `- **URL:** ${absoluteUrl("/shopify-cro-agency/")}`,
    "- **Methodology:**",
    "  - Data-driven heuristic audits, heatmaps, scroll maps, and session recording analysis.",
    "  - Quantitative funnel drop-off evaluation: Collection page filtration, PDP add-to-cart velocity, and cart-to-checkout progression.",
    "  - Systematic A/B and multivariate hypothesis testing using tools such as Convert, Optimizely, and VWO.",
    "",
    "### 2.5 Dedicated Team & Staff Augmentation",
    `- **URL:** ${absoluteUrl("/hire-shopify-developers/")}`,
    "- **Staffing Models:** Dedicated Full-Time Developers, Part-Time Dedicated Resources, Hourly Bucket / On-Demand Retainers.",
    "- **Vetting & Experience:** 100% in-house certified Shopify engineers with minimum 3 to 8+ years of dedicated eCommerce domain experience. No unauthorized sub-contracting.",
    "",
    "### 2.6 White-Label Agency Partnership",
    `- **URL:** ${absoluteUrl("/white-label-shopify-development-services/")}`,
    "- **Program Highlights:**",
    "  - Strict non-disclosure agreements (NDAs) protecting agency identity and client ownership.",
    "  - Seamless integration into agency project management ecosystems (Slack, Jira, Asana, Monday, ClickUp).",
    "  - Scalable engineering bandwidth allowing partner agencies to take on enterprise Shopify and web projects without increasing internal payroll overhead.",
    "",
    "### 2.7 Mobile App Engineering",
    `- **URL:** ${absoluteUrl("/mobile-application-development/")}`,
    "- **Platforms:** iOS (Swift), Android (Kotlin), Cross-Platform (Flutter, React Native).",
    "- **Commerce Capabilities:** Mobile shopping apps connected directly to Shopify Storefront API, supporting push notifications, biometrics, Apple Pay, Google Pay, and offline product caching.",
    "",
    "## 3. Technology Stack & Ecosystem Compatibility",
    "",
    "- **Frontend:** Liquid, Next.js (App Router), React 19, TypeScript, Tailwind CSS, Hydrogen, Vue.js, HTML5/CSS3.",
    "- **Backend & APIs:** Node.js, GraphQL, REST, PHP (Laravel, WordPress), Python.",
    "- **Database Systems:** PostgreSQL, MySQL, Redis, MongoDB.",
    "- **Headless & CMS:** Shopify Storefront API, Payload CMS, WordPress (Headless / REST / WPGraphQL), Webflow.",
    "- **eCommerce Platforms:** Shopify, Shopify Plus, BigCommerce, Magento / Adobe Commerce, WooCommerce.",
    "- **Key Ecosystem Partners & Integrations:**",
    "  - **Marketing Automation:** Klaviyo, Omnisend, Mailchimp.",
    "  - **Reviews & Loyalty:** Yotpo, Okendo, Judge.me, Stamped.io, Smile.io, LoyaltyLion.",
    "  - **Subscriptions:** Recharge, Bold Subscriptions, Appstle, Smartrr.",
    "  - **Customer Service:** Gorgias, Zendesk, LiveChat.",
    "  - **Search & Merchandising:** Algolia, Boost Commerce, Searchanise, Fast Simon.",
    "  - **Payments & Logistics:** Stripe, PayPal, Razorpay, Cashfree, Klarna, Afterpay, Shiprocket, Delhivery, ShipStation.",
    "",
    "## 4. Geographic Service Reach",
    "",
    "Dynamic Dreamz serves mid-market and enterprise brands across primary global commerce hubs:",
    `- **North America:** United States (${absoluteUrl("/shopify-development-usa/")} — Chicago, Los Angeles, Miami, New York, San Francisco, Texas), Canada (Toronto, Vancouver).`,
    "- **United Kingdom & Europe:** London, Manchester, Germany, Netherlands, Spain (Barcelona), France.",
    "- **Middle East:** United Arab Emirates (Dubai, Abu Dhabi), Saudi Arabia.",
    "- **Asia-Pacific:** Australia (Sydney, Melbourne), India (Delhi NCR, Mumbai, Bangalore, Ahmedabad, Surat, Pune, Hyderabad, Chennai).",
    "",
    "## 5. Contact & Project Consultation",
    "",
    `- **Project Inquiry / RFP:** ${absoluteUrl("/request-quote/")}`,
    `- **Direct Technical Consultation:** ${absoluteUrl("/book-a-discovery-call/")}`,
    `- **Headquarters Address:** ${siteConfig.legalName}, ${address}`,
    `- **Direct Phone:** ${phone}`,
    `- **Official Inquiries:** ${email}`,
  ];

  if (caseStudies.length > 0) {
    lines.push("", "## 6. Published Case Studies");
    for (const cs of caseStudies) {
      const slug = normalizeCaseStudySlug(cs.slug);
      if (!slug) continue;
      const title = singleLineText(cs.clientName || cs.title) || slug;
      const meta = [singleLineText(cs.technology), singleLineText(cs.industry)]
        .filter(Boolean)
        .join(" | ");
      const summary = singleLineText(cs.summary || cs.projectTitle);
      const detail = [meta, summary].filter(Boolean).join(" — ");
      lines.push(
        `- [${title}](${absoluteUrl(formatCaseStudyRoutePath(slug))})${detail ? `: ${detail}` : ""}`,
      );
    }
  }

  if (additionalPages.length > 0) {
    lines.push("", "## 7. Service & Landing Pages");
    for (const page of additionalPages) {
      lines.push(
        `- [${page.title}](${absoluteUrl(page.path)})${page.description ? `: ${page.description}` : ""}`,
      );
    }
  }

  if (posts.length > 0) {
    lines.push("", "## 8. Recent Engineering & Ecommerce Articles");
    for (const post of posts.slice(0, 40)) {
      const slug = typeof post.slug === "string" ? post.slug.trim().replace(/^\/+|\/+$/g, "") : "";
      if (!slug) continue;
      const title = singleLineText(post.title) || slug;
      const excerpt = singleLineText(post.excerpt);
      lines.push(
        `- [${title}](${absoluteUrl(`/blogs/${slug}/`)})${excerpt ? `: ${excerpt}` : ""}`,
      );
    }
  }

  return lines.join("\n");
}
