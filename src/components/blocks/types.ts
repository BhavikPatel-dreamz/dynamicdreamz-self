import type { HappyClientTestimonialItem } from "@/components/sections/happy-client-card";
import {
  type BlogArchiveArticle,
  type BlogArchiveCategoryValue,
} from "@/content/blogs";
import type { CaseStudyItem } from "@/types/case-study";

export type CmsMedia =
  | {
      id?: string | number;
      url?: string;
      alt?: string;
      width?: number;
      height?: number;
      mimeType?: string;
    }
  | string;

// ---------------------------------------------------------------------------
// Block Interfaces (Matching Active Payload CMS Blocks in Pages.ts)
// ---------------------------------------------------------------------------

export interface BlockServiceHero {
  __component?: string;
  blockType?: string;
  id?: string | number;
  variant?:
    | "home"
    | "video"
    | "tablet-slider"
    | "image"
    | "reviews"
    | "centered"
    | "text-only"
    | "theme"
    | "about"
    | "career"
    | "life"
    | "our-work"
    | "resources"
    | "buy-hours"
    | "industry"
    | "mobile-app"
    | "default"
    | "shopify-plus-experts"
    | "migration";
  heroComponent?: "auto" | "service-hero" | "service-hero-video";
  bodyLayout?: "default" | "compact";
  tabletMediaVisibility?: "auto" | "hidden" | "inline" | "inline-70";
  mobileBadgeLayout?: "divided" | "row";
  backgroundColor?: "cream" | "white";
  containerVariant?: "default" | "compactMobile";
  wrapperClassName?: string;
  eyebrows?: readonly (string | { text?: string; id?: string | number })[];
  eyebrow?: string;
  eyebrowSpans?: readonly { text?: string }[];
  title: string;
  titleAccent?: string;
  titleAccentTag?: "i" | "span";
  titleAccentPosition?: "start" | "end";
  subtitle?: string;
  lead?: string;
  body?: string;
  description?: string;
  secondaryDescription?: string;
  paragraphs?: readonly (string | { text?: string; id?: string | number })[];
  cta?: string;
  ctaHref?: string;
  primaryCta?: {
    label?: string;
    href?: string;
  };
  secondaryCta?: {
    label?: string;
    href?: string;
    ariaLabel?: string;
    target?: string;
  };
  highlightsHeading?: string;
  highlights?: readonly (string | { text?: string })[];
  pricingHeading?: {
    prefix?: string;
    accent?: string;
    suffix?: string;
  };
  packages?: readonly {
    hours: number;
    rate: number;
    previousRate: number;
    cost: number;
    previousCost: number;
    purchaseHref: string;
  }[];
  deliveryTitle?: string;
  statistics?: readonly { label: string; value: string }[];
  titleBeforeTeamwork?: string;
  teamwork?: string;
  titleAfterTeamwork?: string;
  showcaseLayout?: "default" | "caseStudiesLive" | "ourWork";
  hideShowcaseOnMobile?: boolean;
  scrollingImages?: readonly {
    image?: CmsMedia;
    src?: string;
    alt?: string;
    width?: number;
    height?: number;
  }[];
  showcaseImages?: readonly {
    image?: CmsMedia;
    src?: string;
    alt?: string;
    width?: number;
    height?: number;
  }[];
  // Media - Video
  video?: CmsMedia;
  videoSrc?: string;
  videoPoster?: CmsMedia;
  videoPosterSrc?: string;
  videoLogo?: {
    logo?: CmsMedia;
    src?: string;
    alt?: string;
    width?: number;
    height?: number;
  };
  // Media - Image
  image?: CmsMedia;
  imageSrc?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageBlend?: "normal" | "darken";
  imageAlignment?: "center" | "bottom";
  // Media - Tablet Slider
  slides?: readonly {
    image?: CmsMedia;
    src?: string;
    alt?: string;
    width?: number;
    height?: number;
  }[];
  topBadge?: {
    image?: CmsMedia;
    src?: string;
    alt?: string;
    width?: number;
    height?: number;
  };
  bottomBadge?: {
    image?: CmsMedia;
    src?: string;
    alt?: string;
    width?: number;
    height?: number;
  };
  bgShape?: CmsMedia;
  bgShapeSrc?: string;
  // Media - Centered & Reviews
  showReviews?: boolean;
  maxWidth?: "default" | "wide";
  coBranding?: {
    enabled?: boolean;
    leftLogo?: { logo?: CmsMedia; src?: string; alt?: string; width?: number; height?: number };
    separator?: { logo?: CmsMedia; src?: string; alt?: string; width?: number; height?: number };
    rightLogo?: { logo?: CmsMedia; src?: string; alt?: string; width?: number; height?: number };
  };
  // Proof Badges
  badges?: readonly {
    logo?: CmsMedia;
    src?: string;
    name?: string;
    alt?: string;
    href?: string;
    width?: number;
    height?: number;
  }[];
}

export interface BlockContactHero {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  title: string;
  description: string;
  quickLinks?: readonly { label: string; href: string }[];
}

export interface BlockContactForm {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  title: string;
  description: string;
  form?: any;
}

export interface BlockForm {
  __component?: string;
  blockType?: string;
  id?: string | number;
  form?: any;
  enableIntro?: boolean;
  introContent?: any;
  eyebrow?: string;
  title?: string;
  description?: string;
  containerWidth?: "standard" | "narrow" | "wide";
}

export interface BlockContactOffices {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  title: string;
  description: string;
  directionsLabel?: string;
  offices?: readonly {
    city: string;
    address: string;
    phone: string;
    phoneHref: string;
    directionsHref: string;
  }[];
}

