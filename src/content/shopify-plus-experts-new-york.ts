import { shopifyPlusAgencyPageTestimonials } from "@/content/shopify-plus-agency";
import type { HappyClientTestimonialItem } from "@/components/sections/happy-client-card";

export type PartnerCheckItemContent = {
  eyebrow: string;
  badge?: string;
  titlePrefix: string;
  titleAccent?: string;
  titleSuffix?: string;
  linkLabel: string;
  href: string;
  ariaLabel?: string;
  interactive?: boolean;
};

export type PartnerCheckHeroContent = {
  eyebrow: string;
  title: string;
  titleHighlight: string;
  subtitle: string;
  lead: string;
  ctaLabel: string;
  ctaHref: string;
  ctaNote: string;
  cardHeaderLeft: string;
  cardHeaderRight: string;
  checks: readonly PartnerCheckItemContent[];
  scrollTargetId: string;
};

export type PortfolioMarqueeItem = {
  name: string;
  technology: string;
  location: string;
  highlightLocation?: boolean;
  href: string;
  image: string;
  imageAlt: string;
  width: number;
  height: number;
};

export type PortfolioMarqueeContent = {
  eyebrow: string;
  heading: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  items: readonly PortfolioMarqueeItem[];
};

export type PartnerTierRowContent = {
  metricPrefix?: string;
  metricValue?: string;
  countTo?: number;
  metricSuffix?: string;
  label?: string;
  sublabel?: string;
  accent?: boolean;
  isFeatured?: boolean;
  featuredName?: string;
  featuredBadge?: string;
};

export type PartnerTierComparisonContent = {
  sectionId: string;
  eyebrow: string;
  heading: string;
  headingHighlight: string;
  subheading: string;
  subheadingHighlight: string;
  descriptionParts: {
    beforeBold1: string;
    bold1: string;
    between: string;
    bold2: string;
    afterBold2: string;
  };
  rows: readonly PartnerTierRowContent[];
  note: string;
};

export type TimezoneTradeoffRowContent = {
  giveUp: string;
  insteadTitle: string;
  insteadDescription: string;
};

export type TimezoneTradeoffsContent = {
  sectionId: string;
  eyebrow: string;
  heading: string;
  headingHighlight: string;
  description: string;
  giveUpColumnLabel: string;
  insteadColumnLabel: string;
  rows: readonly TimezoneTradeoffRowContent[];
};

export type FixedPriceCapabilitiesContent = {
  sectionId: string;
  eyebrow: string;
  heading: string;
  headingHighlight: string;
  chips: readonly string[];
  descriptionParts: {
    beforeBold: string;
    bold: string;
    afterBold: string;
  };
  ctaLabel: string;
  ctaHref: string;
};

export type SampleTaskStepContent = {
  number: string;
  title: string;
  description: string;
};

export type SampleTaskSectionContent = {
  sectionId: string;
  eyebrow: string;
  headingLine1: string;
  headingHighlight: string;
  steps: readonly SampleTaskStepContent[];
  trustPoints: readonly string[];
  cardTitle: string;
  thankYouHeading: string;
  thankYouDescription: string;
  redirectHref: string;
  pageName: string;
};

export const shopifyPlusExpertsNewYorkHero: PartnerCheckHeroContent = {
  eyebrow: "For Shopify Plus brands in New York",
  title: "A Shopify Plus expert who isn't in",
  titleHighlight: "New York?",
  subtitle: "Here's how to trust one.",
  lead: "Three checks. Two minutes. Then decide.",
  ctaLabel: "Place a sample order",
  ctaHref: "#start",
  ctaNote: "One small, paid task. You keep the work.",
  cardHeaderLeft: "Partner Check",
  cardHeaderRight: "Dynamic Dreamz · Surat, India",
  scrollTargetId: "start",
  checks: [
    {
      eyebrow: "01 · Certified by Shopify",
      titlePrefix: "Platinum Partner. Our stores have sold",
      titleAccent: "$50M+",
      titleSuffix: ".",
      linkLabel: "Verify on Shopify",
      href: "https://www.shopify.com/partners/directory/partner/dynamic-dreamz",
    },
    {
      eyebrow: "02 · Proven by clients",
      titlePrefix: "Upwork Top Rated Plus.",
      titleAccent: "$5M+",
      titleSuffix: " earned.",
      linkLabel: "Verify on Upwork",
      href: "https://www.upwork.com/agencies/dynamicdreamz/",
    },
    {
      eyebrow: "03 · Tested by you ",
      badge: "Your move",
      titlePrefix: "One small, paid task first.",
      linkLabel: "Send us one task",
      href: "#start",
      ariaLabel: "Send us one task",
      interactive: true,
    },
  ],
};

