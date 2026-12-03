import type { ShopifyCityLandingContent } from "@/components/sections/shopify-city-landing-template";
import { industryBrandLogos } from "@/content/industries";
import { shopifyPlusAgencyTestimonials } from "@/content/shopify-plus-agency";

const HERO_BADGES = [
  {
    src: "/assets/proof/shopify-platinum-partner.svg",
    alt: "Dynamic Dreamz - Shopify Platinum Partner",
    width: 136,
    height: 44,
    href: "https://www.shopify.com/partners/directory/partner/dynamic-dreamz",
  },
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
    href: "https://www.upwork.com/ag/dynamicdreamz/",
  },
] as const;

const HERO_TABLET_SLIDER = {
  bgShapeSrc: "/assets/services/shopify-development-in-bangalore/hero/slide-bg-shape.svg",
  topBadge: {
    src: "/assets/services/shopify-development-in-bangalore/hero/dynamic-dreamz-shopify-platinum-partner.png",
    alt: "Dynamic Dreamz Shopify Platinum Partner",
    width: 173,
    height: 106,
  },
  bottomBadge: {
    src: "/assets/services/shopify-development-in-bangalore/hero/shopify-logo.png",
    alt: "Shopify Logo",
    width: 130,
    height: 126,
  },
  slides: [
    {
      src: "/assets/services/shopify-development-in-bangalore/hero/slide-bellavita.webp",
      alt: "Bella Vita Organic store showcase",
      width: 1600,
      height: 2380,
    },
    {
      src: "/assets/services/shopify-development-in-bangalore/hero/slide-bombay-tshirt.webp",
      alt: "Bombay Shirt Company store showcase",
      width: 1600,
      height: 2380,
    },
    {
      src: "/assets/services/shopify-development-in-bangalore/hero/slide-kalki.webp",
      alt: "Kalki Fashion store showcase",
      width: 1600,
      height: 2380,
    },
    {
      src: "/assets/services/shopify-development-in-bangalore/hero/slide-nokt-1.webp",
      alt: "Nokt-1 store showcase",
      width: 1600,
      height: 2380,
    },
    {
      src: "/assets/services/shopify-development-in-bangalore/hero/slide-ranavat.webp",
      alt: "Ranavat store showcase",
      width: 1600,
      height: 2380,
    },
    {
      src: "/assets/services/shopify-development-in-bangalore/hero/slide-rarerabbit.webp",
      alt: "Rare Rabbit store showcase",
      width: 1600,
      height: 2380,
    },
    {
      src: "/assets/services/shopify-development-in-bangalore/hero/slide-renee-cosmetics.webp",
      alt: "Renee Cosmetics store showcase",
      width: 1600,
      height: 2380,
    },
  ],
};