export interface BlockContactDetails {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  title: string;
  sales?: {
    label?: string;
    email?: string;
    phone?: string;
    phoneHref?: string;
  };
  hr?: {
    label?: string;
    email?: string;
    phone?: string;
    phoneHref?: string;
    actionLabel?: string;
    actionHref?: string;
  };
  discoveryCall?: {
    label?: string;
    actionLabel?: string;
    actionHref?: string;
    description?: string;
  };
  social?: {
    label?: string;
    profiles?: readonly {
      name: string;
      label: string;
      href: string;
    }[];
  };
}

export interface BlockRequestQuoteHero {
  __component?: string;
  blockType?: string;
  id?: string | number;
  heroTitle?: string;
  heroDescription?: string;
  formTitle?: string;
  form?: any;
  counters?: readonly {
    label: string;
    count: string;
    unit?: string;
  }[];
  badges?: readonly {
    href?: string;
    ariaLabel?: string;
    logo?: CmsMedia;
    src?: string;
    alt?: string;
    width?: number;
    height?: number;
  }[];
  testimonials?: readonly {
    name: string;
    quote: string;
    avatar?: CmsMedia;
  }[];
  budgetOptions?: readonly { option: string }[];
}

export interface BlockCareerApply {
  __component?: string;
  blockType?: string;
  id?: string | number;
  heading: string;
  phoneLabel?: string;
  phoneNumber?: string;
  phoneHref?: string;
  emailLabel?: string;
  emailAddress?: string;
  emailHref?: string;
  note?: string;
  form?: any;
}

export interface BlockBrandPartners {
  __component?: string;
  blockType?: string;
  id?: string | number;
  variant?: "slider" | "grid" | "home" | "shopify-hours" | "integrations" | "tools-grid" | "tech-stack";
  eyebrow?: string;
  heading?: string;
  description?: string;
  slug?: string;
  ariaLabel?: string;
  toolsStyle?: "boxed" | "unboxed";
  density?: "standard" | "compact" | "flexible";
  mobileSpacing?: "standard" | "spacious";
  showHeading?: boolean;
  brands?: readonly {
    name?: string;
    row?: "1" | "2" | "3";
    logo?: CmsMedia;
    src?: string;
    alt?: string;
    width?: number;
    height?: number;
    href?: string;
  }[];
  techCategories?: readonly {
    category: string;
    technologies?: readonly (string | { text?: string })[];
  }[];
}

export interface BlockFaqAccordion {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading?: string;
  description?: string;
  idPrefix?: string;
  sectionId?: string;
  containerVariant?: "default" | "compactMobile";
  variant?: "split" | "home";
  iconVariant?: "circle-cross" | "default";
  animateOnReveal?: boolean;
  lazyAccordion?: boolean;
  faqs?: readonly {
    question: string;
    answer: string;
    answerParts?: readonly {
      text?: string;
      strong?: boolean;
    }[];
    listPosition?: "before" | "after";
    listItems?: readonly {
      label?: string;
      text: string;
    }[];
    secondaryAnswer?: string;
  }[];
}

export interface BlockCtaBanner {
  __component?: string;
  blockType?: string;
  id?: string | number;
  variant?:
    | "gradient"
    | "image"
    | "white-label"
    | "home-white-label"
    | "wlp-flex-wrap"
    | "two-col-cta";
  eyebrow?: string;
  heading: string;
  description?: string;
  descriptionSize?: "default" | "compact";
  ctaLabel?: string;
  ctaHref?: string;
  secondaryCta?: {
    label?: string;
    href?: string;
    target?: string;
  };
  backgroundImage?: CmsMedia;
  backgroundImageSrc?: string;
  imagePosition?: "left" | "right";
  image?: CmsMedia;
  imageSrc?: string;
  imageAlt?: string;
  bullets?: readonly (string | { text?: string })[];
}

export interface BlockTestimonialsCarousel {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading?: string;
  headingHighlight?: string;
  description?: string;
  variant?: "classic" | "client-stories" | "founder-stories" | "home";
  hasTopPadding?: boolean;
  sectionId?: string;
  items?: readonly {
    name: string;
    company?: string;
    quote: string;
    videoId?: string;
    image?: CmsMedia;
    imageSrc?: string;
    imageAlt?: string;
    logo?: CmsMedia;
    logoSrc?: string;
    logoAlt?: string;
    logoWidth?: number;
    logoHeight?: number;
  }[];
}

export interface BlockServicesGrid {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  variant?:
    | "stage-services"
    | "theme-boxes"
    | "agency-services"
    | "migration-services"
    | "ai-services"
    | "app-features"
    | "industries-grid"
    | "theme-catalog";
  cardVariant?: "green" | "yellow" | "transparent" | "services-box";
  boxLayout?: "cards" | "bordered-flat";
  columns?: string;
  headerLayout?: "centered" | "split";
  className?: string;
  catalogTheme?: "pista" | "white";
  sharedIconName?: string;
  hideCta?: boolean;
  ctaLabel?: string;
  ctaHref?: string;
  ctaAriaLabel?: string;
  removeBottomPadding?: boolean;
  sectionId?: string;
  sixCards?: boolean;
  lastColFull?: boolean;
  isRoundedNumber?: boolean;
  bottomNote?: string;
  image?: CmsMedia;
  imageSrc?: string;
  imageAlt?: string;
  banner?: {
    badge?: string;
    title?: string;
    description?: string;
    ctaLabel?: string;
    ctaHref?: string;
  };
  services?: readonly {
    tag?: string;
    number?: string;
    badge?: string;
    title: string;
    description?: string;
    pills?: readonly (string | { text?: string })[];
    bullets?: readonly (string | { text?: string })[];
    iconName?: string;
    icon?: CmsMedia;
    iconSrc?: string;
    iconAlt?: string;
    ctaLabel?: string;
    ctaHref?: string;
  }[];
}

