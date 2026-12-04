export type CaseStudiesListingUiCopy = {
  empty: string;
  loadingMore: string;
  searchLabel: string;
  searchPlaceholder: string;
  allTechnologies: string;
  allIndustries: string;
  clearFilters: string;
  viewCaseStudy: string;
};

export const caseStudiesUiCopy = {
  empty: "No Case Study Found!",
  loadingMore: "Loading more case studies…",
  searchLabel: "Search case studies",
  searchPlaceholder: "Search case studies…",
  allTechnologies: "All Technologies",
  allIndustries: "All Industries",
  clearFilters: "Clear all filters",
  viewCaseStudy: "view Case study",
  goBack: "Go back",
  colors: "Colors",
  typeface: "Typeface",
  visitWebsite: "Visit Website",
  downloadAppStore: "Download on the App Store",
  downloadGooglePlay: "Get it on Google Play",
  appStoreBadgeSrc: "/assets/icons/download-app-store.svg",
  playStoreBadgeSrc: "/assets/icons/download-google-play.svg",
  exploreCaseStudy: "explore case study",
  exploreCaseStudyAriaLabel: "View Our Work",
  facts: {
    project: "Project",
    industry: "Industry",
    technology: "Technology",
    location: "Location",
  },
  keyMetricsHeading: "Key Metrics / Project Facts",
  challengeEyebrow: "Client Challenge / Objective",
  challengeHeading: "What the Project Needed to Solve",
  solutionsEyebrow: "Our Solution",
  solutionsHeading: "How We Approached the Project",
  platformArchitectureEyebrow: "Platform Architecture",
  coreRuleLabel: "Core rule:",
  architectureArrow: "↕",
  featuresEyebrow: "Key Features",
  featuresHeading: "Key Features Delivered",
  performanceSecurityEyebrow: "Performance & Security",
  teamProcessEyebrow: "Team & Process",
  deliveryEyebrow: "Key Features",
  deliveryHeading: "Project Delivery & Technology",
  serviceDelivered: "Service Delivered",
  projectTakeawayEyebrow: "Project Takeaway",
  relatedEyebrow: "RELATED CASE STUDIES",
  relatedHeading: "Explore Our Client Case Studies",
  relatedDescription:
    "See how Dynamic Dreamz approaches Shopify and Shopify Plus requirements across redesigns, custom commerce, integrations and long-term development partnerships.",
  showing: "Showing",
  project: "project",
  projects: "projects",
} as const;
