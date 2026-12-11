import { createIndiaCityContactCta } from "@/content/common";
import { indiaCityWordPressLocalCopy } from "@/content/india-city-local-copy";
import { industryBrandLogos } from "@/content/industries";
import { shopifyPlusAgencyTestimonials } from "@/content/shopify-plus-agency";

const whyChooseItems = [
  {
    title: "Expert WordPress Developers",
    description:
      "Our team consists of extremely talented developers who contribute remarkable knowledge to each project, ensuring the best WordPress solutions.",
    icon: "/assets/services/shopify-development-in-bangalore/why-choose-dynamic/expert-developers.svg",
    iconAlt: "Expert WordPress Developers Icon",
  },
  {
    title: "Custom Solutions",
    description:
      "To make your website unique, we provide custom WordPress development solutions, including theme customization and plugin development.",
    icon: "/assets/services/shopify-development-in-bangalore/why-choose-dynamic/custom-solutions.svg",
    iconAlt: "Custom Solutions Icon",
  },
  {
    title: "User-Friendly Design",
    description:
      "We focus on developing designs that improve user experience, making sure your audience can navigate and engage with your website effortlessly.",
    icon: "/assets/services/shopify-development-in-bangalore/why-choose-dynamic/intuitive-design.svg",
    iconAlt: "User-Friendly Design Icon",
  },
  {
    title: "SEO Optimization",
    description:
      "We integrate effective SEO techniques into each website to enhance your online presence and attract organic traffic.",
    icon: "/assets/services/shopify-development-in-bangalore/why-choose-dynamic/seo-expertise.svg",
    iconAlt: "SEO Optimization Icon",
  },
  {
    title: "Comprehensive Services",
    description:
      "We offer wide WordPress development solutions, covering everything from initial planning to ongoing maintenance, ensuring your website works at peak performance.",
    icon: "/assets/services/shopify-development-in-bangalore/why-choose-dynamic/comprehensive-services.svg",
    iconAlt: "Comprehensive Services Icon",
  },
  {
    title: "Proven Track Record",
    description:
      "Having completed multiple successful WordPress projects and earned the trust of our clients, we have placed ourselves as a trusted WordPress development Partner in Ahmedabad.",
    icon: "/assets/services/shopify-development-in-bangalore/why-choose-dynamic/proven-track-record.svg",
    iconAlt: "Proven Track Record Icon",
  },
] as const;