export interface BlockPortfolioShowcase {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  variant?: "default" | "liveGrid" | "case-studies-slider" | "case-studies-cards";
  columns?: "2" | "3" | "4";
  headerLayout?: "split" | "centered";
  cardVariant?: "default" | "ourWorkRefresh";
  sectionId?: string;
  removeTopPadding?: boolean;
  removeBottomPadding?: boolean;
  category?: string;
  hideCta?: boolean;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  platformMark?: {
    image?: CmsMedia;
    src?: string;
    width?: number;
    height?: number;
  };
  items?: readonly {
    name: string;
    href?: string;
    image?: CmsMedia;
    imageSrc?: string;
    imageAlt?: string;
    category?: string;
    description?: string;
    ctaLabel?: string;
    metrics?: string;
    tags?: string;
  }[];
}

export interface BlockProofStats {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading?: string;
  description?: string;
  secondaryDescription?: string;
  paragraphs?: readonly (string | { text?: string })[];
  cta?: {
    label?: string;
    href?: string;
  };
  secondaryCta?: {
    label?: string;
    href?: string;
  };
  sectionId?: string;
  variant?:
    | "counters-bar"
    | "city-counters"
    | "team-boxes"
    | "shopify-plus-proof"
    | "why-choose-migration"
    | "why-choose-boxes"
    | "white-label-counters"
    | "credential-evidence";
  columns?: string;
  theme?: "light" | "dark" | "white" | "warm" | string;
  eyebrowVariant?: "dash" | "pill";
  counters?: readonly {
    value: string;
    suffix?: string;
    label: string;
    subLabel?: string;
  }[];
  boxes?: readonly {
    number?: string;
    title: string;
    description?: string;
    badgeText?: string;
    iconName?: string;
    icon?: CmsMedia;
    iconSrc?: string;
    iconAlt?: string;
    href?: string;
  }[];
  note?: string;
  partnerHeading?: string;
  partnerDescription?: string;
  partnerLogo?: CmsMedia;
  partnerLogoSrc?: string;
  partnerLogoAlt?: string;
  logoHref?: string;
  partnerLink?: {
    label?: string;
    href?: string;
  };
}

export interface BlockProcessTimeline {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  note?: string;
  sectionId?: string;
  headingId?: string;
  className?: string;
  removeTopPadding?: boolean;
  removeBottomPadding?: boolean;
  cardVariant?: "white" | "pista";
  variant?:
    | "development-process"
    | "migration-grid"
    | "horizontal-process"
    | "numbered-timeline"
    | "migration-process"
    | "app-process"
    | "white-label-process";
  columns?: "3" | "4";
  eyebrowVariant?: "dash" | "pill";
  isBgTransparent?: boolean;
  steps?: readonly {
    step?: string;
    title: string;
    secondaryTitle?: string;
    description?: string;
    icon?: CmsMedia;
    iconSrc?: string;
    iconAlt?: string;
    bullets?: readonly (string | { text?: string })[];
  }[];
}

export interface BlockPricingTable {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  variant?: "tiers" | "hours";
  plans?: readonly {
    label: string;
    badge?: string;
    price: string;
    period?: string;
    description?: string;
    bullets?: readonly (string | { text?: string })[];
    ctaLabel?: string;
    ctaHref?: string;
  }[];
}

export interface BlockAboutTimeline {
  __component?: string;
  blockType?: string;
  id?: string | number;
  title?: string;
  description?: string;
  milestones?: {
    year?: string;
    description?: string;
    image?: CmsMedia;
    imageSrc?: string;
    alt?: string;
    width?: number;
    height?: number;
  }[];
}

export interface BlockAboutFounders {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  title?: string;
  description?: string;
  founders?: {
    name: string;
    role: string;
    bio?: string;
    image?: CmsMedia;
    imageSrc?: string;
    alt?: string;
    linkedin?: string;
  }[];
}

export interface BlockLifeGallery {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  title?: string;
  description?: string;
  images?: {
    caption?: string;
    image?: CmsMedia;
    src?: string;
    alt?: string;
    width?: number;
    height?: number;
  }[];
}

export interface BlockOurWorkProjects {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  title?: string;
  description?: string;
  filters?: readonly {
    filterId: string;
    label: string;
  }[];
  projects?: readonly {
    projectId: string;
    platform: "shopify" | "wordpress" | "apps" | "magento" | "bigCommerce" | "woocommerce" | "medusa";
    name: string;
    category: string;
    href?: string | null;
    image?: CmsMedia;
    imageSrc?: string;
    imageAlt?: string;
    platformMark?: {
      image?: CmsMedia;
      src?: string;
      width?: number;
      height?: number;
    };
    appLinks?: readonly {
      label: string;
      href: string;
      icon?: CmsMedia;
      iconSrc?: string;
    }[];
  }[];
}

export interface BlockHoursComparison {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading?: string;
  description?: string;
  badge?: string;
  items?: readonly {
    title: string;
    points?: readonly (string | { text?: string })[];
    note: string;
    cta: string;
    href: string;
  }[];
}

export interface BlockCroBarriers {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  items?: {
    title: string;
    icon?: CmsMedia;
    iconSrc?: string;
    alt?: string;
  }[];
}

export interface BlockEvaluationFramework {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  theme?: "white" | "cyan";
  items?: {
    number?: string;
    title: string;
    description: string;
  }[];
}

export interface BlockWhiteLabelDelivery {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  columns?: readonly {
    label: string;
    isWinner?: boolean;
    kicker?: string;
    pill?: string;
  }[];
  rows?: readonly {
    feature: string;
    inHouse: string;
    freelancer: string;
    partner: string;
  }[];
  primaryCta?: {
    label?: string;
    href?: string;
  };
  secondaryCta?: {
    label?: string;
    href?: string;
    target?: string;
  };
}

