import { createIndiaCityContactCta } from "@/content/common";
import { indiaCityShopifyLocalCopy } from "@/content/india-city-local-copy";
import { industryBrandLogos } from "@/content/industries";
import { shopifyPlusAgencyTestimonials } from "@/content/shopify-plus-agency";

export const shopifyDevelopmentAhmedabadContent = {
  contactCta: createIndiaCityContactCta("Ahmedabad"),
  localContext: indiaCityShopifyLocalCopy.ahmedabad,
  sectionCopy: {
    faqHeading: "Frequently Asked Questions",
    portfolioCta: "View our work",
    portfolioEyebrow: "Portfolio",
    testimonialsEyebrow: "Client Stories",
  },
  hero: {
    eyebrows: ["Shopify Development", "Ahmedabad"],
    title: "Shopify Development Company in Ahmedabad",
    description:
      "Dynamic Dreamz helps brands, retailers, manufacturers, D2C businesses, and agencies in Ahmedabad build, redesign, migrate, and scale Shopify and Shopify Plus stores. Our Ahmedabad team works as part of the wider 150+ expert company across design, development, QA, integrations, and ongoing support.",
    primaryCta: {
      label: "Get In Touch",
      href: "/request-quote/",
    },
    secondaryCta: {
      label: "Explore Shopify Services",
      href: "#services",
    },
    badges: [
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
    ],
    tabletSlider: {
      bgShapeSrc:
        "/assets/services/shopify-development-in-bangalore/hero/slide-bg-shape.svg",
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
    },
  },

  brands: {
    title: "Trusted by Leading Brands",
    items: industryBrandLogos,
  },

  officeTeam: {
    eyebrow: "Our Ahmedabad Team",
    heading:
      "Shopify Development from Ahmedabad, backed by a Wider Ecommerce Team",
    description:
      "Dynamic Dreamz has a development office in Ahmedabad, established in 2020. The local team is part of the same in-house delivery structure used across Shopify design, development, QA and integrations for clients in India and internationally.",
    address: {
      title: "Dynamic Dreamz · Ahmedabad",
      address:
        "202 – Iscon Emporio, Pandurang Shashtri Marg, Ahmedabad, Gujarat 380015, India",
      link: {
        label: "View contact details",
        href: "/contact-us/",
      },
    },
    tools: [
      {
        name: "Ahmedabad Team",
        description:
          "Work with our team from the Ahmedabad office when a local touchpoint is useful.",
      },
      {
        name: "Shopify Platinum Partner",
        description:
          "Shopify platform expertise supported by verifiable partner status.",
      },
      {
        name: "150+ Company Experts",
        description:
          "Access Shopify, UI/UX, QA, mobile and full-stack capability under one roof.",
      },
      {
        name: "Long-Term Delivery",
        description:
          "Use project-based, flexible or dedicated development support as your roadmap grows.",
      },
    ],
  },

  whyChoose: {
    columns: 4,
    eyebrow: "Why Shopify",
    heading: "Why Choose Shopify for Your Business?",
    description:
      "Shopify gives businesses a hosted commerce platform with storefront themes, product and order management, app integrations, analytics and a path to Shopify Plus when operational needs become more complex.",
    items: [
      {
        title: "Easy Store Management",
        description:
          "Manage products, orders, content and day-to-day storefront operations from one commerce platform.",
        icon: "/assets/services/shopify-development-in-surat/why-choose/easy-store-management.svg",
        iconAlt: "Easy Store Management Icon",
      },
      {
        title: "Flexible Storefronts",
        description:
          "Start with a theme, customize an existing theme or build a more tailored storefront around your brand.",
        icon: "/assets/shopify-maintenance-services/services/store-customization-and-development.svg",
        iconAlt: "Flexible Storefronts Icon",
      },
      {
        title: "Apps & Integrations",
        description:
          "Connect marketing, payments, shipping, inventory, reviews, CRM and other business systems.",
        icon: "/assets/services/shopify-development-in-surat/why-choose/apps-and-integrations.svg",
        iconAlt: "Apps & Integrations Icon",
      },
      {
        title: "Room to Scale",
        description:
          "Extend the store with Shopify Plus, B2B, custom apps, APIs and deeper integrations as requirements grow.",
        icon: "/assets/seo-services/services/link-building.svg",
        iconAlt: "Room to Scale Icon",
      },
    ],
  },

  services: {
    eyebrow: "Shopify Services in Ahmedabad",
    heading: "Our Shopify Development Services",
    description:
      "From a first storefront to complex Shopify Plus and integration work, our team can join for a defined project or continue as your long-term Shopify development partner.",
    cta: {
      label: "",
      href: "/request-quote/",
    },
    items: [
      {
        title: "Shopify Plus Store Development",
        description:
          "As the best Shopify website development company in Ahmedabad, we specialize in integrating advanced Shopify Plus features to deliver a smooth and high performance Shopify store that enhances user experience, drives conversions, and scales effortlessly as your business grows.",
        icon: "/assets/services/shopify-development-in-delhi/services/shopify-plus-store-development.svg",
        iconAlt: "Shopify Plus Store Development Icon",
      },
      {
        title: "Custom Shopify Theme Design & Customization",
        description:
          "We help you build a unique brand identity by designing custom themes that reflect your business’s essence. Whether it’s redesigning an existing theme or creating one from scratch, our team ensures your store is visually appealing, responsive, and optimized for better user engagement and conversions.",
        icon: "/assets/services/shopify-development-in-delhi/services/shopify-theme-customization.svg",
        iconAlt: "Custom Shopify Theme Design Icon",
        href: "/shopify-theme-customization/",
      },
      {
        title: "Figma/XD to Shopify Conversion",
        description:
          "Have a custom design made in Figma? Our developers will convert this design into fully functional Shopify stores, maintaining pixel perfect accuracy, responsive layouts, and high performance standards.",
        icon: "/assets/services/shopify-development-in-bangalore/services/figma-xd-to-shopify-conversion.svg",
        iconAlt: "Figma/XD to Shopify Conversion Icon",
      },
      {
        title: "Shopify App Integration & Customization",
        description:
          "We provide custom Shopify app development services to help extend the functionality of your store. Suppose you need unique features or integrations with third party Shopify apps. In that case, our team can effectively integrate apps that fit your specific requirements.",
        icon: "/assets/services/shopify-development-in-bangalore/services/shopify-app-integration-customization.svg",
        iconAlt: "Shopify App Integration Icon",
      },
      {
        title: "Seamless Shopify Migration",
        description:
          "Ready to move your store to Shopify? As one of the best Shopify experts in Ahmedabad, our Shopify migration services provide a smooth transition, transferring all your important data, such as products, customer information, and order history, to Shopify.",
        icon: "/assets/services/shopify-development-in-delhi/services/shopify-migration-services.svg",
        iconAlt: "Seamless Shopify Migration Icon",
        href: "/shopify-migration/",
      },
      {
        title: "Shopify Store Maintenance & Support",
        description:
          "Our team provides continuous maintenance and support services to keep your Shopify store running smoothly. From regular updates and security patches to troubleshooting and performance optimization, we offer the support required to ensure your store stays secure, up to date, and prepared to satisfy your business demands.",
        icon: "/assets/services/shopify-development-in-delhi/services/shopify-maintenance-support.svg",
        iconAlt: "Shopify Store Maintenance Icon",
        href: "/buy-shopify-development-hours/",
      },
      {
        title: "Shopify 2.0 Upgrade & Migration",
        description:
          "Upgrade to Shopify 2.0 for enhanced performance, better store management, and a more flexible and feature rich platform. Our Shopify 2.0 migration services help you unlock new features, access better apps, and provide an even better shopping experience for your customers.",
        icon: "/assets/services/shopify-development-in-delhi/services/shopify-2-0-upgrades.svg",
        iconAlt: "Shopify 2.0 Upgrade Icon",
        href: "/migrating-a-theme-to-online-store-2-0/",
      },
      {
        title: "White Label Shopify Development",
        description:
          "For agencies and businesses looking for a team without hiring, our white label Shopify development services ensure that your clients receive high quality work while maintaining your brand’s identity.",
        icon: "/assets/services/shopify-development-in-bangalore/services/white-label-shopify-development.svg",
        iconAlt: "White Label Shopify Development Icon",
        href: "/white-label-shopify-development-services/",
      },
    ],
  },

  process: {
    eyebrow: "How We Work",
    heading: "Our Development Process",
    description:
      "At Dynamic Dreamz, our Shopify development team in Ahmedabad follows an organized process designed to align each store with the client’s business objectives from discovery through launch and ongoing support.",
    steps: [
      {
        step: "Step 01",
        title: "Discovery and Planning",
        description:
          "We start by understanding your business requirements and goals, then create a practical roadmap aligned with the project.",
      },
      {
        step: "Step 02",
        title: "Design and Development",
        description:
          "We create or implement user-friendly designs and develop Shopify functionality around performance, usability and maintainability.",
      },
      {
        step: "Step 03",
        title: "Testing and Launch",
        description:
          "Before launch, we test the store across functionality, responsiveness and key user journeys, then coordinate a smooth go-live.",
      },
      {
        step: "Step 04",
        title: "Post Launch Support",
        description:
          "We continue with maintenance, updates, troubleshooting and performance improvements as your Shopify store evolves.",
      },
    ],
  },

  whyDynamicDreamz: {
    eyebrow: "Why Dynamic Dreamz",
    heading: "Why Choose Us for Your Shopify Development Needs?",
    description:
      "With our Shopify experience, practical delivery approach and long-term support capability, we help businesses build ecommerce experiences designed for performance, scalability and continuous improvement.",
    items: [
      {
        title: "Expert Developers",
        description:
          "Experienced Shopify developers focused on high-performing stores tailored to your requirements.",
        icon: "/assets/services/shopify-development-in-bangalore/why-choose-dynamic/expert-developers.svg",
        iconAlt: "Expert Developers Icon",
      },
      {
        title: "Custom Solutions",
        description:
          "Shopify solutions aligned with your business goals, workflows and customer experience.",
        icon: "/assets/services/shopify-development-in-bangalore/why-choose-dynamic/custom-solutions.svg",
        iconAlt: "Custom Solutions Icon",
      },
      {
        title: "Intuitive Design",
        description:
          "User-friendly layouts designed to make shopping and store management easier.",
        icon: "/assets/services/shopify-development-in-bangalore/why-choose-dynamic/intuitive-design.svg",
        iconAlt: "Intuitive Design Icon",
      },
      {
        title: "SEO Expertise",
        description:
          "Technical and structural considerations that support a search-friendly Shopify storefront.",
        icon: "/assets/services/shopify-development-in-bangalore/why-choose-dynamic/seo-expertise.svg",
        iconAlt: "SEO Expertise Icon",
      },
      {
        title: "Comprehensive Services",
        description:
          "From development and migration to integrations, optimization and ongoing support.",
        icon: "/assets/services/shopify-development-in-bangalore/why-choose-dynamic/comprehensive-services.svg",
        iconAlt: "Comprehensive Services Icon",
      },
      {
        title: "Proven Track Record",
        description:
          "Shopify and ecommerce delivery experience across brands, industries and project types.",
        icon: "/assets/services/shopify-development-in-bangalore/why-choose-dynamic/proven-track-record.svg",
        iconAlt: "Proven Track Record Icon",
      },
    ],
  },

  whyChooseMigration: {
    eyebrow: "Why Dynamic Dreamz",
    heading: "Why Businesses in Ahmedabad Work with Dynamic Dreamz",
    description:
      "Shopify-specific expertise, in-house delivery and flexible support are the main reasons clients work with us. Our Ahmedabad presence simply makes collaboration easier for businesses that prefer a nearby team.",
    items: [
      {
        icon: "certified",
        title: "In-House Shopify Team",
        description:
          "Our Surat office is part of Dynamic Dreamz’s broader in-house ecommerce delivery team.",
      },
      {
        icon: "verticals",
        title: "Shopify Platinum Partner",
        description:
          "Get Shopify and Shopify Plus development from a partner agency with platform-specific expertise.",
      },
      {
        icon: "team",
        title: "Broader In-House Team",
        description:
          "UI/UX, QA, full-stack, mobile and integration work can stay within the same delivery organization.",
      },
      {
        icon: "support",
        title: "Ongoing Support",
        description:
          "Continue with new features, CRO, performance, integrations and maintenance after launch.",
      },
    ],
    partnerLogo: "/assets/proof/shopify-platinum-partner.svg",
    partnerLogoAlt: "Dynamic Dreamz - Shopify Platinum Partner",
    logoHref: "https://www.shopify.com/partners/directory/partner/dynamic-dreamz",
    partnerHeading: "20+ Years of Ecommerce Delivery",
    partnerDescription:
      "Dynamic Dreamz combines long-term web and ecommerce experience with a broader 150+ expert in-house team and more than 5,000 delivered projects.",
    stats: [
      {
        value: "20+",
        label: "Years of Experience",
      },
      {
        value: "150+",
        label: "Experts",
      },
      {
        value: "5k+",
        label: "projects delivered",
      },
      {
        value: "2.5k+",
        label: "Verified 5 star Reviews",
      },
    ],
    partnerLink: {
      label: "About Dynamic Dreamz",
      href: "/about-us/",
    },
  },

  portfolio: {
    heading: "Our Work",
    description: [
      "Lots of Shopify stores are precisely crafted and counting.  Our expertise accelerates evolution and redefines shopping experiences for customers.",
    ],
    ctaHref: "/our-work/",
    ctaLabel: "view our work",
    items: [
      {
        name: "Renee",
        href: "https://www.reneecosmetics.in/",
        image: "/assets/our-work/projects/renee.webp",
        imageAlt: "RENÉE Cosmetics Beauty Shopify Storefront by Dynamic Dreamz",
        category: "Shopify / Shopify Plus",
      },
      {
        name: "11 11",
        href: "https://11-11.in/",
        image: "/assets/our-work/projects/11-11.webp",
        imageAlt: "11:11 Artisanal Fashion Shopify Storefront by Dynamic Dreamz",
        category: "Shopify / Shopify Plus",
      },
      {
        name: "Bombay Shirt Company",
        href: "https://www.bombayshirts.com/",
        image:
          "/assets/fashion/portfolio/bombay-shirt-company-fashion.webp",
        imageAlt: "Bombay Shirt Company Custom Shopify Storefront by Dynamic Dreamz",
        category: "Shopify / Shopify Plus",
      },
      {
        name: "Royce Chocolate",
        href: "https://royceindia.com/",
        image: "/assets/our-work/projects/royce-chocolate.webp",
        imageAlt: "Royce Chocolate Gourmet Confectionery Shopify Storefront by Dynamic Dreamz",
        category: "Shopify / Shopify Plus",
      },
      {
        name: "Tropicfeel",
        href: "https://shop.tropicfeel.com/",
        image: "/assets/fashion/portfolio/tropicfeel-fashion.webp",
        imageAlt: "Tropicfeel Sustainable Travel Gear Shopify Storefront by Dynamic Dreamz",
        category: "Shopify / Shopify Plus",
      },
      {
        name: "TEGO Fit",
        href: "https://tego.fit/",
        image: "/assets/fashion/portfolio/tego-fit-activewear.webp",
        imageAlt: "TEGO Fit Premium Activewear Shopify Storefront by Dynamic Dreamz",
        category: "Shopify / Shopify Plus",
      },
      {
        name: "nekter juice bar",
        href: "https://www.nekterjuicebar.com/",
        image: "/assets/food-beverages/portfolio/nekter-juice-bar.webp",
        imageAlt: "Nékter Juice Bar Custom Shopify Storefront built by Dynamic Dreamz",
        category: "Shopify / Shopify Plus",
      },
      {
        name: "Rare Rabbit",
        href: "https://thehouseofrare.com/",
        image: "/assets/our-work/projects/rare-rabbit.webp",
        imageAlt: "Rare Rabbit Luxury Menswear Shopify Storefront by Dynamic Dreamz",
        category: "Shopify / Shopify Plus",
      },
    ],
  },

  testimonials: {
    heading: "Don't Just Take Our Word For It",
    description: [
      "We have faith in our work, but what truly matters is the outcomes we serve our clients. Happy clients make happy stories. Check out how our services empower them to evolve and choose Dynamic Dreamz as a Shopify Development Partner in Bengaluru.",
    ],
    items: shopifyPlusAgencyTestimonials.items,
  },

  faqs: [
    {
      question: "Does Dynamic Dreamz have a team in Ahmedabad?",
      answer:
        "Yes. Dynamic Dreamz has a development office at 202 – Iscon Emporio, Pandurang Shashtri Marg, beside Star Bazaar, Satellite, Ahmedabad, Gujarat 380015, India.",
    },
    {
      question: "What Shopify services do you provide in Ahmedabad?",
      answer:
        "We provide custom Shopify store development, Shopify Plus development, theme customization, Figma-to-Shopify development, migrations, app and API integrations, CRO, performance work and ongoing Shopify support.",
    },
    {
      question: "Do you work only with Ahmedabad businesses?",
      answer:
        "No. Our Ahmedabad team works with businesses and agencies across India and internationally. The local page simply gives Ahmedabad businesses a nearby Dynamic Dreamz team when that is useful.",
    },
    {
      question: "Can you build a completely custom Shopify store?",
      answer:
        "Yes. We can design the storefront in Figma, get the design approved, then develop the approved experience in Shopify with reusable sections, custom functionality, integrations, QA and launch support.",
    },
    {
      question: "Can you migrate Magento or WooCommerce stores to Shopify?",
      answer:
        "Yes. We support migrations from Magento, WooCommerce, BigCommerce and other ecommerce systems, including data transfer, storefront rebuilding, redirects, integrations, QA and launch.",
    },
    {
      question: "How much does Shopify development cost in Ahmedabad?",
      answer:
        "Cost depends on the scope, design, integrations and custom functionality. Dynamic Dreamz offers project-based custom quotes, flexible Shopify development from $25 per hour and dedicated developer or team engagements from $2,000 per month.",
    },
    {
      question: "Do you support Shopify Plus and ongoing development?",
      answer:
        "Yes. We support Shopify Plus projects and ongoing requirements including B2B, checkout extensions, integrations, performance, CRO, new features and maintenance.",
    },
  ],
} as const;
