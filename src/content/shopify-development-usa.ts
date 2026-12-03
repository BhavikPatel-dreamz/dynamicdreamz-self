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

export const shopifyDevelopmentUsaContent = {
  "sectionCopy": {
    "faqHeading": "Frequently Asked Questions",
    "portfolioCta": "View our work",
    "portfolioEyebrow": "Portfolio",
    "testimonialsEyebrow": "Client Stories"
  },
  "hero": {
    "eyebrows": [
      "Shopify Development",
      "USA"
    ],
    "title": "Shopify development for US brands",
    "description": "Dynamic Dreamz is a Shopify development agency serving brands across the United States. Our India-based Shopify developers build custom storefronts, migrate catalogs and connect B2B ordering systems. As a Shopify Platinum Partner, we help US merchants and agencies choose the right approach for their store and launch plans.",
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
    "eyebrow": "Shopify development in the United States",
    "heading": "A Shopify development partner for US brands",
    "description": "A retailer opening a wholesale channel has a different brief from a brand migrating thousands of products. We look at how customers buy, how your staff manages orders and what needs to carry over from the current store. That gives your team a set of deliverables, review dates and a clear estimate before development begins. [Explore our US service areas](#locations).",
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
  "locations": {
    "eyebrow": "United States",
    "heading": "Shopify development by Location",
    "description": "Explore how we support Shopify merchants in these US cities and across Texas.",
    "sectionId": "locations",
    "items": [
      {
        "region": "New York",
        "label": "New York",
        "href": "/shopify-development-in-new-york/"
      },
      {
        "region": "California",
        "label": "Los Angeles",
        "href": "/shopify-development-in-los-angeles/"
      },
      {
        "region": "Florida",
        "label": "Miami",
        "href": "/shopify-development-in-miami/"
      },
      {
        "region": "Statewide",
        "label": "Texas",
        "href": "/shopify-development-in-texas/"
      },
      {
        "region": "California · Bay Area",
        "label": "San Francisco",
        "href": "/shopify-development-in-san-francisco/"
      },
      {
        "region": "Illinois",
        "label": "Chicago",
        "href": "/shopify-development-in-chicago/"
      }
    ]
  },
  "whyChoose": {
    "eyebrow": "Why Shopify",
    "heading": "Why choose Shopify for your US business?",
    "description": "Shopify brings your catalog, storefront and orders into one platform. The features you choose should make a difference to the people running the store as well as the customers buying from it.",
    "columns": 5,
    "items": [
      {
        "title": "Ease of Use",
        "description": "Shopify’s dashboard makes it straightforward for internal teams to manage products, orders, customers, promotions and day-to-day store operations.",
        "icon": "/assets/services/shopify-development-in-bangalore/why-choose/user-friendly-interface.svg",
        "iconAlt": "User Friendly Interface Icon"
      },
      {
        "title": "Customizable Themes",
        "description": "Choose from established themes or build a customized storefront that reflects your brand, customer journey and merchandising requirements.",
        "icon": "/assets/services/shopify-development-in-bangalore/why-choose/customizable-themes.svg",
        "iconAlt": "Customizable Themes Icon"
      },
      {
        "title": "Scalability",
        "description": "Shopify can support businesses from early-stage ecommerce through high-volume Shopify Plus operations as products, markets and order volumes grow.",
        "icon": "/assets/services/shopify-development-in-bangalore/why-choose/scalability.svg",
        "iconAlt": "Scalability Icon"
      },
      {
        "title": "Integrated Marketing Tools",
        "description": "Connect email, social commerce, search, reviews, loyalty, subscriptions, analytics and other marketing tools within the wider Shopify ecosystem.",
        "icon": "/assets/services/shopify-development-in-bangalore/why-choose/marketing-tools.svg",
        "iconAlt": "Marketing Tools Icon"
      },
      {
        "title": "Secure and Reliable",
        "description": "Shopify manages hosting, platform security and infrastructure updates, allowing ecommerce teams to focus more heavily on their customers and growth.",
        "icon": "/assets/services/shopify-development-in-bangalore/why-choose/security-and-reliability.svg",
        "iconAlt": "Security and Reliability Icon"
      }
    ]
  },
  "services": {
    "eyebrow": "Shopify services for US businesses",
    "heading": "Our Shopify Development Services",
    "description": "Hire our team for a complete store build, a migration or a defined development sprint. We can work directly with your ecommerce lead or provide white-label delivery for a US agency.",
    "cta": {
      "label": "",
      "href": "/request-quote/"
    },
    "items": [
      {
        "title": "Shopify Plus Store Development",
        "description": "We design and develop Shopify Plus storefronts for established US brands, including complex DTC and wholesale requirements, Shopify B2B, checkout customization and international commerce.",
        "icon": "/assets/services/shopify-development-in-delhi/services/shopify-plus-store-development.svg",
        "iconAlt": "Shopify Plus Store Development Icon",
        "href": "/shopify-plus-agency/"
      },
      {
        "title": "Shopify Theme Customization",
        "description": "We customize Shopify themes around your brand identity, product merchandising and customer journey while keeping responsive behavior, performance and conversion in focus.",
        "icon": "/assets/services/shopify-development-in-delhi/services/shopify-theme-customization.svg",
        "iconAlt": "Custom Shopify Theme Design Icon",
        "href": "/shopify-theme-customization/"
      },
      {
        "title": "Figma / XD to Shopify Conversion",
        "description": "Already have the design? We convert approved Figma or Adobe XD files into responsive Shopify storefronts while preserving design detail across desktop and mobile.",
        "icon": "/assets/services/shopify-development-in-bangalore/services/figma-xd-to-shopify-conversion.svg",
        "iconAlt": "Figma/XD to Shopify Conversion Icon"
      },
      {
        "title": "Shopify App Integration",
        "description": "Connect your Shopify store to ERP, CRM, PIM, OMS, 3PL, subscriptions, payments, marketing and other business systems using suitable apps, APIs or custom middleware.",
        "icon": "/assets/services/shopify-development-in-bangalore/services/shopify-app-integration-customization.svg",
        "iconAlt": "Shopify App Integration Icon",
        "href": "/shopify-development-agency/"
      },
      {
        "title": "Shopify Migration",
        "description": "Moving from WooCommerce, Magento, BigCommerce or a custom platform? We plan products, customers, content, redirects, integrations and launch validation for a controlled migration.",
        "icon": "/assets/services/shopify-development-in-delhi/services/shopify-migration-services.svg",
        "iconAlt": "Seamless Shopify Migration Icon",
        "href": "/shopify-migration/"
      },
      {
        "title": "Shopify Maintenance & Support",
        "description": "Keep your store evolving with ongoing fixes, feature development, CRO, speed optimization and performance improvements. Choose flexible hourly or ongoing development support.",
        "icon": "/assets/services/shopify-development-in-delhi/services/shopify-maintenance-support.svg",
        "iconAlt": "Shopify Store Maintenance Icon",
        "href": "/buy-shopify-development-hours/"
      },
      {
        "title": "Shopify 2.0 Migration",
        "description": "Upgrade older Shopify theme architecture to Online Store 2.0 to improve section flexibility, content management and future customization options.",
        "icon": "/assets/services/shopify-development-in-delhi/services/shopify-2-0-upgrades.svg",
        "iconAlt": "Shopify 2.0 Upgrade Icon",
        "href": "/migrating-a-theme-to-online-store-2-0/"
      },
      {
        "title": "White Label Shopify Development",
        "description": "US digital and ecommerce agencies can use Dynamic Dreamz as a behind-the-scenes Shopify development partner with confidentiality and delivery under the agency’s brand.",
        "icon": "/assets/services/shopify-development-in-bangalore/services/white-label-shopify-development.svg",
        "iconAlt": "White Label Shopify Development Icon",
        "href": "/white-label-shopify-development-services/"
      }
    ]
  },
  "process": {
    "eyebrow": "How We Work",
    "heading": "Our Shopify development process",
    "description": "Whether your team is launching a first store or moving an established business to Shopify Plus, we agree on the scope, approval points and launch responsibilities together.",
    "steps": [
      {
        "step": "Step 01",
        "title": "Discovery and Planning",
        "description": "Share a representative product, an order and the platforms your team uses. We map the customer journey and operational handoffs, agree on the first release and estimate the work."
      },
      {
        "step": "Step 02",
        "title": "Design and Development",
        "description": "We design a representative collection and product page, then build the approved layouts in a development store or theme. Your staff can review the experience using real products on desktop and mobile."
      },
      {
        "step": "Step 03",
        "title": "Testing and Launch",
        "description": "We test retail and wholesale orders as appropriate, check inventory handoffs, and rehearse redirects for migrations. Your team reviews the acceptance checklist before we schedule cutover."
      },
      {
        "step": "Step 04",
        "title": "Post Launch Support",
        "description": "We review early orders and priority journeys after release. Your team gets a walkthrough of editable sections and can book ongoing help with features, conversion work and integrations."
      }
    ]
  },
  "whyDynamicDreamz": {
    "eyebrow": "Why Dynamic Dreamz",
    "heading": "Why Choose Us for Your Shopify Development Needs?",
    "description": "Our designers, developers and QA team work from the same brief. Your US project lead gets preview links, a written record of decisions and review calls scheduled around an agreed time-zone overlap.",
    "items": [
      {
        "title": "Shopify Platinum Partner",
        "description": "Dynamic Dreamz is a Shopify Platinum Partner with experience across Shopify and Shopify Plus development.",
        "icon": "/assets/services/shopify-development-in-bangalore/why-choose-dynamic/expert-developers.svg",
        "iconAlt": "Expert Developers Icon"
      },
      {
        "title": "150+ In-House Experts",
        "description": "With 150+ experts across development, design, mobile and full stack, we can support both individual projects and ongoing ecommerce requirements.",
        "icon": "/assets/services/shopify-development-in-bangalore/why-choose-dynamic/custom-solutions.svg",
        "iconAlt": "Custom Solutions Icon"
      },
      {
        "title": "Experience with US merchants",
        "description": "Our portfolio includes US brands across beauty, fashion, food and beverage, health, retail, pet products and B2B ecommerce.",
        "icon": "/assets/services/shopify-development-in-bangalore/why-choose-dynamic/intuitive-design.svg",
        "iconAlt": "Intuitive Design Icon"
      },
      {
        "title": "Project milestones",
        "description": "We work with clear estimates, agreed scope, project communication and delivery planning so clients know what is being worked on and why.",
        "icon": "/assets/services/shopify-development-in-bangalore/why-choose-dynamic/seo-expertise.svg",
        "iconAlt": "SEO Expertise Icon"
      },
      {
        "title": "Ongoing development",
        "description": "Many clients continue working with Dynamic Dreamz after launch for maintenance, new features, integrations, CRO and ongoing development.",
        "icon": "/assets/services/shopify-development-in-bangalore/why-choose-dynamic/comprehensive-services.svg",
        "iconAlt": "Comprehensive Services Icon"
      },
      {
        "title": "White-label delivery",
        "description": "We also support US agencies as a confidential Shopify development partner working behind their brand when additional delivery capacity is needed.",
        "icon": "/assets/services/shopify-development-in-bangalore/why-choose-dynamic/proven-track-record.svg",
        "iconAlt": "Proven Track Record Icon"
      }
    ]
  },
  "portfolio": {
    "heading": "Our Shopify work with US brands",
    "description": "RANAVAT has worked with us on its Shopify store since 2019. For Nékter Juice Bar, we simplified online ordering and connected pickup orders to individual branches. Daniel Walters Eyewear brought us a different brief: moving its catalog from BigCommerce to Shopify. For Inner Grandma, we fixed a product-page issue affecting shoppers using Instagram on Android. Its reported conversion rate rose from 0.63% to 0.84%. [Read the Inner Grandma case study.](/case-studies/inner-grandma/).",
    "ctaHref": "/our-work/",
    "items": [
      {
        "name": "Ranavat",
        "href": "https://www.ranavat.com/",
        "image": "/assets/beauty-cosmetics/portfolio/ranavat-skincare.webp",
        "imageAlt": "Ranavat Custom Shopify Storefront built by Dynamic Dreamz",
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
        "name": "Perfect Locks",
        "href": "https://www.perfectlocks.com/",
        "image": "/assets/shopify-plus-agency/portfolio/perfect-locks.webp",
        "imageAlt": "Perfect Locks Custom Shopify Storefront built by Dynamic Dreamz",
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
        "name": "Aetrex",
        "href": "https://www.aetrex.com/",
        "image": "/assets/case-studies/aetrex.webp",
        "imageAlt": "Aetrex Custom Shopify Storefront built by Dynamic Dreamz",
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
      "question": "Does Dynamic Dreamz provide Shopify development services for businesses in the USA?",
      "answer": "Yes. Dynamic Dreamz is an India-based Shopify Platinum Partner working remotely with businesses and agencies across the United States on Shopify and Shopify Plus projects."
    },
    {
      "question": "Where are your Shopify developers based, and how do they work with US teams?",
      "answer": "Our Shopify developers work remotely from Surat, India. At kickoff we agree on a meeting window in your US time zone, who approves changes and how your team will review the store. You can share designs and feedback through preview links between calls. [Explore options for hiring Shopify developers.](/shopify-experts/)"
    },
    {
      "question": "How much does Shopify development cost for a US business?",
      "answer": "Cost depends on project scope, design requirements, integrations, migration complexity and customization. We support fixed-scope projects as well as hourly and ongoing development engagements."
    },
    {
      "question": "Do you offer Shopify Plus development for US businesses?",
      "answer": "Yes. As a Shopify Platinum Partner, Dynamic Dreamz works on Shopify Plus projects for DTC, B2B and established ecommerce businesses across the United States."
    },
    {
      "question": "Can you handle Shopify theme customization for US brands?",
      "answer": "Yes. Shopify theme customization is one of our core services. We work from existing themes, brand guidelines or approved designs to create responsive storefront experiences around each business’s requirements."
    },
    {
      "question": "Do you provide white-label Shopify development for US agencies?",
      "answer": "Yes. Dynamic Dreamz works as a behind-the-scenes Shopify development partner for digital and ecommerce agencies, with delivery under the agency’s brand and confidentiality around the relationship."
    },
    {
      "question": "How long does it take to build a Shopify store?",
      "answer": "Timeline depends on scope. A straightforward build may take several weeks, while custom Shopify Plus, migration and integration-heavy projects usually require a longer delivery schedule."
    },
    {
      "question": "Which US industries have you worked with?",
      "answer": "Our US portfolio includes brands across beauty and cosmetics, fashion, food and beverage, health and nutrition, eyewear, pet products, retail and B2B ecommerce."
    },
    {
      "question": "Can you migrate my existing ecommerce store to Shopify?",
      "answer": "Yes. We handle Shopify migrations from WooCommerce, Magento, BigCommerce and custom-built ecommerce systems. Migration planning can cover products, customers, content, redirects, integrations, tracking and launch validation."
    }
  ]
} satisfies ShopifyCityLandingContent;