export interface BlockB2bArchitecture {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  sectionId?: string;
  approaches?: {
    badge?: string;
    title: string;
    description?: string;
    points?: { text: string }[];
    isHighlighted?: boolean;
  }[];
  proofs?: {
    title: string;
    description?: string;
  }[];
}

export interface BlockResourcesHub {
  __component?: string;
  blockType?: string;
  id?: string | number;
  title?: string;
  description?: string;
  points?: { text: string }[];
  categories?: readonly {
    title: string;
    links?: readonly {
      title: string;
      href: string;
    }[];
  }[];
}

export interface BlockThemeFeaturesBanner {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  items?: readonly (string | { text?: string })[];
}

export interface BlockAiEmpoweredDelivery {
  __component?: string;
  blockType?: string;
  id?: string | number;
  variant?: "default" | "dark-green";
  eyebrow?: string;
  heading: string;
  description: string;
  callout?: string;
  cta?: {
    label?: string;
    href?: string;
  };
  address?: {
    title?: string;
    address?: string;
    link?: {
      label?: string;
      href?: string;
    };
  };
  tools?: readonly {
    name: string;
    description: string;
  }[];
}

export interface BlockShopifyPlusAgencySplit {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  title: string;
  intro?: string;
  paragraphs?: readonly (string | { text?: string })[];
  video?: CmsMedia;
  videoSrc?: string;
  poster?: CmsMedia;
  posterSrc?: string;
  counters?: readonly {
    value: string;
    label: string;
    note?: string;
    tone?: "green" | "stone" | "peach" | "lime";
  }[];
}

export interface BlockCommerceSolutionsAccordion {
  __component?: string;
  blockType?: string;
  id?: string | number;
  title: string;
  description?: string;
  solutions?: readonly {
    title: string;
    summary: string;
    body: string;
    href: string;
    cta: string;
  }[];
}

export interface BlockSelectedWorkVideo {
  __component?: string;
  blockType?: string;
  id?: string | number;
  title: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  projects?: readonly {
    name: string;
    technology: string;
    href: string;
    mediaType?: "image" | "video";
    image?: CmsMedia;
    imageSrc?: string;
    imageAlt?: string;
    video?: CmsMedia;
    videoSrc?: string;
    videoPoster?: CmsMedia;
    videoPosterSrc?: string;
  }[];
}

export interface BlockInsightsBlogGrid {
  __component?: string;
  blockType?: string;
  id?: string | number;
  title: string;
  ctaLabel?: string;
  ctaHref?: string;
  insights?: readonly {
    title: string;
    href: string;
    image?: CmsMedia;
    imageSrc?: string;
    width?: number;
    height?: number;
    date: string;
    displayDate: string;
    category?: string;
    categoryHref?: string;
  }[];
}

export interface BlockCredentialTabs {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  items?: readonly {
    tabId?: string;
    label: string;
    eyebrow?: string;
    title: string;
    description: string;
    details?: readonly {
      label: string;
      value: string;
    }[];
  }[];
}

export interface BlockPartnerDirectoryProof {
  __component?: string;
  blockType?: string;
  id?: string | number;
  heading: string;
  description?: string;
  href?: string;
  items?: readonly {
    kind?: "text" | "rating" | "image";
    label: string;
    value?: string;
    image?: CmsMedia;
    imageSrc?: string;
    imageAlt?: string;
  }[];
}

export interface BlockShopifyCroAssessment {
  __component?: string;
  blockType?: string;
  id?: string | number;
  heading: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  points?: readonly (string | { text?: string })[];
}

export interface BlockShopifySupportScenarios {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  items?: readonly {
    scenarioId?: string;
    title?: string;
    subtitle?: string;
    kicker?: string;
    heading: string;
    description: string;
    features?: readonly (string | { text?: string })[];
    meta?: string;
    primaryCtaLabel?: string;
    primaryCtaHref?: string;
    secondaryCtaLabel?: string;
    secondaryCtaHref?: string;
  }[];
}

export interface BlockAboutStory {
  __component?: string;
  blockType?: string;
  id?: string | number;
  title: string;
  description?: string;
  caption?: string;
  videoId?: string;
  videoTitle?: string;
  poster?: CmsMedia;
  posterSrc?: string;
  posterAlt?: string;
  overlay?: CmsMedia;
  overlaySrc?: string;
}

export interface BlockAboutValues {
  __component?: string;
  blockType?: string;
  id?: string | number;
  title: string;
  description?: string;
  values?: readonly {
    title: string;
    description: string;
    iconName: string;
    icon?: CmsMedia;
    iconSrc?: string;
  }[];
}

export interface BlockLifeCultureHiring {
  __component?: string;
  blockType?: string;
  id?: string | number;
  variant?: "culture" | "hiring";
  title: string;
  description?: string;
  cta?: string;
  href?: string;
  image?: CmsMedia;
  imageSrc?: string;
  imageAlt?: string;
  values?: readonly {
    title: string;
    description: string;
    icon?: CmsMedia;
    iconSrc?: string;
    iconAlt?: string;
    href?: string;
  }[];
  note?: string;
}

export interface BlockCareerOpportunities {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  title: string;
  description?: string;
  locations?: readonly {
    slug: string;
    label: string;
  }[];
  jobs?: readonly {
    slug: string;
    title: string;
    applicationTitle: string;
    experience: string;
    jobType: string;
    postedOn: string;
    postedDate: string;
    positions: number;
    locations?: readonly (string | { text?: string })[];
    icon?: CmsMedia;
    iconSrc?: string;
    iconAlt?: string;
    summary: string;
    jobDescriptionPdf?: CmsMedia | null;
    jobDescription?: string;
  }[];
}