export const wordpressDevelopmentAhmedabadContent = {
  contactCta: createIndiaCityContactCta("Ahmedabad"),
  localContext: indiaCityWordPressLocalCopy.ahmedabad,
  sectionCopy: {
    faqHeading: "Frequently Asked Questions",
    portfolioCta: "View our work",
    portfolioEyebrow: "Portfolio",
    testimonialsEyebrow: "Client Stories",
  },

  hero: {
    eyebrows: ["Wordpress Development", "Ahmedabad"],
    title: "WordPress Development Company in Ahmedabad",
    description:
      "Dynamic Dreamz stands out as an upmarket WordPress development company in Ahmedabad, acknowledged for developing custom WordPress websites that perfectly match your business purposes. Our professional team of WordPress developers focuses on creating personalized WordPress solutions, such as customized themes and plugins, to confirm that your business stands out in the market.",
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
        alt: "WooCommerce Agency Partner",
        width: 173,
        height: 106,
      },
      bottomBadge: {
        src: "/assets/services/wordpress-development-in-ahmedabad/hero/wordpress-logo.png",
        alt: "WordPress Logo",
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
    eyebrow: "Wordpress Development Company in Ahmedabad",
    heading:
      "Why Businesses in Ahmedabad Work with Dynamic Dreamz for WordPress Development",
    description:
      "At Dynamic Dreamz, we recognize the different requirements of businesses in Ahmedabad. We offer WordPress development services that develop websites that are not only visually attractive but also highly functional and optimized for outstanding performance that’s why we are now best WordPress Development Agency in Ahmedabad We prioritize simple design and smooth user experiences to make sure your WordPress website attracts visitors and aligns with your business goals. Driven by a dedication to innovation and quality, we have proved ourselves as a trustworthy partner for WordPress development services in Ahmedabad.",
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
    heading: "Our Development Process",
    description:
      "We are committed to a well-defined, methodical approach to guarantee that each WordPress project is completed flawlessly.",
    steps: [
      {
        step: "Step 01",
        title: "Discovery and Planning",
        description:
          "We initiate by analyzing your business to know your business purposes, recognizing your target audience, and summarizing the project requirements. This stage specifies the groundwork for a website that represents your vision and serves your audience's needs.",
      },
      {
        step: "Step 02",
        title: "Design and Development",
        description:
          "Our expert designers and professional developers work together to develop a website that is visually attractive and safe. Every element, from custom layouts to advanced features, is designed to satisfy your expectations.",
      },
      {
        step: "Step 03",
        title: "Testing and Launch",
        description:
          "Before launching a website, we positively test your website to ensure excellent performance on all devices and browsers. All problems are managed quickly to provide a smooth launch.",
      },
      {
        step: "Step 04",
        title: "Post Launch Support",
        description:
          "Our efforts and communication continue even after the launch. We offer ongoing support and maintenance to ensure your website stays updated, secure, and performs at its best.",
      },
    ],
  },

  whyDynamicDreamz: {
    eyebrow: "Why Dynamic Dreamz",
    heading: "Why Choose Us for Your WordPress Development Needs?",
    description:
      "Dynamic Dreamz is the ideal partner for WordPress development in Ahmedabad, offering a full range of services designed to cater to your specific business requirements.",
    items: whyChooseItems,
  },

  // Backward-compatible alias for existing consumers / schema
  reasons: {
    heading: "Why Choose Us for Your WordPress Development Needs?",
    description:
      "Dynamic Dreamz is the ideal partner for WordPress development in Ahmedabad, offering a full range of services designed to cater to your specific business requirements.",
    items: whyChooseItems,
  },

  portfolio: {
    eyebrow: "Portfolio",
    heading: "Our Successful WordPress Projects",
    description:
      [
      "Explore selected WordPress projects delivered for businesses and agencies across different industries.",
    ],
    items: [
      {
        name: "Quite Events",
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
    heading: "Our Customers' Testimonials",
    description:
      "We have faith in our work, but what truly matters is the outcomes we serve our clients. Happy clients make happy stories. Check out how our services empower them to evolve.",
    items: shopifyPlusAgencyTestimonials.items,
  },

  faqs: [
    {
      question:
        "What services does your WordPress development company offer?",
      answer:
        "Our offerings contain a variety of WordPress development services, such as custom WordPress development, theme customization, plugin development, website design, and ongoing support.",
    },
    {
      question:
        "Why should I choose your company for WordPress development in Ahmedabad?",
      answer:
        "With our comprehensive knowledge of the Ahmedabad market and our commitment to providing customized, top-notch WordPress solutions, we are the perfect partner for your business.",
    },
    {
      question: "Can you customize an existing WordPress theme?",
      answer:
        "Absolutely, we can modify existing WordPress themes to align with your business branding and particular requirements. We focus on creating fully customized WordPress themes to gain a distinctive appearance and experience.",
    },
    {
      question:
        "What is the typical time frame for building a WordPress website?",
      answer:
        "The complexity and features of the WordPress project affect the timeline. We will collaborate with you to create a reasonable timeline and ensure your website is delivered as scheduled.",
    },
    {
      question: "Is WordPress secure for my business website?",
      answer:
        "WordPress definitely offers a reliable platform, and we follow best practices while utilizing highly rated-WordPress plugins to boost your website’s security.",
    },
    {
      question: "Do you provide website maintenance services?",
      answer:
        "Yes, we provide maintenance packages designed to keep your website updated, secure, and operating efficiently. Yes, with the fixed cost or an hourly rate, we can start our contracts.",
    },
    {
      question:
        "What steps should I take to begin using your WordPress development services?",
      answer:
        "Get in touch with us via our website and complete the contact form located on our [Contact Us](/contact-us) page. We will support you at every step of the project, from the first talk to the final delivery of your WordPress project.",
    },
  ],

  ctaBanner: {
    heading: "Want us to help you with your online store?",
    ctaLabel: "request a quote",
    ctaHref: "/request-quote/",
  },
} as const;