export const shopifyPlusExpertsNewYorkPortfolio: PortfolioMarqueeContent = {
  eyebrow: "Have they done this before?",
  heading: "Shopify stores we've built for US brands.",
  description:
    "From luxury skincare to a New York bakery. Every store is live — click through and shop it.",
  ctaLabel: "View our work",
  ctaHref: "/our-work/",
  items: [
    {
      name: "Ranavat",
      technology: "Shopify Plus",
      location: "USA",
      href: "https://www.ranavat.com/",
      image: "/assets/portfolio/us-stores/ranavat.webp",
      imageAlt: "Ranavat",
      width: 793,
      height: 446,
    },
    {
      name: "Baked by Noon",
      technology: "Shopify",
      location: "New York, NY",
      highlightLocation: true,
      href: "https://bakedbynoon.com/",
      image: "/assets/portfolio/us-stores/baked-by-noon.webp",
      imageAlt: "Bakedbynoon",
      width: 793,
      height: 446,
    },
    {
      name: "Nékter Juice Bar",
      technology: "Shopify Plus",
      location: "USA",
      href: "https://www.nekterjuicebar.com/",
      image: "/assets/portfolio/us-stores/nekter-juice-bar.webp",
      imageAlt: "nekter",
      width: 793,
      height: 446,
    },
    {
      name: "Headsets.com",
      technology: "Shopify Plus",
      location: "USA",
      href: "https://www.headsets.com/",
      image: "/assets/portfolio/us-stores/headsets.webp",
      imageAlt: "Headsets.com",
      width: 793,
      height: 446,
    },
    {
      name: "Perfect Locks",
      technology: "Shopify Plus",
      location: "Walnut Creek, CA",
      href: "https://www.perfectlocks.com/",
      image: "/assets/portfolio/us-stores/perfect-locks.webp",
      imageAlt: "Perfect Locks",
      width: 793,
      height: 446,
    },
    {
      name: "Lilac St.",
      technology: "Shopify Plus",
      location: "San Francisco, CA",
      href: "https://lilacst.com/",
      image: "/assets/portfolio/us-stores/lilac-st.webp",
      imageAlt: "Lilac ST",
      width: 793,
      height: 446,
    },
    {
      name: "Daniel Walters Eyewear",
      technology: "BigCommerce → Shopify",
      location: "Tarzana, CA",
      href: "https://www.danielwalters.com/",
      image: "/assets/portfolio/us-stores/daniel-walters-eyewear.webp",
      imageAlt: "Daniel Walters Eyewear",
      width: 793,
      height: 446,
    },
    {
      name: "Tropical Oasis",
      technology: "Shopify",
      location: "Carrollton, TX",
      href: "https://tropicaloasis.com/",
      image: "/assets/portfolio/us-stores/tropical-oasis.webp",
      imageAlt: "Tropical Oasis Shopify storefront",
      width: 793,
      height: 446,
    },
  ],
};

export const shopifyPlusExpertsNewYorkWhy: PartnerTierComparisonContent = {
  sectionId: "why",
  eyebrow: "Why should I bother?",
  heading: "Why look outside",
  headingHighlight: "New York?",
  subheading: "Offshore was never the problem.",
  subheadingHighlight: "Unvetted was.",
  descriptionParts: {
    beforeBold1: "Shopify makes a partner ",
    bold1: "Platinum",
    between: " only when the stores it built have sold ",
    bold2: "$50M+",
    afterBold2: ".",
  },
  rows: [
    {
      metricValue: "1000s",
      label: "Shopify partners",
      sublabel: "Worldwide",
    },
    {
      countTo: 100,
      metricSuffix: "+",
      label: "Platinum partners",
      sublabel: "Worldwide",
    },
    {
      countTo: 2,
      label: "Platinum partners",
      sublabel: "In India",
      accent: true,
    },
    {
      isFeatured: true,
      featuredName: "Dynamic Dreamz",
      featuredBadge: "You're here",
    },
  ],
  note: "Tiers set by Shopify, based on sales through partner-built stores.",
};