export interface BlockShopifyHoursTasks {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  items?: readonly (string | { text?: string })[];
}

export interface BlockMobileAppComparison {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  tableHeaders?: readonly (string | { text?: string })[];
  rows?: readonly {
    title: string;
    subtitle?: string;
    appBuilder: string;
    custom: string;
  }[];
}

export interface BlockSeoSafeMigration {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  sectionId?: string;
  tags?: readonly (string | { tag?: string })[];
  urlMappings?: readonly {
    source: string;
    statusCode?: string;
    target: string;
  }[];
  checks?: readonly (string | { text?: string })[];
}

export interface BlockThemeCustomizationApproach {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  sectionId?: string;
  variant?: "cards" | "bordered-prose";
  approaches?: readonly {
    badge?: string;
    title?: string;
    description?: string;
    logo?: CmsMedia | null;
    logoSrc?: string;
    logoAlt?: string;
    isHighlighted?: boolean;
    points?: readonly (
      | string
      | {
          text?: string;
          label?: string;
          value?: string;
          ratingImage?: CmsMedia | null;
          ratingImageSrc?: string;
        }
    )[];
  }[];
  quoteBanner?: {
    heading?: string | null;
    description?: string | null;
    ctaLabel?: string | null;
    ctaHref?: string | null;
  };
}

export interface BlockMigrationProcess {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  sectionId?: string;
  titleAlign?: "left" | "center";
  variant?: "cards" | "default";
  steps?: readonly {
    stepNumber: string;
    title: string;
    description?: string;
    subBoxes?: readonly {
      title?: string;
      description?: string;
      items?: readonly (string | { text?: string })[];
    }[];
    categories?: readonly {
      title?: string;
      items?: readonly (string | { text?: string })[];
    }[];
  }[];
}

export interface BlockIndustryCustomDevelopment {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description: string;
  items?: readonly (string | { text?: string })[];
}

export interface BlockShopifyAppBenefits {
  __component?: string;
  blockType?: string;
  id?: string | number;
  heading: string;
  description?: string;
  items?: readonly {
    title?: string;
    description: string;
    icon?: CmsMedia;
    iconSrc?: string;
    iconAlt?: string;
    href?: string;
  }[];
  note?: string;
}

export interface BlockShopifyMobileAppDtc {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  cards?: readonly {
    tag?: string;
    title: string;
    description: string;
    showBadges?: boolean;
    badges?: readonly {
      logo?: CmsMedia;
      src?: string;
      alt?: string;
      href?: string;
      width?: number;
      height?: number;
    }[];
  }[];
}

export interface BlockShopifyMobileAppExperience {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  columns?: "3" | "4";
  sectionId?: string;
  moments?: readonly {
    step: string;
    title: string;
    description: string;
    points?: readonly (string | { text?: string })[];
  }[];
}

export interface BlockMobileAppWork {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  ctaAriaLabel?: string;
  secondaryCta?: {
    label?: string;
    href?: string;
    ariaLabel?: string;
  };
  androidIcon?: CmsMedia;
  androidIconSrc?: string;
  iosIcon?: CmsMedia;
  iosIconSrc?: string;
  items?: readonly {
    name: string;
    category?: string;
    image?: CmsMedia;
    imageSrc?: string;
    imageAlt?: string;
    href?: string;
    appStoreUrl?: string;
    playStoreUrl?: string;
  }[];
}

export interface BlockTextBox {
  __component?: string;
  blockType?: "text-box";
  id?: string | number;
  heading: string;
  subheading?: string;
  paragraphs?: readonly { text: string }[];
  listItems?: readonly { item: string }[];
  variant?: "green" | "cream";
  className?: string;
}

export interface BlockCityContactCta {
  __component?: string;
  blockType?: "city-contact-cta";
  id?: string | number;
  sectionId?: string;
  heading: string;
  paragraph: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
}

export interface BlockArchitecturePatterns {
  __component?: string;
  blockType?: "architecture-patterns";
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  items?: readonly {
    label: string;
    title: string;
    description: string;
    stack: string;
  }[];
}

export interface BlockTechKeywords {
  __component?: string;
  blockType?: "tech-keywords";
  id?: string | number;
  eyebrow?: string;
  heading: string;
  introText?: string;
  highlightedText?: string;
  bodyText?: string;
}

export interface BlockShopifyAppsDirectory {
  __component?: string;
  blockType?: "shopify-apps-directory";
  id?: string | number;
  title?: string;
  apps?: readonly {
    title: string;
    additionalInfo?: string;
    description?: string;
    image?: CmsMedia;
    imageSrc?: string;
    alt?: string;
    href: string;
  }[];
}

export interface BlockRisksShopifyTopics {
  __component?: string;
  blockType?: "risks-shopify-topics";
  id?: string | number;
  items?: readonly {
    topicId: string;
    label: string;
    heading: string;
    introParagraphs?: readonly { text: string }[];
    paragraphs?: readonly { text: string }[];
    bullets?: readonly { label: string; text: string }[];
    closingParagraphs?: readonly { text: string }[];
  }[];
}

export interface BlockDesignReasons {
  __component?: string;
  blockType?: "design-reasons";
  id?: string | number;
  title: string;
  description: string;
  items?: readonly {
    title: string;
    description: string;
  }[];
}

export interface BlockWhiteLabelServices {
  __component?: string;
  blockType?: "white-label-services";
  id?: string | number;
  eyebrow?: string;
  title: string;
  description?: string;
  idPrefix?: string;
  showCta?: boolean;
  ctaLabel?: string;
  services?: readonly {
    title: string;
    description: string;
    icon?: CmsMedia;
    iconSrc?: string;
    href?: string;
    linkLabel?: string;
  }[];
}