export const shopifyDevelopmentSanFranciscoContent = {
  "sectionCopy": {
    "faqHeading": "Frequently Asked Questions",
    "portfolioCta": "View our work",
    "portfolioEyebrow": "Portfolio",
    "testimonialsEyebrow": "Client Stories"
  },
  "hero": {
    "eyebrows": [
      "Shopify Development",
      "San Francisco Bay Area"
    ],
    "title": "Shopify development for San Francisco Bay Area brands",
    "description": "Dynamic Dreamz provides Shopify development for brands and agencies in California’s San Francisco Bay Area. Our India-based Shopify developers build custom storefronts, migrate catalogs and support Shopify Plus. We focus on the details that help shoppers choose a product and help your merchandising team launch the next collection.",
    "primaryCta": {
      "label": "Get In Touch",
      "href": "/request-quote/"
    },
    "secondaryCta": {
      "label": "Explore Shopify Services",
      "href": "#services"
    },
    "badges": HERO_BADGES,
    "tabletSlider": HERO_TABLET_SLIDER
  },
  "brands": {
    "title": "Trusted by Leading Brands",
    "items": industryBrandLogos
  },
  "counter": {
    "eyebrow": "Shopify development in San Francisco",
    "heading": "A Shopify development partner for San Francisco Bay Area brands",
    "description": "A beauty shopper choosing an extension shade and a retail buyer placing a wholesale reorder need different storefront experiences. We start by tracing those journeys through your catalog, product pages and connected systems. Your Bay Area team gets an agreed scope, a design they can test on real products, and a clear owner for each part of the build. Explore our [Shopify development services across the USA](/shopify-development-usa/). [Los Angeles Shopify development](/shopify-development-in-los-angeles/) is also available for Southern California teams.",
    "items": [
      {
        "value": "20+",
        "label": "Years of Experience",
        "subLabel": "Established in 2006"
      },
      {
        "value": "150+",
        "label": "Experts",
        "subLabel": "AI empowered. Continuously trained"
      },
      {
        "value": "5,000+",
        "label": "projects delivered",
        "subLabel": "Ecommerce, web and mobile"
      },
      {
        "value": "2500+",
        "label": "Verified 5 star Reviews",
        "subLabel": "From Clutch, Trustpilot & Upwork"
      }
    ]
  },
  "whyChoose": {
    "eyebrow": "Why Shopify",
    "heading": "Why choose Shopify for your Bay Area business?",
    "description": "For a brand with a growing product range, the challenge is keeping the store easy to shop and easy to maintain. These are the Shopify capabilities we consider when planning a Bay Area storefront.",
    "columns": 5,
    "items": [
      {
        "title": "Ease of Use",
        "description": "Give merchandising staff control over campaign pages, product information and collections. We build reusable sections and show your team which changes they can publish directly.",
        "icon": "/assets/services/shopify-development-in-bangalore/why-choose/user-friendly-interface.svg",
        "iconAlt": "User Friendly Interface Icon"
      },
      {
        "title": "Customizable Themes",
        "description": "Use swatches, size guidance, ingredient details or comparison blocks where the buying decision calls for them. The same template can adapt across product families without a separate design for every SKU.",
        "icon": "/assets/services/shopify-development-in-bangalore/why-choose/customizable-themes.svg",
        "iconAlt": "Customizable Themes Icon"
      },
      {
        "title": "Scalability",
        "description": "Add product lines, markets or wholesale buyers as the business grows. We review your catalog model and plan requirements before deciding which features belong in the first release.",
        "icon": "/assets/services/shopify-development-in-bangalore/why-choose/scalability.svg",
        "iconAlt": "Scalability Icon"
      },
      {
        "title": "Integrated Marketing Tools",
        "description": "Connect email, reviews and analytics to the actions that matter, such as a sample request or subscription. We verify event names, consent behavior and test orders with your marketing team.",
        "icon": "/assets/services/shopify-development-in-bangalore/why-choose/marketing-tools.svg",
        "iconAlt": "Marketing Tools Icon"
      },
      {
        "title": "Secure and Reliable",
        "description": "Shopify handles platform hosting and updates. We review app access and test changes in a development theme so that a seasonal campaign can launch with an agreed rollback option.",
        "icon": "/assets/services/shopify-development-in-bangalore/why-choose/security-and-reliability.svg",
        "iconAlt": "Security and Reliability Icon"
      }
    ]
  },
  "services": {
    "eyebrow": "Shopify services in San Francisco",
    "heading": "Our Shopify Development Services",
    "description": "Bring us an existing store, a migration brief or approved designs. We can own the full project or work with your in-house team on the part of the experience that needs attention.",
    "cta": {
      "label": "",
      "href": "/request-quote/"
    },
    "items": [
      {
        "title": "Shopify Plus Store Development",
        "description": "For a brand running DTC and wholesale, we map buyer access, catalogs, commercial terms and checkout requirements. We confirm which features your plan supports and prototype the most complex ordering journey before building the rest.",
        "icon": "/assets/services/shopify-development-in-delhi/services/shopify-plus-store-development.svg",
        "iconAlt": "Shopify Plus Store Development Icon",
        "href": "/shopify-plus-agency/"
      },
      {
        "title": "Shopify Theme Customization",
        "description": "We redesign collections and product templates around the questions shoppers ask before buying. For a beauty catalog, that might mean comparing shades, seeing texture in use and finding a replenishment option without leaving the product page.",
        "icon": "/assets/services/shopify-development-in-delhi/services/shopify-theme-customization.svg",
        "iconAlt": "Custom Shopify Theme Design Icon",
        "href": "/shopify-theme-customization/"
      },
      {
        "title": "Figma / XD to Shopify Conversion",
        "description": "We translate approved designs into responsive Shopify sections. We test them with long product names, out-of-stock variants and real photography so content editors can use the templates beyond the launch collection.",
        "icon": "/assets/services/shopify-development-in-bangalore/services/figma-xd-to-shopify-conversion.svg",
        "iconAlt": "Figma/XD to Shopify Conversion Icon"
      },
      {
        "title": "Shopify App Integration",
        "description": "Subscriptions, reviews, search and email tools often touch the same product page. We map which app owns each interaction, test one-time and recurring purchases, and check what happens when a discount or variant changes.",
        "icon": "/assets/services/shopify-development-in-bangalore/services/shopify-app-integration-customization.svg",
        "iconAlt": "Shopify App Integration Icon",
        "href": "/shopify-development-agency/"
      },
      {
        "title": "Shopify Migration",
        "description": "Moving from Magento, WooCommerce or a custom store? We inventory products, customer records, redirects and subscription contracts. A sample import and test renewal surface issues before the production cutover.",
        "icon": "/assets/services/shopify-development-in-delhi/services/shopify-migration-services.svg",
        "iconAlt": "Seamless Shopify Migration Icon",
        "href": "/shopify-migration/"
      },
      {
        "title": "Shopify Maintenance & Support",
        "description": "Our team can take on campaign launches, theme updates, performance work and checkout regressions. We prioritize the backlog with your lead and give each release a test plan and a preview link.",
        "icon": "/assets/services/shopify-development-in-delhi/services/shopify-maintenance-support.svg",
        "iconAlt": "Shopify Store Maintenance Icon",
        "href": "/buy-shopify-development-hours/"
      },
      {
        "title": "Shopify 2.0 Migration",
        "description": "For a legacy Shopify theme, we map existing customizations and rebuild the sections your editors use most. We check app blocks and analytics on a duplicate theme before switching the published storefront.",
        "icon": "/assets/services/shopify-development-in-delhi/services/shopify-2-0-upgrades.svg",
        "iconAlt": "Shopify 2.0 Upgrade Icon",
        "href": "/migrating-a-theme-to-online-store-2-0/"
      },
      {
        "title": "White Label Shopify Development",
        "description": "Bay Area design and marketing agencies can hand us approved layouts and acceptance criteria. We build behind your brand, share review links with your team and work within your client approval process.",
        "icon": "/assets/services/shopify-development-in-bangalore/services/white-label-shopify-development.svg",
        "iconAlt": "White Label Shopify Development Icon",
        "href": "/white-label-shopify-development-services/"
      }
    ]
  },
  "process": {
    "eyebrow": "How We Work",
    "heading": "Our Shopify development process",
    "description": "We agree on the first release together, then review working storefront pages with the people who will use them. Pacific-time calls can be scheduled around an agreed overlap with our Surat team.",
    "steps": [
      {
        "step": "Step 01",
        "title": "Discovery and Planning",
        "description": "Share a difficult product family, the questions your support team hears and your app list. We document the buying journey, identify technical dependencies and estimate the work before design begins."
      },
      {
        "step": "Step 02",
        "title": "Design and Development",
        "description": "We prototype a representative collection and product page first. Your team can review swatches, unavailable combinations and subscription choices on mobile before the approved patterns are built across the store."
      },
      {
        "step": "Step 03",
        "title": "Testing and Launch",
        "description": "We test the journey from search to payment with representative products and customer accounts. For a migration, we also check redirects, tracking events and imported records against the agreed sample."
      },
      {
        "step": "Step 04",
        "title": "Post Launch Support",
        "description": "After release, we review incoming orders and watch for catalog or tracking issues. Your merchandising team gets a handover on reusable sections and a prioritized list of improvements for the next release."
      }
    ]
  },
  "whyDynamicDreamz": {
    "eyebrow": "Why Dynamic Dreamz",
    "heading": "Why Choose Us for Your Shopify Development Needs?",
    "description": "A good Shopify partner can show both the customer-facing result and the decisions behind it. Here is how our designers, developers and QA team work with Bay Area merchants.",
    "items": [
      {
        "title": "Shopify Platinum Partner",
        "description": "We scope Plus features against real buyer and staff requirements. That gives your team a practical basis for choosing native capabilities, partner apps or custom development.",
        "icon": "/assets/services/shopify-development-in-bangalore/why-choose-dynamic/expert-developers.svg",
        "iconAlt": "Expert Developers Icon"
      },
      {
        "title": "150+ In-House Experts",
        "description": "Design, frontend development, integrations and QA work from the same brief. Your lead can bring us a merchandising question and get input from the people who will implement it.",
        "icon": "/assets/services/shopify-development-in-bangalore/why-choose-dynamic/custom-solutions.svg",
        "iconAlt": "Custom Solutions Icon"
      },
      {
        "title": "5000+ Projects Delivered",
        "description": "Our agency has delivered more than 5,000 projects across ecommerce, web and mobile. The portfolio below includes relevant examples in beauty, apparel and customer-facing product education.",
        "icon": "/assets/services/shopify-development-in-bangalore/why-choose-dynamic/intuitive-design.svg",
        "iconAlt": "Intuitive Design Icon"
      },
      {
        "title": "Custom-First Approach",
        "description": "We start with a representative SKU and a shopper decision. It helps us choose between improving existing theme settings, building a reusable component or integrating a specialist tool.",
        "icon": "/assets/services/shopify-development-in-bangalore/why-choose-dynamic/seo-expertise.svg",
        "iconAlt": "SEO Expertise Icon"
      },
      {
        "title": "Clear Project Milestones",
        "description": "We agree on who approves layouts, when the catalog is ready and which journeys must pass testing. Your team receives a preview and a written decision list at each milestone.",
        "icon": "/assets/services/shopify-development-in-bangalore/why-choose-dynamic/comprehensive-services.svg",
        "iconAlt": "Comprehensive Services Icon"
      },
      {
        "title": "Long-Term Partnership",
        "description": "RANAVAT’s published case study documents our Shopify partnership since 2019. That work illustrates how a storefront can evolve with new collections, campaigns and merchandising needs.",
        "icon": "/assets/services/shopify-development-in-bangalore/why-choose-dynamic/proven-track-record.svg",
        "iconAlt": "Proven Track Record Icon"
      }
    ]
  },
  "portfolio": {
    "heading": "Our Shopify work with US brands",
    "description": "Two Bay Area projects show how different catalogs shape a Shopify store. At Perfect Locks in Walnut Creek, shoppers choose hair extensions by color, length and texture. San Francisco’s Headsets.com serves business buyers comparing office headsets. Our US work for Aetrex adds a third example: product filters for shoppers choosing footwear by size, width and style.",
    "ctaHref": "/our-work/",
    "items": [
      {
        "name": "Perfect Locks",
        "href": "https://www.perfectlocks.com/",
        "image": "/assets/shopify-plus-agency/portfolio/perfect-locks.webp",
        "imageAlt": "Perfect Locks Custom Shopify Storefront built by Dynamic Dreamz",
        "category": "Shopify / Shopify Plus"
      },
      {
        "name": "Headsets",
        "href": "https://www.headsets.com/",
        "image": "/assets/our-work/projects/headsets.webp",
        "imageAlt": "Headsets Custom Shopify Storefront built by Dynamic Dreamz",
        "category": "Shopify / Shopify Plus"
      },
      {
        "name": "Ranavat",
        "href": "https://www.ranavat.com/",
        "image": "/assets/beauty-cosmetics/portfolio/ranavat-skincare.webp",
        "imageAlt": "Ranavat Custom Shopify Storefront built by Dynamic Dreamz",
        "category": "Shopify / Shopify Plus"
      },
      {
        "name": "Aetrex",
        "href": "https://www.aetrex.com/",
        "image": "/assets/case-studies/aetrex.webp",
        "imageAlt": "Aetrex Custom Shopify Storefront built by Dynamic Dreamz",
        "category": "Shopify / Shopify Plus"
      },
      {
        "name": "Inner Grandma",
        "href": "https://innergrandma.com/",
        "image": "/assets/case-studies/inner-grandma.webp",
        "imageAlt": "Inner Grandma Custom Shopify Storefront built by Dynamic Dreamz",
        "category": "Shopify / Shopify Plus"
      },
      {
        "name": "Daniel Walters Eyewear",
        "href": "https://www.danielwalters.com/",
        "image": "/assets/our-work/projects/daniel-walters-eyewear.webp",
        "imageAlt": "Daniel Walters Eyewear Custom Shopify Storefront built by Dynamic Dreamz",
        "category": "Shopify / Shopify Plus"
      },
      {
        "name": "Nekter Juice Bar",
        "href": "https://www.nekterjuicebar.com/",
        "image": "/assets/food-beverages/portfolio/nekter-juice-bar.webp",
        "imageAlt": "Nekter Juice Bar Custom Shopify Storefront built by Dynamic Dreamz",
        "category": "Shopify / Shopify Plus"
      },
      {
        "name": "Atlantic Naturals",
        "href": "https://atlanticnaturals.com/",
        "image": "/assets/case-studies/atlantic-naturals.webp",
        "imageAlt": "Atlantic Naturals Custom Shopify Storefront built by Dynamic Dreamz",
        "category": "Shopify / Shopify Plus"
      }
    ]
  },
  "testimonials": {
    "heading": "Don't Just Take Our Word For It",
    "description": "Hear directly from merchants and agency partners about their experience working with Dynamic Dreamz on store builds, updates and ongoing development.",
    "items": shopifyPlusAgencyTestimonials.items
  },
  "faqs": [
    {
      "question": "Do you work with Shopify merchants across the Bay Area?",
      "answer": "Yes. We serve teams in San Francisco, Oakland, San Jose, Walnut Creek and elsewhere in the Bay Area remotely from Surat, India. We agree on Pacific-time meeting windows and share work through development-store or theme preview links."
    },
    {
      "question": "Can you improve Shopify product discovery without a full redesign?",
      "answer": "Yes. We start with a collection and the product family that generates the most presale questions. We review its filters, swatches, variant selectors and product information on mobile, then scope the theme changes your team can test before committing to a wider redesign."
    },
    {
      "question": "Can you migrate an existing subscription business to Shopify?",
      "answer": "We first review your provider, payment setup and available contract data. A sample import and renewal test establishes which subscriptions can move directly and where customers may need to take action."
    },
    {
      "question": "How do you protect organic traffic during a migration?",
      "answer": "We inventory important landing pages, map changed URLs to relevant destinations, and check titles, canonical tags and internal links. After launch, we review crawl and indexing reports with your team."
    },
    {
      "question": "How much does Shopify development cost?",
      "answer": "A theme improvement, a new storefront and a Plus migration involve different work. Share your URL, product types and priority integrations. We can quote defined deliverables or estimate a block of ongoing development hours."
    },
    {
      "question": "How long does a Bay Area Shopify project take?",
      "answer": "Timing depends on design approvals, data quality and the systems involved. We give you a schedule after discovery, with review dates for design, development, acceptance testing and launch."
    },
    {
      "question": "Can our team update the new store after launch?",
      "answer": "Yes. We demonstrate how to maintain the agreed theme sections and product fields using your own catalog. You can also retain our team for app changes, seasonal work and ongoing optimization."
    },
    {
      "question": "What should we include when requesting a quote?",
      "answer": "Send your store URL, launch window and two products that represent the hardest buying decisions. Include your design files or references, app list and any subscription or wholesale requirements."
    }
  ]
} satisfies ShopifyCityLandingContent;
