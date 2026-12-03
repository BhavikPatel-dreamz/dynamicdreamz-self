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

export const shopifyDevelopmentChicagoContent = {
  "sectionCopy": {
    "faqHeading": "Frequently Asked Questions",
    "portfolioCta": "View our work",
    "portfolioEyebrow": "Portfolio",
    "testimonialsEyebrow": "Client Stories"
  },
  "hero": {
    "eyebrows": [
      "Shopify Development",
      "Chicago"
    ],
    "title": "Shopify development for Chicago retailers and wholesalers",
    "description": "Dynamic Dreamz provides Shopify development for retailers, wholesalers and agencies in Chicago, Illinois. Our India-based Shopify developers build storefronts, connect inventory and fulfillment systems, and support Shopify Plus projects. We work with your sales and operations teams on B2B ordering, shipping and store pickup.",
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
    "eyebrow": "Shopify development in Chicago",
    "heading": "A Shopify development partner for Chicago retailers and wholesalers",
    "description": "A retail customer needs to know where an item is available. A trade buyer may need case pricing, an approved account and a quick way to reorder. We use examples from your business to define both experiences, then work backward from the order to the inventory system, store staff and customer communications. Explore our [Shopify development services across the USA](/shopify-development-usa/).",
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
    "heading": "Why choose Shopify for your Chicago business?",
    "description": "For retailers with a counter, a warehouse or a wholesale sales team, the value of Shopify depends on how well an online order fits the way people work. These five capabilities shape the store we propose.",
    "columns": 5,
    "items": [
      {
        "title": "Ease of Use",
        "description": "Manage products, orders and customer information in a shared admin. We document which tasks belong to your ecommerce, sales and fulfillment teams so staff know where to check an order.",
        "icon": "/assets/services/shopify-development-in-bangalore/why-choose/user-friendly-interface.svg",
        "iconAlt": "User Friendly Interface Icon"
      },
      {
        "title": "Customizable Themes",
        "description": "Show pack sizes, purchasing units, lead times and pickup instructions in the places buyers need them. Staff can update those details using agreed product fields and reusable sections.",
        "icon": "/assets/services/shopify-development-in-bangalore/why-choose/customizable-themes.svg",
        "iconAlt": "Customizable Themes Icon"
      },
      {
        "title": "Scalability",
        "description": "Plan for new branches, accounts or product lines. We map what can be shared across locations and what needs separate inventory, pricing or approval rules as the business expands.",
        "icon": "/assets/services/shopify-development-in-bangalore/why-choose/scalability.svg",
        "iconAlt": "Scalability Icon"
      },
      {
        "title": "Integrated Marketing Tools",
        "description": "Connect email and analytics to buyer actions such as a wholesale application, an online order or a repeat purchase. Test transactions help your team check that reporting captures the right events.",
        "icon": "/assets/services/shopify-development-in-bangalore/why-choose/marketing-tools.svg",
        "iconAlt": "Marketing Tools Icon"
      },
      {
        "title": "Secure and Reliable",
        "description": "Shopify manages its hosted platform. We test staff access, app permissions and order handoffs, including the exception path when a fulfillment system does not acknowledge an order.",
        "icon": "/assets/services/shopify-development-in-bangalore/why-choose/security-and-reliability.svg",
        "iconAlt": "Security and Reliability Icon"
      }
    ]
  },
  "services": {
    "eyebrow": "Shopify services in Chicago",
    "heading": "Our Shopify Development Services",
    "description": "We can build a new retail store, migrate a legacy wholesale catalog or improve one workflow in an existing Shopify store. Each service starts with the customers, systems and staff involved.",
    "cta": {
      "label": "",
      "href": "/request-quote/"
    },
    "items": [
      {
        "title": "Shopify Plus Store Development",
        "description": "We scope buyer permissions, catalogs, account pricing and payment terms for trade customers alongside your retail storefront. We confirm the features available on your Shopify plan before recommending a combined or separate buying experience.",
        "icon": "/assets/services/shopify-development-in-delhi/services/shopify-plus-store-development.svg",
        "iconAlt": "Shopify Plus Store Development Icon",
        "href": "/shopify-plus-agency/"
      },
      {
        "title": "Shopify Theme Customization",
        "description": "We adapt collections, product pages and cart messaging for retail units, cases and bulk orders. Buyers see how an item is sold and where pickup is available before they commit to the order.",
        "icon": "/assets/services/shopify-development-in-delhi/services/shopify-theme-customization.svg",
        "iconAlt": "Custom Shopify Theme Design Icon",
        "href": "/shopify-theme-customization/"
      },
      {
        "title": "Figma / XD to Shopify Conversion",
        "description": "We turn approved Figma or XD layouts into editable Shopify sections and templates. Designs are tested with long specifications, different units of measure and realistic mobile orders before handover.",
        "icon": "/assets/services/shopify-development-in-bangalore/services/figma-xd-to-shopify-conversion.svg",
        "iconAlt": "Figma/XD to Shopify Conversion Icon"
      },
      {
        "title": "Shopify App Integration",
        "description": "We connect Shopify to inventory, ERP, email or fulfillment systems. Together we decide which system owns stock, prices and order status, then test duplicate messages, failed syncs and staff alerts.",
        "icon": "/assets/services/shopify-development-in-bangalore/services/shopify-app-integration-customization.svg",
        "iconAlt": "Shopify App Integration Icon",
        "href": "/shopify-development-agency/"
      },
      {
        "title": "Shopify Migration",
        "description": "For a move from Magento, WooCommerce or a custom platform, we map SKUs, accounts, historical data and redirects. We rehearse imports and run sample retail, pickup and trade orders before cutover.",
        "icon": "/assets/services/shopify-development-in-delhi/services/shopify-migration-services.svg",
        "iconAlt": "Seamless Shopify Migration Icon",
        "href": "/shopify-migration/"
      },
      {
        "title": "Shopify Maintenance & Support",
        "description": "We can investigate failed order flows, support catalog updates and release theme improvements. Each change is tested against the store locations and customer types it affects.",
        "icon": "/assets/services/shopify-development-in-delhi/services/shopify-maintenance-support.svg",
        "iconAlt": "Shopify Store Maintenance Icon",
        "href": "/buy-shopify-development-hours/"
      },
      {
        "title": "Shopify 2.0 Migration",
        "description": "We rebuild legacy theme features as editable sections where appropriate. A preview theme lets your team compare product specifications, account behavior and pickup messaging before launch.",
        "icon": "/assets/services/shopify-development-in-delhi/services/shopify-2-0-upgrades.svg",
        "iconAlt": "Shopify 2.0 Upgrade Icon",
        "href": "/migrating-a-theme-to-online-store-2-0/"
      },
      {
        "title": "White Label Shopify Development",
        "description": "Chicago agencies can keep client strategy and communication in-house while our team delivers Shopify implementation and QA. We work to your designs and provide estimates, previews and handover notes.",
        "icon": "/assets/services/shopify-development-in-bangalore/services/white-label-shopify-development.svg",
        "iconAlt": "White Label Shopify Development Icon",
        "href": "/white-label-shopify-development-services/"
      }
    ]
  },
  "process": {
    "eyebrow": "How We Work",
    "heading": "Our Shopify development process",
    "description": "We involve the people who take orders, set prices and fulfill the sale. Working sessions are planned around an agreed Central-time overlap, with written decisions between calls.",
    "steps": [
      {
        "step": "Step 01",
        "title": "Discovery and Planning",
        "description": "Bring one typical retail order and one trade or pickup order. We map the systems, pricing rules and handoffs for each, record the exceptions and agree what the first release must support."
      },
      {
        "step": "Step 02",
        "title": "Design and Development",
        "description": "We prototype the product and ordering flow with real SKUs. Sales reviews the wholesale experience, operations checks fulfillment instructions, and developers implement the approved rules in a test environment."
      },
      {
        "step": "Step 03",
        "title": "Testing and Launch",
        "description": "We place test orders across account types and locations. Your team signs off on pricing, stock availability, order routing, notifications and cancellation handling before the production switch."
      },
      {
        "step": "Step 04",
        "title": "Post Launch Support",
        "description": "We review the first order handoffs with your staff and prioritize any issues. We then agree which improvements, additional locations or wholesale features should be included in the next release."
      }
    ]
  },
  "whyDynamicDreamz": {
    "eyebrow": "Why Dynamic Dreamz",
    "heading": "Why Choose Us for Your Shopify Development Needs?",
    "description": "Our delivery team brings design and engineering into the same conversation as sales and operations. That matters when a change to a product page also affects the warehouse or a store counter.",
    "items": [
      {
        "title": "Shopify Platinum Partner",
        "description": "We assess how Shopify and Plus features fit your catalogs, buyer permissions and integration needs. You receive a recommendation tied to the workflows your business actually runs.",
        "icon": "/assets/services/shopify-development-in-bangalore/why-choose-dynamic/expert-developers.svg",
        "iconAlt": "Expert Developers Icon"
      },
      {
        "title": "150+ In-House Experts",
        "description": "Our in-house team covers storefront development, user experience, integrations and QA. A technical lead can review an order-routing decision alongside the people designing the checkout journey.",
        "icon": "/assets/services/shopify-development-in-bangalore/why-choose-dynamic/custom-solutions.svg",
        "iconAlt": "Custom Solutions Icon"
      },
      {
        "title": "5000+ Projects Delivered",
        "description": "Our agency’s 5,000-plus delivered projects span ecommerce, web and mobile. Nékter’s case study below shows how our Shopify work connected the online buying experience with individual pickup locations.",
        "icon": "/assets/services/shopify-development-in-bangalore/why-choose-dynamic/intuitive-design.svg",
        "iconAlt": "Intuitive Design Icon"
      },
      {
        "title": "Custom-First Approach",
        "description": "We use a sample order to decide whether a Shopify setting, an existing app or a custom integration is the simplest reliable solution. Your team can review the tradeoffs before development.",
        "icon": "/assets/services/shopify-development-in-bangalore/why-choose-dynamic/seo-expertise.svg",
        "iconAlt": "SEO Expertise Icon"
      },
      {
        "title": "Clear Project Milestones",
        "description": "We schedule decisions around catalog readiness, access to connected systems and staff testing. You can see which items are approved and what still needs an owner before go-live.",
        "icon": "/assets/services/shopify-development-in-bangalore/why-choose-dynamic/comprehensive-services.svg",
        "iconAlt": "Comprehensive Services Icon"
      },
      {
        "title": "Long-Term Partnership",
        "description": "As you add a branch, change fulfillment partners or expand a trade catalog, we can revisit the same order flows and extend them without starting the planning process from scratch.",
        "icon": "/assets/services/shopify-development-in-bangalore/why-choose-dynamic/proven-track-record.svg",
        "iconAlt": "Proven Track Record Icon"
      }
    ]
  },
  "portfolio": {
    "heading": "Our Shopify work with US brands",
    "description": "For Chicago teams planning store pickup, Nékter Juice Bar is a useful US example: customers choose a pickup location, and each branch handles its own orders. Headsets.com shows how a specialist catalog serves business buyers. For retailers considering a platform move, our Daniel Walters Eyewear case study covers a BigCommerce-to-Shopify migration.",
    "ctaHref": "/our-work/",
    "items": [
      {
        "name": "Nekter Juice Bar",
        "href": "https://www.nekterjuicebar.com/",
        "image": "/assets/food-beverages/portfolio/nekter-juice-bar.webp",
        "imageAlt": "Nekter Juice Bar Custom Shopify Storefront built by Dynamic Dreamz",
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
        "name": "Daniel Walters Eyewear",
        "href": "https://www.danielwalters.com/",
        "image": "/assets/our-work/projects/daniel-walters-eyewear.webp",
        "imageAlt": "Daniel Walters Eyewear Custom Shopify Storefront built by Dynamic Dreamz",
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
        "name": "Ranavat",
        "href": "https://www.ranavat.com/",
        "image": "/assets/beauty-cosmetics/portfolio/ranavat-skincare.webp",
        "imageAlt": "Ranavat Custom Shopify Storefront built by Dynamic Dreamz",
        "category": "Shopify / Shopify Plus"
      },
      {
        "name": "Perfect Locks",
        "href": "https://www.perfectlocks.com/",
        "image": "/assets/shopify-plus-agency/portfolio/perfect-locks.webp",
        "imageAlt": "Perfect Locks Custom Shopify Storefront built by Dynamic Dreamz",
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
      "question": "Do you work with Chicago retailers and wholesalers remotely?",
      "answer": "Yes. Our Shopify team is based in Surat, India and works with Chicago merchants and agencies remotely. At kickoff we agree on Central-time review windows, decision owners and how previews and feedback will be shared."
    },
    {
      "question": "Can Shopify B2B and retail customers order from the same store?",
      "answer": "Yes, when your Shopify plan and operating rules support a combined store. We check buyer permissions, catalog pricing, payment terms and what guests can see. Sample retail and wholesale orders help us assess whether one storefront can serve both groups. See [our Shopify B2B services](/shopify-b2b/)."
    },
    {
      "question": "How do you test pickup at several stores?",
      "answer": "We place orders for available and unavailable products at representative locations. We check what the shopper sees, which branch receives the order, what its staff must do and which notifications reach the customer."
    },
    {
      "question": "Can Shopify connect to our existing inventory or ERP system?",
      "answer": "We review its API, connector or export options and agree which system owns stock and pricing. The integration scope includes update frequency, failure handling and reconciliation so staff can identify discrepancies."
    },
    {
      "question": "How much does a Chicago Shopify build cost?",
      "answer": "We estimate from the number of templates, account types, integrations and migration requirements. A sample catalog and anonymized orders help us separate a straightforward theme build from work that needs custom pricing or routing logic."
    },
    {
      "question": "How long should we plan for migration and testing?",
      "answer": "We set the schedule after reviewing data quality, integration access and approval dates. A trial import and staff acceptance testing are explicit milestones, and we schedule cutover around your operating hours."
    },
    {
      "question": "What support is available after launch?",
      "answer": "We can support theme changes, catalog improvements, integration issues and additional pickup locations. Your team agrees on priorities and reviews each update against representative orders before release."
    },
    {
      "question": "What should we send for an estimate?",
      "answer": "Share your store URL, a sample catalog, anonymized pricing and orders, and the names of your inventory and fulfillment systems. Include your launch window and the order step that takes staff the most time today."
    }
  ]
} satisfies ShopifyCityLandingContent;