export interface BlockWhiteLabelStats {
  __component?: string;
  blockType?: "white-label-stats";
  id?: string | number;
  stats?: readonly {
    value: string;
    label: string;
  }[];
}

export interface BlockWhiteLabelWhy {
  __component?: string;
  blockType?: "white-label-why";
  id?: string | number;
  eyebrow?: string;
  title: string;
  reasons?: readonly {
    title: string;
    description: string;
  }[];
}

export interface BlockShopifyB2bSmartB2b {
  __component?: string;
  blockType?: "b2b-smart-b2b";
  id?: string | number;
  sectionId?: string;
  eyebrow?: string;
  heading: string;
  paragraphs?: readonly (string | { text?: string })[];
  features?: readonly (string | { text?: string })[];
  buttons?: readonly {
    label: string;
    href: string;
    ariaLabel?: string;
  }[];
  meta?: readonly (string | { text?: string })[];
  image?: CmsMedia;
  imageSrc?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
}

export interface BlockVerifiedKnowledge {
  __component?: string;
  blockType?: "verified-knowledge";
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  items?: readonly {
    title: string;
    description: string;
    icon?: CmsMedia;
    iconSrc?: string;
    iconAlt?: string;
  }[];
}

export interface BlockCertifiedAgencySupport {
  __component?: string;
  blockType?: "certified-agency-support";
  id?: string | number;
  eyebrow?: string;
  heading: string;
  paragraphs?: readonly (string | { text?: string })[];
  items?: readonly {
    title: string;
    description: string;
  }[];
}

export interface BlockCertifiedServices {
  __component?: string;
  blockType?: "certified-services";
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  items?: readonly {
    eyebrow?: string;
    title: string;
    description: string;
  }[];
}

export interface BlockShopifyCroRevenueImpact {
  __component?: string;
  blockType?: "cro-revenue-impact";
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  beforeBadge?: string;
  beforeMetrics?: readonly {
    label: string;
    value: string;
    icon?: CmsMedia;
    iconSrc?: string;
    alt?: string;
  }[];
  beforeTotalLabel?: string;
  beforeTotalValue?: string;
  afterBadge?: string;
  afterMetrics?: readonly {
    label: string;
    value: string;
    icon?: CmsMedia;
    iconSrc?: string;
    alt?: string;
  }[];
  afterTotalLabel?: string;
  afterTotalValue?: string;
  footerText?: string;
  footerHighlight?: string;
  footerSuffix?: string;
}

export interface BlockShopifyCroServices {
  __component?: string;
  blockType?: "cro-services";
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  items?: readonly {
    title: string;
    description: string;
    icon?: CmsMedia;
    iconSrc?: string;
    alt?: string;
  }[];
}

export interface BlockShopifyCroProcess {
  __component?: string;
  blockType?: "cro-process";
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  steps?: readonly {
    number?: string;
    title: string;
    description: string;
    icon?: CmsMedia;
    iconSrc?: string;
  }[];
}

export interface BlockShopifyCroWhy {
  __component?: string;
  blockType?: "cro-why";
  id?: string | number;
  eyebrow?: string;
  heading: string;
  paragraphs?: readonly (string | { text?: string })[];
  points?: readonly (string | { text?: string })[];
  tagline?: string;
  removeTopPadding?: boolean;
}

export interface BlockShopifyCroEngagement {
  __component?: string;
  blockType?: "cro-engagement";
  id?: string | number;
  heading: string;
  items?: readonly {
    title: string;
    description: string;
    icon?: CmsMedia;
    iconSrc?: string;
    alt?: string;
    features?: readonly (string | { text?: string })[];
    ctaLabel: string;
    ctaHref: string;
  }[];
}

export interface BlockShopifyTeamBehindIt {
  __component?: string;
  blockType?: "team-behind-it";
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  cards?: readonly {
    title: string;
    description: string;
  }[];
  hideCtas?: boolean;
  primaryCta?: {
    label?: string;
    href?: string;
  };
  secondaryCta?: {
    label?: string;
    href?: string;
    variant?: "outline" | "arrowLink";
  };
}

export interface BlockHowAgenciesUse {
  __component?: string;
  blockType?: "how-agencies-use";
  id?: string | number;
  eyebrow?: string;
  heading: string;
  description?: string;
  cards?: readonly {
    tag: string;
    heading: string;
    description: string;
    pill: string;
    ctaLabel: string;
    ctaHref: string;
  }[];
}

export interface BlockAboutTeam {
  __component?: string;
  blockType?: "about-team";
  id?: string | number;
  keyManagers?: readonly {
    name: string;
    role: string;
    image?: CmsMedia;
    imageSrc?: string;
    alt?: string;
  }[];
  departmentLeaders?: readonly {
    name: string;
    role: string;
    image?: CmsMedia;
    imageSrc?: string;
    alt?: string;
  }[];
}

export interface BlockOurWorkCaseStudies {
  __component?: string;
  blockType?: "our-work-case-studies";
  id?: string | number;
  eyebrow?: string;
  title: string;
  description?: string;
  viewCaseStudyLabel?: string;
  items?: readonly {
    slug: string;
    category: string;
    industry?: string;
    title: string;
    excerpt?: string;
    chips?: readonly (string | { text?: string })[];
    image?: CmsMedia;
    imageSrc?: string;
    imageAlt?: string;
  }[];
}

export interface BlockResourcesBlog {
  __component?: string;
  blockType?: "resources-blog";
  id?: string | number;
  title: string;
  articles?: readonly {
    title: string;
    href: string;
    image?: CmsMedia;
    imageSrc?: string;
    width?: number;
    height?: number;
    date: string;
    displayDate: string;
    category?: string;
    categoryHref?: string;
  }[];
}

