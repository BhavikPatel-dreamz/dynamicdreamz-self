import { createIndiaCityContactCta } from "@/content/common";
import { indiaCityWordPressLocalCopy } from "@/content/india-city-local-copy";
import { industryBrandLogos } from "@/content/industries";
import { shopifyPlusAgencyTestimonials } from "@/content/shopify-plus-agency";

const whyChooseItems = [
  {
    title: "Expert WordPress Developers",
    description:
      "Our experienced developers build reliable, scalable WordPress solutions using clean coding practices and industry standards to ensure long-term performance and stability.",
    icon: "/assets/services/shopify-development-in-bangalore/why-choose-dynamic/expert-developers.svg",
    iconAlt: "Expert WordPress Developers Icon",
  },
  {
    title: "Custom Solutions",
    description:
      "We create tailored WordPress websites designed around your business goals, workflows, and audience needs instead of relying on one-size-fits-all templates.",
    icon: "/assets/services/shopify-development-in-bangalore/why-choose-dynamic/custom-solutions.svg",
    iconAlt: "Custom Solutions Icon",
  },
  {
    title: "User-Focused Design",
    description:
      "Every website is designed with usability in mind, delivering intuitive navigation and engaging experiences that improve customer interaction and conversions.",
    icon: "/assets/services/shopify-development-in-bangalore/why-choose-dynamic/intuitive-design.svg",
    iconAlt: "User-Focused Design Icon",
  },
  {
    title: "SEO-Optimized Websites",
    description:
      "We develop WordPress websites with SEO best practices, optimized structure, and performance improvements to help enhance visibility and search rankings.",
    icon: "/assets/services/shopify-development-in-bangalore/why-choose-dynamic/seo-expertise.svg",
    iconAlt: "SEO-Optimized Websites Icon",
  },
  {
    title: "Comprehensive Services",
    description:
      "From strategy and development to maintenance and support, we provide complete WordPress solutions that cover every stage of your digital journey.",
    icon: "/assets/services/shopify-development-in-bangalore/why-choose-dynamic/comprehensive-services.svg",
    iconAlt: "Comprehensive Services Icon",
  },
  {
    title: "Proven Results",
    description:
      "Our experience working with diverse industries enables us to deliver websites that drive measurable performance, better engagement, and sustainable business growth.",
    icon: "/assets/services/shopify-development-in-bangalore/why-choose-dynamic/proven-track-record.svg",
    iconAlt: "Proven Results Icon",
  },
] as const;