export const shopifyPlusExpertsNewYorkCatch: TimezoneTradeoffsContent = {
  sectionId: "catch",
  eyebrow: "What's the catch?",
  heading: "Working 10 hours apart has",
  headingHighlight: "trade-offs.",
  description: "Here they are, upfront, and what we do about each one.",
  giveUpColumnLabel: "You give up",
  insteadColumnLabel: "What we do instead",
  rows: [
    {
      giveUp: "Meeting in person",
      insteadTitle: "Weekly video call",
      insteadDescription: "With your account manager and the developer doing your work.",
    },
    {
      giveUp: "Instant replies at 2 PM",
      insteadTitle: "Daily live window in your morning",
      insteadDescription: "Plus Slack for anything urgent.",
    },
    {
      giveUp: "Talking things through casually",
      insteadTitle: "Short written briefs",
      insteadDescription:
        "We reply with questions the same day, so nothing is built on a guess.",
    },
    {
      giveUp: "Same public holidays",
      insteadTitle: "Holiday calendar shared upfront",
      insteadDescription: "Cover planned around your sales and launches.",
    },
  ],
};

export const shopifyPlusExpertsNewYorkServices: FixedPriceCapabilitiesContent = {
  sectionId: "services",
  eyebrow: "What can you do, and what does it cost?",
  heading: "Anything on Shopify Plus. Priced before we start.",
  headingHighlight: "",
  chips: [
    "Custom Plus store",
    "Migration to Plus",
    "Checkout & Functions",
    "B2B & wholesale",
    "ERP & 3PL integrations",
    "Custom apps",
    "CRO & speed",
    "Ongoing support",
  ],
  descriptionParts: {
    beforeBold: "From a one-day fix to a full Plus build, every job gets a ",
    bold: "fixed price",
    afterBold: " before we write a line of code.",
  },
  ctaLabel: "Get my task priced",
  ctaHref: "#start",
};

export const shopifyPlusExpertsNewYorkTestimonials: {
  eyebrow: string;
  heading: string;
  headingHighlight: string;
  description: string;
  items: readonly HappyClientTestimonialItem[];
} = {
  eyebrow: "Client Stories",
  heading: "Hear it from the",
  headingHighlight: "founders.",
  description: "Unscripted video reviews from brands we've worked with for years.",
  items: shopifyPlusAgencyPageTestimonials.items,
};

export const shopifyPlusExpertsNewYorkSampleTask: SampleTaskSectionContent = {
  sectionId: "start",
  eyebrow: "How do I start without risk?",
  headingLine1: "Start with one small task.",
  headingHighlight: "Not a big contract.",
  steps: [
    {
      number: "1",
      title: "Send us one task",
      description: "A bug, a new section, a checkout tweak.",
    },
    {
      number: "2",
      title: "Get a fixed price",
      description: "Within one business day, New York time.",
    },
    {
      number: "3",
      title: "Approve it, we deliver",
      description: "You keep the work, whatever you decide next.",
    },
  ],
  trustPoints: [
    "Pay through Upwork escrow if you prefer",
    "NDA signed before we touch your store",
  ],
  cardTitle: "Send us your sample task",
  thankYouHeading: "Got it. Check 3 is in motion.",
  thankYouDescription: "We'll send a fixed price within one business day, New York time.",
  redirectHref: "/lp/shopify-plus-experts-new-york/thank-you/",
  pageName: "shopify-plus-experts-new-york",
};

export const shopifyPlusExpertsNewYorkThankYouContent = {
  heading: "Thank you for your inquiry!",
  descriptionLine1: "We appreciate your interest in Dynamic Dreamz.",
  descriptionLine2: "Our team will get back to you shortly.",
  homeCta: {
    label: "Back Home",
    href: "/",
  },
  hideHomeCta: true,
  ctaCard: {
    title: "Need technical guidance?",
    description: "Discuss your project directly with our CTO.",
    ctaLabel: "Book a discovery call",
    ctaHref: "/book-a-discovery-call/",
  },
  contact: {
    phone: {
      label: "+91 93276 42007",
      href: "tel:+919327642007",
      icon: "/assets/thank-you/call-icon.svg",
      iconAlt: "Call Icon",
    },
    email: {
      label: "info@dynamicdreamz.com",
      href: "mailto:info@dynamicdreamz.com",
      icon: "/assets/thank-you/mail-icon.svg",
      iconAlt: "Mail Icon",
    },
  },
} as const;