export interface BlockResourcesStory {
  __component?: string;
  blockType?: "resources-story";
  id?: string | number;
  title: string;
  subtitle?: string;
  paragraphs?: readonly (string | { text?: string })[];
  videoId?: string;
  videoTitle?: string;
  poster?: CmsMedia;
  posterSrc?: string;
  videoPosterAlt?: string;
  overlay?: CmsMedia;
  overlaySrc?: string;
  starIcon?: CmsMedia;
  starIconSrc?: string;
  reviews?: readonly {
    name: string;
    href: string;
    reviews: string;
    rating: string;
    logo?: CmsMedia;
    logoSrc?: string;
    logoWidth?: number;
    logoHeight?: number;
    logoClassName?: string;
  }[];
}

export interface BlockResourcesTrust {
  __component?: string;
  blockType?: "resources-trust";
  id?: string | number;
  title: string;
  description?: string;
  stats?: readonly {
    value: number;
    suffix?: string;
    label: string;
  }[];
}

export interface BlockBookDiscoveryCall {
  __component?: string;
  blockType?: "book-discovery-call";
  id?: string | number;
  eyebrow?: string;
  title: string;
  description?: string;
  host?: {
    name?: string;
    role?: string;
    image?: CmsMedia;
    imageSrc?: string;
    imageAlt?: string;
  };
  benefits?: readonly {
    icon: string;
    title: string;
    description: string;
  }[];
  calendar?: {
    heading?: string;
    details?: string;
    iframeTitle?: string;
    src?: string;
  };
}

export interface BlockSiteMap {
  __component?: string;
  blockType?: string;
  id?: string | number;
  title?: string;
  checkIcon?: CmsMedia;
  checkIconSrc?: string;
  links?: readonly {
    label: string;
    href: string;
    children?: readonly {
      label: string;
      href: string;
    }[];
  }[];
}

export interface BlockPrivacyPolicy {
  __component?: string;
  blockType?: "privacy-policy";
  id?: string | number;
  heroTitle: string;
  sections?: readonly {
    title: string;
    level?: "2" | "3";
    paragraphs?: readonly (string | { text?: string })[];
    items?: readonly {
      parts?: readonly {
        text: string;
        strong?: boolean;
      }[];
    }[];
  }[];
  contactLabels?: {
    email?: string;
    phone?: string;
    address?: string;
  };
  contact?: {
    name?: string;
    email?: string;
    phone?: string;
    phoneHref?: string;
    address?: string;
    addressHref?: string;
  };
}

export interface BlockTermsOfService {
  __component?: string;
  blockType?: "terms-of-service";
  id?: string | number;
  heroTitle: string;
  intro: string;
  sections?: readonly {
    title: string;
    paragraphs?: readonly (string | { text?: string })[];
    items?: readonly (string | { text?: string })[];
    closingParagraphs?: readonly (string | { text?: string })[];
  }[];
  contactEmail: string;
}

export interface BlockThankYou {
  __component?: string;
  blockType?: "thank-you";
  id?: string | number;
  variant?: "thank-you" | "newyork";
  buttonPlacement?: "above-contact" | "below-contact";
  heading: string;
  descriptionLine1: string;
  descriptionLine2: string;
  homeCta?: {
    label?: string;
    href?: string;
  };
  hideHomeCta?: boolean;
  ctaCard?: {
    title?: string;
    description?: string;
    ctaLabel?: string;
    ctaHref?: string;
  };
  contactPhone?: {
    label?: string;
    href?: string;
    icon?: CmsMedia;
    iconSrc?: string;
    iconAlt?: string;
  };
  contactEmail?: {
    label?: string;
    href?: string;
    icon?: CmsMedia;
    iconSrc?: string;
    iconAlt?: string;
  };
}

export interface BlockNationalLocations {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string | null;
  heading: string;
  description?: string | null;
  sectionId?: string | null;
  locations?: readonly {
    region: string;
    label: string;
    href: string;
  }[];
}

export interface BlockPartnerCheckHero {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow: string;
  title: string;
  titleHighlight?: string;
  subtitle: string;
  lead: string;
  ctaLabel: string;
  ctaHref: string;
  ctaNote?: string;
  cardHeaderLeft: string;
  cardHeaderRight: string;
  scrollTargetId: string;
  checks?: readonly {
    eyebrow: string;
    badge?: string;
    titlePrefix: string;
    titleAccent?: string;
    titleSuffix?: string;
    linkLabel: string;
    href: string;
    ariaLabel?: string;
    interactive?: boolean;
  }[];
}

export interface BlockPortfolioMarquee {
  __component?: string;
  blockType?: string;
  id?: string | number;
  sectionId?: string;
  eyebrow: string;
  heading: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  items?: readonly {
    name: string;
    technology: string;
    location: string;
    highlightLocation?: boolean;
    href: string;
    image?: CmsMedia;
    imageSrc?: string;
    imageAlt: string;
    width?: number;
    height?: number;
  }[];
}

export interface BlockPartnerTierComparison {
  __component?: string;
  blockType?: string;
  id?: string | number;
  sectionId: string;
  eyebrow: string;
  heading: string;
  headingHighlight?: string;
  subheading: string;
  subheadingHighlight?: string;
  descriptionParts: {
    beforeBold1: string;
    bold1: string;
    between: string;
    bold2: string;
    afterBold2: string;
  };
  rows?: readonly {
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
  }[];
  note: string;
}

export interface BlockTimezoneTradeoffs {
  __component?: string;
  blockType?: string;
  id?: string | number;
  sectionId: string;
  eyebrow: string;
  heading: string;
  headingHighlight?: string;
  description: string;
  giveUpColumnLabel: string;
  insteadColumnLabel: string;
  rows?: readonly {
    giveUp: string;
    insteadTitle: string;
    insteadDescription: string;
  }[];
}