export const wordpressDevelopmentMumbaiContent = {
  contactCta: createIndiaCityContactCta("Mumbai"),
  localContext: indiaCityWordPressLocalCopy.mumbai,
  sectionCopy: {
    faqHeading: "Frequently Asked Questions",
    portfolioCta: "View our work",
    portfolioEyebrow: "Portfolio",
    testimonialsEyebrow: "Client Stories",
  },

  hero: {
    eyebrows: ["WordPress Development", "Mumbai"],
    title: "WordPress Development Company in Mumbai",
    description:
      "Dynamic Dreamz is a reliable WordPress development company in Mumbai and other cities in India, known for building fast, secure, and scalable websites tailored to business growth. You can expect custom solutions designed for performance and flexibility from a professional WordPress web development company.",
    primaryCta: {
      label: "Get in Touch",
      href: "/request-quote/",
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
        src: "/assets/services/wordpress-development-in-ahmedabad/hero/woocommerce-agency-partner.png",
        alt: "WooCommerce Agency Partner Badge",
        width: 173,
        height: 106,
      },
      bottomBadge: {
        src: "/assets/services/wordpress-development-in-ahmedabad/hero/wordpress-logo.png",
        alt: "WordPress Development Logo",
        width: 130,
        height: 126,
      },
      slides: [
        {
          src: "/assets/services/wordpress-development-in-ahmedabad/hero/slide-green-future-energy.webp",
          alt: "Green Future Energy WordPress Website built by Dynamic Dreamz",
          width: 1600,
          height: 2380,
        },
        {
          src: "/assets/services/wordpress-development-in-ahmedabad/hero/slide-avm.webp",
          alt: "AVM Global WordPress Website built by Dynamic Dreamz",
          width: 1600,
          height: 2380,
        },
        {
          src: "/assets/services/wordpress-development-in-ahmedabad/hero/slide-homepage-revised.webp",
          alt: "Custom WordPress Homepage Design by Dynamic Dreamz",
          width: 1600,
          height: 2380,
        },
        {
          src: "/assets/services/wordpress-development-in-ahmedabad/hero/slide-lipari-design.webp",
          alt: "Lipari Design WordPress Website built by Dynamic Dreamz",
          width: 1600,
          height: 2380,
        },
        {
          src: "/assets/services/wordpress-development-in-ahmedabad/hero/slide-ornago.webp",
          alt: "Ornago Custom WordPress Website by Dynamic Dreamz",
          width: 1600,
          height: 2380,
        },
        {
          src: "/assets/services/wordpress-development-in-ahmedabad/hero/slide-syrene.webp",
          alt: "Syrene Skincare Custom Website built by Dynamic Dreamz",
          width: 1600,
          height: 2380,
        },
        {
          src: "/assets/services/wordpress-development-in-ahmedabad/hero/slide-the-huddle-sports-grill.webp",
          alt: "The Huddle Sports Grill WordPress Website by Dynamic Dreamz",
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

  counter: {
    eyebrow: "WordPress Development Company in Mumbai",
    heading:
      "Why Businesses in Mumbai Work with Dynamic Dreamz for WordPress Development",
    description:
      "Dynamic Dreamz stands out as a trusted WordPress development company by combining technical expertise with a business-first approach. Our team builds custom WordPress solutions focused on performance, scalability, and long-term reliability rather than one-time delivery.",
    items: [
      {
        value: "20+",
        label: "Years of Experience",
        subLabel: "Established in 2006",
      },
      {
        value: "150+",
        label: "Experts",
        subLabel: "AI empowered. Continuously trained",
      },
      {
        value: "5,000+",
        label: "projects delivered",
        subLabel: "Ecommerce, web and mobile",
      },
      {
        value: "2500+",
        label: "Verified 5 star Reviews",
        subLabel: "From Clutch, Trustpilot & Upwork",
      },
    ],
  },

  process: {
    eyebrow: "How We Work",
    heading: "Our WordPress Development Process",
    description:
      "We follow a structured WordPress development approach to ensure every WordPress project is delivered efficiently, meets business objectives, and performs reliably from launch and beyond.",
    steps: [
      {
        step: "Step 01",
        title: "Discovery and Planning",
        description:
          "We understand your business goals, target audience, and technical requirements to create a clear roadmap that guides the entire development process.",
      },
      {
        step: "Step 02",
        title: "Design and Development",
        description:
          "Our team designs intuitive user experiences and develops scalable WordPress solutions focused on performance, functionality, and long-term flexibility.",
      },
      {
        step: "Step 03",
        title: "Testing and Launch",
        description:
          "Before launch, we conduct thorough testing for speed, responsiveness, security, and usability to ensure a smooth and reliable website experience.",
      },
      {
        step: "Step 04",
        title: "Post Launch Support",
        description:
          "After deployment, we provide ongoing support, updates, and optimization to keep your WordPress website secure, updated, and performing at its best.",
      },
    ],
  },

  whyDynamicDreamz: {
    eyebrow: "Why Dynamic Dreamz",
    heading:
      "Why You Should Partner with the WordPress Development Company?",
    description:
      "Partnering with an experienced WordPress development company ensures scalable, high-performing websites. Dynamic Dreamz delivers tailored solutions backed by structured processes and reliable long-term support.",
    items: whyChooseItems,
  },

  // Backward-compatible alias for existing consumers / schema
  reasons: {
    heading:
      [
    "Why You Should Partner with the",
    "WordPress Development Company?",
  ],
    description:
      [
      "Partnering with an experienced WordPress development company ensures scalable, high-performing websites. Dynamic Dreamz delivers tailored solutions backed by structured processes and reliable long-term support.",
    ],
    items: whyChooseItems,
  },

  // Backward-compatible services object for schema consumers
  services: {
    heading: "WordPress Development Services in Mumbai",
    description: "",
    items: whyChooseItems,
  },

  portfolio: {
    eyebrow: "Portfolio",
    heading: "Our Work",
    description:
      "Explore selected WordPress projects delivered for businesses and agencies across different industries.",
    items: [
      {
        name: "Quiet Events",
        href: "https://www.quietevents.com/",
        image: "/assets/our-work/projects/quite-events.webp",
        imageAlt: "Quiet Events Silent Disco WordPress Website by Dynamic Dreamz",
        category: "WORDPRESS",
      },
      {
        name: "Les Etoiles",
        href: "https://louer-lesetoiles.ca/",
        image: "/assets/our-work/projects/les-etoiles.webp",
        imageAlt: "Les Etoiles WordPress Website built by Dynamic Dreamz",
        category: "WORDPRESS",
      },
      {
        name: "Valents",
        href: "https://wearvalents.com/",
        image: "/assets/our-work/projects/valents.webp",
        imageAlt: "Valents Custom WordPress Website built by Dynamic Dreamz",
        category: "WORDPRESS",
      },
      {
        name: "Get Sunsights",
        href: "https://www.getsunsights.com/",
        image: "/assets/our-work/projects/get-sunsights.webp",
        imageAlt: "Get Sunsights WordPress Website built by Dynamic Dreamz",
        category: "WORDPRESS",
      },
      {
        name: "Lipari Design",
        href: "https://liparidesign.ca/",
        image: "/assets/our-work/projects/lipari-design.webp",
        imageAlt: "Lipari Design Interior Architecture Website by Dynamic Dreamz",
        category: "WORDPRESS",
      },
      {
        name: "Nexventur",
        href: "https://www.nexventur.com/",
        image: "/assets/our-work/projects/nexventur.webp",
        imageAlt: "Nexventur Recruitment & Relocation Website by Dynamic Dreamz",
        category: "WORDPRESS",
      },
      {
        name: "Awaken Media",
        href: "https://www.awaken.media/",
        image: "/assets/our-work/projects/awaken-media.webp",
        imageAlt: "Awaken Media Creative Agency Website by Dynamic Dreamz",
        category: "WORDPRESS",
      },
      {
        name: "Budget Maids",
        href: "https://www.budget-maids.com/",
        image: "/assets/our-work/projects/budget-maids.webp",
        imageAlt: "Budget Maids Cleaning Services Website by Dynamic Dreamz",
        category: "WORDPRESS",
      },
    ],
  },

  testimonials: {
    eyebrow: "Client Stories",
    heading: "Our Customers’ Testimonials",
    description:
      [
      "We take pride in the work we deliver, but the real measure of success lies in the results our clients achieve. Discover how our solutions help businesses grow and evolve.",
    ],
    items: shopifyPlusAgencyTestimonials.items,
  },

  faqs: [
    {
      question: "How long does it take to develop a WordPress website?",
      answer:
        "The timeline depends on project complexity, features, and customization requirements. Most WordPress websites are completed within 4-8 weeks, including design, development, testing, and launch.",
    },
    {
      question: "Do you provide custom WordPress development services?",
      answer:
        "Yes, as a fine custom WordPress development agency, we offer fully customized WordPress development tailored to business goals, including custom themes, plugins, integrations, and scalable website architecture.",
    },
    {
      question: "Do you offer WordPress website maintenance services?",
      answer:
        "Yes, we provide ongoing maintenance services covering updates, security monitoring, performance optimization, backups, and technical support.",
    },
    {
      question: "Can you redesign an existing WordPress website?",
      answer:
        "Absolutely. We can redesign and optimize existing WordPress websites to improve performance, user experience, and overall functionality while preserving important data.",
    },
    {
      question: "Will my WordPress website be SEO-friendly?",
      answer:
        "Yes, our websites follow SEO best practices, including optimized structure, fast loading speed, mobile responsiveness, and clean code to support better search visibility.",
    },
    {
      question: "Do you provide support for small businesses?",
      answer:
        "Yes, we offer flexible WordPress support and maintenance plans designed specifically for small businesses that need reliable technical assistance and regular updates.",
    },
  ],

  ctaBanner: {
    heading: "Want us to help you with your online store?",
    ctaLabel: "request a quote",
    ctaHref: "/request-quote/",
  },
} as const;
