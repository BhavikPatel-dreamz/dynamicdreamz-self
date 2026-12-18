import type { Metadata } from "next";

import { siteConfig } from "@/data/site";
import { resolveSearchRobots } from "@/lib/search-indexing";
import { absoluteUrl } from "@/lib/seo";

type OpenGraphType = "website" | "article";
type SitemapChangeFrequency = "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";

export type PageSeoConfig = {
  path: string;
  title: string;
  socialTitle?: string;
  description: string;
  socialDescription?: string;
  keywords: string[];
  openGraphType: OpenGraphType;
  publishedTime?: string;
  modifiedTime: string;
  image: {
    path: string;
    width: number;
    height: number;
    alt: string;
  };
  sitemap: {
    changeFrequency: SitemapChangeFrequency;
    priority: number;
  };
  robots?: Metadata["robots"];
};

export const rootMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Shopify Plus Agency & Platinum Partner | Dynamic Dreamz",
    template: "%s | Dynamic Dreamz",
  },
  description:
    "Dynamic Dreamz is a Shopify Platinum Partner delivering Shopify Plus, migration, B2B, CRO, mobile apps, integrations and white-label development.",
  applicationName: siteConfig.name,
  creator: siteConfig.name,
  publisher: siteConfig.legalName,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  verification: {
    google: "9HXcEYDK16thq7UBFdMPjzvGI4CrmknyeNJCv66f1c8",
  },
  robots: resolveSearchRobots(),
};

export const notFoundMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    absolute: "Page Not Found | Dynamic Dreamz",
  },
  description:
    "The page you are looking for does not exist. Explore Dynamic Dreamz Shopify Plus, ecommerce, web, and mobile app development services.",
  robots: {
    index: false,
    follow: false,
  },
};