export interface BlockFixedPriceCapabilities {
  __component?: string;
  blockType?: string;
  id?: string | number;
  sectionId: string;
  eyebrow: string;
  heading: string;
  headingHighlight?: string;
  chips?: readonly (string | { label: string })[];
  descriptionParts: {
    beforeBold: string;
    bold: string;
    afterBold: string;
  };
  ctaLabel: string;
  ctaHref: string;
}

export interface BlockSampleTask {
  __component?: string;
  blockType?: string;
  id?: string | number;
  sectionId: string;
  eyebrow: string;
  headingLine1: string;
  headingHighlight?: string;
  steps?: readonly {
    number: string;
    title: string;
    description: string;
  }[];
  trustPoints?: readonly (string | { label: string })[];
  cardTitle: string;
  thankYouHeading: string;
  thankYouDescription: string;
  redirectHref: string;
  pageName: string;
}

export type CmsSectionBlock =
  | BlockServiceHero
  | BlockBrandPartners
  | BlockFaqAccordion
  | BlockCtaBanner
  | BlockTestimonialsCarousel
  | BlockServicesGrid
  | BlockPortfolioShowcase
  | BlockProofStats
  | BlockProcessTimeline
  | BlockPricingTable
  | BlockAboutTimeline
  | BlockAboutFounders
  | BlockLifeGallery
  | BlockOurWorkProjects
  | BlockHoursComparison
  | BlockCroBarriers
  | BlockEvaluationFramework
  | BlockWhiteLabelDelivery
  | BlockB2bArchitecture
  | BlockResourcesHub
  | BlockThemeFeaturesBanner
  | BlockAiEmpoweredDelivery
  | BlockShopifyPlusAgencySplit
  | BlockCommerceSolutionsAccordion
  | BlockSelectedWorkVideo
  | BlockInsightsBlogGrid
  | BlockCredentialTabs
  | BlockPartnerDirectoryProof
  | BlockShopifyCroAssessment
  | BlockShopifySupportScenarios
  | BlockAboutStory
  | BlockAboutValues
  | BlockLifeCultureHiring
  | BlockCareerOpportunities
  | BlockShopifyHoursTasks
  | BlockMobileAppComparison
  | BlockSeoSafeMigration
  | BlockThemeCustomizationApproach
  | BlockMigrationProcess
  | BlockIndustryCustomDevelopment
  | BlockShopifyAppBenefits
  | BlockShopifyMobileAppDtc
  | BlockShopifyMobileAppExperience
  | BlockMobileAppWork
  | BlockTextBox
  | BlockCityContactCta
  | BlockArchitecturePatterns
  | BlockTechKeywords
  | BlockShopifyAppsDirectory
  | BlockRisksShopifyTopics
  | BlockDesignReasons
  | BlockWhiteLabelServices
  | BlockWhiteLabelStats
  | BlockWhiteLabelWhy
  | BlockShopifyB2bSmartB2b
  | BlockVerifiedKnowledge
  | BlockCertifiedAgencySupport
  | BlockCertifiedServices
  | BlockShopifyCroRevenueImpact
  | BlockShopifyCroServices
  | BlockShopifyCroProcess
  | BlockShopifyCroWhy
  | BlockShopifyCroEngagement
  | BlockShopifyTeamBehindIt
  | BlockHowAgenciesUse
  | BlockContactHero
  | BlockContactForm
  | BlockForm
  | BlockContactOffices
  | BlockContactDetails
  | BlockRequestQuoteHero
  | BlockCareerApply
  | BlockAboutTeam
  | BlockOurWorkCaseStudies
  | BlockResourcesBlog
  | BlockResourcesStory
  | BlockResourcesTrust
  | BlockBookDiscoveryCall
  | BlockSiteMap
  | BlockPrivacyPolicy
  | BlockTermsOfService
  | BlockThankYou
  | BlockNationalLocations
  | BlockPartnerCheckHero
  | BlockPortfolioMarquee
  | BlockPartnerTierComparison
  | BlockTimezoneTradeoffs
  | BlockFixedPriceCapabilities
  | BlockSampleTask
  | BlockCaseStudiesArchive
  | BlockBlogsArchive;

export interface BlockCaseStudiesArchive {
  __component?: string;
  blockType?: string;
  id?: string | number;
  eyebrow?: string;
  heading?: string;
  description?: string;
  technologies?: readonly { label: string; id?: string }[];
  industries?: readonly { label: string; id?: string }[];
  ui?: {
    searchPlaceholder?: string;
    allTechnologies?: string;
    allIndustries?: string;
    clearFilters?: string;
    viewCaseStudy?: string;
    empty?: string;
  };
}

export interface BlockBlogsArchive {
  __component?: string;
  blockType?: string;
  id?: string | number;
  heroTitle?: string;
  allCategoryLabel?: string;
  categoriesLabel?: string;
  categories?: readonly {
    label: string;
    value: BlogArchiveCategoryValue;
    id?: string;
  }[];
  search?: {
    label?: string;
    placeholder?: string;
    submitLabel?: string;
    noResults?: string;
  };
  paginationLabel?: string;
}

// ---------------------------------------------------------------------------
// BlockRenderer Component
// ---------------------------------------------------------------------------

export interface BlockRendererProps {
  sections?: readonly CmsSectionBlock[] | null;
  testimonials?: readonly HappyClientTestimonialItem[];
  caseStudiesItems?: readonly CaseStudyItem[];
  blogsArchiveProps?: {
    allArticles: readonly BlogArchiveArticle[];
    query: string;
    activeCategory?: BlogArchiveCategoryValue;
    currentPage: number;
  };
}

export interface BlockRenderContext extends Omit<BlockRendererProps, "sections"> {
  blockKey: string;
  shouldRemoveTopPadding: boolean;
  shouldAddBottomPadding?: boolean;
}