export const pageSeo = {
  home: {
    path: "/",
    title: "Shopify Plus Agency & Platinum Partner | Dynamic Dreamz",
    description:
      "Dynamic Dreamz is a Shopify Platinum Partner helping DTC brands, B2B businesses and agencies build, migrate and scale with Shopify and Shopify Plus.",
    socialDescription:
      "Shopify Plus development, migration, B2B, mobile apps, integrations and white-label delivery for established brands and digital agencies.",
    keywords: [
      "Shopify Plus agency",
      "Shopify Platinum Partner",
      "Shopify development agency",
      "Shopify migration",
      "white label Shopify development",
    ],
    openGraphType: "website",
    publishedTime: "2025-12-12T09:55:48+00:00",
    modifiedTime: "2026-08-19T00:00:00+05:30",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Dynamic Dreamz — Shopify Plus agency and Shopify Platinum Partner",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 1,
    },
  },
  about: {
    path: "/about-us/",
    title: "About Dynamic Dreamz | Web, Ecommerce & App Development",
    description:
      "Learn about Dynamic Dreamz, a web, ecommerce and app development company established in 2006 with 150+ experts and 5,000+ projects delivered worldwide.",
    keywords: [
      "about Dynamic Dreamz",
      "web development company",
      "Shopify Platinum Partner",
      "ecommerce development team",
      "Shopify experts",
    ],
    openGraphType: "article",
    publishedTime: "2024-05-02T09:06:11+00:00",
    modifiedTime: "2026-09-18T09:50:40+00:00",
    image: {
      path: "/assets/og/dynamic-dreamz-company.png",
      width: 1200,
      height: 630,
      alt: "Dynamic Dreamz founders and team at the Surat office",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.8,
    },
  },
  career: {
    path: "/career/",
    title: "Join Our Team for Exciting Opportunities | Dynamic Dreamz",
    description:
      "Explore best career opportunities at Dynamic Dreamz! Join a our team offering roles in web development, design, and more. Apply now!",
    keywords: [
      "Dynamic Dreamz careers",
      "IT jobs in Surat",
      "IT jobs in Ahmedabad",
      "digital marketing jobs",
      "ecommerce careers",
    ],
    openGraphType: "article",
    publishedTime: "2024-05-02T09:10:53+00:00",
    modifiedTime: "2026-10-06T12:07:58+00:00",
    image: {
      path: "/assets/og/dynamic-dreamz-company.png",
      width: 1200,
      height: 630,
      alt: "Career opportunities at Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  careerApplyNow: {
    path: "/career-apply-now/",
    title: "Job Apply Now - Dynamic Dreamz, Surat, Gujarat, India",
    description:
      "Apply for career opportunities and web developer jobs at Dynamic Dreamz, Surat and Ahmedabad, Gujarat, India. Submit your resume today.",
    keywords: [
      "Dynamic Dreamz job apply",
      "career apply now",
      "IT jobs in Surat",
      "IT jobs in Ahmedabad",
      "web developer jobs Surat",
      "apply for developer job",
    ],
    openGraphType: "article",
    publishedTime: "2024-05-28T08:57:31+00:00",
    modifiedTime: "2026-08-05T13:22:51+00:00",
    image: {
      path: "/assets/og/dynamic-dreamz-company.png",
      width: 1200,
      height: 630,
      alt: "Dynamic Dreamz job application and interview scheduling",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.7,
    },
  },
  life: {
    path: "/life-dynamicdreamz/",
    title: "Life at Dynamic Dreamz | Culture & Work-Life Balance",
    description:
      "Discover life at Dynamic Dreamz, where collaboration, inclusion, professional growth and work-life balance shape an equal-opportunity workplace.",
    keywords: [
      "life at Dynamic Dreamz",
      "Dynamic Dreamz work culture",
      "IT company culture Surat",
      "IT careers Ahmedabad",
      "equal opportunity employer",
    ],
    openGraphType: "article",
    publishedTime: "2024-05-02T09:14:02+00:00",
    modifiedTime: "2026-08-13T00:00:00+05:30",
    image: {
      path: "/assets/og/dynamic-dreamz-company.png",
      width: 1200,
      height: 630,
      alt: "Life and work culture at Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.7,
    },
  },
  resources: {
    path: "/resources/",
    title: "Shopify & eCommerce Resources Hub | Dynamic Dreamz",
    description:
      "Browse Dynamic Dreamz's Shopify resource hub for migration guides, SEO tips, white label insights, and growth strategies to scale your online store.",
    keywords: [
      "Shopify resources",
      "ecommerce resources",
      "Shopify migration guides",
      "Shopify SEO tips",
      "Shopify growth strategies",
    ],
    openGraphType: "article",
    publishedTime: "2025-11-10T05:02:09+00:00",
    modifiedTime: "2026-08-13T00:00:00+05:30",
    image: {
      path: "/assets/og/dynamic-dreamz-company.png",
      width: 1200,
      height: 630,
      alt: "Dynamic Dreamz Shopify and ecommerce resources hub",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  blogs: {
    path: "/blogs/",
    title: "IT Services Blogs, Insights & Tips | Dynamic Dreamz Blog",
    description:
      "Explore the Dynamic Dreamz Blog for the latest IT trends, expert tips, and industry insights to help grow your online business effectively.",
    keywords: [
      "Dynamic Dreamz blog",
      "IT services blogs",
      "Shopify blog",
      "WordPress tips",
      "ecommerce insights",
    ],
    openGraphType: "website",
    publishedTime: "2024-05-02T09:11:03+00:00",
    modifiedTime: "2026-08-10T13:26:39+00:00",
    image: {
      path: "/assets/og/dynamic-dreamz-company.png",
      width: 1200,
      height: 630,
      alt: "Dynamic Dreamz ecommerce, Shopify and WordPress blog",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  contact: {
    path: "/contact-us/",
    title: "Contact Dynamic Dreamz | Business & Project Inquiries",
    description:
      "Contact Dynamic Dreamz for business, project and agency partnership inquiries. Find our Surat and Ahmedabad office details or book a discovery call.",
    keywords: [
      "Contact Dynamic Dreamz",
      "Dynamic Dreamz Surat office",
      "Dynamic Dreamz Ahmedabad office",
      "Shopify agency contact",
      "ecommerce development inquiries",
    ],
    openGraphType: "article",
    publishedTime: "2024-05-01T09:32:45+00:00",
    modifiedTime: "2026-10-05T12:40:46+00:00",
    image: {
      path: "/assets/og/dynamic-dreamz-company.png",
      width: 1200,
      height: 630,
      alt: "Contact Dynamic Dreamz | Business & Project Inquiries",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.8,
    },
  },
  privacyPolicy: {
    path: "/privacy-policy/",
    title: "Privacy Policy | Dynamic Dreamz",
    description:
      "Read Dynamic Dreamz's privacy and cookies policy to learn how we collect, use, share, retain, and protect personal information and explain your data rights.",
    keywords: [
      "Dynamic Dreamz privacy policy",
      "privacy and cookies policy",
      "personal data protection",
      "privacy rights",
      "Dynamic Dreamz cookies",
    ],
    openGraphType: "article",
    publishedTime: "2024-05-03T10:53:58+00:00",
    modifiedTime: "2024-12-13T11:57:22+00:00",
    image: {
      path: "/assets/og/dynamic-dreamz-company.png",
      width: 1200,
      height: 630,
      alt: "Dynamic Dreamz privacy and cookies policy",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.3,
    },
  },
  ourWork: {
    path: "/our-work/",
    title: "Shopify, Web & Mobile App Portfolio | Dynamic Dreamz",
    description:
      "Explore Shopify, ecommerce, web and mobile app projects by Dynamic Dreamz across Shopify Plus, WordPress, BigCommerce, Magento, React Native and Flutter.",
    keywords: [
      "Dynamic Dreamz portfolio",
      "Shopify portfolio",
      "Shopify Plus projects",
      "WordPress portfolio",
      "ecommerce development work",
    ],
    openGraphType: "article",
    publishedTime: "2024-05-13T12:16:21+00:00",
    modifiedTime: "2026-08-24T00:00:00+05:30",
    image: {
      path: "/assets/og/dynamic-dreamz-company.png",
      width: 1200,
      height: 630,
      alt: "Dynamic Dreamz ecommerce, web and mobile development portfolio",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.9,
    },
  },
  beautyCosmetics: {
    path: "/industries/beauty-cosmetics/",
    title: "Shopify Agency for Beauty & Cosmetics | Dynamic Dreamz",
    description:
      "Shopify Platinum Partner for beauty and cosmetics brands. Storefronts, product finders, subscriptions, mobile apps, CRO and custom e-commerce development.",
    socialDescription:
      "Shopify Platinum Partner for beauty and cosmetics brands. Storefronts, product finders, subscriptions, mobile apps, CRO and custom e-commerce development.",
    keywords: [
      "Shopify Agency for Beauty & Cosmetics",
      "beauty ecommerce development",
      "cosmetics ecommerce agency",
      "Shopify beauty store development",
      "beauty subscription ecommerce",
      "beauty product finder",
    ],
    openGraphType: "article",
    publishedTime: "2024-05-06T09:44:26+00:00",
    modifiedTime: "2026-09-24T11:16:01+00:00",
    image: {
      path: "/assets/og/beauty-cosmetics.png",
      width: 1200,
      height: 630,
      alt: "Shopify Agency for Beauty & Cosmetics | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.8,
    },
  },
  healthNutrition: {
    path: "/industries/health-nutrition/",
    title: "Shopify Agency for Health & Nutrition | Dynamic Dreamz",
    description:
      "Shopify Platinum Partner for health, nutrition and supplement brands. Subscriptions, product discovery, mobile apps, integrations, and custom development.",
    socialDescription:
      "Shopify Platinum Partner for health, nutrition and supplement brands. Subscriptions, product discovery, mobile apps, integrations, and custom development.",
    keywords: [
      "health and nutrition ecommerce",
      "supplement shopify agency",
      "health nutrition shopify plus",
      "supplement website development",
      "nutrition subscription ecommerce",
    ],
    openGraphType: "article",
    publishedTime: "2024-05-06T09:44:35+00:00",
    modifiedTime: "2026-09-24T10:54:03+00:00",
    image: {
      path: "/assets/og/health-nutrition.png",
      width: 1200,
      height: 630,
      alt: "Shopify Agency for Health & Nutrition | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.8,
    },
  },
  sportsOutdoors: {
    path: "/industries/sports-outdoors/",
    title: "Shopify Agency for Sports & Outdoor Brands | Dynamic Dreamz",
    description:
      "Shopify and e-commerce development for sports, fitness and outdoor brands. Product discovery, fit tools, configurators, mobile apps, and custom integrations.",
    socialDescription:
      "Shopify and e-commerce development for sports, fitness and outdoor brands. Product discovery, fit tools, configurators, mobile apps, and custom integrations.",
    keywords: [
      "sports ecommerce development",
      "outdoor brands shopify agency",
      "sports fitness ecommerce website",
      "shopify plus sports and outdoors",
      "sports equipment ecommerce development",
    ],
    openGraphType: "article",
    publishedTime: "2026-09-24T06:51:56+00:00",
    modifiedTime: "2026-09-24T11:03:42+00:00",
    image: {
      path: "/assets/og/sports-outdoors.png",
      width: 1200,
      height: 630,
      alt: "Shopify Agency for Sports & Outdoor Brands | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.8,
    },
  },
  homeLiving: {
    path: "/industries/home-living/",
    title: "Shopify Agency for Home & Furniture Brands | Dynamic Dreamz",
    description:
      "E-commerce and Shopify development for home, furniture and decor brands. Configurators, large catalogs, delivery logic, integrations and custom development.",
    socialDescription:
      "E-commerce and Shopify development for home, furniture and decor brands. Configurators, large catalogs, delivery logic, integrations and custom development.",
    keywords: [
      "home living ecommerce development",
      "furniture shopify agency",
      "home decor ecommerce website",
      "shopify plus furniture",
      "furniture product configurator development",
    ],
    openGraphType: "article",
    publishedTime: "2026-09-24T09:04:47+00:00",
    modifiedTime: "2026-09-24T11:03:42+00:00",
    image: {
      path: "/assets/og/home-living.png",
      width: 1200,
      height: 630,
      alt: "Shopify Agency for Home & Furniture Brands | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.8,
    },
  },
  jewelleryAccessories: {
    path: "/industries/jewellery-accessories/",
    title: "Shopify Agency for Jewellery Brands | Dynamic Dreamz",
    description:
      "Shopify and custom e-commerce development for jewellery and accessories brands. Ring builders, live inventory, personalization, search and headless solutions.",
    socialDescription:
      "Shopify and custom e-commerce development for jewellery and accessories brands. Ring builders, live inventory, personalization, search and headless solutions.",
    keywords: [
      "jewellery ecommerce development",
      "shopify agency for jewellery",
      "ring configurator development",
      "custom jewellery store shopify",
      "diamond feed integration",
      "luxury jewellery ecommerce",
    ],
    openGraphType: "article",
    publishedTime: "2026-09-24T09:54:11+00:00",
    modifiedTime: "2026-09-24T12:02:08+00:00",
    image: {
      path: "/assets/og/jewellery-accessories.png",
      width: 1200,
      height: 630,
      alt: "Shopify Agency for Jewellery Brands | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.8,
    },
  },
  fashion: {
    path: "/industries/fashion/",
    title: "Shopify Plus Agency for Fashion Brands | Dynamic Dreamz",
    description:
      "Shopify Platinum Partner for fashion & apparel brands. Sizing, product customizers, merchandising, mobile apps, integrations, and custom ecommerce development.",
    socialDescription:
      "Shopify Platinum Partner for fashion & apparel brands. Sizing, product customizers, merchandising, mobile apps, integrations, and custom ecommerce development.",
    keywords: [
      "Shopify Plus Agency for Fashion Brands",
      "fashion ecommerce development",
      "shopify fashion agency",
      "fashion sizing and customizers",
      "fashion mobile app development",
      "apparel ecommerce agency",
    ],
    openGraphType: "article",
    publishedTime: "2024-05-06T09:44:56+00:00",
    modifiedTime: "2026-09-24T11:10:20+00:00",
    image: {
      path: "/assets/og/fashion.png",
      width: 1200,
      height: 630,
      alt: "Shopify Plus Agency for Fashion Brands | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.8,
    },
  },
  foodBeverages: {
    path: "/industries/food-beverages/",
    title: "Shopify Agency for Food & Beverage Brands | Dynamic Dreamz",
    description:
      "Shopify and e-commerce development for food, beverage and FMCG brands. Pickup, delivery, subscriptions, bundles, multi-location operations and integrations.",
    socialDescription:
      "Shopify and e-commerce development for food, beverage and FMCG brands. Pickup, delivery, subscriptions, bundles, multi-location operations and integrations.",
    keywords: [
      "food and beverage ecommerce development",
      "food ecommerce agency",
      "restaurant reservation website development",
      "Shopify food store development",
      "beverage ecommerce development",
    ],
    openGraphType: "article",
    publishedTime: "2024-05-06T09:45:07+00:00",
    modifiedTime: "2026-09-24T11:18:56+00:00",
    image: {
      path: "/assets/og/food-beverages.png",
      width: 1200,
      height: 630,
      alt: "Shopify Agency for Food & Beverage Brands | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.8,
    },
  },
  foodBeverageShopifyPlusAgency: {
    path: "/food-beverage-shopify-plus-agency/",
    title: "Food & Beverage Shopify Plus Agency | Dynamic Dreamz",
    description:
      "Hire a Food & Beverage Shopify Plus Agency to Grow your food & beverage business with Dynamic Dreamz. 18+ Years of agency experience. Contact Us Today!",
    socialDescription:
      "Hire a Food & Beverage Shopify Plus Agency to Grow your food & beverage business with Dynamic Dreamz. 18+ Years of agency experience. Contact Us Today!",
    keywords: [
      "Food & Beverage Shopify Plus Agency",
      "food beverage Shopify Plus",
      "Shopify Plus agency food beverage",
      "Shopify food store development",
      "food and beverage ecommerce development",
    ],
    openGraphType: "article",
    publishedTime: "2025-04-18T04:26:01+00:00",
    modifiedTime: "2025-05-06T03:33:13+00:00",
    image: {
      path: "/assets/food-beverage-shopify-plus-agency/hero/food-and-beverage-shopify-plus-agency.webp",
      width: 854,
      height: 529,
      alt: "Food & Beverage Shopify Plus Agency storefront solutions",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.8,
    },
  },
  petIndustry: {
    path: "/industries/pet-industry/",
    title: "Shopify Agency for Pet Brands | Dynamic Dreamz",
    description:
      "Shopify and e-commerce development for pet brands. Pet profiles, autoship, subscriptions, mobile apps, product discovery, and custom integrations.",
    socialDescription:
      "Shopify and e-commerce development for pet brands. Pet profiles, autoship, subscriptions, mobile apps, product discovery, and custom integrations.",
    keywords: [
      "pet industry ecommerce development",
      "pet ecommerce agency",
      "Shopify pet store development",
      "pet website development",
      "pet accessories ecommerce",
    ],
    openGraphType: "article",
    publishedTime: "2024-05-06T09:44:49+00:00",
    modifiedTime: "2026-09-24T10:38:14+00:00",
    image: {
      path: "/assets/og/pet-industry.png",
      width: 1200,
      height: 630,
      alt: "Shopify Agency for Pet Brands | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.8,
    },
  },
  wordpressDevelopment: {
    path: "/wordpress-development/",
    title: "WordPress Development Company India | Dynamic Dreamz",
    description:
      "Custom WordPress development for themes, plugins, WooCommerce, integrations, performance and ongoing support from an experienced development team.",
    keywords: [
      "WordPress development company India",
      "WordPress development services",
      "custom WordPress development",
      "WordPress developers India",
      "WordPress website development",
    ],
    openGraphType: "article",
    publishedTime: "2024-05-02T09:32:52+00:00",
    modifiedTime: "2026-08-18T00:00:00+05:30",
    image: {
      path: "/assets/og/dynamic-dreamz-company.png",
      width: 1200,
      height: 630,
      alt: "WordPress Development Company India | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.9,
    },
  },
  wordpressDevelopmentCompany: {
    path: "/wordpress-development-company/",
    title: "WordPress Development Company in India | Dynamic Dreamz",
    description:
      "Work with an India-based WordPress development company for custom websites, themes, plugins, WooCommerce, integrations, performance, and ongoing support.",
    keywords: [
      "WordPress development company India",
      "WordPress website development company",
      "custom WordPress development services",
      "WordPress theme development India",
      "WooCommerce development company",
    ],
    openGraphType: "article",
    publishedTime: "2024-10-09T05:51:59+00:00",
    modifiedTime: "2026-08-21T00:00:00+05:30",
    image: {
      path: "/assets/og/dynamic-dreamz-company.png",
      width: 1200,
      height: 630,
      alt: "WordPress Development Company in India | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.9,
    },
  },
  hireWordPressDevelopers: {
    path: "/hire-wordpress-developers/",
    title: "Hire WordPress Developers | Dynamic Dreamz",
    description:
      "Hire WordPress developers for custom themes, plugins, WooCommerce, performance, integrations, ongoing support. Flexible hourly, project or dedicated engagement.",
    keywords: [
      "hire WordPress developers",
      "dedicated WordPress developers",
      "hire WordPress development team",
      "WordPress development company",
      "WooCommerce developers",
    ],
    openGraphType: "article",
    modifiedTime: "2026-08-18T00:00:00+05:30",
    image: {
      path: "/assets/og/dynamic-dreamz-company.png",
      width: 1200,
      height: 630,
      alt: "Hire WordPress developers and dedicated WordPress teams from Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.9,
    },
  },
  hireShopifyDevelopers: {
    path: "/hire-shopify-developers/",
    title: "Hire Shopify Developers | Custom Shopify Store Development",
    description:
      "Hire expert Shopify developers with 20+ years of experience and 1,100+ happy clients. Build a high-performing, scalable Shopify store with Dynamic Dreamz.",
    keywords: [
      "hire Shopify developers",
      "dedicated Shopify developers",
      "Shopify development team",
      "Shopify store developers",
      "Shopify migration developers",
    ],
    openGraphType: "article",
    publishedTime: "2024-07-24T07:16:56+00:00",
    modifiedTime: "2026-09-17T05:06:10+00:00",
    image: {
      path: "/assets/og/dynamic-dreamz-company.png",
      width: 1200,
      height: 630,
      alt: "Hire dedicated Shopify developers from Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.9,
    },
  },
  shopifyCertifiedDevelopers: {
    path: "/shopify-certified-developers/",
    title: "Shopify Certified Developers | Shopify Platinum Partner",
    description:
      "Hire Shopify Certified Developers at Dynamic Dreamz, a Shopify Platinum Partner, for scalable Shopify and Shopify Plus development solutions worldwide.",
    keywords: [
      "Shopify Certified Developers",
      "Certified Shopify Experts",
      "Shopify Platinum Partner",
      "Shopify Plus developers",
      "Shopify B2B developers",
      "Liquid developers",
    ],
    openGraphType: "article",
    publishedTime: "2026-08-04T05:00:19+00:00",
    modifiedTime: "2026-08-21T00:00:00+05:30",
    image: {
      path: "/assets/shopify-certified-developers/hero.webp",
      width: 535,
      height: 534,
      alt: "Shopify Certified Developers at Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.9,
    },
  },
  buyShopifyDevelopmentHours: {
    path: "/buy-shopify-development-hours/",
    title: "Buy Shopify Development Hours | Dynamic Dreamz",
    description:
      "Buy flexible Shopify development hours from Dynamic Dreamz. Use prepaid Shopify hours for Shopify design, development, and ongoing store improvements.",
    keywords: [
      "buy Shopify development hours",
      "Shopify hours packages",
      "prepaid Shopify developer hours",
      "flexible Shopify development support",
      "bulk Shopify hours",
    ],
    openGraphType: "article",
    publishedTime: "2026-01-19T07:34:36+00:00",
    modifiedTime: "2026-08-21T00:00:00+05:30",
    image: {
      path: "/assets/buy-shopify-development-hours/shopify-development-hours-packages.webp",
      width: 1200,
      height: 630,
      alt: "Flexible Shopify development hours and prepaid package selector from Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.9,
    },
  },
  shopifyExperts: {
    path: "/shopify-experts/",
    title: "Hire Shopify Experts | Shopify Platinum Partner",
    description:
      "Hire Shopify experts from a Shopify Platinum Partner. Store setup, themes, custom apps, migrations and CRO from $25/hour. 150+ specialists, no minimum hours.",
    keywords: [
      "hire Shopify experts",
      "Shopify experts",
      "Shopify Platinum Partner",
      "top rated Shopify developers",
      "dedicated Shopify experts",
      "Shopify development agency",
      "Shopify store setup",
      "Shopify Plus experts",
    ],
    openGraphType: "article",
    publishedTime: "2024-09-16T11:41:37+00:00",
    modifiedTime: "2026-09-16T06:21:22+00:00",
    image: {
      path: "/assets/og/dynamic-dreamz-company.png",
      width: 1200,
      height: 630,
      alt: "Hire Shopify Experts | Shopify Platinum Partner | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.9,
    },
  },
  shopifyPlus: {
    path: "/shopify-plus-agency/",
    title: "Shopify Plus Agency & Shopify Plus Development Services",
    description:
      "Need a Shopify Plus agency? Dynamic Dreamz is a Shopify Platinum Partner for builds, migrations, B2B, integrations and ongoing support. Book a discovery call.",
    socialDescription:
      "Shopify Plus development for high-growth and enterprise brands, including B2B, migrations, custom integrations, CRO and ongoing technical support.",
    keywords: [
      "Shopify Plus agency",
      "Shopify Plus development services",
      "Shopify Plus experts",
      "Shopify Plus migration",
      "Shopify Plus store setup",
      "Shopify Plus eCommerce agency",
    ],
    openGraphType: "article",
    publishedTime: "2024-05-02T09:33:27+00:00",
    modifiedTime: "2026-09-17T07:16:48+00:00",
    image: {
      path: "/assets/og/dynamic-dreamz-company.png",
      width: 1200,
      height: 630,
      alt: "Shopify Plus agency and Shopify development services by Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.9,
    },
  },
  aiServices: {
    path: "/ai-services/",
    title: "AI Development Services & Business Automation",
    description:
      "AI development services for business assistants, knowledge search, workflow automation, chatbots, content tools and AI integrations for websites and apps.",
    socialDescription:
      "Dynamic Dreamz builds practical AI solutions for customer support, knowledge search, automation, content workflows, ecommerce and existing digital products.",
    keywords: [
      "AI Development Services",
      "Business Automation",
      "RAG Knowledge Search",
      "AI Assistants",
      "AI Agents",
      "Shopify AI",
      "AI Integration",
    ],
    openGraphType: "article",
    publishedTime: "2026-09-01T00:00:00+00:00",
    modifiedTime: "2026-10-05T00:00:00+05:30",
    image: {
      path: "/assets/og/ai-services.png",
      width: 1734,
      height: 907,
      alt: "AI Development Services & Business Automation | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.9,
    },
  },
  fullStackDevelopment: {
    path: "/full-stack-development/",
    title: "Full Stack Development Services | Dynamic Dreamz",
    description:
      "Full stack development services for custom web apps, Shopify custom apps, headless ecommerce, APIs, CMS platforms, integrations and cloud deployment.",
    socialDescription:
      "Custom web applications, Shopify custom apps, headless ecommerce, APIs and cloud-ready full stack development from Dynamic Dreamz.",
    keywords: [
      "Full Stack Development Services",
      "Custom Web Applications",
      "Shopify Custom Apps",
      "Headless Ecommerce",
      "Next.js Development",
      "Node.js Development",
      "API Integrations",
    ],
    openGraphType: "article",
    publishedTime: "2026-09-22T07:46:34+00:00",
    modifiedTime: "2026-09-28T11:22:11+00:00",
    image: {
      path: "/assets/og/full-stack-development.png",
      width: 1200,
      height: 630,
      alt: "Full Stack Development Services | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.9,
    },
  },
  shopifyMigration: {
    path: "/shopify-migration/",
    title: "Shopify Migration Services | Dynamic Dreamz",
    description:
      "Migrate Magento, WooCommerce, BigCommerce, Salesforce and other stores to Shopify or Shopify Plus. Dynamic Dreamz handles data, SEO redirects, QA and launch.",
    socialDescription:
      "Expert Shopify Migration Services: Efficiently Move Your Store with Ease and get the full potential of Shopify with our tailored migration solutions.",
    keywords: [
      "Shopify migration services",
      "Shopify store migration",
      "Magento to Shopify migration",
      "WooCommerce to Shopify migration",
      "BigCommerce to Shopify migration",
      "Shopify 2.0 theme migration",
      "ecommerce migration expert",
    ],
    openGraphType: "article",
    publishedTime: "2024-05-02T09:34:33+00:00",
    modifiedTime: "2026-08-19T00:00:00+05:30",
    image: {
      path: "/assets/og/shopify-migration.png",
      width: 1200,
      height: 630,
      alt: "Seamless Shopify Migration Services by Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.9,
    },
  },
  prestashopToShopifyMigration: {
    path: "/prestashop-to-shopify-migration/",
    title: "PrestaShop to Shopify Migration Services | Dynamic Dreamz",
    description:
      "Migrate PrestaShop to Shopify with Dynamic Dreamz. We transfer store data, rebuild required features, configure apps, protect SEO, and support QA and launch.",
    socialDescription:
      "Are you looking for a PrestaShop to Shopify migration without downtime and data loss? Hire Shopify experts from Dynamic Dreamz for a smooth and successful migration.",
    keywords: [
      "PrestaShop to Shopify migration",
      "PrestaShop to Shopify",
      "Shopify migration experts",
      "migrate PrestaShop to Shopify",
      "ecommerce migration services",
      "PrestaShop data migration",
    ],
    openGraphType: "article",
    publishedTime: "2024-10-24T10:13:32+00:00",
    modifiedTime: "2026-08-20T00:00:00+05:30",
    image: {
      path: "/assets/og/prestashop-to-shopify-migration.png",
      width: 1200,
      height: 630,
      alt: "PrestaShop to Shopify Migration by Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.8,
    },
  },
  squareToShopifyMigration: {
    path: "/square-to-shopify-migration/",
    title: "Square to Shopify Migration Services | Dynamic Dreamz",
    description:
      "Migrate Square to Shopify with Dynamic Dreamz. We transfer store data, rebuild required functionality, configure payments and apps, and protect SEO.",
    socialDescription:
      "Services: Migrate Square to Shopify with Dynamic Dreamz. We transfer store data, rebuild required functionality, configure payments and apps, protect SEO, and support the launch.",
    keywords: [
      "Square to Shopify migration",
      "Square to Shopify",
      "Shopify migration experts",
      "Square store migration",
      "migrate Square to Shopify",
    ],
    openGraphType: "article",
    modifiedTime: "2026-08-20T00:00:00+05:30",
    image: {
      path: "/assets/og/square-to-shopify-migration.png",
      width: 1200,
      height: 630,
      alt: "Square to Shopify Migration by Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.8,
    },
  },
  shopifyPlusMigrationAgency: {
    path: "/shopify-plus-migration-agency/",
    title: "Shopify Plus Migration Agency | Magento & Salesforce",
    description:
      "Shopify Platinum Partner for Shopify Plus migrations from Magento, Salesforce Commerce Cloud, BigCommerce and WooCommerce. Redirects and SEO preserved.",
    keywords: [
      "Shopify Plus migration agency",
      "Shopify Plus migration",
      "Shopify migration experts",
      "Shopify Plus migration services",
    ],
    openGraphType: "article",
    modifiedTime: "2026-09-16T09:13:14+00:00",
    image: {
      path: "/assets/og/dynamic-dreamz-company.png",
      width: 1200,
      height: 630,
      alt: "Shopify Plus Migration Agency by Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.8,
    },
  },
  upgradeToShopifyPlus: {
    path: "/upgrade-to-shopify-plus/",
    title: "Upgrade to Shopify Plus - Shopify Plus Agency",
    description:
      "Upgrade to Shopify Plus with Dynamic Dreamz. Scale your ecommerce store with exclusive enterprise tools, lower transaction fees, and B2B capabilities.",
    keywords: [
      "Upgrade to Shopify Plus",
      "Shopify Plus upgrade",
      "Shopify Plus agency",
      "Shopify Platinum Partner",
      "Shopify Plus migration",
      "enterprise ecommerce",
    ],
    openGraphType: "article",
    publishedTime: "2026-09-04T11:45:16+00:00",
    modifiedTime: "2026-09-07T05:31:10+00:00",
    image: {
      path: "/assets/og/dynamic-dreamz-company.png",
      width: 1200,
      height: 630,
      alt: "Upgrade to Shopify Plus - Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.8,
    },
  },
  magentoToShopifyPlusMigration: {
    path: "/magento-to-shopify-plus-migration/",
    title: "Magento to Shopify Plus Migration Services | Dynamic Dreamz",
    description:
      "Move from Magento to Shopify Plus with Dynamic Dreamz. We migrate store data, design, custom features, integrations and SEO with QA and post-launch support.",
    keywords: [
      "Magento to Shopify Plus migration",
      "Magento to Shopify Plus",
      "Shopify Plus migration experts",
    ],
    openGraphType: "article",
    modifiedTime: "2025-03-27T03:29:20+00:00",
    image: {
      path: "/assets/og/magento-to-shopify-plus-migration.png",
      width: 1200,
      height: 630,
      alt: "Magento to Shopify Plus Migration by Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.8,
    },
  },
  magentoToShopifyMigration: {
    path: "/magento-to-shopify-migration/",
    title: "Magento to Shopify Migration Services | Dynamic Dreamz",
    description:
      "Migrate Magento to Shopify with Dynamic Dreamz. We handle products, customers, orders, design, custom functionality, integrations, SEO redirects, QA and launch.",
    keywords: [
      "Magento to Shopify migration",
      "Magento 1 to Shopify",
      "Shopify migration experts",
    ],
    openGraphType: "article",
    modifiedTime: "2026-09-15T09:42:14+00:00",
    image: {
      path: "/assets/magento-to-shopify-migration/magento-to-shopify-migration-og.png",
      width: 1200,
      height: 630,
      alt: "Magento to Shopify Migration Services | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.8,
    },
  },
  bigcommerceToShopifyMigration: {
    path: "/bigcommerce-to-shopify-migration/",
    title: "BigCommerce to Shopify Migration Services | Dynamic Dreamz",
    description:
      "Migrate BigCommerce to Shopify with Dynamic Dreamz. We handle store data, design, custom features, apps, integrations, SEO redirects, QA, and launch support.",
    keywords: [
      "BigCommerce to Shopify migration",
      "BigCommerce to Shopify",
      "Shopify migration experts",
    ],
    openGraphType: "article",
    modifiedTime: "2026-08-05T13:38:54+00:00",
    image: {
      path: "/assets/og/bigcommerce-to-shopify-migration.png",
      width: 1200,
      height: 630,
      alt: "BigCommerce to Shopify Migration by Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.8,
    },
  },
  woocommerceToShopifyMigration: {
    path: "/woocommerce-to-shopify-migration/",
    title: "WooCommerce to Shopify Migration Services | Dynamic Dreamz",
    description:
      "Migrate WooCommerce to Shopify with Dynamic Dreamz. We move store data and content, rebuild functionality, protect SEO, test thoroughly and support launch.",
    keywords: [
      "WooCommerce to Shopify migration",
      "WooCommerce to Shopify",
      "Shopify migration experts",
    ],
    openGraphType: "article",
    modifiedTime: "2025-02-25T10:39:37+00:00",
    image: {
      path: "/assets/og/woocommerce-to-shopify-migration.png",
      width: 1200,
      height: 630,
      alt: "WooCommerce to Shopify Migration by Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.8,
    },
  },
  squarespaceToShopifyMigration: {
    path: "/squarespace-to-shopify-migration/",
    title: "Squarespace to Shopify Migration Services | Dynamic Dreamz",
    description:
      "Migrate Squarespace to Shopify with Dynamic Dreamz. Move store data, rebuild key features, preserve SEO, and launch your new Shopify store with confidence.",
    keywords: [
      "Squarespace to Shopify migration",
      "Squarespace to Shopify",
      "Shopify migration experts",
    ],
    openGraphType: "article",
    modifiedTime: "2026-09-15T09:36:46+00:00",
    image: {
      path: "/assets/og/squarespace-to-shopify-migration.png",
      width: 1200,
      height: 630,
      alt: "Squarespace to Shopify Migration by Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.8,
    },
  },
  ecwidToShopifyMigration: {
    path: "/ecwid-to-shopify-migration/",
    title: "Ecwid to Shopify Migration Services | Dynamic Dreamz",
    description:
      "Migrate Ecwid to Shopify with Dynamic Dreamz. We move store data, recreate required functionality, configure apps, protect SEO, complete QA and support launch.",
    keywords: [
      "Ecwid to Shopify migration",
      "Ecwid to Shopify",
      "Shopify migration experts",
    ],
    openGraphType: "article",
    modifiedTime: "2025-02-25T10:09:20+00:00",
    image: {
      path: "/assets/og/ecwid-to-shopify-migration.png",
      width: 1200,
      height: 630,
      alt: "Ecwid to Shopify Migration by Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.8,
    },
  },
  migratingThemeToOnlineStore20: {
    path: "/migrating-a-theme-to-online-store-2-0/",
    title: "Shopify Online Store 2.0 Theme Migration | Dynamic Dreamz",
    description:
      "Migrate your Shopify theme to Online Store 2.0 with Dynamic Dreamz. Retain custom functionality, update integrations, complete QA, and launch with support.",
    socialDescription:
      "Migrate your Shopify theme to Online Store 2.0 with Dynamic Dreamz. Retain custom functionality, update integrations, complete QA and launch with support.",
    keywords: [
      "migrating a theme to online store 2.0",
      "Shopify 2.0 migration service",
      "Shopify theme migration",
      "upgrade to Shopify 2.0",
      "Shopify Online Store 2.0",
    ],
    openGraphType: "article",
    publishedTime: "2024-06-26T06:25:45+00:00",
    modifiedTime: "2026-09-15T09:39:52+00:00",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Migrate Theme to Shopify Online Store 2.0 | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  salesforceToShopifyMigration: {
    path: "/salesforce-to-shopify-migration/",
      title: "Salesforce to Shopify Migration Services | Dynamic Dreamz",
    description:
      "Migrate Salesforce to Shopify with Dynamic Dreamz. We plan data transfer, design, custom functionality, integrations, SEO redirects, testing and launch support.",
    keywords: [
      "Salesforce to Shopify migration",
      "Salesforce to Shopify",
      "Shopify migration experts",
    ],
    openGraphType: "article",
    modifiedTime: "2026-08-20T00:00:00+05:30",
    image: {
      path: "/assets/og/salesforce-to-shopify-migration.png",
      width: 1200,
      height: 630,
      alt: "Salesforce to Shopify Migration by Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.8,
    },
  },
  etsyToShopifyMigration: {
    path: "/etsy-to-shopify-migration/",
    title: "Etsy to Shopify Migration Services | Dynamic Dreamz",
    description:
      "Migrate from Etsy to Shopify with Dynamic Dreamz. We transfer product catalogs, content, configure Shopify storefronts, protect SEO, and support launch.",
    keywords: [
      "Etsy to Shopify migration",
      "Etsy to Shopify",
      "Shopify migration experts",
    ],
    openGraphType: "article",
    modifiedTime: "2026-08-20T00:00:00+05:30",
    image: {
      path: "/assets/og/etsy-to-shopify-migration.png",
      width: 1200,
      height: 630,
      alt: "Etsy to Shopify Migration by Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.8,
    },
  },
  wixToShopifyMigration: {
    path: "/wix-to-shopify-migration/",
    title: "Wix to Shopify Migration Services | Dynamic Dreamz",
    description:
      "Migrate Wix to Shopify with Dynamic Dreamz. We handle store data, design, apps, custom functionality, SEO redirects, QA and post-launch Shopify support.",
    keywords: [
      "Wix to Shopify migration",
      "Wix to Shopify",
      "Shopify migration experts",
    ],
    openGraphType: "article",
    modifiedTime: "2026-08-20T00:00:00+05:30",
    image: {
      path: "/assets/og/wix-to-shopify-migration.png",
      width: 1200,
      height: 630,
      alt: "Wix to Shopify Migration by Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.8,
    },
  },
  seoServices: {
    path: "/seo-services/",
    title: "SEO Services for Ecommerce & Businesses | Dynamic Dreamz",
    description:
      "Customized SEO services that deliver real results. Trusted SEO services from India’s top SEO company. Increase your rankings, traffic, and conversions.",
    keywords: [
      "SEO services",
      "best SEO company in India",
      "top SEO company",
      "eCommerce SEO",
      "Shopify SEO",
      "organic marketing",
    ],
    openGraphType: "article",
    modifiedTime: "2026-08-05T13:38:54+00:00",
    image: {
      path: "/assets/og/dynamic-dreamz-company.png",
      width: 1200,
      height: 630,
      alt: "SEO Services by Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.8,
    },
  },
  shopifyCro: {
    path: "/shopify-cro-agency/",
    title: "Shopify CRO: Increase Revenue Without Increasing Traffic",
    description:
      "Improve your Shopify conversion rate with CRO audits, funnel analysis, A/B testing, user behavior insights, and ongoing optimization from Dynamic Dreamz.",
    socialDescription:
      "Improve your Shopify conversion rate with CRO audits, funnel analysis, A/B testing, user behavior insights, and ongoing optimization services from Dynamic Dreamz.",
    keywords: [
      "Shopify CRO agency",
      "Shopify conversion rate optimization",
      "Shopify CRO audit",
      "Shopify funnel analysis",
      "Shopify A/B testing",
      "ecommerce CRO agency",
      "Shopify conversion optimization",
    ],
    openGraphType: "article",
    publishedTime: "2024-07-24T07:16:56+00:00",
    modifiedTime: "2026-10-02T00:00:00+05:30",
    image: {
      path: "/assets/og/dynamic-dreamz-company.png",
      width: 1200,
      height: 630,
      alt: "Shopify CRO Agency services by Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.9,
    },
  },
  requestQuote: {
    path: "/request-quote/",
    title: "Request a Project Quote | Dynamic Dreamz",
    description:
      "Looking for custom web solutions? Request a quote from Dynamic Dreamz! offer custom websites development. Contact us now! or Call Now!",
    socialDescription:
      "Request a project quote from Dynamic Dreamz for Shopify, ecommerce, web, mobile, AI and custom development. Share your requirements and our team will get back to you.",
    keywords: [
      "request quote",
      "hire Shopify developer",
      "Shopify development quote",
      "web development estimate",
      "ecommerce development quote",
      "Dynamic Dreamz quote",
    ],
    openGraphType: "article",
    publishedTime: "2024-06-21T09:23:48+00:00",
    modifiedTime: "2026-09-30T09:40:19+00:00",
    image: {
      path: "/assets/og/request-quote.png",
      width: 1200,
      height: 630,
      alt: "Get a Project Quote - Dynamic Dreamz, Shopify Platinum Partner",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.9,
    },
  },
  bookDiscoveryCall: {
    path: "/book-a-discovery-call/",
    title: "Book a Discovery Call | Dynamic Dreamz",
    description:
      "Book a 30-minute discovery call with Dynamic Dreamz to discuss your project requirements, challenges and the best way forward.",
    socialDescription:
      "Discuss your project requirements with our CTO and explore the right approach and next steps.",
    keywords: [
      "book a discovery call",
      "Dynamic Dreamz discovery call",
      "Shopify consultation",
      "ecommerce consultation",
      "book Shopify call",
    ],
    openGraphType: "article",
    publishedTime: "2026-08-19T08:47:22+00:00",
    modifiedTime: "2026-08-19T09:04:59+00:00",
    image: {
      path: "/assets/og/dynamic-dreamz-company.png",
      width: 1200,
      height: 630,
      alt: "Book a discovery call with Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.9,
    },
  },
  whiteLabelShopify: {
    path: "/white-label-shopify-development-services/",
    title: "White Label Shopify Development Partner for Digital Agencies",
    description:
      "NDA-backed white label Shopify development for agencies. Shopify Platinum Partner delivering Shopify Plus, migration, B2B and apps under your brand.",
    keywords: [
      "white label Shopify development",
      "white label Shopify partner",
      "Shopify development for digital agencies",
      "white label Shopify Plus development",
      "outsourced Shopify developers",
    ],
    openGraphType: "article",
    publishedTime: "2024-05-02T09:34:33+00:00",
    modifiedTime: "2026-09-17T05:34:55+00:00",
    image: {
      path: "/assets/og/dynamic-dreamz-company.png",
      width: 1200,
      height: 630,
      alt: "White label Shopify development services for digital agencies",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.9,
    },
  },
  whiteLabelWordPress: {
    path: "/white-label-wordpress-development-services/",
    title: "White Label WordPress Development Company | Dynamic Dreamz",
    description:
      "White label WordPress development for agencies. Delivered under your brand from $20/hour, with custom themes, WooCommerce, maintenance and ongoing support.",
    keywords: [
      "white label WordPress development",
      "white label WordPress partner",
      "WordPress development for digital agencies",
      "white label WooCommerce development",
      "outsourced WordPress developers",
    ],
    openGraphType: "article",
    publishedTime: "2024-05-02T09:34:26+00:00",
    modifiedTime: "2026-09-21T12:46:42+00:00",
    image: {
      path: "/assets/og/dynamic-dreamz-company.png",
      width: 1200,
      height: 630,
      alt: "White label WordPress development services for digital agencies",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.9,
    },
  },
  whiteLabelWebsiteDesign: {
    path: "/white-label-website-design-services/",
    title: "White Label Website Design Services | Dynamic Dreamz",
    description:
      "White-label website design services for digital and creative agencies. Deliver custom websites, ecommerce development, and ongoing support under your brand.",
    keywords: [
      "white label website design services",
      "white label web design agency",
      "outsourced website design for agencies",
      "white label web development",
      "website design partner for agencies",
    ],
    openGraphType: "article",
    publishedTime: "2024-12-09T09:29:53+00:00",
    modifiedTime: "2026-09-22T13:43:34+00:00",
    image: {
      path: "/assets/white-label-website-design/hero/white-label-website-design-services.png",
      width: 1150,
      height: 1280,
      alt: "White label website design services delivered under an agency's brand",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.9,
    },
  },
  caseStudies: {
    path: "/case-studies/",
    title: "Shopify, Web & Mobile App Case Studies | Dynamic Dreamz",
    description:
      "Explore every Shopify mobile app development case study from Dynamic Dreamz, and see how custom apps have helped boost engagement, retention, and growth.",
    keywords: [
      "Shopify case studies",
      "Shopify Plus case study",
      "ecommerce success stories",
      "Shopify migration case study",
      "mobile app development case study",
      "Dynamic Dreamz portfolio",
    ],
    openGraphType: "website",
    publishedTime: "2024-05-01T00:00:00+00:00",
    modifiedTime: "2026-09-04T00:00:00+05:30",
    image: {
      path: "/assets/case-studies/gnc-india.webp",
      width: 1296,
      height: 648,
      alt: "Case Study Archive - Shopify Plus Agency & Shopify Platinum Partner | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.9,
    },
  },
  shopifyApps: {
    path: "/shopify-apps/",
    title: "Shopify App Development & Integration | Platinum Partner",
    description:
      "Shopify app development and integration from a Shopify Platinum Partner. Custom apps, third-party integrations and ERP connections. 150+ experts in India.",
    keywords: [
      "Shopify apps",
      "Shopify public apps",
      "Smart B2B Shopify app",
      "Dynamic PayHide",
      "Dynamic Quote Request",
      "Dynamic Checkout Upsell",
      "Easy Shipping Rate Manager",
    ],
    openGraphType: "website",
    publishedTime: "2024-08-01T00:00:00+00:00",
    modifiedTime: "2026-08-18T00:00:00+05:30",
    image: {
      path: "/assets/shopify-apps/smart-b2b.png",
      width: 300,
      height: 300,
      alt: "Smart B2B Shopify App",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.7,
    },
  },
  shopifyThemeCustomization: {
    path: "/shopify-theme-customization/",
    title: "Shopify Theme Customization Services | Dynamic Dreamz",
    description:
      "Shopify theme customization services from a Platinum Partner. Customize purchased themes for branding, UX, sections, functionality, performance and launch.",
    keywords: [
      "Shopify theme customization",
      "custom Shopify themes",
      "Shopify theme development",
      "Liquid programming",
      "Shopify store customization",
      "Shopify custom design",
    ],
    openGraphType: "website",
    publishedTime: "2024-07-01T00:00:00+00:00",
    modifiedTime: "2026-08-21T00:00:00+05:30",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Shopify Theme Customization Services | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.9,
    },
  },
  prestigeThemeCustomization: {
    path: "/prestige-theme-customization/",
    title: "Prestige Theme Customization Service | Dynamic Dreamz",
    description:
      "Looking for a Prestige Theme Customization service. Choose Dynamic Dreamz, they offer everything that you need. Get an Expert Team and Ongoing Support.",
    keywords: [
      "Prestige theme customization",
      "Prestige Shopify theme",
      "Prestige theme customization service",
      "Shopify Prestige developers",
      "Shopify theme customization agency",
    ],
    openGraphType: "website",
    publishedTime: "2024-12-05T08:44:49+00:00",
    modifiedTime: "2026-08-21T00:00:00+05:30",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Prestige Theme Customization Service | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  astraThemeCustomization: {
    path: "/astra-theme-customization/",
    title: "Astra Theme Customization Services | Dynamic Dreamz",
    description:
      "Get professional Astra Theme Customization Services. Expert WordPress developer with 18+ years of experience. Choose Dynamic Dreamz today!",
    keywords: [
      "Astra theme customization",
      "Astra WordPress theme",
      "Astra theme customization services",
      "WordPress Astra developers",
      "WordPress theme customization agency",
    ],
    openGraphType: "website",
    publishedTime: "2025-03-31T05:52:19+00:00",
    modifiedTime: "2026-09-28T13:06:07+00:00",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Astra Theme Customization Services | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  kadenceThemeCustomization: {
    path: "/kadence-theme-customization/",
    title: "Kadence Theme Customization Services | Dynamic Dreamz",
    description:
      "Get professional Kadence Theme Customization Service. Expert WordPress developer with 18+ years of experience. Choose Dynamic Dreamz today!",
    keywords: [
      "Kadence theme customization",
      "Kadence WordPress theme",
      "Kadence theme customization services",
      "WordPress Kadence developers",
      "WordPress theme customization agency",
    ],
    openGraphType: "website",
    publishedTime: "2025-03-31T06:54:19+00:00",
    modifiedTime: "2026-09-28T13:08:06+00:00",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Kadence Theme Customization Services | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  helloElementorThemeCustomization: {
    path: "/hello-elementor-theme-customization/",
    title: "Hello Elementor Theme Customization | Dynamic Dreamz",
    description:
      "Get professional Hello Elementor theme customization services. Expert WordPress developer with 18+ years of experience. Choose Dynamic Dreamz today!",
    keywords: [
      "Hello Elementor theme customization",
      "Hello Elementor WordPress theme",
      "Hello Elementor customization services",
      "WordPress Elementor developers",
      "WordPress theme customization agency",
    ],
    openGraphType: "website",
    publishedTime: "2025-03-31T04:13:03+00:00",
    modifiedTime: "2026-09-28T13:09:08+00:00",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Hello Elementor Theme Customization | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  royalElementorKitThemeCustomization: {
    path: "/royal-elementor-kit-theme-customization/",
    title: "Royal Elementor Kit Theme Customization | Dynamic Dreamz",
    description:
      "Get professional Royal Elementor Kit Theme Customization services. Expert WordPress developer with 18+ years of experience. Choose Dynamic Dreamz today!",
    keywords: [
      "Royal Elementor Kit theme customization",
      "Royal Elementor Kit WordPress theme",
      "Royal Elementor Kit customization services",
      "WordPress Elementor developers",
      "WordPress theme customization agency",
    ],
    openGraphType: "website",
    publishedTime: "2025-05-05T10:45:03+00:00",
    modifiedTime: "2026-08-20T00:00:00+05:30",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Royal Elementor Kit Theme Customization | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  popularfxThemeCustomization: {
    path: "/popularfx-theme-customization/",
    title: "PopularFX Theme Customization Services | Dynamic Dreamz",
    description:
      "Get professional PopularFX theme customization services. Expert WordPress developer with 18+ years of experience. Choose Dynamic Dreamz today!",
    keywords: [
      "PopularFX theme customization",
      "PopularFX WordPress theme",
      "PopularFX theme customization services",
      "WordPress PopularFX developers",
      "WordPress theme customization agency",
    ],
    openGraphType: "website",
    publishedTime: "2025-05-16T10:30:21+00:00",
    modifiedTime: "2026-08-20T00:00:00+05:30",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "PopularFX Theme Customization Services | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  bloghashThemeCustomization: {
    path: "/bloghash-theme-customization/",
    title: "BlogHash Theme Customization Service | Dynamic Dreamz",
    description:
      "Are you looking for a WordPress expert for BlogHash theme customization? Dynamic Dreamz can optimize your website for performance, SEO, and user engagement.",
    keywords: [
      "BlogHash theme customization",
      "BlogHash WordPress theme",
      "BlogHash theme customization service",
      "WordPress BlogHash developers",
      "WordPress theme customization agency",
    ],
    openGraphType: "website",
    publishedTime: "2025-05-19T03:25:55+00:00",
    modifiedTime: "2026-08-20T00:00:00+05:30",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "BlogHash Theme Customization Service | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  goThemeCustomization: {
    path: "/go-theme-customization/",
    title: "Go Theme Customization Service | Dynamic Dreamz",
    description:
      "Get professional Go Theme Customization Service. Expert WordPress developer with 18+ years of experience. Choose Dynamic Dreamz today!",
    keywords: [
      "Go theme customization",
      "Go WordPress theme",
      "Go theme customization service",
      "WordPress Go developers",
      "WordPress theme customization agency",
    ],
    openGraphType: "website",
    publishedTime: "2025-05-22T09:36:36+00:00",
    modifiedTime: "2026-08-20T00:00:00+05:30",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Go Theme Customization Service | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  newsbloggerThemeCustomization: {
    path: "/newsblogger-theme-customization/",
    title: "NewsBlogger Theme Customization Service | Dynamic Dreamz",
    description:
      "Get professional NewsBlogger Theme Customization Service. Expert WordPress developer with 18+ years of experience. Choose Dynamic Dreamz today!",
    keywords: [
      "NewsBlogger theme customization",
      "NewsBlogger WordPress theme",
      "NewsBlogger theme customization service",
      "WordPress NewsBlogger developers",
      "WordPress theme customization agency",
    ],
    openGraphType: "website",
    publishedTime: "2025-05-22T09:36:38+00:00",
    modifiedTime: "2026-08-20T00:00:00+05:30",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "NewsBlogger Theme Customization Service | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  helloBizThemeCustomization: {
    path: "/hello-biz-theme-customization/",
    title: "Hello Biz Theme Customization Services | Dynamic Dreamz",
    description:
      "Get professional Hello Biz Theme Customization Services. Expert WordPress developer with 18+ years of experience. Choose Dynamic Dreamz today!",
    keywords: [
      "Hello Biz theme customization",
      "Hello Biz WordPress theme",
      "Hello Biz theme customization services",
      "WordPress Hello Biz developers",
      "WordPress theme customization agency",
    ],
    openGraphType: "website",
    publishedTime: "2025-05-23T09:19:43+00:00",
    modifiedTime: "2026-09-28T13:35:45+00:00",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Hello Biz Theme Customization Services | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  generatepressThemeCustomization: {
    path: "/generatepress-theme-customization/",
    title: "GeneratePress Theme Customization Services | Dynamic Dreamz",
    description:
      "Get professional GeneratePress Theme Customization Services. Expert WordPress developer with 18+ years of experience. Choose Dynamic Dreamz today!",
    keywords: [
      "GeneratePress theme customization",
      "GeneratePress WordPress theme",
      "GeneratePress theme customization services",
      "WordPress GeneratePress developers",
      "WordPress theme customization agency",
    ],
    openGraphType: "article",
    publishedTime: "2025-03-31T07:18:11+00:00",
    modifiedTime: "2026-09-28T13:20:17+00:00",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "GeneratePress Theme Customization Services | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  oceanwpThemeCustomization: {
    path: "/oceanwp-theme-customization/",
    title: "OceanWP Theme Customization Services | Dynamic Dreamz",
    description:
      "Get professional OceanWP Theme Customization Services. Expert WordPress developer with 18+ years of experience. Choose Dynamic Dreamz today!",
    keywords: [
      "OceanWP theme customization",
      "OceanWP WordPress theme",
      "OceanWP theme customization services",
      "WordPress OceanWP developers",
      "WordPress theme customization agency",
    ],
    openGraphType: "article",
    publishedTime: "2025-03-31T07:40:27+00:00",
    modifiedTime: "2026-09-28T13:34:53+00:00",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "OceanWP Theme Customization Services | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  neveThemeCustomization: {
    path: "/neve-theme-customization/",
    title: "Neve Theme Customization Services | Dynamic Dreamz",
    description:
      "Get professional Neve Theme Customization Services. Expert WordPress developer with 18+ years of experience. Choose Dynamic Dreamz today!",
    keywords: [
      "Neve theme customization",
      "Neve WordPress theme",
      "Neve theme customization services",
      "WordPress Neve developers",
      "WordPress theme customization agency",
    ],
    openGraphType: "article",
    publishedTime: "2025-03-31T08:44:15+00:00",
    modifiedTime: "2026-09-29T12:45:51+00:00",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Neve Theme Customization Services | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  blocksyThemeCustomization: {
    path: "/blocksy-theme-customization/",
    title: "Blocksy Theme Customization Services | Dynamic Dreamz",
    description:
      "Get professional Blocksy Theme Customization Services. Expert WordPress developer with 18+ years of experience. Choose Dynamic Dreamz today!",
    keywords: [
      "Blocksy theme customization",
      "Blocksy WordPress theme",
      "Blocksy theme customization services",
      "WordPress Blocksy developers",
      "WordPress theme customization agency",
    ],
    openGraphType: "article",
    publishedTime: "2025-03-31T09:14:33+00:00",
    modifiedTime: "2026-09-29T12:45:51+00:00",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Blocksy Theme Customization Services | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  extendableThemeCustomization: {
    path: "/extendable-theme-customization/",
    title: "Extendable Theme Customization Service | Dynamic Dreamz",
    description:
      "Looking to customize your Extendable theme? Dynamic Dreamz offers expert Extendable theme customization services to build a fast, responsive WordPress website.",
    keywords: [
      "Extendable theme customization",
      "Extendable WordPress theme",
      "Extendable theme customization service",
      "WordPress Extendable developers",
      "WordPress theme customization agency",
    ],
    openGraphType: "article",
    publishedTime: "2025-05-05T09:39:17+00:00",
    modifiedTime: "2026-09-29T12:46:11+00:00",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Extendable Theme Customization Service | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  kubioThemeCustomization: {
    path: "/kubio-theme-customization/",
    title: "Kubio Theme Customization Service | Dynamic Dreamz",
    description:
      "Get professional Kubio Theme Customization Service. Expert WordPress developer with 18+ years of experience. Choose Dynamic Dreamz today!",
    keywords: [
      "Kubio theme customization",
      "Kubio WordPress theme",
      "Kubio theme customization service",
      "WordPress Kubio developers",
      "WordPress theme customization agency",
    ],
    openGraphType: "article",
    publishedTime: "2025-05-13T05:27:49+00:00",
    modifiedTime: "2026-09-29T11:53:18+00:00",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Kubio Theme Customization Service | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  impulseThemeCustomization: {
    path: "/impulse-theme-customization/",
    title: "Impulse Theme Customization Service | Dynamic Dreamz",
    description:
      "Looking for an Impulse Theme Customization service. Choose Dynamic Dreamz, they offer everything that you need. Get an Expert Team and Ongoing Support.",
    keywords: [
      "Impulse theme customization",
      "Impulse Shopify theme",
      "Impulse theme customization service",
      "Shopify Impulse developers",
      "Shopify theme customization agency",
    ],
    openGraphType: "website",
    publishedTime: "2024-12-05T06:43:52+00:00",
    modifiedTime: "2026-08-19T00:00:00+05:30",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Impulse Theme Customization Service | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  senseThemeCustomization: {
    path: "/sense-theme-customization/",
    title: "Sense Theme Customization Service | Dynamic Dreamz",
    description:
      "Looking for a Sense Theme Customization service. Choose Dynamic Dreamz, they offer everything that you need. Get an Expert Team and Ongoing Support.",
    keywords: [
      "Sense theme customization",
      "Sense Shopify theme",
      "Sense theme customization service",
      "Shopify Sense developers",
      "Shopify theme customization agency",
    ],
    openGraphType: "website",
    publishedTime: "2024-12-04T09:54:13+00:00",
    modifiedTime: "2026-08-19T00:00:00+05:30",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Sense Theme Customization Service | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  beYoursThemeCustomization: {
    path: "/be-yours-theme-customization/",
    title: "Be Yours Theme Customization Service | Dynamic Dreamz",
    description:
      "Choose Be Yours Theme Customization Service by Dynamic Dreamz to create an elegant, user friendly online store.",
    keywords: [
      "Be Yours theme customization",
      "Be Yours Shopify theme",
      "Be Yours theme customization service",
      "Shopify Be Yours developers",
      "Shopify theme customization agency",
    ],
    openGraphType: "website",
    publishedTime: "2024-12-05T09:28:54+00:00",
    modifiedTime: "2026-08-20T00:00:00+05:30",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Be Yours Theme Customization Service | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  fabricThemeCustomization: {
    path: "/fabric-theme-customization/",
    title: "Fabric Theme Customization Services | Dynamic Dreamz",
    description:
      "Get a Fabric Theme Customization Service for your Shopify store. Improve design, functionality, and conversions. Contact Dynamic Dreamz today!",
    keywords: [
      "Fabric theme customization",
      "Fabric Shopify theme",
      "Fabric theme customization services",
      "Shopify Fabric developers",
      "Shopify theme customization agency",
    ],
    openGraphType: "website",
    publishedTime: "2025-06-10T03:59:52+00:00",
    modifiedTime: "2026-08-20T00:00:00+05:30",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Fabric Theme Customization Services | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  savorThemeCustomization: {
    path: "/savor-theme-customization/",
    title: "Savor Theme Customization Service | Dynamic Dreamz",
    description:
      "Shopify Savor Theme Customization Service to create a responsive, user-friendly store. Hire Dynamic Dreamz with 18 years of experience. Contact Us Today!",
    keywords: [
      "Savor theme customization",
      "Savor Shopify theme",
      "Savor theme customization service",
      "Shopify Savor developers",
      "Shopify theme customization agency",
    ],
    openGraphType: "website",
    publishedTime: "2025-06-13T03:44:02+00:00",
    modifiedTime: "2026-09-10T09:30:10+00:00",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Savor Theme Customization Service | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  dawnThemeCustomization: {
    path: "/dawn-theme-customization/",
    title: "Dawn Theme Customization Service | Dynamic Dreamz",
    description:
      "Shopify Dawn theme customization services to create a responsive, user-friendly store. Hire Dynamic Dreamz with 18 years of experience. Contact Us Today!",
    keywords: [
      "Dawn theme customization",
      "Dawn Shopify theme",
      "Dawn theme customization service",
      "Shopify Dawn developers",
      "Shopify theme customization agency",
    ],
    openGraphType: "website",
    publishedTime: "2025-06-13T07:23:15+00:00",
    modifiedTime: "2026-08-20T00:00:00+05:30",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Dawn Theme Customization Service | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  studioThemeCustomization: {
    path: "/studio-theme-customization/",
    title: "Studio Theme Customization Service | Dynamic Dreamz",
    description:
      "Want Studio theme customization Service for your Shopify store? Hire Dynamic Dreamz with 18 years of experience to optimize your store.",
    keywords: [
      "Studio theme customization",
      "Studio Shopify theme",
      "Studio theme customization service",
      "Shopify Studio developers",
      "Shopify theme customization agency",
    ],
    openGraphType: "article",
    publishedTime: "2025-06-16T03:30:31+00:00",
    modifiedTime: "2026-09-10T09:34:10+00:00",
    image: {
      path: "/assets/studio-theme-customization/hero/studio-theme-customization-service-img.webp",
      width: 1224,
      height: 948,
      alt: "Studio Theme Customization Service | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  dwellThemeCustomization: {
    path: "/dwell-theme-customization/",
    title: "Dwell Theme Customization Service | Dynamic Dreamz",
    description:
      "Get the best Shopify Dwell theme customization service. Build a fast, responsive, and branded store that improves UX and increases sales with Dynamic Dreamz.",
    keywords: [
      "Dwell theme customization",
      "Dwell Shopify theme",
      "Dwell theme customization service",
      "Shopify Dwell developers",
      "Shopify theme customization agency",
    ],
    openGraphType: "article",
    publishedTime: "2025-06-18T05:07:49+00:00",
    modifiedTime: "2026-09-10T09:32:15+00:00",
    image: {
      path: "/assets/dwell-theme-customization/hero/dwell-theme-customization-service-img.webp",
      width: 1224,
      height: 948,
      alt: "Dwell Theme Customization Service | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  tinkerThemeCustomization: {
    path: "/tinker-theme-customization/",
    title: "Tinker Theme Customization Service | Dynamic Dreamz",
    description:
      "Tinker theme customization services to create fast, mobile-friendly stores with smooth UX, unique design, and higher conversions by Dynamic Dreamz experts.",
    keywords: [
      "Tinker theme customization",
      "Tinker Shopify theme",
      "Tinker theme customization service",
      "Shopify Tinker developers",
      "Shopify theme customization agency",
    ],
    openGraphType: "article",
    publishedTime: "2025-06-12T10:30:46+00:00",
    modifiedTime: "2026-09-10T09:32:19+00:00",
    image: {
      path: "/assets/tinker-theme-customization/hero/tinker-theme-customization-service-img.webp",
      width: 1224,
      height: 948,
      alt: "Tinker Theme Customization Service | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  pitchThemeCustomization: {
    path: "/pitch-theme-customization/",
    title: "Pitch Theme Customization Services | Dynamic Dreamz",
    description:
      "Pitch Theme Customization Service with responsive design, branding, app integration & fast support. Hire Dynamic Dreamz with 18 years of experience.",
    keywords: [
      "Pitch theme customization",
      "Pitch Shopify theme",
      "Pitch theme customization service",
      "Shopify Pitch developers",
      "Shopify theme customization agency",
    ],
    openGraphType: "article",
    publishedTime: "2025-06-20T03:26:07+00:00",
    modifiedTime: "2026-09-10T09:32:24+00:00",
    image: {
      path: "/assets/pitch-theme-customization/hero/pitch-theme-customization-services-img.webp",
      width: 1224,
      height: 948,
      alt: "Pitch Theme Customization Services | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  atelierThemeCustomization: {
    path: "/atelier-theme-customization/",
    title: "Atelier Theme Customization Service | Dynamic Dreamz",
    description:
      "Get an Atelier theme customization service for your Shopify store? Hire Dynamic Dreamz with 18 years of experience. Contact Us Today!",
    keywords: [
      "Atelier theme customization",
      "Atelier Shopify theme",
      "Atelier theme customization service",
      "Shopify Atelier developers",
      "Shopify theme customization agency",
    ],
    openGraphType: "article",
    publishedTime: "2025-06-23T03:23:47+00:00",
    modifiedTime: "2026-09-10T09:33:13+00:00",
    image: {
      path: "/assets/atelier-theme-customization/hero/atelier-theme-customization-service-img.webp",
      width: 1224,
      height: 948,
      alt: "Atelier Theme Customization Service | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  heritageThemeCustomization: {
    path: "/heritage-theme-customization/",
    title: "Heritage Theme Customization Services | Dynamic Dreamz",
    description:
      "Get a Heritage Theme Customization Service for your Shopify store? Hire Dynamic Dreamz with 18 years of experience. Contact Us Today!",
    keywords: [
      "Heritage theme customization",
      "Heritage Shopify theme",
      "Heritage theme customization service",
      "Shopify Heritage developers",
      "Shopify theme customization agency",
    ],
    openGraphType: "article",
    publishedTime: "2025-06-24T03:41:32+00:00",
    modifiedTime: "2026-09-10T09:33:13+00:00",
    image: {
      path: "/assets/heritage-theme-customization/hero/heritage-theme-customization-services-img.webp",
      width: 1224,
      height: 948,
      alt: "Heritage Theme Customization Services | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  ritualThemeCustomization: {
    path: "/ritual-theme-customization/",
    title: "Ritual Theme Customization Services | Dynamic Dreamz",
    description:
      "Get a Ritual Theme Customization Service for your Shopify store? Hire Dynamic Dreamz with 18 years of experience. Contact Us Today!",
    keywords: [
      "Ritual theme customization",
      "Ritual Shopify theme",
      "Ritual theme customization service",
      "Shopify Ritual developers",
      "Shopify theme customization agency",
    ],
    openGraphType: "article",
    publishedTime: "2025-06-26T04:01:31+00:00",
    modifiedTime: "2026-09-10T09:33:13+00:00",
    image: {
      path: "/assets/ritual-theme-customization/hero/ritual-theme-customization-services-img.webp",
      width: 1224,
      height: 948,
      alt: "Ritual Theme Customization Services | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  publisherThemeCustomization: {
    path: "/publisher-theme-customization/",
    title: "Publisher Theme Customization Services | Dynamic Dreamz",
    description:
      "Get a Publisher theme Customization service for your Shopify store. Improve design, functionality, and conversions. Contact Dynamic Dreamz today!",
    keywords: [
      "Publisher theme customization",
      "Publisher Shopify theme",
      "Publisher theme customization service",
      "Shopify Publisher developers",
      "Shopify theme customization agency",
    ],
    openGraphType: "article",
    publishedTime: "2025-06-05T12:25:58+00:00",
    modifiedTime: "2026-09-10T09:35:05+00:00",
    image: {
      path: "/assets/publisher-theme-customization/hero/publisher-theme-customization-service-img.webp",
      width: 1224,
      height: 948,
      alt: "Publisher Theme Customization Services | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  tradeThemeCustomization: {
    path: "/trade-theme-customization/",
    title: "Trade Theme Customization Service | Dynamic Dreamz",
    description:
      "Get a customized Trade theme for your Shopify store. Boost design, functionality, and conversions. Contact us to hire an expert for theme customization today!",
    keywords: [
      "Trade theme customization",
      "Trade Shopify theme",
      "Trade theme customization service",
      "Shopify Trade developers",
      "Shopify theme customization agency",
    ],
    openGraphType: "article",
    publishedTime: "2025-07-07T12:25:01+00:00",
    modifiedTime: "2026-09-10T09:35:13+00:00",
    image: {
      path: "/assets/trade-theme-customization/hero/trade-theme-customization-service-img.webp",
      width: 1224,
      height: 948,
      alt: "Trade Theme Customization Service | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  horizonThemeCustomization: {
    path: "/horizon-theme-customization/",
    title: "Shopify Horizon Theme Customization | Dynamic Dreamz",
    description:
      "Expert Shopify Horizon theme customization by Dynamic Dreamz. Optimize design, templates, blocks, speed, and conversions. Get a custom quote today!",
    keywords: [
      "Horizon theme customization",
      "Horizon Shopify theme",
      "Shopify Horizon theme customization",
      "Shopify Horizon developers",
      "Shopify theme customization agency",
    ],
    openGraphType: "website",
    publishedTime: "2026-09-09T12:49:44+00:00",
    modifiedTime: "2026-09-10T09:22:49+00:00",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Horizon Theme Customization Service | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  spotlightThemeCustomization: {
    path: "/spotlight-theme-customization/",
    title: "Spotlight Theme Customization Services | Dynamic Dreamz",
    description:
      "Spotlight Theme Customization Services to create a responsive, user-friendly store. Hire Dynamic Dreamz with 18 years of experience. Contact Us Today!",
    keywords: [
      "Spotlight theme customization",
      "Spotlight Shopify theme",
      "Spotlight theme customization service",
      "Shopify Spotlight developers",
      "Shopify theme customization agency",
    ],
    openGraphType: "article",
    publishedTime: "2025-07-07T12:29:27+00:00",
    modifiedTime: "2026-09-10T09:35:16+00:00",
    image: {
      path: "/assets/spotlight-theme-customization/hero/spotlight-theme-customization-services-img.webp",
      width: 1224,
      height: 948,
      alt: "Spotlight Theme Customization Services | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  refreshThemeCustomization: {
    path: "/refresh-theme-customization/",
    title: "Refresh Theme Customization Services | Dynamic Dreamz",
    description:
      "Get a Shopify Refresh Theme Customization Service for your Shopify store. Improve design, functionality, and conversions. Contact Dynamic Dreamz today!",
    keywords: [
      "Refresh theme customization",
      "Refresh Shopify theme",
      "Refresh theme customization service",
      "Shopify Refresh developers",
      "Shopify theme customization agency",
    ],
    openGraphType: "article",
    publishedTime: "2025-07-08T03:45:57+00:00",
    modifiedTime: "2026-09-10T09:38:56+00:00",
    image: {
      path: "/assets/refresh-theme-customization/hero/refresh-theme-customization-services-img.webp",
      width: 1224,
      height: 948,
      alt: "Refresh Theme Customization Services | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  woodstockThemeCustomization: {
    path: "/woodstock-theme-customization/",
    title: "Woodstock Theme Customization Service | Dynamic Dreamz",
    description:
      "Get Woodstock Theme Customization Service to customize the Woodstock Shopify theme in a high-converting store. Contact Dynamic Dreamz today!",
    keywords: [
      "Woodstock theme customization",
      "Woodstock Shopify theme",
      "Woodstock theme customization service",
      "Shopify Woodstock developers",
      "Shopify theme customization agency",
    ],
    openGraphType: "article",
    publishedTime: "2025-07-08T03:46:59+00:00",
    modifiedTime: "2026-09-10T09:39:04+00:00",
    image: {
      path: "/assets/woodstock-theme-customization/hero/woodstock-theme-customization-service-img.webp",
      width: 1224,
      height: 948,
      alt: "Woodstock Theme Customization Service | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  originThemeCustomization: {
    path: "/origin-theme-customization/",
    title: "Origin Theme Customization Service | Dynamic Dreamz",
    description:
      "Need Origin theme customization service? Boost your Shopify store's design, functionality, and conversions with custom solutions. Contact Dynamic Dreamz today!",
    keywords: [
      "Origin theme customization",
      "Origin Shopify theme",
      "Origin theme customization service",
      "Shopify Origin developers",
      "Shopify theme customization agency",
    ],
    openGraphType: "article",
    publishedTime: "2025-07-08T04:57:40+00:00",
    modifiedTime: "2026-09-10T09:34:18+00:00",
    image: {
      path: "/assets/origin-theme-customization/hero/origin-theme-customization-service-img.webp",
      width: 1224,
      height: 948,
      alt: "Origin Theme Customization Service | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  stilettoThemeCustomization: {
    path: "/stiletto-theme-customization/",
    title: "Stiletto Theme Customization Services | Dynamic Dreamz",
    description:
      "Get Stiletto Theme Customization Services to customize the Stiletto Shopify theme for an elegant, advanced Shopify store. Contact Dynamic Dreamz today!",
    keywords: [
      "Stiletto theme customization",
      "Stiletto Shopify theme",
      "Stiletto theme customization service",
      "Shopify Stiletto developers",
      "Shopify theme customization agency",
    ],
    openGraphType: "article",
    publishedTime: "2025-07-09T06:42:25+00:00",
    modifiedTime: "2026-09-10T09:38:47+00:00",
    image: {
      path: "/assets/stiletto-theme-customization/hero/stiletto-theme-customization-service-img.webp",
      width: 1224,
      height: 948,
      alt: "Stiletto Theme Customization Services | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  colorblockThemeCustomization: {
    path: "/colorblock-theme-customization/",
    title: "Colorblock Theme Customization Services | Dynamic Dreamz",
    description:
      "Get Colorblock Shopify theme Customization for a bold, high-converting store. Choose Dynamic Dreamz today!",
    keywords: [
      "Colorblock theme customization",
      "Colorblock Shopify theme",
      "Colorblock theme customization service",
      "Shopify Colorblock developers",
      "Shopify theme customization agency",
    ],
    openGraphType: "website",
    publishedTime: "2025-07-10T03:32:54+00:00",
    modifiedTime: "2026-09-10T09:42:42+00:00",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Colorblock Theme Customization Services | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  pipelineThemeCustomization: {
    path: "/pipeline-theme-customization/",
    title: "Pipeline Theme Customization Services | Dynamic Dreamz",
    description:
      "Get a Pipeline Theme Customization Service for your Shopify store. Improve design, functionality, and conversions. Contact Dynamic Dreamz today!",
    keywords: [
      "Pipeline theme customization",
      "Pipeline Shopify theme",
      "Pipeline theme customization service",
      "Shopify Pipeline developers",
      "Shopify theme customization agency",
    ],
    openGraphType: "article",
    publishedTime: "2025-07-11T04:21:16+00:00",
    modifiedTime: "2026-09-10T09:42:36+00:00",
    image: {
      path: "/assets/pipeline-theme-customization/hero/pipeline-theme-customization-service-img.webp",
      width: 1224,
      height: 948,
      alt: "Pipeline Theme Customization Services | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  visionThemeCustomization: {
    path: "/vision-theme-customization/",
    title: "Vision Theme Customization Services | Dynamic Dreamz",
    description:
      "Get a Vision Theme Customization Service for your Shopify store. Improve design, functionality, and conversions. Contact Dynamic Dreamz today!",
    keywords: [
      "Vision theme customization",
      "Vision Shopify theme",
      "Vision theme customization service",
      "Shopify Vision developers",
      "Shopify theme customization agency",
    ],
    openGraphType: "article",
    publishedTime: "2025-07-14T03:27:33+00:00",
    modifiedTime: "2026-09-10T09:42:33+00:00",
    image: {
      path: "/assets/vision-theme-customization/hero/vision-theme-customization-service-img.webp",
      width: 1224,
      height: 948,
      alt: "Vision Theme Customization Services | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  craftThemeCustomization: {
    path: "/craft-theme-customization/",
    title: "Craft Theme Customization Services | Dynamic Dreamz",
    description:
      "Want Craft Theme Customization Service for your Shopify store? Hire Dynamic Dreamz with 18 years of experience to optimize your store.",
    keywords: [
      "Craft theme customization",
      "Craft Shopify theme",
      "Craft theme customization service",
      "Shopify Craft developers",
      "Shopify theme customization agency",
    ],
    openGraphType: "article",
    publishedTime: "2025-07-15T03:30:09+00:00",
    modifiedTime: "2026-09-10T09:42:34+00:00",
    image: {
      path: "/assets/craft-theme-customization/hero/craft-theme-customization-service-img.webp",
      width: 1224,
      height: 948,
      alt: "Craft Theme Customization Services | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  broadcastThemeCustomization: {
    path: "/broadcast-theme-customization/",
    title: "Broadcast Theme Customization Services | Dynamic Dreamz",
    description:
      "Want Broadcast Theme Customization Service for your Shopify store? Hire Dynamic Dreamz with 18 years of experience to optimize your store.",
    keywords: [
      "Broadcast theme customization",
      "Broadcast Shopify theme",
      "Broadcast theme customization service",
      "Shopify Broadcast developers",
      "Shopify theme customization agency",
    ],
    openGraphType: "article",
    publishedTime: "2025-07-16T09:34:54+00:00",
    modifiedTime: "2026-09-10T09:42:29+00:00",
    image: {
      path: "/assets/broadcast-theme-customization/hero/broadcast-theme-customization-service-img.webp",
      width: 1224,
      height: 948,
      alt: "Broadcast Theme Customization Services | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  warehouseThemeCustomization: {
    path: "/warehouse-theme-customization/",
    title: "Warehouse Theme Customization Services | Dynamic Dreamz",
    description:
      "Get professional Warehouse theme customization service for your Shopify store. Hire Dynamic Dreamz with 18 years of experience to optimize your store.",
    keywords: [
      "Warehouse theme customization",
      "Warehouse Shopify theme",
      "Warehouse theme customization service",
      "Shopify Warehouse developers",
      "Shopify theme customization agency",
    ],
    openGraphType: "article",
    publishedTime: "2025-07-17T08:02:29+00:00",
    modifiedTime: "2026-09-10T09:42:28+00:00",
    image: {
      path: "/assets/warehouse-theme-customization/hero/warehouse-theme-customization-service-img.webp",
      width: 1224,
      height: 948,
      alt: "Warehouse Theme Customization Services | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  startupThemeCustomization: {
    path: "/startup-theme-customization/",
    title: "Startup Theme Customization Services | Dynamic Dreamz",
    description:
      "Get professional Startup Theme Customization Services for your Shopify store. Hire Dynamic Dreamz with 18 years of experience to optimize your store.",
    keywords: [
      "Startup theme customization",
      "Startup Shopify theme",
      "Startup theme customization service",
      "Shopify Startup developers",
      "Shopify theme customization agency",
    ],
    openGraphType: "article",
    publishedTime: "2025-07-18T03:25:16+00:00",
    modifiedTime: "2026-09-10T09:42:08+00:00",
    image: {
      path: "/assets/startup-theme-customization/hero/startup-theme-customization-service-img.webp",
      width: 1224,
      height: 948,
      alt: "Startup Theme Customization Services | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  impactThemeCustomization: {
    path: "/impact-theme-customization/",
    title: "Impact Theme Customization Services | Dynamic Dreamz",
    description:
      "Want Impact Theme Customization Service for your Shopify store? Hire Dynamic Dreamz with 18 years of experience to optimize your store.",
    keywords: [
      "Impact theme customization",
      "Impact Shopify theme",
      "Impact theme customization service",
      "Shopify Impact developers",
      "Shopify theme customization agency",
    ],
    openGraphType: "article",
    publishedTime: "2025-07-21T03:39:04+00:00",
    modifiedTime: "2026-09-10T09:41:55+00:00",
    image: {
      path: "/assets/impact-theme-customization/hero/impact-theme-customization-service-img.webp",
      width: 1224,
      height: 948,
      alt: "Impact Theme Customization Services | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  shopifyDevelopmentAgency: {
    path: "/shopify-development-agency/",
    title: "Shopify Development Agency & Services | Dynamic Dreamz",
    description:
      "Looking for a Shopify development agency? Work with a Shopify Platinum Partner for custom builds, migrations, integrations, CRO and ongoing support.",
    keywords: [
      "Shopify development agency",
      "Shopify development services",
      "Shopify development company",
      "custom Shopify store",
      "Shopify migration",
      "Shopify maintenance",
      "Figma to Shopify",
    ],
    openGraphType: "website",
    publishedTime: "2024-05-02T09:33:21+00:00",
    modifiedTime: "2026-08-31T13:14:09+00:00",
    image: {
      path: "/assets/og/shopify-development-agency.png",
      width: 1200,
      height: 630,
      alt: "Shopify Development Agency & Services | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.9,
    },
  },
  shopifyB2b: {
    path: "/shopify-b2b/",
    title: "Shopify B2B & Wholesale Development | Dynamic Dreamz",
    description:
      "Shopify B2B and wholesale development for company accounts, catalogs, pricing, payment terms, buyer portals, integrations, custom apps and Shopify Plus.",
    socialDescription:
      "Shopify B2B and wholesale development for company accounts, catalogs, pricing, payment terms, buyer portals, integrations, custom apps and Shopify Plus.",
    keywords: [
      "Shopify B2B",
      "Shopify wholesale development",
      "Shopify Plus B2B",
      "SmartB2B",
      "Shopify B2B integrations",
      "Shopify wholesale portal",
    ],
    openGraphType: "website",
    publishedTime: "2024-05-02T09:33:21+00:00",
    modifiedTime: "2026-10-25T07:16:48+00:00",
    image: {
      path: "/assets/og/dynamic-dreamz-company.png",
      width: 1200,
      height: 630,
      alt: "Shopify B2B & Wholesale Development | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.9,
    },
  },
  risksOfShopifyOutsourcing: {
    path: "/risks-of-shopify-outsourcing/",
    title: "Risks of Shopify Outsourcing: Expert Breakdown",
    description:
      "Learn the real Risks of Shopify Outsourcing and protect your store from security threats, hidden costs, and miscommunication challenges- Dynamic Dreamz",
    keywords: [
      "risks of Shopify outsourcing",
      "Shopify outsourcing risks",
      "Shopify development outsourcing",
      "Shopify outsourcing security",
      "Shopify outsourcing companies",
    ],
    openGraphType: "article",
    publishedTime: "2025-11-20T12:41:26+00:00",
    modifiedTime: "2026-08-05T13:38:53+00:00",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Risks of Shopify Outsourcing: Expert Breakdown",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.7,
    },
  },
  woocommerceDevelopment: {
    path: "/woocommerce-development/",
    title: "WooCommerce Development Company in India | Dynamic Dreamz",
    description:
      "WooCommerce development from a 150+ team in Surat and Ahmedabad. Custom stores, plugins, payment integrations and migrations from $20/hour. 4.9 on Clutch.",
    keywords: [
      "WooCommerce development company",
      "WooCommerce development services",
      "WooCommerce store design",
      "WooCommerce custom theme",
      "WooCommerce plugin development",
      "WooCommerce migration",
      "WooCommerce support",
    ],
    openGraphType: "website",
    publishedTime: "2024-05-02T09:33:00+00:00",
    modifiedTime: "2026-09-21T13:15:56+00:00",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "WooCommerce Development Company in India | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  magentoDevelopment: {
    path: "/magento-development/",
    title: "Magento Development & Shopify Migration | Dynamic Dreamz",
    socialTitle: "Magento Development Services & Adobe Commerce | Dynamic Dreamz",
    description:
      "Magento development services for Magento Open Source & Adobe Commerce (Magento Enterprise). Get help with Hyvä themes, Mage-OS migrations, modules and support.",
    keywords: [
      "Magento development services",
      "Magento development company",
      "Magento to Shopify migration",
      "Magento to Shopify Plus migration",
      "Adobe Commerce development",
      "Hyvä theme development",
      "Mage-OS migration",
      "custom Magento development",
      "Magento store development",
      "Magento migration",
      "Magento speed optimization",
      "Magento custom theme",
      "Magento module development",
    ],
    openGraphType: "website",
    publishedTime: "2024-05-02T09:33:00+00:00",
    modifiedTime: "2026-12-10T05:32:49+00:00",
    image: {
      path: "/assets/og/magento-development.png",
      width: 1200,
      height: 630,
      alt: "Magento Development Services & Adobe Commerce | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  wordPressThemeCustomization: {
    path: "/wordpress-theme-customization-services/",
    title: "WordPress Theme Customization Services | Dynamic Dreamz",
    description:
      "Choose WordPress Theme Customization Services . Expert WordPress Developers with 18+ Years of Experience. Hire Dynamic Dreamz today!",
    socialDescription:
      "Get custom WordPress theme customization services from Dynamic Dreamz. 18+ years experience customizing Elementor, Astra, Divi, Kadence and WooCommerce themes.",
    keywords: [
      "WordPress theme customization services",
      "custom WordPress themes",
      "WordPress theme developers",
      "Astra theme customization",
      "Elementor customization",
      "WooCommerce theme customization",
      "WordPress customization agency",
    ],
    openGraphType: "website",
    publishedTime: "2025-03-10T07:37:33+00:00",
    modifiedTime: "2026-09-29T11:36:25+00:00",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "WordPress Theme Customization Services | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  bigCommerceDevelopment: {
    path: "/bigcommerce-development/",
    title: "BigCommerce Development Company India | Dynamic Dreamz",
    description:
      "Hire BigCommerce Developer for top notch eCommerce solutions. Get customisations, integrations, and support for your business. Call Now!",
    keywords: [
      "BigCommerce development company",
      "BigCommerce development company India",
      "hire BigCommerce developer",
      "BigCommerce theme customization",
      "BigCommerce store development",
      "BigCommerce app integration",
      "BigCommerce maintenance",
    ],
    openGraphType: "website",
    publishedTime: "2024-05-02T09:33:14+00:00",
    modifiedTime: "2026-09-18T12:51:33+00:00",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "BigCommerce Development Company India | Dynamic Dreamz",
    },
    sitemap: { changeFrequency: "weekly", priority: 0.8 },
  },
  siteMap: {
    path: "/site-map/",
    title: "Site Map | Dynamic Dreamz Ecommerce Agency",
    description:
      "HTML site map for Dynamic Dreamz. Explore all pages for Shopify, Shopify Plus, WordPress, WooCommerce, and ecommerce development services.",
    keywords: [
      "Dynamic Dreamz site map",
      "sitemap",
      "Shopify Plus agency pages",
      "WordPress development services",
      "ecommerce web design sitemap",
    ],
    openGraphType: "website",
    publishedTime: "2023-01-01T00:00:00+00:00",
    modifiedTime: "2026-08-19T00:00:00+05:30",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Dynamic Dreamz Site Map",
    },
    sitemap: { changeFrequency: "monthly", priority: 0.5 },
  },
  mobileApplicationDevelopment: {
    path: "/mobile-application-development/",
    title: "Mobile App Development Company | Dynamic Dreamz",
    description:
      "Custom mobile app development for iOS, Android and cross-platform apps, including utility apps, business apps, ecommerce, APIs and ongoing support.",
    keywords: [
      "mobile application development",
      "mobile application development services",
      "custom mobile application development",
      "Shopify mobile application",
      "Shopify add-on application",
      "Dynamic Dreamz",
    ],
    openGraphType: "article",
    publishedTime: "2025-12-30T10:21:41+00:00",
    modifiedTime: "2026-09-29T00:00:00+05:30",
    image: {
      path: "/assets/og/mobile-application-development.png",
      width: 1200,
      height: 630,
      alt: "Mobile App Development Company | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  androidAppDevelopment: {
    path: "/android-app-development/",
    title: "Android App Development Company | Dynamic Dreamz",
    description:
      "Custom Android app development with Kotlin and Jetpack Compose for utility, business, consumer and ecommerce apps, APIs, Google Play launch and support.",
    keywords: [
      "Android app development",
      "Android app development company",
      "Android app development services",
      "custom Android app development",
      "Android app developers",
      "native Android app development",
      "Kotlin Android development",
      "Jetpack Compose development",
      "Dynamic Dreamz",
    ],
    openGraphType: "article",
    publishedTime: "2024-07-01T00:00:00+00:00",
    modifiedTime: "2026-09-30T00:00:00+05:30",
    image: {
      path: "/assets/og/android-app-development.png",
      width: 1200,
      height: 630,
      alt: "Android App Development Company | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  iosAppDevelopment: {
    path: "/ios-app-development/",
    title: "iOS App Development Company | Dynamic Dreamz",
    description:
      "Custom iOS app development with Swift and SwiftUI for utility, business, consumer and ecommerce apps, including APIs, QA, App Store launch and support.",
    keywords: [
      "iOS app development",
      "iOS app development company",
      "iOS app development services",
      "custom iOS app development",
      "iOS app developers",
      "native iOS app development",
      "Swift iOS development",
      "SwiftUI app development",
      "Dynamic Dreamz",
    ],
    openGraphType: "website",
    publishedTime: "2024-05-02T09:33:59+00:00",
    modifiedTime: "2026-09-21T13:48:12+00:00",
    image: {
      path: "/assets/og/ios-app-development.png",
      width: 1731,
      height: 909,
      alt: "iOS App Development Company | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  crossPlatformAppDevelopment: {
    path: "/cross-platform-app-development/",
    title: "Cross-Platform App Development Company | Dynamic Dreamz",
    description:
      "Cross-platform app development with React Native and Flutter for custom business, utility, consumer and ecommerce apps across iOS and Android.",
    keywords: [
      "cross platform app development",
      "cross platform app development services",
      "cross platform app development company",
      "React Native app development",
      "Flutter app development",
      "Dynamic Dreamz",
    ],
    openGraphType: "article",
    publishedTime: "2024-05-02T09:34:05+00:00",
    modifiedTime: "2026-09-29T00:00:00+05:30",
    image: {
      path: "/assets/og/cross-platform-app-development.png",
      width: 1200,
      height: 630,
      alt: "Cross-Platform App Development Company | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  shopifyMobileAppDevelopment: {
    path: "/shopify-mobile-app-development/",
    title: "Shopify Mobile App Development Company | Dynamic Dreamz",
    description:
      "Dynamic Dreamz builds custom Shopify mobile apps for iOS and Android with custom UX, Shopify integrations, third-party APIs and ongoing development.",
    keywords: [
      "Shopify mobile app development",
      "Shopify mobile app development company",
      "custom Shopify mobile app",
      "iOS and Android Shopify apps",
      "Shopify app development",
      "Dynamic Dreamz",
    ],
    openGraphType: "article",
    publishedTime: "2024-05-02T09:34:22+00:00",
    modifiedTime: "2026-09-04T07:26:42+00:00",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Shopify Mobile App Development Company | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  appmakerShopifyMobileAppDevelopment: {
    path: "/appmaker-shopify-mobile-app-development/",
    title: "Appmaker Shopify Mobile App Development | Dynamic Dreamz",
    description:
      "Launch a branded iOS and Android app for your Shopify store with Appmaker and Dynamic Dreamz, with customization, integrations and app launch support.",
    keywords: [
      "Appmaker Shopify mobile app development",
      "Shopify Appmaker partner",
      "Shopify mobile app builder",
      "iOS and Android Shopify apps",
      "Dynamic Dreamz mobile development",
    ],
    openGraphType: "article",
    publishedTime: "2026-09-03T13:12:29+00:00",
    modifiedTime: "2026-09-03T13:33:55+00:00",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Appmaker Shopify Mobile App Development | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  thankYouForApplying: {
    path: "/thank-you-for-applying/",
    title: "Thank You For Applying | Dynamic Dreamz",
    description:
      "Thank you for applying to Dynamic Dreamz. We have received your application and will get back to you as soon as possible.",
    keywords: [
      "Dynamic Dreamz job application",
      "thank you for applying",
      "careers Dynamic Dreamz",
    ],
    openGraphType: "website",
    publishedTime: "2024-05-29T11:49:33+00:00",
    modifiedTime: "2026-08-07T09:18:38+00:00",
    image: {
      path: "/assets/og/dynamic-dreamz-company.png",
      width: 1200,
      height: 630,
      alt: "Thank You For Applying — Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.3,
    },
    robots: {
      index: false,
      follow: false,
    },
  },
  thankYouForEnquiry: {
    path: "/thank-you-for-enquiry/",
    title: "Thank You For Enquiry | Dynamic Dreamz",
    description:
      "Thank you for your enquiry. We appreciate your interest and our team will get back to you shortly.",
    keywords: [
      "Dynamic Dreamz enquiry",
      "thank you for enquiry",
      "Shopify agency contact",
    ],
    openGraphType: "website",
    publishedTime: "2024-05-29T10:56:05+00:00",
    modifiedTime: "2026-08-07T09:16:24+00:00",
    image: {
      path: "/assets/og/dynamic-dreamz-company.png",
      width: 1200,
      height: 630,
      alt: "Thank You For Enquiry — Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.3,
    },
    robots: {
      index: false,
      follow: false,
    },
  },
  thankYouForShopifyPlusEnquiry: {
    path: "/thank-you-for-shopify-plus-enquiry/",
    title: "Thank You For Enquiry | Dynamic Dreamz",
    description:
      "Thank you for your enquiry. We appreciate your interest and our team will get back to you shortly.",
    keywords: [
      "Dynamic Dreamz enquiry",
      "thank you for enquiry",
      "Shopify agency contact",
    ],
    openGraphType: "website",
    publishedTime: "2024-05-29T10:56:05+00:00",
    modifiedTime: "2026-08-07T09:16:24+00:00",
    image: {
      path: "/assets/og/dynamic-dreamz-company.png",
      width: 1200,
      height: 630,
      alt: "Thank You For Enquiry — Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.3,
    },
    robots: {
      index: false,
      follow: false,
    },
  },
  webDesign: {
    path: "/web-design/",
    title: "UI/UX & Web Design Services | Dynamic Dreamz",
    description:
      "UI/UX and web design services for websites, ecommerce and mobile apps, including wireframes, prototypes, interface design, UX strategy and design handoff.",
    keywords: [
      "UI/UX design services",
      "web design services",
      "website design",
      "mobile app design",
      "wireframing",
      "prototyping",
      "interface design",
      "UI UX strategy",
      "Dynamic Dreamz",
    ],
    openGraphType: "article",
    publishedTime: "2024-08-01T04:51:58+00:00",
    modifiedTime: "2026-09-21T10:20:11+00:00",
    image: {
      path: "/assets/og/web-design-services.webp",
      width: 1730,
      height: 909,
      alt: "UI/UX & Web Design Services | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  webflowDevelopment: {
    path: "/webflow-development/",
    title: "Webflow Development Company | Dynamic Dreamz",
    description:
      "Webflow development company for custom websites, Figma to Webflow, CMS, migrations, integrations and ongoing support. Build a fast, scalable Webflow site.",
    keywords: [
      "Webflow development company",
      "Webflow development services",
      "custom Webflow website development",
      "Figma to Webflow development",
      "Webflow developers",
      "Webflow CMS development",
      "Webflow migration services",
    ],
    openGraphType: "article",
    publishedTime: "2026-01-28T07:12:21+00:00",
    modifiedTime: "2026-09-17T07:23:53+00:00",
    image: {
      path: "/assets/og/webflow-development.png",
      width: 1200,
      height: 630,
      alt: "Webflow Development Company | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  termsOfService: {
    path: "/terms-of-service/",
    title: "Terms of Service | Dynamic Dreamz",
    description:
      "Read the Dynamic Dreamz terms of service outlining user rights, responsibilities, and website usage policies for all visitors and customers.",
    keywords: [
      "terms of service",
      "terms and conditions",
      "Dynamic Dreamz terms",
      "website usage policy",
      "client agreement",
    ],
    openGraphType: "article",
    publishedTime: "2025-11-18T07:01:16+00:00",
    modifiedTime: "2026-02-20T12:31:37+00:00",
    image: {
      path: "/assets/og/dynamic-dreamz-company.png",
      width: 1200,
      height: 630,
      alt: "Terms of Service | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "yearly",
      priority: 0.5,
    },
  },
  shopifyDevelopmentBarcelona: {
    path: "/shopify-development-in-barcelona-spain/",
    title: "Shopify Development Company in Barcelona | Platinum Partner",
    description:
      "Shopify and Shopify Plus development for Barcelona brands. Shopify Platinum Partner, 150+ experts, 4.9 on Clutch. Project managers overlap your business hours.",
    socialDescription:
      "Shopify and Shopify Plus development for Barcelona brands. Shopify Platinum Partner, 150+ experts, 4.9 on Clutch. Project managers overlap your business hours.",
    keywords: [
      "Shopify development Barcelona",
      "Shopify agency Spain",
      "Shopify development company in Barcelona Spain",
      "Shopify developer Barcelona",
      "Shopify Plus Barcelona",
      "ecommerce development Barcelona",
      "Dynamic Dreamz Barcelona",
    ],
    openGraphType: "website",
    publishedTime: "2024-07-01T00:00:00+00:00",
    modifiedTime: "2026-09-23T00:00:00+05:30",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Shopify Development Company in Barcelona | Platinum Partner",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  shopifyDevelopmentCompanyInChennai: {
    path: "/shopify-development-company-in-chennai/",
    title: "Shopify Development Company in Chennai | Platinum Partner",
    description:
      "Shopify and Shopify Plus development for Chennai brands from a Shopify Platinum Partner. 150+ experts, 4.9 on Clutch. Offices in Surat and Ahmedabad.",
    socialDescription:
      "Shopify and Shopify Plus development for Chennai brands from a Shopify Platinum Partner. 150+ experts, 4.9 on Clutch. Offices in Surat and Ahmedabad.",
    keywords: [
      "Shopify development company in Chennai",
      "Shopify developers Chennai",
      "Shopify development agency Chennai",
      "Shopify store design Chennai",
      "Shopify migration Chennai",
      "Shopify maintenance Chennai",
    ],
    openGraphType: "website",
    publishedTime: "2024-10-08T13:24:33+00:00",
    modifiedTime: "2026-09-22T00:00:00+05:30",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Shopify Development Company in Chennai | Platinum Partner",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  shopifyMaintenanceServices: {
    path: "/shopify-maintenance-services/",
    title: "Shopify Maintenance Services & Support | Dynamic Dreamz",
    description:
      "Shopify maintenance services for bug fixes, theme and app updates, performance, custom development and technical support. Flexible support for growing stores.",
    socialDescription:
      "Shopify maintenance services for bug fixes, theme and app updates, performance, custom development and technical support. Flexible support for growing stores.",
    keywords: [
      "Shopify maintenance services",
      "Shopify store maintenance",
      "Shopify support agency",
      "Shopify bug fixes",
      "Shopify speed optimization",
      "Shopify maintenance plans",
    ],
    openGraphType: "website",
    publishedTime: "2024-12-05T10:53:00+00:00",
    modifiedTime: "2026-10-02T00:00:00+05:30",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Shopify Maintenance Services & Support | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  dentalClinicWebsiteDevelopmentCompany: {
    path: "/dental-clinic-website-development-company/",
    title: "Dental Clinic Website Development Company | Dynamic Dreamz",
    description:
      "Build your brand with a top Dental Clinic Website Development Company. We offer custom website development, design, optimization, and ongoing maintenance.",
    socialDescription:
      "Expert dental clinic website development company: custom WordPress design, online booking integrations, WooCommerce stores, speed optimization and maintenance.",
    keywords: [
      "Dental Clinic Website Development Company",
      "dental website development",
      "dentist website design",
      "dental clinic WordPress",
      "dental practice web development",
    ],
    openGraphType: "website",
    publishedTime: "2025-07-23T11:19:06+00:00",
    modifiedTime: "2026-08-21T00:00:00+05:30",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Dental Clinic Website Development Company | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  shopifyDevelopmentInDelhi: {
    path: "/shopify-development-in-delhi/",
    title: "Shopify Development Company in Delhi | Platinum Partner",
    description:
      "Shopify and Shopify Plus development for Delhi brands from a Shopify Platinum Partner. 150+ experts, 4.9 on Clutch. Offices in Surat and Ahmedabad.",
    socialDescription:
      "Shopify and Shopify Plus development for Delhi brands from a Shopify Platinum Partner. 150+ experts, 4.9 on Clutch. Offices in Surat and Ahmedabad.",
    keywords: [
      "Shopify development in Delhi",
      "Shopify development company in Delhi",
      "Shopify agency Delhi",
      "hire Shopify developers in Delhi",
      "Shopify experts Delhi",
    ],
    openGraphType: "website",
    publishedTime: "2025-02-07T06:57:43+00:00",
    modifiedTime: "2026-08-21T00:00:00+05:30",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Shopify Development Company in Delhi | Platinum Partner",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  shopifyDevelopmentInHyderabad: {
    path: "/shopify-development-in-hyderabad/",
    title: "Shopify Development Company in Hyderabad | Platinum Partner",
    description:
      "Shopify and Shopify Plus development for Hyderabad brands from a Shopify Platinum Partner. 150+ experts, 4.9 on Clutch. Offices in Surat and Ahmedabad.",
    socialDescription:
      "Shopify and Shopify Plus development for Hyderabad brands from a Shopify Platinum Partner. 150+ experts, 4.9 on Clutch. Offices in Surat and Ahmedabad.",
    keywords: [
      "Shopify development in Hyderabad",
      "Shopify development company in Hyderabad",
      "Shopify agency Hyderabad",
      "hire Shopify developers in Hyderabad",
      "Shopify experts Hyderabad",
    ],
    openGraphType: "website",
    publishedTime: "2025-02-07T06:57:43+00:00",
    modifiedTime: "2026-09-01T00:00:00+05:30",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Shopify Development Company in Hyderabad | Platinum Partner",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  wordpressDevelopmentInDelhi: {
    path: "/wordpress-development-in-delhi/",
    title: "WordPress Development Company in Delhi | Dynamic Dreamz",
    description:
      "WordPress and WooCommerce development for Delhi businesses. 150+ experts, delivering since 2006. Offices in Surat and Ahmedabad. 4.9 on Clutch.",
    socialDescription:
      "WordPress and WooCommerce development for Delhi businesses. 150+ experts, delivering since 2006. Offices in Surat and Ahmedabad. 4.9 on Clutch.",
    keywords: [
      "WordPress development in Delhi",
      "WordPress development company in Delhi",
      "WordPress agency Delhi",
      "hire WordPress developers in Delhi",
      "custom WordPress development Delhi",
    ],
    openGraphType: "website",
    publishedTime: "2025-02-07T06:34:17+00:00",
    modifiedTime: "2026-09-04T07:52:15+00:00",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "WordPress Development Company in Delhi | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  wordpressDevelopmentInNoida: {
    path: "/wordpress-development-in-noida/",
    title: "WordPress Development Company in Noida | Dynamic Dreamz",
    description:
      "WordPress and WooCommerce development for Noida businesses. 150+ experts, delivering since 2006. Offices in Surat and Ahmedabad. 4.9 on Clutch.",
    socialDescription:
      "WordPress and WooCommerce development for Noida businesses. 150+ experts, delivering since 2006. Offices in Surat and Ahmedabad. 4.9 on Clutch.",
    keywords: [
      "WordPress development in Noida",
      "WordPress development company in Noida",
      "WordPress agency Noida",
      "hire WordPress developers in Noida",
      "custom WordPress development Noida",
    ],
    openGraphType: "website",
    publishedTime: "2025-02-07T06:31:33+00:00",
    modifiedTime: "2026-09-04T07:52:27+00:00",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "WordPress Development Company in Noida | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  wordpressDevelopmentInPune: {
    path: "/wordpress-development-in-pune/",
    title: "WordPress Development Company in Pune | Dynamic Dreamz",
    description:
      "WordPress and WooCommerce development for Pune businesses. 150+ experts, delivering since 2006. Offices in Surat and Ahmedabad. 4.9 on Clutch.",
    socialDescription:
      "WordPress and WooCommerce development for Pune businesses. 150+ experts, delivering since 2006. Offices in Surat and Ahmedabad. 4.9 on Clutch.",
    keywords: [
      "WordPress development in Pune",
      "WordPress development company in Pune",
      "WordPress agency Pune",
      "hire WordPress developers in Pune",
      "custom WordPress development Pune",
    ],
    openGraphType: "website",
    publishedTime: "2025-02-07T06:45:18+00:00",
    modifiedTime: "2026-09-04T07:52:32+00:00",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "WordPress Development Company in Pune | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  wordpressDevelopmentInAhmedabad: {
    path: "/wordpress-development-in-ahmedabad/",
    title: "WordPress Development Company in Ahmedabad | Dynamic Dreamz",
    description:
      "WordPress and WooCommerce development for Ahmedabad businesses. 150+ experts, delivering since 2006. Offices in Surat and Ahmedabad. 4.9 on Clutch.",
    socialDescription:
      "WordPress and WooCommerce development for Ahmedabad businesses. 150+ experts, delivering since 2006. Offices in Surat and Ahmedabad. 4.9 on Clutch.",
    keywords: [
      "WordPress development in Ahmedabad",
      "WordPress development company in Ahmedabad",
      "WordPress agency Ahmedabad",
      "hire WordPress developers in Ahmedabad",
      "custom WordPress development Ahmedabad",
    ],
    openGraphType: "website",
    publishedTime: "2025-02-07T06:57:43+00:00",
    modifiedTime: "2026-09-01T00:00:00+05:30",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "WordPress Development Company in Ahmedabad | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  wordpressDevelopmentInBangalore: {
    path: "/wordpress-development-in-bangalore/",
    title: "WordPress Development Company in Bangalore | Dynamic Dreamz",
    description:
      "WordPress and WooCommerce development for Bangalore businesses. 150+ experts, delivering since 2006. Offices in Surat and Ahmedabad. 4.9 on Clutch.",
    socialDescription:
      "WordPress and WooCommerce development for Bangalore businesses. 150+ experts, delivering since 2006. Offices in Surat and Ahmedabad. 4.9 on Clutch.",
    keywords: [
      "WordPress development in Bangalore",
      "WordPress development company in Bangalore",
      "WordPress agency Bangalore",
      "hire WordPress developers in Bangalore",
      "custom WordPress development Bangalore",
      "WordPress development company in Bengaluru",
    ],
    openGraphType: "website",
    publishedTime: "2025-02-04T12:20:55+00:00",
    modifiedTime: "2026-09-04T10:15:56+00:00",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "WordPress Development Company in Bangalore | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  wordpressDevelopmentInMumbai: {
    path: "/wordpress-development-in-mumbai/",
    title: "WordPress Development Company in Mumbai | Dynamic Dreamz",
    description:
      "WordPress and WooCommerce development for Mumbai businesses. 150+ experts, delivering since 2006. Offices in Surat and Ahmedabad. 4.9 on Clutch.",
    socialDescription:
      "WordPress and WooCommerce development for Mumbai businesses. 150+ experts, delivering since 2006. Offices in Surat and Ahmedabad. 4.9 on Clutch.",
    keywords: [
      "WordPress development in Mumbai",
      "WordPress development company in Mumbai",
      "WordPress agency Mumbai",
      "hire WordPress developers in Mumbai",
      "custom WordPress development Mumbai",
    ],
    openGraphType: "website",
    publishedTime: "2026-03-27T11:13:03+00:00",
    modifiedTime: "2026-09-04T07:52:28+00:00",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "WordPress Development Company in Mumbai | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  shopifyDevelopmentInPune: {
    path: "/shopify-development-in-pune/",
    title: "Shopify Development Company in Pune | Platinum Partner",
    description:
      "Shopify and Shopify Plus development for Pune brands from a Shopify Platinum Partner. 150+ experts, 4.9 on Clutch. Offices in Surat and Ahmedabad.",
    socialDescription:
      "Shopify and Shopify Plus development for Pune brands from a Shopify Platinum Partner. 150+ experts, 4.9 on Clutch. Offices in Surat and Ahmedabad.",
    keywords: [
      "Shopify development in Pune",
      "Shopify development company in Pune",
      "Shopify agency Pune",
      "hire Shopify developers in Pune",
      "Shopify Plus Pune",
    ],
    openGraphType: "website",
    publishedTime: "2024-11-20T00:00:00+00:00",
    modifiedTime: "2026-09-02T00:00:00+05:30",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Shopify Development Company in Pune | Platinum Partner",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  shopifyDevelopmentInBangalore: {
    path: "/shopify-development-in-bangalore/",
    title: "Shopify Development Company in Bangalore | Platinum Partner",
    description:
      "Shopify and Shopify Plus development for Bangalore brands from a Shopify Platinum Partner. 150+ experts, 4.9 on Clutch. Offices in Surat and Ahmedabad.",
    socialDescription:
      "Shopify and Shopify Plus development for Bangalore brands from a Shopify Platinum Partner. 150+ experts, 4.9 on Clutch. Offices in Surat and Ahmedabad.",
    keywords: [
      "Shopify development in Bangalore",
      "Shopify development company in Bangalore",
      "Shopify agency Bangalore",
      "Shopify Development Company in Bengaluru",
      "hire Shopify developers Bangalore",
    ],
    openGraphType: "website",
    publishedTime: "2024-11-20T00:00:00+00:00",
    modifiedTime: "2026-09-02T00:00:00+05:30",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Shopify Development Company in Bangalore | Platinum Partner",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  shopifyDevelopmentInMelbourne: {
    path: "/shopify-development-in-melbourne/",
    title: "Shopify Development Company in Melbourne | Platinum Partner",
    description:
      "Shopify and Shopify Plus development for Melbourne brands. Shopify Platinum Partner, 150+ experts, 4.9 on Clutch. Project managers overlap your business hours.",
    socialDescription:
      "Shopify and Shopify Plus development for Melbourne brands. Shopify Platinum Partner, 150+ experts, 4.9 on Clutch. Project managers overlap your business hours.",
    keywords: [
      "Shopify development in Melbourne",
      "Shopify development company Melbourne",
      "Shopify agency Melbourne",
      "hire Shopify developers Melbourne",
    ],
    openGraphType: "website",
    publishedTime: "2024-11-20T00:00:00+00:00",
    modifiedTime: "2026-09-02T00:00:00+05:30",
    image: {
      path: "/assets/og/shopify-development-in-melbourne.webp",
      width: 1200,
      height: 630,
      alt: "Shopify Development Company in Melbourne | Platinum Partner",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  shopifyDevelopmentInBrisbane: {
    path: "/shopify-development-in-brisbane/",
    title: "Shopify Development Company in Brisbane | Platinum Partner",
    description:
      "Shopify and Shopify Plus development for Brisbane brands. Shopify Platinum Partner, 150+ experts, 4.9 on Clutch. Project managers overlap your business hours.",
    socialDescription:
      "Shopify and Shopify Plus development for Brisbane brands. Shopify Platinum Partner, 150+ experts, 4.9 on Clutch. Project managers overlap your business hours.",
    keywords: [
      "Shopify development in Brisbane",
      "Shopify development company Brisbane",
      "Shopify agency Brisbane",
      "hire Shopify developers Brisbane",
    ],
    openGraphType: "website",
    publishedTime: "2024-11-20T00:00:00+00:00",
    modifiedTime: "2026-09-02T00:00:00+05:30",
    image: {
      path: "/assets/og/shopify-development-in-brisbane.webp",
      width: 1200,
      height: 630,
      alt: "Shopify Development Company in Brisbane | Platinum Partner",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  shopifyDevelopmentInLondon: {
    path: "/shopify-development-in-london/",
    title: "Shopify Development Company in London | Platinum Partner",
    description:
      "Shopify and Shopify Plus development for London brands. Shopify Platinum Partner, 150+ experts, 4.9 on Clutch. Project managers overlap your business hours.",
    socialDescription:
      "Shopify and Shopify Plus development for London brands. Shopify Platinum Partner, 150+ experts, 4.9 on Clutch. Project managers overlap your business hours.",
    keywords: [
      "Shopify development in London",
      "Shopify development company London",
      "Shopify agency London",
      "hire Shopify developers London",
    ],
    openGraphType: "website",
    publishedTime: "2024-11-20T00:00:00+00:00",
    modifiedTime: "2026-09-02T00:00:00+05:30",
    image: {
      path: "/assets/og/shopify-development-in-london.webp",
      width: 1200,
      height: 630,
      alt: "Shopify Development Company in London | Platinum Partner",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  shopifyDevelopmentInPerth: {
    path: "/shopify-development-in-perth/",
    title: "Shopify Development Company in Perth | Platinum Partner",
    description:
      "Shopify and Shopify Plus development for Perth brands. Shopify Platinum Partner, 150+ experts, 4.9 on Clutch. Project managers overlap your business hours.",
    socialDescription:
      "Shopify and Shopify Plus development for Perth brands. Shopify Platinum Partner, 150+ experts, 4.9 on Clutch. Project managers overlap your business hours.",
    keywords: [
      "Shopify development in Perth",
      "Shopify development company Perth",
      "Shopify agency Perth",
      "hire Shopify developers Perth",
    ],
    openGraphType: "website",
    publishedTime: "2024-11-20T00:00:00+00:00",
    modifiedTime: "2026-09-02T00:00:00+05:30",
    image: {
      path: "/assets/og/shopify-development-in-perth.webp",
      width: 1200,
      height: 630,
      alt: "Shopify Development Company in Perth | Platinum Partner",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  shopifyDevelopmentInSydney: {
    path: "/shopify-development-in-sydney/",
    title: "Shopify Development Company in Sydney | Platinum Partner",
    description:
      "Shopify and Shopify Plus development for Sydney brands. Shopify Platinum Partner, 150+ experts, 4.9 on Clutch. Project managers overlap your business hours.",
    socialDescription:
      "Shopify and Shopify Plus development for Sydney brands. Shopify Platinum Partner, 150+ experts, 4.9 on Clutch. Project managers overlap your business hours.",
    keywords: [
      "Shopify development in Sydney",
      "Shopify development company Sydney",
      "Shopify agency Sydney",
      "hire Shopify developers Sydney",
    ],
    openGraphType: "website",
    publishedTime: "2024-11-20T00:00:00+00:00",
    modifiedTime: "2026-09-02T00:00:00+05:30",
    image: {
      path: "/assets/og/shopify-development-in-sydney.webp",
      width: 1200,
      height: 630,
      alt: "Shopify Development Company in Sydney | Platinum Partner",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  shopifyDevelopmentInAhmedabad: {
    path: "/shopify-development-in-ahmedabad/",
    title: "Shopify Development Company in Ahmedabad | Platinum Partner",
    description:
      "Shopify and Shopify Plus development for Ahmedabad brands from a Shopify Platinum Partner. 150+ experts, 4.9 on Clutch. Offices in Surat and Ahmedabad.",
    socialDescription:
      "Shopify and Shopify Plus development for Ahmedabad brands from a Shopify Platinum Partner. 150+ experts, 4.9 on Clutch. Offices in Surat and Ahmedabad.",
    keywords: [
      "Shopify development in Ahmedabad",
      "Shopify development company in Ahmedabad",
      "Shopify agency Ahmedabad",
      "Shopify developers Ahmedabad",
      "Shopify Plus Ahmedabad",
    ],
    openGraphType: "website",
    publishedTime: "2024-11-20T00:00:00+00:00",
    modifiedTime: "2026-09-02T00:00:00+05:30",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Shopify Development Company in Ahmedabad | Platinum Partner",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  shopifyDevelopmentInSurat: {
    path: "/shopify-development-in-surat/",
    title: "Ecommerce Web Development Company in Surat | Dynamic Dreamz",
    description:
      "Ecommerce and web development from our Surat head office since 2006. Shopify, WooCommerce, WordPress and mobile apps. 150+ experts, 4.9 on Clutch.",
    socialDescription:
      "Ecommerce and web development from our Surat head office since 2006. Shopify, WooCommerce, WordPress and mobile apps. 150+ experts, 4.9 on Clutch.",
    keywords: [
      "Shopify development in Surat",
      "Shopify development company in Surat",
      "Shopify agency Surat",
      "Shopify developers Surat",
      "Shopify Plus Surat",
    ],
    openGraphType: "website",
    publishedTime: "2024-11-20T00:00:00+00:00",
    modifiedTime: "2026-09-02T00:00:00+05:30",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Ecommerce Web Development Company in Surat | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  shopifyDevelopmentInTexas: {
    path: "/shopify-development-in-texas/",
    title: "Shopify Development Company in Texas | Platinum Partner",
    description:
      "Shopify and Shopify Plus development for Texas brands. Shopify Platinum Partner, 150+ experts, 4.9 on Clutch. Project managers overlap your business hours.",
    socialDescription:
      "Shopify and Shopify Plus development for Texas brands. Shopify Platinum Partner, 150+ experts, 4.9 on Clutch. Project managers overlap your business hours.",
    keywords: [
      "Shopify development in Texas",
      "Shopify development company in Texas",
      "Shopify developers in Texas",
      "hire Shopify developers Texas",
      "Shopify Plus Texas",
    ],
    openGraphType: "website",
    publishedTime: "2024-11-20T00:00:00+00:00",
    modifiedTime: "2026-09-02T00:00:00+05:30",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Shopify Development Company in Texas | Platinum Partner",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  shopifyDevelopmentInNewYork: {
    path: "/shopify-development-in-new-york/",
    title: "Shopify Development Company in New York | Platinum Partner",
    description:
      "Shopify and Shopify Plus development for New York brands. Shopify Platinum Partner, 150+ experts, 4.9 on Clutch. Project managers overlap your business hours.",
    socialDescription:
      "Shopify and Shopify Plus development for New York brands. Shopify Platinum Partner, 150+ experts, 4.9 on Clutch. Project managers overlap your business hours.",
    keywords: [
      "Shopify development in New York",
      "Shopify development company in New York",
      "Shopify developers New York",
      "hire Shopify developers New York",
      "Shopify Plus New York",
    ],
    openGraphType: "website",
    publishedTime: "2024-11-20T00:00:00+00:00",
    modifiedTime: "2026-09-02T00:00:00+05:30",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Shopify Development Company in New York | Platinum Partner",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  shopifyDevelopmentInChicago: {
    path: "/shopify-development-in-chicago/",
    title: "Shopify Development Company in Chicago | Platinum Partner",
    description:
      "Shopify and Shopify Plus development for Chicago brands. Shopify Platinum Partner, 150+ experts, 4.9 on Clutch. Project managers overlap your business hours.",
    socialDescription:
      "Shopify and Shopify Plus development for Chicago brands. Shopify Platinum Partner, 150+ experts, 4.9 on Clutch. Project managers overlap your business hours.",
    keywords: [
      "Shopify development in Chicago",
      "Chicago Shopify development agency",
      "Shopify developers Chicago",
      "Shopify Plus Chicago",
      "Shopify B2B Chicago",
    ],
    openGraphType: "website",
    publishedTime: "2026-12-02T04:16:09+00:00",
    modifiedTime: "2026-12-02T05:31:24+00:00",
    image: {
      path: "/assets/og/shopify-development-company-chicago-og.webp",
      width: 1200,
      height: 630,
      alt: "Shopify Development Company in Chicago | Platinum Partner",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  shopifyDevelopmentInSanFrancisco: {
    path: "/shopify-development-in-san-francisco/",
    title: "Shopify Development in San Francisco | Platinum Partner",
    description:
      "Shopify and Shopify Plus development for San Francisco brands. Shopify Platinum Partner, 150+ experts, 4.9 on Clutch. Project managers overlap your hours.",
    socialDescription:
      "Shopify and Shopify Plus development for San Francisco brands. Shopify Platinum Partner, 150+ experts, 4.9 on Clutch. Project managers overlap your hours.",
    keywords: [
      "Shopify development in San Francisco",
      "San Francisco Shopify development agency",
      "Bay Area Shopify developers",
      "Shopify Plus San Francisco",
      "Shopify migrations San Francisco",
    ],
    openGraphType: "website",
    publishedTime: "2026-12-02T05:22:43+00:00",
    modifiedTime: "2026-12-02T05:30:34+00:00",
    image: {
      path: "/assets/og/shopify-development-in-san-francisco.webp",
      width: 1200,
      height: 630,
      alt: "Shopify Development in San Francisco | Platinum Partner",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  shopifyDevelopmentUsa: {
    path: "/shopify-development-usa/",
    title: "Shopify Development Company in USA | Platinum Partner",
    description:
      "Shopify and Shopify Plus development for USA brands. Shopify Platinum Partner, 150+ experts, 4.9 on Clutch. Project managers overlap your business hours.",
    socialDescription:
      "Shopify and Shopify Plus development for USA brands. Shopify Platinum Partner, 150+ experts, 4.9 on Clutch. Project managers overlap your business hours.",
    keywords: [
      "Shopify development USA",
      "Shopify development agency US",
      "US Shopify Plus agency",
      "hire Shopify developers USA",
      "Shopify B2B USA",
    ],
    openGraphType: "website",
    publishedTime: "2026-12-02T05:36:34+00:00",
    modifiedTime: "2026-12-02T06:33:17+00:00",
    image: {
      path: "/assets/og/shopify-development-usa.webp",
      width: 1200,
      height: 630,
      alt: "Shopify Development Company in USA | Platinum Partner",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  shopifyDevelopmentInMumbai: {
    path: "/shopify-development-in-mumbai/",
    title: "Shopify Development Company in Mumbai | Platinum Partner",
    description:
      "Shopify and Shopify Plus development for Mumbai brands from a Shopify Platinum Partner. 150+ experts, 4.9 on Clutch. Offices in Surat and Ahmedabad.",
    socialDescription:
      "Shopify and Shopify Plus development for Mumbai brands from a Shopify Platinum Partner. 150+ experts, 4.9 on Clutch. Offices in Surat and Ahmedabad.",
    keywords: [
      "Shopify development in Mumbai",
      "Shopify development company in Mumbai",
      "Shopify developers Mumbai",
      "hire Shopify developers Mumbai",
      "Shopify web development Mumbai",
    ],
    openGraphType: "website",
    publishedTime: "2024-11-20T00:00:00+00:00",
    modifiedTime: "2026-09-02T00:00:00+05:30",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Shopify Development Company in Mumbai | Platinum Partner",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  inspiroThemeCustomization: {
    path: "/inspiro-theme-customization/",
    title: "Inspiro Theme Customization Service | Dynamic Dreamz",
    description:
      "Get professional Inspiro Theme Customization Service. Expert WordPress developer with 18+ years of experience. Choose Dynamic Dreamz today!",
    keywords: [
      "Inspiro theme customization",
      "Inspiro theme customization service",
      "customize Inspiro WordPress theme",
      "hire Inspiro theme developers",
      "WordPress theme customization",
    ],
    openGraphType: "website",
    publishedTime: "2024-11-20T00:00:00+00:00",
    modifiedTime: "2026-09-02T00:00:00+05:30",
    image: {
      path: "/assets/inspiro-theme-customization/hero/inspiro-theme-customization-service-img.webp",
      width: 1202,
      height: 948,
      alt: "Inspiro Theme Customization Service | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  expanseThemeCustomization: {
    path: "/expanse-theme-customization/",
    title: "Expanse Theme Customization Service | Dynamic Dreamz",
    description:
      "Looking for an Expanse Theme Customization service. Choose Dynamic Dreamz, they offer everything that you need. Get an Expert Team and Ongoing Support.",
    keywords: [
      "Expanse theme customization",
      "Expanse theme customization service",
      "customize Expanse Shopify theme",
      "hire Expanse theme developers",
      "Shopify theme customization",
    ],
    openGraphType: "website",
    publishedTime: "2024-11-20T00:00:00+00:00",
    modifiedTime: "2026-09-02T00:00:00+05:30",
    image: {
      path: "/assets/expanse-theme-customization/hero/expanse-theme-customization-service-img.webp",
      width: 570,
      height: 441,
      alt: "Expanse Theme Customization Service | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  shopifyDevelopmentInLosAngeles: {
    path: "/shopify-development-in-los-angeles/",
    title: "Shopify Development in Los Angeles | Platinum Partner",
    description:
      "Shopify and Shopify Plus development for Los Angeles brands. Shopify Platinum Partner, 150+ experts, 4.9 on Clutch. Project managers overlap your hours.",
    socialDescription:
      "Shopify and Shopify Plus development for Los Angeles brands. Shopify Platinum Partner, 150+ experts, 4.9 on Clutch. Project managers overlap your hours.",
    keywords: [
      "Shopify development in Los Angeles",
      "Shopify development company in Los Angeles",
      "Shopify developers Los Angeles",
      "hire Shopify developers Los Angeles",
      "Shopify agency Los Angeles",
      "Shopify Plus Los Angeles",
    ],
    openGraphType: "website",
    publishedTime: "2026-04-03T09:01:10+00:00",
    modifiedTime: "2026-09-23T00:00:00+05:30",
    image: {
      path: "/assets/shopify-development-company-in-chennai/hero/shopify-development-company-chennai-img.webp",
      width: 520,
      height: 480,
      alt: "Shopify Development in Los Angeles | Platinum Partner",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  shopifyDevelopmentInMiami: {
    path: "/shopify-development-in-miami/",
    title: "Shopify Development Company in Miami | Platinum Partner",
    description:
      "Shopify and Shopify Plus development for Miami brands. Shopify Platinum Partner, 150+ experts, 4.9 on Clutch. Project managers overlap your business hours.",
    socialDescription:
      "Shopify and Shopify Plus development for Miami brands. Shopify Platinum Partner, 150+ experts, 4.9 on Clutch. Project managers overlap your business hours.",
    keywords: [
      "Shopify development in Miami",
      "Shopify development company in Miami",
      "Shopify developers Miami",
      "hire Shopify developers Miami",
      "Shopify agency Miami",
      "Shopify Plus Miami",
    ],
    openGraphType: "website",
    publishedTime: "2026-05-04T12:54:15+00:00",
    modifiedTime: "2026-09-23T00:00:00+05:30",
    image: {
      path: "/assets/shopify-development-company-in-chennai/hero/shopify-development-company-chennai-img.webp",
      width: 520,
      height: 480,
      alt: "Shopify Development Company in Miami | Platinum Partner",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  yithWonderThemeCustomization: {
    path: "/yith-wonder-theme-customization/",
    title: "YITH Wonder Theme Customization Service | Dynamic Dreamz",
    description:
      "Get professional YITH Wonder Theme Customization Service. Expert WordPress developer with 18+ years of experience. Choose Dynamic Dreamz today!",
    socialDescription:
      "Expert YITH Wonder theme customization services for WordPress and WooCommerce. Custom styling, speed optimization, and responsive design by Dynamic Dreamz.",
    keywords: [
      "YITH Wonder Theme Customization",
      "YITH Wonder WordPress Theme",
      "YITH Wonder WooCommerce Customization",
      "WordPress Theme Customization",
      "Dynamic Dreamz WordPress",
    ],
    openGraphType: "website",
    publishedTime: "2025-05-06T06:43:09+00:00",
    modifiedTime: "2026-08-05T13:26:33+00:00",
    image: {
      path: "/assets/yith-wonder-theme-customization/hero/yith-wonder-theme-customization-service-img.webp",
      width: 601,
      height: 474,
      alt: "YITH Wonder Theme Customization Service | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  vesselThemeCustomization: {
    path: "/vessel-theme-customization/",
    title: "Vessel Theme Customization Service | Dynamic Dreamz",
    description:
      "Get Vessel Theme Customization Service to Enhance your Shopify store. Improve user experience and boost sales with expert solutions. Contact Dynamic Dreamz.",
    socialDescription:
      "Expert Vessel theme customization for Shopify stores. Transform your ecommerce storefront with bespoke design, speed optimization, and higher conversions.",
    keywords: [
      "Vessel Theme Customization",
      "Vessel Shopify Theme",
      "Shopify Theme Customization",
      "Dynamic Dreamz Shopify",
      "Vessel Theme Developer",
    ],
    openGraphType: "website",
    publishedTime: "2025-06-16T03:29:55+00:00",
    modifiedTime: "2026-09-10T09:30:10+00:00",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Vessel Theme Customization Service | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  phpDevelopment: {
    path: "/php-development/",
    title: "PHP Web Development Company in India | Dynamic Dreamz",
    description:
      "Top PHP Web Development Company. Our experts craft scalable, efficient solutions for your online presence. Contact us today! or Call Now!",
    socialDescription:
      "Top PHP Web Development Company in India. Expert PHP/MySQL developers crafting custom Laravel, Craft CMS, Prestashop, and scalable web solutions.",
    keywords: [
      "PHP Development Company in India",
      "PHP Web Development Company",
      "Custom Laravel Development",
      "PHP MySQL Developers",
      "Dynamic Dreamz PHP",
    ],
    openGraphType: "website",
    publishedTime: "2024-07-22T05:03:27+00:00",
    modifiedTime: "2026-02-16T09:22:22+00:00",
    image: {
      path: "/assets/og/php-development.png",
      width: 1200,
      height: 630,
      alt: "PHP Web Development Company in India | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "weekly",
      priority: 0.8,
    },
  },
  lpShopifyPlusExpertsNewYork: {
    path: "/lp/shopify-plus-experts-new-york/",
    title: "Shopify Plus Experts for New York Brands | Dynamic Dreamz",
    description:
      "Senior Shopify Plus development team for New York brands at 38-42% agency rates. Overlap during EST hours. Start with one fixed-price sample task.",
    socialTitle:
      "Shopify Plus Experts for New York Brands - Shopify Plus Agency & Shopify Platinum Partner | Dynamic Dreamz",
    keywords: [
      "Shopify Plus experts New York",
      "Shopify Plus agency New York",
      "Shopify Platinum Partner",
      "hire Shopify Plus developers New York",
      "Dynamic Dreamz",
    ],
    openGraphType: "article",
    publishedTime: "2026-12-17T05:43:18+00:00",
    modifiedTime: "2026-12-17T05:43:18+00:00",
    image: {
      path: "/assets/og/homepage.png",
      width: 1200,
      height: 630,
      alt: "Shopify Plus Experts for New York Brands | Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.3,
    },
    robots: {
      index: false,
      follow: false,
    },
  },
  lpShopifyPlusExpertsNewYorkThankYou: {
    path: "/lp/shopify-plus-experts-new-york/thank-you/",
    title: "Thank You | Dynamic Dreamz",
    description:
      "Thank you for sending your sample task to Dynamic Dreamz. Our Shopify Plus engineering team will reply with a fixed price within one business day.",
    socialTitle: "Thank You | Dynamic Dreamz",
    keywords: [
      "Dynamic Dreamz enquiry",
      "Shopify Plus sample task thank you",
      "Shopify Plus experts New York",
    ],
    openGraphType: "article",
    publishedTime: "2026-12-17T07:46:42+00:00",
    modifiedTime: "2026-12-17T07:46:42+00:00",
    image: {
      path: "/assets/og/dynamic-dreamz-company.png",
      width: 1200,
      height: 630,
      alt: "Thank You — Dynamic Dreamz",
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.3,
    },
    robots: {
      index: false,
      follow: false,
    },
  },
} satisfies Record<string, PageSeoConfig>;

export type PageSeoKey = keyof typeof pageSeo;

export const pageSeoEntries: PageSeoConfig[] = Object.values(pageSeo);

/**
 * Build-time SEO length budget. These are hard ceilings/floors that fail
 * `next build` (this runs when metadata is evaluated). The maxes are set at the
 * SEO ideal, not at raw SERP-truncation territory: a title must stay <=60 and a
 * description <=160 so every indexable page keeps its title/description fully
 * visible in search results (the 100/100 on-page target in
 * docs/seo-launch-checklist.md), and a regression above the ideal can never
 * ship. The mins stay generous floors that only catch empty/stub copy. This is
 * the length-equivalent of the compile-time `uploadDate` guard on VideoObjects:
 * a whole class of regression caught before deploy.
 */
const SEO_LENGTH_BUDGET = {
  titleMin: 15,
  titleMax: 60,
  descriptionMin: 70,
  descriptionMax: 160,
} as const;

function assertPageSeoWithinLengthBudget(pages: Record<string, PageSeoConfig>) {
  const problems: string[] = [];

  for (const [key, page] of Object.entries(pages)) {
    const titleLength = page.title.length;
    const descriptionLength = page.description.length;

    if (titleLength < SEO_LENGTH_BUDGET.titleMin || titleLength > SEO_LENGTH_BUDGET.titleMax) {
      problems.push(
        `pageSeo.${key}.title is ${titleLength} chars (allowed ${SEO_LENGTH_BUDGET.titleMin}-${SEO_LENGTH_BUDGET.titleMax}).`,
      );
    }

    if (
      descriptionLength < SEO_LENGTH_BUDGET.descriptionMin ||
      descriptionLength > SEO_LENGTH_BUDGET.descriptionMax
    ) {
      problems.push(
        `pageSeo.${key}.description is ${descriptionLength} chars (allowed ${SEO_LENGTH_BUDGET.descriptionMin}-${SEO_LENGTH_BUDGET.descriptionMax}).`,
      );
    }
  }

  if (problems.length > 0) {
    throw new Error(
      `SEO length budget exceeded (fix in src/data/seo.ts):\n- ${problems.join("\n- ")}`,
    );
  }
}

assertPageSeoWithinLengthBudget(pageSeo);

export function createPageMetadata(page: PageSeoConfig): Metadata {
  const socialTitle = page.socialTitle ?? page.title;
  const socialDescription = page.socialDescription ?? page.description;
  // Canonical and og:url resolve through `absoluteUrl`, the same helper the
  // sitemap and JSON-LD use, so every non-root public URL shares the enforced
  // no-trailing-slash policy and cannot drift apart.
  const canonicalUrl = absoluteUrl(page.path);

  return {
    title: { absolute: page.title },
    description: page.description,
    keywords: [...page.keywords],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: socialTitle,
      description: socialDescription,
      url: canonicalUrl,
      siteName: siteConfig.name,
      type: page.openGraphType,
      locale: "en_US",
      ...(page.openGraphType === "article"
        ? {
            ...(page.publishedTime ? { publishedTime: page.publishedTime } : {}),
            ...(page.modifiedTime ? { modifiedTime: page.modifiedTime } : {}),
          }
        : {}),
      images: [
        {
          url: page.image.path,
          width: page.image.width,
          height: page.image.height,
          alt: page.image.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: socialDescription,
      images: [page.image.path],
    },
    robots: resolveSearchRobots(page.robots),
  };
}

function createPageMetadataMap<Pages extends Record<string, PageSeoConfig>>(pages: Pages) {
  return Object.fromEntries(
    Object.entries(pages).map(([key, page]) => [key, createPageMetadata(page)]),
  ) as { [Key in keyof Pages]: Metadata };
}

export const pageMetadata = createPageMetadataMap(pageSeo);
