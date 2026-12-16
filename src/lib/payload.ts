import type { Metadata } from "next";
import { cache } from "react";
import { unstable_cache } from "next/cache";
import { getPayload } from "payload";
import config from "@payload-config";
import {
  primaryNavigation,
  footerNavigation,
  type PrimaryNavigationGroup,
  type NavigationGroup,
} from "@/data/navigation";
import type { FooterAwardItem, FooterLinkItem } from "@/components/layout/Footer";
import type { ThankYouPageContent } from "@/components/sections/thank-you-page";
import type {
  Post,
  CaseStudy,
  Page,
  CaseStudiesPage as PayloadCaseStudiesPageDoc,
  BlogsPage as PayloadBlogsPageDoc,
  NotFoundPage as PayloadNotFoundPageDoc,
  Navigation,
  Media,
  Testimonial,
} from "@/types/payload-types";
import type { CmsSectionBlock } from "@/components/RenderBlocks";
import {
  BLOG_PLACEHOLDER_IMAGE,
  BLOG_PLACEHOLDER_IMAGE_HEIGHT,
  BLOG_PLACEHOLDER_IMAGE_WIDTH,
  blogsMetadataCopy,
  blogsPageContent,
  filterBlogArchiveArticlesList,
  type BlogArchiveArticle,
  type BlogArchiveCategoryValue,
} from "@/content/blogs";
import { caseStudiesBrandLogos } from "@/content/brands";
import {
  caseStudiesBrandSection,
  caseStudiesContent,
} from "@/content/case-studies";
import { caseStudiesUiCopy, type CaseStudiesUiCopy } from "@/content/case-studies-ui";
import { notFoundCopy } from "@/content/common";
import { proofLogos as defaultProofLogos, showcaseImages as defaultShowcaseImages } from "@/content/home";
import { notFoundMetadata, pageSeo, type PageSeoConfig } from "@/data/seo";
import type {
  BlogPostDetail,
  BlogPostNavigationItem,
  BlogContentBlock,
} from "@/types/blog-post";
import { blogDetailUiCopy, type BlogDetailUiCopy } from "@/content/blog-post-details";
import {
  blogPostChronologicalNavItems,
  resolveBlogPostNavigation,
} from "@/content/blog-post-navigation";
import { resolveBlogContentTables } from "@/content/blog-table-styles";
import { getCaseStudyBySlug } from "@/content/case-study-details";
import {
  formatCaseStudyRoutePath,
  getCaseStudySlugLookupCandidates,
  normalizeCaseStudySlug,
} from "@/lib/case-study-slug";
import {
  getCaseStudyCacheTag,
  getPageCacheTag,
  getPostCacheTag,
} from "@/lib/cache-tags";
import { formatLongDisplayDate, normalizeIsoDateOnly } from "@/lib/date";
import { formatPageRoutePath, getPageSlugLookupCandidates } from "@/lib/page-slug";
import { stripMarkdownFormatting } from "@/lib/text-formatting";
import type {
  CaseStudyDetail,
  CaseStudyItem,
  CaseStudyRelatedItem,
} from "@/types/case-study";
import type { HappyClientTestimonialItem } from "@/components/sections/happy-client-card";
import caseStudiesItemsJson from "@/content/case-studies-items.json";

const getCachedPayloadNavigation = unstable_cache(
  async () => {
    const payload = await getPayload({ config });
    return await payload.findGlobal({ slug: "navigation", depth: 2 });
  },
  ["payload-navigation"],
  { tags: ["navigation"], revalidate: 3600 },
);

export const getPayloadNavigation = cache(async function getPayloadNavigation() {
  try {
    return await getCachedPayloadNavigation();
  } catch (err) {
    console.warn("Payload getPayloadNavigation warning:", err);
    return null;
  }
});

const getCachedPayloadSiteSettings = unstable_cache(
  async () => {
    const payload = await getPayload({ config });
    return await payload.findGlobal({ slug: "site-settings" });
  },
  ["payload-site-settings"],
  { tags: ["site-settings"], revalidate: 3600 },
);

export const getPayloadSiteSettings = cache(async function getPayloadSiteSettings() {
  try {
    return await getCachedPayloadSiteSettings();
  } catch (err) {
    console.warn("Payload getPayloadSiteSettings warning:", err);
    return null;
  }
});

const getCachedPayloadCaseStudiesPage = unstable_cache(
  async () => {
    const payload = await getPayload({ config });
    return await payload.findGlobal({ slug: "case-studies-page", depth: 2 });
  },
  ["payload-case-studies-page"],
  { tags: ["case-studies-page"], revalidate: 3600 },
);

export const getPayloadCaseStudiesPage = cache(
  async function getPayloadCaseStudiesPage(): Promise<PayloadCaseStudiesPageDoc | null> {
    try {
      return await getCachedPayloadCaseStudiesPage();
    } catch (err) {
      console.warn("Payload getPayloadCaseStudiesPage warning:", err);
      return null;
    }
  },
);

const getCachedPayloadBlogsPage = unstable_cache(
  async () => {
    const payload = await getPayload({ config });
    return await payload.findGlobal({ slug: "blogs-page", depth: 2 });
  },
  ["payload-blogs-page"],
  { tags: ["blogs-page"], revalidate: 3600 },
);

export const getPayloadBlogsPage = cache(
  async function getPayloadBlogsPage(): Promise<PayloadBlogsPageDoc | null> {
    try {
      return await getCachedPayloadBlogsPage();
    } catch (err) {
      console.warn("Payload getPayloadBlogsPage warning:", err);
      return null;
    }
  },
);

const getCachedPayloadNotFoundPage = unstable_cache(
  async () => {
    const payload = await getPayload({ config });
    return await payload.findGlobal({ slug: "not-found-page", depth: 2 });
  },
  ["payload-not-found-page"],
  { tags: ["not-found-page"], revalidate: 3600 },
);

export const getPayloadNotFoundPage = cache(
  async function getPayloadNotFoundPage(): Promise<PayloadNotFoundPageDoc | null> {
    try {
      return await getCachedPayloadNotFoundPage();
    } catch (err) {
      console.warn("Payload getPayloadNotFoundPage warning:", err);
      return null;
    }
  },
);

const INTERNAL_FILE_EXTENSION_PATTERN = /\.[a-zA-Z0-9]+$/;

function normalizeInternalHref(href: string): string {
  const trimmed = href.trim();
  if (!trimmed || trimmed === "/" || !trimmed.startsWith("/") || trimmed.startsWith("//")) {
    return trimmed;
  }
  const suffixIndex = trimmed.search(/[?#]/);
  const pathname = suffixIndex === -1 ? trimmed : trimmed.slice(0, suffixIndex);
  const suffix = suffixIndex === -1 ? "" : trimmed.slice(suffixIndex);
  if (INTERNAL_FILE_EXTENSION_PATTERN.test(pathname) || pathname.endsWith("/")) {
    return trimmed;
  }
  return `${pathname}/${suffix}`;
}

export function adaptPayloadNavToPrimary(
  headerNav?: Navigation["headerNav"],
): PrimaryNavigationGroup[] {
  if (!headerNav || !Array.isArray(headerNav) || headerNav.length === 0) {
    return primaryNavigation;
  }

  return headerNav.map((group) => {
    const groupSlug = group.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const localMatch = primaryNavigation.find(
      (g) => g.slug === groupSlug || g.label.toLowerCase() === group.title.toLowerCase(),
    );

    const subItems = group.subItems;
    const items =
      subItems && subItems.length > 0
        ? subItems.map((item) => {
            const normalizedHref = normalizeInternalHref(item.href);
            const localItem = localMatch?.items.find(
              (li) => li.href === normalizedHref || li.label.toLowerCase() === item.label.toLowerCase(),
            );
            const uploadedIcon = resolveMediaUrl(item.icon);
            const fallbackIconSrc =
              item.iconSrc ||
              localItem?.icon?.src ||
              "/assets/navigation/header/shopify-development.svg";
            return {
              label: item.label,
              href: normalizedHref,
              description: item.description || localItem?.description || "",
              badge: item.badge || localItem?.badge,
              ctaLabel: item.ctaLabel || localItem?.ctaLabel,
              icon: {
                src: uploadedIcon || fallbackIconSrc,
                width: resolveMediaWidth(item.icon, localItem?.icon?.width ?? 20) || 20,
                height: resolveMediaHeight(item.icon, localItem?.icon?.height ?? 20) || 20,
              },
            };
          })
        : localMatch?.items || [];

    const parsedColumns = Number(group.columns);
    const columns: 1 | 2 | 3 =
      parsedColumns === 1 || parsedColumns === 2 || parsedColumns === 3
        ? parsedColumns
        : localMatch?.columns || 2;
    const variant: "default" | "work" =
      group.variant === "work" || group.variant === "default"
        ? group.variant
        : localMatch?.variant || "default";
    const promoData = group.promo?.title
      ? {
          title: group.promo.title,
          details: group.promo.details || "",
          ctaLabel: group.promo.ctaLabel || "",
          ctaHref: group.promo.ctaHref ? normalizeInternalHref(group.promo.ctaHref) : "",
        }
      : localMatch?.promo;

    return {
      label: group.title,
      slug: localMatch?.slug || groupSlug,
      columns,
      variant,
      items,
      promo: promoData,
    };
  });
}

export function adaptPayloadHeaderChrome(navData?: Navigation | null): {
  logo: string | null;
  logoAlt?: string;
  ctaLabel: string | null;
  ctaHref: string | null;
  contactLabel: string | null;
  contactHref: string | null;
} {
  const logo = resolveMediaUrl(navData?.headerLogo) || null;
  const logoAlt =
    navData?.headerLogoAlt?.trim() ||
    resolveMediaAlt(navData?.headerLogo, "") ||
    undefined;
  const ctaLabel = navData?.headerCta?.label?.trim() || null;
  const rawCtaHref = navData?.headerCta?.href?.trim();
  const ctaHref = rawCtaHref
    ? rawCtaHref.startsWith("/")
      ? normalizeInternalHref(rawCtaHref)
      : rawCtaHref
    : null;
  const contactLabel = navData?.headerContactLink?.label?.trim() || null;
  const rawContactHref = navData?.headerContactLink?.href?.trim();
  const contactHref = rawContactHref
    ? rawContactHref.startsWith("/")
      ? normalizeInternalHref(rawContactHref)
      : rawContactHref
    : null;

  return {
    logo,
    logoAlt,
    ctaLabel,
    ctaHref,
    contactLabel,
    contactHref,
  };
}

export function adaptPayloadFooterAwards(
  awards?: Navigation["footerAwards"],
): FooterAwardItem[] | null {
  if (!awards || !Array.isArray(awards) || awards.length === 0) {
    return null;
  }

  const resolved = awards
    .map((item): FooterAwardItem | null => {
      const src = resolveMediaUrl(item.logo) || item.src || "";
      if (!src) return null;
      const explicitWidth =
        typeof item.width === "number" && item.width > 0 ? item.width : undefined;
      const explicitHeight =
        typeof item.height === "number" && item.height > 0 ? item.height : undefined;
      return {
        src,
        alt: resolveMediaAlt(item.logo, item.alt) || item.alt,
        href: item.href,
        width: explicitWidth ?? resolveMediaWidth(item.logo, 140) ?? 140,
        height: explicitHeight ?? resolveMediaHeight(item.logo, 44) ?? 44,
      };
    })
    .filter((item): item is FooterAwardItem => Boolean(item));

  return resolved.length > 0 ? resolved : null;
}

export function adaptPayloadFooterColumns(
  footerColumns?: Navigation["footerColumns"],
): NavigationGroup[] {
  if (!footerColumns || !Array.isArray(footerColumns) || footerColumns.length === 0) {
    return footerNavigation;
  }

  return footerColumns.map((col, idx) => {
    const localMatch =
      footerNavigation[idx] ||
      footerNavigation.find((g) => g.label.toLowerCase() === col.title.toLowerCase());

    const links =
      col.links && col.links.length > 0
        ? col.links.map((link) => ({
            label: link.label,
            href: normalizeInternalHref(link.href),
          }))
        : localMatch?.links || [];

    return {
      label: col.title || localMatch?.label || `Column ${idx + 1}`,
      links,
    };
  });
}

export function adaptPayloadFooterBottomLinks(
  footerBottomLinks?: Navigation["footerBottomLinks"],
): FooterLinkItem[] | null {
  if (
    !footerBottomLinks ||
    !Array.isArray(footerBottomLinks) ||
    footerBottomLinks.length === 0
  ) {
    return null;
  }

  return footerBottomLinks.map((link) => ({
    label: link.label,
    href: normalizeInternalHref(link.href),
  }));
}

export type AdaptedCaseStudiesPageData = {
  sections: readonly CmsSectionBlock[];
  seoConfig: PageSeoConfig;
  updatedAt?: string;
};

const defaultCaseStudiesSections: readonly CmsSectionBlock[] = [
  {
    blockType: "service-hero",
    variant: "our-work",
    showcaseLayout: "caseStudiesLive",
    hideShowcaseOnMobile: false,
    eyebrow: caseStudiesContent.hero.eyebrow,
    title: caseStudiesContent.hero.title,
    description: caseStudiesContent.hero.description,
    primaryCta: caseStudiesContent.hero.primaryCta,
    secondaryCta: caseStudiesContent.hero.secondaryCta,
    showcaseImages: defaultShowcaseImages.map((img) => ({
      src: img.src,
      alt: img.alt,
      width: img.width ?? 548,
      height: img.height ?? 323,
    })),
    badges: defaultProofLogos.map((logo) => ({
      src: logo.src,
      alt: logo.alt,
      href: logo.href,
      width: logo.width ?? 136,
      height: logo.height ?? 44,
    })),
  },
  {
    blockType: "brand-partners",
    variant: "grid",
    density: "compact",
    mobileSpacing: "standard",
    showHeading: true,
    slug: caseStudiesBrandSection.slug,
    heading: caseStudiesBrandSection.heading,
    brands: caseStudiesBrandLogos.map((logo) => ({
      src: logo.src,
      alt: logo.alt,
      href: logo.href,
      width: logo.width ?? 140,
      height: logo.height ?? 40,
    })),
  },
  {
    blockType: "case-studies-archive",
    eyebrow: caseStudiesContent.sectionTitle.eyebrow,
    heading: caseStudiesContent.sectionTitle.heading,
    description: caseStudiesContent.sectionTitle.description,
    technologies: caseStudiesContent.filter.technologies.map((label) => ({ label })),
    industries: caseStudiesContent.filter.industries.map((label) => ({ label })),
    ui: caseStudiesUiCopy,
  },
];

export function adaptPayloadCaseStudiesPage(
  doc?: PayloadCaseStudiesPageDoc | null,
): AdaptedCaseStudiesPageData {
  const baseSeo = pageSeo.caseStudies;

  const seoKeywords = (doc?.seo?.keywords ?? [])
    .map((k) => k.keyword?.trim())
    .filter(Boolean);
  const metaImageUrl = resolveMediaUrl(doc?.seo?.metaImage);
  const seoImage = metaImageUrl
    ? {
        path: metaImageUrl,
        width: resolveMediaWidth(doc?.seo?.metaImage, baseSeo.image.width) || baseSeo.image.width,
        height: resolveMediaHeight(doc?.seo?.metaImage, baseSeo.image.height) || baseSeo.image.height,
        alt:
          doc?.seo?.metaImageAlt?.trim() ||
          resolveMediaAlt(doc?.seo?.metaImage, doc?.seo?.metaTitle || baseSeo.title) ||
          baseSeo.image.alt,
      }
    : {
        ...baseSeo.image,
        alt: doc?.seo?.metaImageAlt?.trim() || baseSeo.image.alt,
      };

  const cmsSections =
    doc?.sections && doc.sections.length > 0
      ? (doc.sections as unknown as readonly CmsSectionBlock[])
      : defaultCaseStudiesSections;

  return {
    sections: cmsSections,
    seoConfig: {
      ...baseSeo,
      title: doc?.seo?.metaTitle?.trim() || baseSeo.title,
      description: doc?.seo?.metaDescription?.trim() || baseSeo.description,
      keywords: seoKeywords.length > 0 ? seoKeywords : [...baseSeo.keywords],
      modifiedTime: doc?.updatedAt || baseSeo.modifiedTime,
      image: seoImage,
    },
    updatedAt: doc?.updatedAt || undefined,
  };
}

export function adaptPayloadNotFoundPage(
  doc?: PayloadNotFoundPageDoc | null,
): { content: ThankYouPageContent; metadata: Metadata } {
  const illWidth =
    typeof doc?.illustration?.width === "number" && doc.illustration.width > 0
      ? doc.illustration.width
      : undefined;
  const illHeight =
    typeof doc?.illustration?.height === "number" && doc.illustration.height > 0
      ? doc.illustration.height
      : undefined;

  const rawHomeHref = doc?.homeCta?.href?.trim() || notFoundCopy.homeCta.href;
  const homeHref = rawHomeHref.startsWith("/")
    ? normalizeInternalHref(rawHomeHref)
    : rawHomeHref;

  const content: ThankYouPageContent = {
    heading: doc?.heading?.trim() || notFoundCopy.heading,
    illustration: {
      src:
        resolveMediaUrl(doc?.illustration?.image) ||
        notFoundCopy.illustration.src,
      alt:
        doc?.illustration?.alt?.trim() ||
        resolveMediaAlt(doc?.illustration?.image, "") ||
        notFoundCopy.illustration.alt,
      width:
        illWidth ??
        resolveMediaWidth(doc?.illustration?.image, notFoundCopy.illustration.width) ??
        notFoundCopy.illustration.width,
      height:
        illHeight ??
        resolveMediaHeight(doc?.illustration?.image, notFoundCopy.illustration.height) ??
        notFoundCopy.illustration.height,
    },
    descriptionLine1:
      doc?.descriptionLine1?.trim() || notFoundCopy.descriptionLine1,
    descriptionLine2: doc?.descriptionLine2?.trim() || undefined,
    homeCta: {
      label: doc?.homeCta?.label?.trim() || notFoundCopy.homeCta.label,
      href: homeHref || "/",
    },
    contactHeading:
      doc?.contactHeading?.trim() || notFoundCopy.contactHeading,
    contact: {
      phone: {
        label:
          doc?.contact?.phone?.label?.trim() || notFoundCopy.contact.phone.label,
        href:
          doc?.contact?.phone?.href?.trim() || notFoundCopy.contact.phone.href,
        icon:
          resolveMediaUrl(doc?.contact?.phone?.icon) ||
          notFoundCopy.contact.phone.icon,
        iconAlt:
          doc?.contact?.phone?.iconAlt?.trim() ||
          resolveMediaAlt(doc?.contact?.phone?.icon, "") ||
          notFoundCopy.contact.phone.iconAlt,
      },
      email: {
        label:
          doc?.contact?.email?.label?.trim() || notFoundCopy.contact.email.label,
        href:
          doc?.contact?.email?.href?.trim() || notFoundCopy.contact.email.href,
        icon:
          resolveMediaUrl(doc?.contact?.email?.icon) ||
          notFoundCopy.contact.email.icon,
        iconAlt:
          doc?.contact?.email?.iconAlt?.trim() ||
          resolveMediaAlt(doc?.contact?.email?.icon, "") ||
          notFoundCopy.contact.email.iconAlt,
      },
    },
  };

  const metaTitle = doc?.seo?.metaTitle?.trim();
  const metaDescription = doc?.seo?.metaDescription?.trim();

  return {
    content,
    metadata: {
      ...notFoundMetadata,
      ...(metaTitle ? { title: { absolute: metaTitle } } : {}),
      ...(metaDescription ? { description: metaDescription } : {}),
      robots: {
        index: false,
        follow: false,
      },
    },
  };
}

export type AdaptedBlogsPageData = {
  sections: readonly CmsSectionBlock[];
  metadataCopy: {
    titleSuffix: string;
    pagePrefix: string;
    categorySuffix: string;
  };
  seoConfig: PageSeoConfig;
  updatedAt?: string;
};

const defaultBlogsSections: readonly CmsSectionBlock[] = [
  {
    blockType: "blogs-archive",
    heroTitle: blogsPageContent.heroTitle,
    allCategoryLabel: blogsPageContent.allCategoryLabel,
    categoriesLabel: blogsPageContent.categoriesLabel,
    categories: blogsPageContent.categories.map((c) => ({
      label: c.label,
      value: c.value,
    })),
    search: {
      label: blogsPageContent.search.label,
      placeholder: blogsPageContent.search.placeholder,
      submitLabel: blogsPageContent.search.submitLabel,
      noResults: blogsPageContent.search.noResults,
    },
    paginationLabel: blogsPageContent.paginationLabel,
  },
];

export function adaptPayloadBlogsPage(
  doc?: PayloadBlogsPageDoc | null,
): AdaptedBlogsPageData {
  const baseSeo = pageSeo.blogs;

  const seoKeywords = (doc?.seo?.keywords ?? [])
    .map((k) => k.keyword?.trim())
    .filter(Boolean);
  const metaImageUrl = resolveMediaUrl(doc?.seo?.metaImage);
  const seoImage = metaImageUrl
    ? {
        path: metaImageUrl,
        width: resolveMediaWidth(doc?.seo?.metaImage, baseSeo.image.width) || baseSeo.image.width,
        height: resolveMediaHeight(doc?.seo?.metaImage, baseSeo.image.height) || baseSeo.image.height,
        alt:
          doc?.seo?.metaImageAlt?.trim() ||
          resolveMediaAlt(doc?.seo?.metaImage, doc?.seo?.metaTitle || baseSeo.title) ||
          baseSeo.image.alt,
      }
    : {
        ...baseSeo.image,
        alt: doc?.seo?.metaImageAlt?.trim() || baseSeo.image.alt,
      };

  const cmsSections =
    doc?.sections && doc.sections.length > 0
      ? (doc.sections as unknown as readonly CmsSectionBlock[])
      : defaultBlogsSections;

  return {
    sections: cmsSections,
    metadataCopy: {
      titleSuffix: doc?.seo?.titleSuffix || blogsMetadataCopy.titleSuffix,
      pagePrefix: doc?.seo?.pagePrefix || blogsMetadataCopy.pagePrefix,
      categorySuffix:
        doc?.seo?.categorySuffix || blogsMetadataCopy.categorySuffix,
    },
    seoConfig: {
      ...baseSeo,
      title: doc?.seo?.metaTitle?.trim() || baseSeo.title,
      description: doc?.seo?.metaDescription?.trim() || baseSeo.description,
      keywords: seoKeywords.length > 0 ? seoKeywords : [...baseSeo.keywords],
      modifiedTime: doc?.updatedAt || baseSeo.modifiedTime,
      image: seoImage,
    },
    updatedAt: doc?.updatedAt || undefined,
  };
}

function cleanText(raw: string | null | undefined, fallback: string): string {
  const trimmed = raw?.trim();
  return trimmed ? trimmed : fallback;
}

export function adaptPayloadBlogDetailUi(
  doc?: PayloadBlogsPageDoc | null,
): BlogDetailUiCopy {
  const ui = doc?.detailUi;
  if (!ui) return blogDetailUiCopy;

  return {
    goBack: cleanText(ui.goBack, blogDetailUiCopy.goBack),
    metaSeparator: cleanText(ui.metaSeparator, blogDetailUiCopy.metaSeparator),
    shareHeading: cleanText(ui.shareHeading, blogDetailUiCopy.shareHeading),
    shareLabels: {
      facebook: cleanText(ui.shareLabels?.facebook, blogDetailUiCopy.shareLabels.facebook),
      x: cleanText(ui.shareLabels?.x, blogDetailUiCopy.shareLabels.x),
      linkedin: cleanText(ui.shareLabels?.linkedin, blogDetailUiCopy.shareLabels.linkedin),
    },
    postedInPrefix: cleanText(ui.postedInPrefix, blogDetailUiCopy.postedInPrefix),
    previousLabel: cleanText(ui.previousLabel, blogDetailUiCopy.previousLabel),
    nextLabel: cleanText(ui.nextLabel, blogDetailUiCopy.nextLabel),
    postNavigationLabel: cleanText(ui.postNavigationLabel, blogDetailUiCopy.postNavigationLabel),
    tableOfContents: cleanText(ui.tableOfContents, blogDetailUiCopy.tableOfContents),
    tableOfContentsToggle: cleanText(ui.tableOfContentsToggle, blogDetailUiCopy.tableOfContentsToggle),
    authorLinkedinLabel: cleanText(ui.authorLinkedinLabel, blogDetailUiCopy.authorLinkedinLabel),
    googleBadgeUrl: cleanText(ui.googleBadge?.url, blogDetailUiCopy.googleBadgeUrl),
    googleBadgeAriaLabel: cleanText(ui.googleBadge?.ariaLabel, blogDetailUiCopy.googleBadgeAriaLabel),
    googleBadgePrefix: ui.googleBadge?.prefix || blogDetailUiCopy.googleBadgePrefix,
    googleBadgeBrand: cleanText(ui.googleBadge?.brand, blogDetailUiCopy.googleBadgeBrand),
    googleBadgeLine2: cleanText(ui.googleBadge?.line2, blogDetailUiCopy.googleBadgeLine2),
    googleBadgeLine3: cleanText(ui.googleBadge?.line3, blogDetailUiCopy.googleBadgeLine3),
    relatedEyebrow: cleanText(ui.relatedEyebrow, blogDetailUiCopy.relatedEyebrow),
    relatedHeading: cleanText(ui.relatedHeading, blogDetailUiCopy.relatedHeading),
    relatedDescription: cleanText(ui.relatedDescription, blogDetailUiCopy.relatedDescription),
  };
}

export function adaptPayloadCaseStudyDetailUi(
  doc?: PayloadCaseStudiesPageDoc | null,
): CaseStudiesUiCopy {
  const ui = doc?.detailUi;
  if (!ui) return caseStudiesUiCopy;

  return {
    ...caseStudiesUiCopy,
    viewCaseStudy: cleanText(ui.viewCaseStudy, caseStudiesUiCopy.viewCaseStudy),
    visitWebsite: cleanText(ui.visitWebsite, caseStudiesUiCopy.visitWebsite),
    downloadAppStore: cleanText(ui.downloadAppStore, caseStudiesUiCopy.downloadAppStore),
    downloadGooglePlay: cleanText(ui.downloadGooglePlay, caseStudiesUiCopy.downloadGooglePlay),
    appStoreBadgeSrc: resolveMediaUrl(ui.appStoreBadge) || caseStudiesUiCopy.appStoreBadgeSrc,
    playStoreBadgeSrc: resolveMediaUrl(ui.playStoreBadge) || caseStudiesUiCopy.playStoreBadgeSrc,
    exploreCaseStudy: cleanText(ui.exploreCaseStudy, caseStudiesUiCopy.exploreCaseStudy),
    exploreCaseStudyAriaLabel: cleanText(ui.exploreAria, caseStudiesUiCopy.exploreCaseStudyAriaLabel),
    facts: {
      project: cleanText(ui.facts?.project, caseStudiesUiCopy.facts.project),
      industry: cleanText(ui.facts?.industry, caseStudiesUiCopy.facts.industry),
      technology: cleanText(ui.facts?.technology, caseStudiesUiCopy.facts.technology),
      location: cleanText(ui.facts?.location, caseStudiesUiCopy.facts.location),
    },
    keyMetricsHeading: cleanText(ui.keyMetricsHeading, caseStudiesUiCopy.keyMetricsHeading),
    challengeEyebrow: cleanText(ui.challengeEyebrow, caseStudiesUiCopy.challengeEyebrow),
    challengeHeading: cleanText(ui.challengeHeading, caseStudiesUiCopy.challengeHeading),
    solutionsEyebrow: cleanText(ui.solutionsEyebrow, caseStudiesUiCopy.solutionsEyebrow),
    solutionsHeading: cleanText(ui.solutionsHeading, caseStudiesUiCopy.solutionsHeading),
    platformArchitectureEyebrow: cleanText(ui.archEyebrow, caseStudiesUiCopy.platformArchitectureEyebrow),
    coreRuleLabel: cleanText(ui.coreRuleLabel, caseStudiesUiCopy.coreRuleLabel),
    architectureArrow: cleanText(ui.archArrow, caseStudiesUiCopy.architectureArrow),
    featuresEyebrow: cleanText(ui.featuresEyebrow, caseStudiesUiCopy.featuresEyebrow),
    featuresHeading: cleanText(ui.featuresHeading, caseStudiesUiCopy.featuresHeading),
    performanceSecurityEyebrow: cleanText(ui.perfEyebrow, caseStudiesUiCopy.performanceSecurityEyebrow),
    teamProcessEyebrow: cleanText(ui.teamEyebrow, caseStudiesUiCopy.teamProcessEyebrow),
    deliveryEyebrow: cleanText(ui.deliveryEyebrow, caseStudiesUiCopy.deliveryEyebrow),
    deliveryHeading: cleanText(ui.deliveryHeading, caseStudiesUiCopy.deliveryHeading),
    serviceDelivered: cleanText(ui.serviceDelivered, caseStudiesUiCopy.serviceDelivered),
    projectTakeawayEyebrow: cleanText(ui.takeawayEyebrow, caseStudiesUiCopy.projectTakeawayEyebrow),
    relatedEyebrow: cleanText(ui.relatedEyebrow, caseStudiesUiCopy.relatedEyebrow),
    relatedHeading: cleanText(ui.relatedHeading, caseStudiesUiCopy.relatedHeading),
    relatedDescription: cleanText(ui.relatedDesc, caseStudiesUiCopy.relatedDescription),
  };
}

const postArchiveSelect = {
  title: true,
  slug: true,
  date: true,
  updatedAt: true,
  displayDate: true,
  excerpt: true,
  featuredImage: true,
  categories: true,
  seo: {
    preventIndexing: true,
  },
} as const;

const canonicalNavOrderMap = new Map<string, number>(
  blogPostChronologicalNavItems.map((item, idx) => [item.slug, idx]),
);

const getCachedPayloadPosts = unstable_cache(
  async (limit: number) => {
    const payload = await getPayload({ config });
    const res = await payload.find({
      collection: "posts",
      limit,
      sort: "-date",
      draft: false,
      where: { _status: { equals: "published" } },
      depth: 1,
      select: postArchiveSelect,
    });
    return res.docs;
  },
  ["payload-posts-summary"],
  { tags: ["posts"], revalidate: 3600 },
);

export async function getPayloadPosts(limit = 1000) {
  try {
    return await getCachedPayloadPosts(limit);
  } catch (err) {
    console.warn("Payload getPayloadPosts warning:", err);
    return [];
  }
}

const getCachedPayloadPublishedPages = unstable_cache(
  async (limit: number) => {
    const payload = await getPayload({ config });
    const res = await payload.find({
      collection: "pages",
      limit,
      draft: false,
      where: { _status: { equals: "published" } },
      depth: 1,
      select: {
        title: true,
        slug: true,
        updatedAt: true,
        seo: true,
      },
    });
    return res.docs;
  },
  ["payload-published-pages-sitemap"],
  { tags: ["pages-index", "pages"], revalidate: 3600 },
);

export async function getPayloadPublishedPages(limit = 1000) {
  try {
    return await getCachedPayloadPublishedPages(limit);
  } catch (err) {
    console.warn("Payload getPayloadPublishedPages warning:", err);
    return [];
  }
}

const getCachedPayloadBlogArchiveArticles = unstable_cache(
  async (limit: number): Promise<BlogArchiveArticle[]> => {
    const payload = await getPayload({ config });
    const res = await payload.find({
      collection: "posts",
      limit,
      sort: "-date",
      draft: false,
      where: { _status: { equals: "published" } },
      depth: 1,
      select: postArchiveSelect,
    });
    return res.docs.map((doc) => adaptPayloadPostToArchive(doc as Post));
  },
  ["payload-blog-archive-articles"],
  { tags: ["posts"], revalidate: 3600 },
);

export const getPayloadBlogArchiveArticles = cache(
  async function getPayloadBlogArchiveArticles(
    limit = 1000,
  ): Promise<BlogArchiveArticle[]> {
    try {
      return await getCachedPayloadBlogArchiveArticles(limit);
    } catch (err) {
      console.warn("Payload getPayloadBlogArchiveArticles warning:", err);
      return [];
    }
  },
);

export type CmsLookupResult<T> =
  | { status: "found"; doc: T }
  | { status: "unpublished"; doc: null }
  | { status: "missing"; doc: null };

const getCachedPayloadUnpublishedPagePaths = unstable_cache(
  async (): Promise<string[]> => {
    const payload = await getPayload({ config });
    const res = await payload.find({
      collection: "pages",
      limit: 1000,
      draft: false,
      where: { _status: { not_equals: "published" } },
      depth: 0,
      overrideAccess: true,
      select: { slug: true },
    });
    return res.docs
      .map((doc) =>
        typeof doc.slug === "string" && doc.slug.trim()
          ? formatPageRoutePath(doc.slug)
          : "",
      )
      .filter(Boolean);
  },
  ["payload-unpublished-pages"],
  { tags: ["pages-index", "pages"], revalidate: 3600 },
);

export async function getPayloadUnpublishedPagePaths(): Promise<string[]> {
  try {
    return await getCachedPayloadUnpublishedPagePaths();
  } catch (err) {
    console.warn("Payload getPayloadUnpublishedPagePaths warning:", err);
    return [];
  }
}

const getCachedPayloadUnpublishedPostSlugs = unstable_cache(
  async (): Promise<string[]> => {
    const payload = await getPayload({ config });
    const res = await payload.find({
      collection: "posts",
      limit: 1000,
      draft: false,
      where: { _status: { not_equals: "published" } },
      depth: 0,
      overrideAccess: true,
      select: { slug: true },
    });
    return res.docs
      .map((doc) =>
        typeof doc.slug === "string"
          ? doc.slug.trim().replace(/^\/+|\/+$/g, "")
          : "",
      )
      .filter(Boolean);
  },
  ["payload-unpublished-posts"],
  { tags: ["posts"], revalidate: 3600 },
);

export async function getPayloadUnpublishedPostSlugs(): Promise<string[]> {
  try {
    return await getCachedPayloadUnpublishedPostSlugs();
  } catch (err) {
    console.warn("Payload getPayloadUnpublishedPostSlugs warning:", err);
    return [];
  }
}

const getCachedPayloadUnpublishedCaseStudySlugs = unstable_cache(
  async (): Promise<string[]> => {
    const payload = await getPayload({ config });
    const res = await payload.find({
      collection: "case-studies",
      limit: 1000,
      draft: false,
      where: { _status: { not_equals: "published" } },
      depth: 0,
      overrideAccess: true,
      select: { slug: true },
    });
    return res.docs
      .map((doc) => normalizeCaseStudySlug(doc.slug))
      .filter(Boolean);
  },
  ["payload-unpublished-case-studies"],
  { tags: ["case-studies"], revalidate: 3600 },
);

export async function getPayloadUnpublishedCaseStudySlugs(): Promise<string[]> {
  try {
    return await getCachedPayloadUnpublishedCaseStudySlugs();
  } catch (err) {
    console.warn("Payload getPayloadUnpublishedCaseStudySlugs warning:", err);
    return [];
  }
}

async function fetchPayloadPostBySlug(
  slug: string,
  preview: boolean,
): Promise<CmsLookupResult<Post>> {
  const payload = await getPayload({ config });
  const res = await payload.find({
    collection: "posts",
    where: { slug: { equals: slug } },
    draft: preview,
    overrideAccess: true,
    limit: 1,
  });
  const doc = res.docs[0];
  if (!doc) return { status: "missing", doc: null };
  if (!preview && doc._status && doc._status !== "published") {
    return { status: "unpublished", doc: null };
  }
  return { status: "found", doc };
}

const getCachedRequestPostBySlug = cache(
  async (slug: string, preview: boolean): Promise<CmsLookupResult<Post>> => {
    try {
      if (preview) {
        return await fetchPayloadPostBySlug(slug, true);
      }
      const postTag = getPostCacheTag(slug);
      const getCachedPost = unstable_cache(
        async (targetSlug: string) => fetchPayloadPostBySlug(targetSlug, false),
        ["payload-post-by-slug", postTag],
        {
          tags: [postTag, "posts-detail", "authors", "categories", "media"],
          revalidate: 3600,
        },
      );
      return await getCachedPost(slug);
    } catch (err) {
      console.warn(`Payload getPayloadPostBySlug(${slug}) warning:`, err);
      return { status: "missing", doc: null };
    }
  },
);

export async function getPayloadPostBySlug(
  slug: string,
  options?: { preview?: boolean },
): Promise<CmsLookupResult<Post>> {
  return getCachedRequestPostBySlug(slug, Boolean(options?.preview));
}

const caseStudyArchiveSelect = {
  slug: true,
  title: true,
  clientName: true,
  projectTitle: true,
  technology: true,
  industry: true,
  summary: true,
  heroImage: true,
  archive: true,
  updatedAt: true,
} as const;

const getCachedPayloadCaseStudies = unstable_cache(
  async (limit: number) => {
    const payload = await getPayload({ config });
    const res = await payload.find({
      collection: "case-studies",
      limit,
      sort: "-createdAt",
      draft: false,
      where: { _status: { equals: "published" } },
      depth: 1,
      select: caseStudyArchiveSelect,
    });
    return res.docs;
  },
  ["payload-case-studies"],
  { tags: ["case-studies"], revalidate: 3600 },
);

export const getPayloadCaseStudies = cache(
  async function getPayloadCaseStudies(limit = 1000) {
    try {
      return await getCachedPayloadCaseStudies(limit);
    } catch (err) {
      console.warn("Payload getPayloadCaseStudies warning:", err);
      return [];
    }
  },
);

async function fetchPayloadCaseStudyBySlug(
  slug: string,
  preview: boolean,
): Promise<CmsLookupResult<CaseStudy>> {
  const payload = await getPayload({ config });
  const candidates = getCaseStudySlugLookupCandidates(slug);
  const res = await payload.find({
    collection: "case-studies",
    where: { slug: { in: candidates } },
    draft: preview,
    overrideAccess: true,
    depth: 2,
    limit: 1,
  });
  const doc = res.docs[0];
  if (!doc) return { status: "missing", doc: null };
  if (!preview && doc._status && doc._status !== "published") {
    return { status: "unpublished", doc: null };
  }
  return { status: "found", doc };
}

const getCachedRequestCaseStudyBySlug = cache(
  async (slug: string, preview: boolean): Promise<CmsLookupResult<CaseStudy>> => {
    try {
      if (preview) {
        return await fetchPayloadCaseStudyBySlug(slug, true);
      }
      const studyTag = getCaseStudyCacheTag(slug);
      const getCachedStudy = unstable_cache(
        async (targetSlug: string) => fetchPayloadCaseStudyBySlug(targetSlug, false),
        ["payload-case-study-by-slug", studyTag],
        {
          tags: [studyTag, "case-studies-detail", "testimonials", "media"],
          revalidate: 3600,
        },
      );
      return await getCachedStudy(slug);
    } catch (err) {
      console.warn(`Payload getPayloadCaseStudyBySlug(${slug}) warning:`, err);
      return { status: "missing", doc: null };
    }
  },
);

export async function getPayloadCaseStudyBySlug(
  slug: string,
  options?: { preview?: boolean },
): Promise<CmsLookupResult<CaseStudy>> {
  return getCachedRequestCaseStudyBySlug(slug, Boolean(options?.preview));
}

async function fetchPayloadPageBySlug(
  slug: string,
  preview: boolean,
): Promise<CmsLookupResult<Page>> {
  const payload = await getPayload({ config });
  const slugCandidates = getPageSlugLookupCandidates(slug);
  const res = await payload.find({
    collection: "pages",
    where: { slug: { in: slugCandidates } },
    draft: preview,
    overrideAccess: true,
    // Page blocks contain nested Media and collection relationships (for
    // example, Happy Clients -> Testimonial -> avatar/logo). Populate them
    // before BlockRenderer adapts the values into the existing React UI.
    depth: 2,
    limit: 1,
  });
  const doc = res.docs[0];
  if (!doc) return { status: "missing", doc: null };
  if (!preview && doc._status && doc._status !== "published") {
    return { status: "unpublished", doc: null };
  }
  return { status: "found", doc };
}

export const getPayloadPageBySlug = cache(async function getPayloadPageBySlug(
  slug: string,
  options?: { preview?: boolean },
): Promise<CmsLookupResult<Page>> {
  try {
    const isPreview = Boolean(options?.preview);
    if (isPreview) {
      return await fetchPayloadPageBySlug(slug, true);
    }
    const pageTag = getPageCacheTag(slug);
    const getCachedPage = unstable_cache(
      async (targetSlug: string) => fetchPayloadPageBySlug(targetSlug, false),
      ["payload-page-by-slug", pageTag],
      {
        tags: [pageTag, "pages", "forms", "media"],
        revalidate: 3600,
      },
    );
    return await getCachedPage(slug);
  } catch (err) {
    console.warn(`Payload getPayloadPageBySlug(${slug}) warning:`, err);
    return { status: "missing", doc: null };
  }
});

export type MediaOrId =
  | number
  | Media
  | null
  | undefined
  | {
      url?: string | null;
      src?: string | null;
      alt?: string | null;
      width?: number | null;
      height?: number | null;
    }
  | string;

export function resolveMediaUrl(media?: MediaOrId, fallback = ""): string {
  if (!media) return fallback;
  if (typeof media === "string") return media;
  if (typeof media === "object") {
    if ("url" in media && typeof media.url === "string" && media.url) {
      return media.url;
    }
    if ("src" in media && typeof media.src === "string" && media.src) {
      return media.src;
    }
  }
  return fallback;
}

export function resolveMediaAlt(media?: MediaOrId, fallback = ""): string {
  if (!media || typeof media !== "object") return fallback;
  if ("alt" in media && typeof media.alt === "string" && media.alt.trim()) {
    return media.alt.trim();
  }
  return fallback;
}

export function resolveMediaWidth(media?: MediaOrId, fallback?: number): number | undefined {
  if (!media || typeof media !== "object") return fallback;
  if ("width" in media && typeof media.width === "number" && media.width > 0) {
    return media.width;
  }
  return fallback;
}

export function resolveMediaHeight(media?: MediaOrId, fallback?: number): number | undefined {
  if (!media || typeof media !== "object") return fallback;
  if ("height" in media && typeof media.height === "number" && media.height > 0) {
    return media.height;
  }
  return fallback;
}

const getCachedPayloadMediaUrlMap = unstable_cache(
  async (sortedFilenames: string[]): Promise<Record<string, string>> => {
    const payload = await getPayload({ config });
    const res = await payload.find({
      collection: "media",
      where: {
        filename: { in: sortedFilenames },
      },
      depth: 0,
      select: {
        filename: true,
        url: true,
      },
      limit: sortedFilenames.length,
    });
    const map: Record<string, string> = {};
    for (const doc of res.docs) {
      if (doc.filename && doc.url) {
        map[doc.filename] = doc.url;
      }
    }
    return map;
  },
  ["payload-media-url-map"],
  { tags: ["media"], revalidate: 3600 },
);

/**
 * Fetches a filename-to-URL map from Payload's Media collection so non-CMS
 * fallback routes can serve uploaded media-server assets while retaining local
 * `/assets/...` fallbacks when CMS records are absent.
 */
export const getPayloadMediaUrlMap = cache(
  async (filenames: readonly string[]): Promise<Record<string, string>> => {
    if (filenames.length === 0) return {};
    try {
      const sorted = Array.from(new Set(filenames)).sort();
      return await getCachedPayloadMediaUrlMap(sorted);
    } catch (err) {
      console.warn("Payload getPayloadMediaUrlMap warning:", err);
      return {};
    }
  },
);

export function serializeLexicalToHtml(node: unknown): string {
  if (!node || typeof node !== "object") return "";
  const obj = node as {
    root?: unknown;
    children?: unknown[];
    text?: string;
    type?: string;
    tag?: string;
  };
  if (obj.root) return serializeLexicalToHtml(obj.root);
  if (typeof obj.text === "string") return obj.text;
  if (Array.isArray(obj.children)) {
    const inner = obj.children.map(serializeLexicalToHtml).join("");
    if (obj.type === "paragraph") return `<p>${inner}</p>`;
    if (obj.type === "heading") {
      const tag = obj.tag || "h3";
      return `<${tag}>${inner}</${tag}>`;
    }
    if (obj.type === "list") return `<ul>${inner}</ul>`;
    if (obj.type === "listitem") return `<li>${inner}</li>`;
    return inner;
  }
  return "";
}

function deriveHeadingAnchorId(
  text: string,
  usedIds: Set<string>,
  fallbackId?: unknown,
): string | undefined {
  const base = text
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "_")
    .replace(/^_+|_+$/g, "");

  if (base) {
    let candidate = base;
    let suffix = 2;
    while (usedIds.has(candidate)) {
      candidate = `${base}_${suffix}`;
      suffix += 1;
    }
    usedIds.add(candidate);
    return candidate;
  }

  return fallbackId ? String(fallbackId) : undefined;
}

function resolveHeadingAnchorId(
  explicitAnchorId: unknown,
  text: string,
  usedIds: Set<string>,
  fallbackId?: unknown,
): string | undefined {
  const trimmed =
    typeof explicitAnchorId === "string" ? explicitAnchorId.trim() : "";
  if (trimmed) {
    usedIds.add(trimmed);
    return trimmed;
  }
  return deriveHeadingAnchorId(text, usedIds, fallbackId);
}

export function adaptPayloadBlocksToBlogBlocks(
  blocks: unknown[],
  usedAnchorIds: Set<string> = new Set(),
): BlogContentBlock[] {
  if (!Array.isArray(blocks) || blocks.length === 0) return [];
  const results: BlogContentBlock[] = [];

  for (const b of blocks) {
    if (!b || typeof b !== "object") continue;
    const block = b as Record<string, unknown>;
    const blockType = String(block.blockType || block.type || "");

    if (blockType === "blog-heading" || blockType === "heading") {
      const levelNum = Number(block.level || 2);
      const level = (levelNum >= 2 && levelNum <= 5 ? levelNum : 2) as 2 | 3 | 4 | 5;
      const headingText = String(block.text || "");
      const variant = block.variant === "bullet" ? "bullet" : undefined;
      results.push({
        type: "heading",
        level,
        text: headingText,
        id: resolveHeadingAnchorId(block.anchorId, headingText, usedAnchorIds, block.id),
        ...(variant ? { variant } : {}),
      });
    } else if (blockType === "blog-paragraph" || blockType === "paragraph") {
      results.push({
        type: "paragraph",
        children: [String(block.text || "")],
      });
    } else if (blockType === "blog-highlight-box" || blockType === "highlight-box") {
      const rawTitle = typeof block.title === "string" ? block.title.trim() : "";
      const rawParagraphs = Array.isArray(block.paragraphs)
        ? block.paragraphs.map((para) => (Array.isArray(para) ? para : [String(para)]))
        : String(block.text || "")
            .split(/\r?\n\s*\r?\n/)
            .map((part) => part.trim())
            .filter(Boolean)
            .map((part) => [part]);
      const linkObj =
        block.link && typeof block.link === "object"
          ? (block.link as Record<string, unknown>)
          : null;
      const linkText = linkObj
        ? String(linkObj.text || "").trim()
        : typeof block.linkText === "string"
          ? block.linkText.trim()
          : "";
      const linkHref = linkObj
        ? String(linkObj.href || "").trim()
        : typeof block.linkHref === "string"
          ? block.linkHref.trim()
          : "";

      results.push({
        type: "highlight-box",
        ...(rawTitle ? { title: rawTitle } : {}),
        paragraphs: rawParagraphs,
        ...(linkText && linkHref
          ? {
              link: {
                text: linkText,
                href: normalizeInternalHref(linkHref),
                ...(linkObj && typeof linkObj.target === "string" ? { target: linkObj.target } : {}),
                ...(linkObj && typeof linkObj.rel === "string" ? { rel: linkObj.rel } : {}),
              },
            }
          : {}),
      });
    } else if (blockType === "blog-list" || blockType === "list") {
      const rawItems = Array.isArray(block.items) ? block.items : [];
      results.push({
        type: "list",
        ordered: Boolean(block.ordered),
        items: rawItems.map((item) => {
          const it = item as Record<string, unknown>;
          return { content: [String(it.text || "")] };
        }),
      });
    } else if (blockType === "blog-image" || blockType === "image") {
      const imgMedia = (block.image ?? block.src) as MediaOrId;
      const src = resolveMediaUrl(imgMedia, typeof block.src === "string" ? block.src : "");
      const explicitAlt = typeof block.alt === "string" ? block.alt.trim() : "";
      const alt = explicitAlt || resolveMediaAlt(imgMedia, "");
      const width = resolveMediaWidth(imgMedia, Number(block.width || 750)) || 750;
      const height = resolveMediaHeight(imgMedia, Number(block.height || 400)) || 400;
      results.push({
        type: "image",
        src,
        alt,
        width,
        height,
        caption: block.caption ? String(block.caption) : undefined,
      });
    } else if (blockType === "blog-image-with-content" || blockType === "image-with-content") {
      const imgMedia = (block.image ?? block.src) as MediaOrId;
      const heading = block.heading ? String(block.heading) : undefined;
      const src = resolveMediaUrl(imgMedia, typeof block.src === "string" ? block.src : "");
      const explicitAlt = typeof block.alt === "string" ? block.alt.trim() : "";
      const alt = explicitAlt || resolveMediaAlt(imgMedia, heading || "");
      const width = resolveMediaWidth(imgMedia, Number(block.width || 750)) || 750;
      const height = resolveMediaHeight(imgMedia, Number(block.height || 400)) || 400;
      const levelNum = Number(block.headingLevel || 3);
      const headingLevel = (levelNum >= 2 && levelNum <= 5 ? levelNum : 3) as 2 | 3 | 4 | 5;
      const headingAnchorId = resolveHeadingAnchorId(
        block.anchorId,
        heading || "",
        usedAnchorIds,
        block.id,
      );
      const rawParagraphs = Array.isArray(block.paragraphs) ? block.paragraphs : [];
      const paragraphs = rawParagraphs.map((para) => {
        if (Array.isArray(para)) return para;
        const pObj = para as Record<string, unknown>;
        return [String(pObj.text || "")];
      });
      results.push({
        type: "image-with-content",
        src,
        alt,
        width,
        height,
        heading,
        headingLevel,
        id: headingAnchorId,
        paragraphs,
      });
    } else if (blockType === "blog-table" || blockType === "table") {
      const rawHeaders = Array.isArray(block.headers) ? block.headers : [];
      const rawRows = Array.isArray(block.rows) ? block.rows : [];
      results.push({
        type: "table",
        headers: rawHeaders.map((h) => {
          if (typeof h === "string") return h;
          const hObj = h as Record<string, unknown>;
          return String(hObj.headerText || "");
        }),
        rows: rawRows.map((r) => {
          const rowObj = r as Record<string, unknown>;
          const cells = Array.isArray(rowObj.cells) ? rowObj.cells : (Array.isArray(r) ? r : []);
          return cells.map((c) => {
            if (typeof c === "string") return [c];
            const cObj = c as Record<string, unknown>;
            return [String(cObj.cellText || "")];
          });
        }),
      });
    } else if (blockType === "blog-divider" || blockType === "divider" || blockType === "hr") {
      results.push({ type: "hr" });
    }
  }

  return results;
}

type NormalizedBlogCategory = {
  label: BlogArchiveArticle["category"];
  value: BlogArchiveCategoryValue;
  href: string;
};

const ARCHIVE_CATEGORY_DEFAULTS: NormalizedBlogCategory = {
  label: "Shopify",
  value: "shopify",
  href: "/blogs/?category=shopify",
};

function normalizePayloadBlogCategory(
  categories?: Post["categories"],
  fallback?: { label?: string; value?: string; href?: string },
): { label: string; value: string; href: string } {
  if (categories && categories.length > 0) {
    const firstCat = categories[0];
    if (typeof firstCat === "object" && firstCat !== null) {
      const normalized = `${firstCat.name || ""} ${firstCat.slug || ""}`.toLowerCase();
      if (normalized.includes("wordpress")) {
        return { label: "WordPress", value: "wordpress", href: "/blogs/?category=wordpress" };
      }
      if (normalized.includes("ecommerce")) {
        return { label: "eCommerce", value: "ecommerce", href: "/blogs/?category=ecommerce" };
      }
      if (normalized.includes("big") || normalized.includes("commerce")) {
        return { label: "Big-Commerce", value: "big-commerce", href: "/blogs/?category=big-commerce" };
      }
      if (normalized.includes("faq")) {
        return { label: "Faqs", value: "faqs", href: "/blogs/?category=faqs" };
      }
      return ARCHIVE_CATEGORY_DEFAULTS;
    }
  }

  return {
    label: fallback?.label || ARCHIVE_CATEGORY_DEFAULTS.label,
    value: fallback?.value || ARCHIVE_CATEGORY_DEFAULTS.value,
    href: fallback?.href || ARCHIVE_CATEGORY_DEFAULTS.href,
  };
}

export function adaptPayloadPostToArchive(
  post: Post,
): BlogArchiveArticle {
  const featured = post.featuredImage;
  const normalizedCat = normalizePayloadBlogCategory(post.categories);
  const normalizedDate = normalizeIsoDateOnly(post.date);
  const displayDate = post.displayDate || formatLongDisplayDate(normalizedDate);
  const resolvedImageUrl = resolveMediaUrl(featured);
  const usePlaceholder = normalizedCat.label !== "Faqs" && !resolvedImageUrl;

  return {
    title: post.title,
    href: `/blogs/${post.slug}/`,
    image: resolvedImageUrl || (usePlaceholder ? BLOG_PLACEHOLDER_IMAGE : null),
    width: resolvedImageUrl
      ? resolveMediaWidth(featured) || null
      : usePlaceholder
        ? BLOG_PLACEHOLDER_IMAGE_WIDTH
        : null,
    height: resolvedImageUrl
      ? resolveMediaHeight(featured) || null
      : usePlaceholder
        ? BLOG_PLACEHOLDER_IMAGE_HEIGHT
        : null,
    date: normalizedDate,
    displayDate,
    category: normalizedCat.label as BlogArchiveArticle["category"],
    categoryHref: normalizedCat.href,
    excerpt: post.excerpt || "",
  };
}

export function filterPayloadArchivePosts(
  posts: readonly BlogArchiveArticle[],
  query = "",
  category?: BlogArchiveCategoryValue,
): BlogArchiveArticle[] {
  return filterBlogArchiveArticlesList(posts, query, category);
}

export function adaptPayloadPostToBlogPostDetail(
  post: Post,
  fallbackDetail?: BlogPostDetail,
  adjacentPosts?: {
    previous: BlogPostNavigationItem | null;
    next: BlogPostNavigationItem | null;
  },
  unpublishedSlugs?: ReadonlySet<string>,
): BlogPostDetail {
  const featured = post.featuredImage;
  const normalizedCat = normalizePayloadBlogCategory(post.categories, {
    label: fallbackDetail?.category,
    value: fallbackDetail?.categoryValue,
    href: fallbackDetail?.categoryHref,
  });

  const normalizedDate = normalizeIsoDateOnly(post.date, fallbackDetail?.date || "");
  const displayDate =
    post.displayDate ||
    fallbackDetail?.displayDate ||
    formatLongDisplayDate(normalizedDate);
  const modified =
    post.updatedAt ||
    fallbackDetail?.modified ||
    (normalizedDate ? `${normalizedDate}T00:00:00+00:00` : "");

  const author =
    (typeof post.author === "object" && post.author !== null
      ? {
          name: post.author.name,
          role: post.author.role || "Author",
          bio: post.author.bio || "",
          image:
            resolveMediaUrl(post.author.avatar) ||
            post.author.avatarUrl ||
            fallbackDetail?.author?.image ||
            "/assets/blog/authors/rizwanshaikh.webp",
          linkedin: post.author.linkedin || undefined,
        }
      : null) ||
    fallbackDetail?.author ||
    null;

  const featuredUrl = resolveMediaUrl(featured) || fallbackDetail?.featuredImage?.src;
  const featuredAlt = resolveMediaAlt(featured, post.title) || fallbackDetail?.featuredImage?.alt || post.title;
  const featuredWidth = resolveMediaWidth(featured, fallbackDetail?.featuredImage?.width || 1200) || 1200;
  const featuredHeight = resolveMediaHeight(featured, fallbackDetail?.featuredImage?.height || 630) || 630;

  const featuredImage = featuredUrl
    ? {
        src: featuredUrl,
        width: featuredWidth,
        height: featuredHeight,
        alt: featuredAlt,
      }
    : fallbackDetail?.featuredImage || null;

  const faqs =
    post.faqs && post.faqs.length > 0
      ? post.faqs.map((f) => ({ question: f.question, answer: f.answer }))
      : fallbackDetail?.faqs || [];

  const usedAnchorIds = new Set<string>();
  const dynamicBefore = adaptPayloadBlocksToBlogBlocks(
    post.contentBeforeToc as unknown[],
    usedAnchorIds,
  );
  const dynamicAfter = adaptPayloadBlocksToBlogBlocks(
    post.content as unknown[],
    usedAnchorIds,
  );

  const rawBefore =
    dynamicBefore.length > 0
      ? dynamicBefore
      : fallbackDetail?.contentBeforeToc || [];

  const rawAfter =
    dynamicAfter.length > 0
      ? dynamicAfter
      : fallbackDetail?.contentAfterToc || [];

  const { contentBeforeToc, contentAfterToc } = resolveBlogContentTables(
    post.slug,
    rawBefore,
    rawAfter,
    fallbackDetail?.contentBeforeToc,
    fallbackDetail?.contentAfterToc,
  );

  const toc =
    post.toc && post.toc.length > 0
      ? post.toc.map((t) => ({ label: t.label, href: t.href, level: t.level || 2 }))
      : fallbackDetail?.toc || [];

  let words = 0;
  for (const b of [...contentBeforeToc, ...contentAfterToc]) {
    if (b.type === "paragraph") {
      for (const c of b.children) {
        const plain = typeof c === "string" ? stripMarkdownFormatting(c) : c.type === "text" || c.type === "link" ? c.text : "";
        const trimmed = plain.trim();
        if (trimmed) words += trimmed.split(/\s+/).length;
      }
    } else if (b.type === "heading") {
      const trimmed = b.text.trim();
      if (trimmed) words += trimmed.split(/\s+/).length;
    } else if (b.type === "image-with-content") {
      if (b.heading?.trim()) words += b.heading.trim().split(/\s+/).length;
      for (const para of b.paragraphs) {
        for (const c of para) {
          const plain = typeof c === "string" ? stripMarkdownFormatting(c) : c.type === "text" || c.type === "link" ? c.text : "";
          const trimmed = plain.trim();
          if (trimmed) words += trimmed.split(/\s+/).length;
        }
      }
    } else if (b.type === "highlight-box") {
      if (b.title?.trim()) words += b.title.trim().split(/\s+/).length;
      for (const para of b.paragraphs) {
        for (const c of para) {
          const plain = typeof c === "string" ? stripMarkdownFormatting(c) : c.type === "text" || c.type === "link" ? c.text : "";
          const trimmed = plain.trim();
          if (trimmed) words += trimmed.split(/\s+/).length;
        }
      }
      if (b.link?.text?.trim()) words += b.link.text.trim().split(/\s+/).length;
    }
  }

  const resolvedNav = (() => {
    if (!fallbackDetail) {
      return adjacentPosts ?? resolveBlogPostNavigation(post.slug);
    }
    const baseNav = resolveBlogPostNavigation(post.slug, {
      previous: fallbackDetail.previous,
      next: fallbackDetail.next,
    });
    if (!adjacentPosts) return baseNav;
    const prevIsUnpublished = Boolean(
      baseNav.previous && unpublishedSlugs?.has(baseNav.previous.slug),
    );
    const nextIsUnpublished = Boolean(
      baseNav.next && unpublishedSlugs?.has(baseNav.next.slug),
    );
    return {
      previous:
        adjacentPosts.previous &&
        (prevIsUnpublished ||
          !canonicalNavOrderMap.has(adjacentPosts.previous.slug) ||
          baseNav.previous === null)
          ? adjacentPosts.previous
          : prevIsUnpublished
            ? adjacentPosts.previous
            : baseNav.previous,
      next:
        adjacentPosts.next &&
        (nextIsUnpublished ||
          !canonicalNavOrderMap.has(adjacentPosts.next.slug) ||
          baseNav.next === null)
          ? adjacentPosts.next
          : nextIsUnpublished
            ? adjacentPosts.next
            : baseNav.next,
    };
  })();

  return {
    slug: post.slug,
    title: post.title,
    date: normalizedDate,
    displayDate,
    modified,
    category: normalizedCat.label,
    categoryValue: normalizedCat.value,
    categoryHref: normalizedCat.href,
    featuredImage,
    excerpt: post.excerpt || fallbackDetail?.excerpt || "",
    author,
    contentBeforeToc,
    contentAfterToc,
    toc,
    faqs,
    previous: resolvedNav.previous,
    next: resolvedNav.next,
    seo: {
      title:
        post.seo?.metaTitle ||
        fallbackDetail?.seo.title ||
        post.title,
      description:
        post.seo?.metaDescription ||
        fallbackDetail?.seo.description ||
        post.excerpt ||
        "",
      preventIndexing: Boolean(post.seo?.preventIndexing),
    },
    wordCount: words || fallbackDetail?.wordCount || 500,
  };
}

const getCachedPayloadChronologicalNavList = unstable_cache(
  async (): Promise<BlogPostNavigationItem[]> => {
    const payload = await getPayload({ config });
    const res = await payload.find({
      collection: "posts",
      limit: 1000,
      sort: "date",
      draft: false,
      where: { _status: { equals: "published" } },
      overrideAccess: true,
      select: {
        slug: true,
        title: true,
        date: true,
      },
    });
    return res.docs
      .map((doc) => ({
        id: Number(doc.id) || 0,
        slug: doc.slug,
        title: doc.title,
        date: normalizeIsoDateOnly(doc.date),
      }))
      .sort((a, b) => {
        const dateDiff = a.date.localeCompare(b.date);
        if (dateDiff !== 0) return dateDiff;
        const aCanonical = canonicalNavOrderMap.get(a.slug);
        const bCanonical = canonicalNavOrderMap.get(b.slug);
        if (aCanonical !== undefined && bCanonical !== undefined) {
          return aCanonical - bCanonical;
        }
        if (aCanonical !== undefined) return -1;
        if (bCanonical !== undefined) return 1;
        if (a.id !== b.id) return a.id - b.id;
        return a.slug.localeCompare(b.slug);
      })
      .map(({ slug, title }) => ({ slug, title }));
  },
  ["payload-posts-adjacent-nav"],
  { tags: ["posts"], revalidate: 3600 },
);

export async function getPayloadAdjacentPosts(
  currentSlug: string,
): Promise<{ previous: BlogPostNavigationItem | null; next: BlogPostNavigationItem | null }> {
  try {
    const list = await getCachedPayloadChronologicalNavList();
    return resolveBlogPostNavigation(currentSlug, undefined, list);
  } catch (err) {
    console.warn(`Payload getPayloadAdjacentPosts(${currentSlug}) warning:`, err);
    return resolveBlogPostNavigation(currentSlug);
  }
}

function normalizeCaseStudyExternalUrl(raw?: string | null): string | undefined {
  const trimmed = typeof raw === "string" ? raw.trim() : "";
  if (!trimmed) return undefined;
  if (/^(?:https?:\/\/|mailto:|tel:|skype:|\/|#)/i.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

function normalizeCaseStudyCanonicalPath(
  rawCanonical?: string | null,
  slug?: string,
): string {
  const fallback = formatCaseStudyRoutePath(slug);
  const trimmed = typeof rawCanonical === "string" ? rawCanonical.trim() : "";
  if (!trimmed) return fallback;
  let cleaned = trimmed;
  if (/^https?:\/\//i.test(cleaned)) {
    try {
      cleaned = new URL(cleaned).pathname || fallback;
    } catch {
      cleaned = cleaned.replace(/^https?:\/\/[^/]+/i, "") || fallback;
    }
  }
  const normalized = cleaned.replace(/^\/+|\/+$/g, "");
  return normalized ? `/${normalized}/` : "/";
}

function adaptRelatedCaseStudyDoc(doc: CaseStudy): CaseStudyRelatedItem | null {
  if ("_status" in doc && doc._status && doc._status !== "published") {
    return null;
  }
  const slug = normalizeCaseStudySlug(doc.slug) || doc.slug;
  if (!slug) return null;
  const fallback = getCaseStudyBySlug(slug);
  const tags =
    doc.archive?.tags && doc.archive.tags.length > 0
      ? (doc.archive.tags.map((t) => t.tag).filter(Boolean) as string[])
      : doc.archive?.technology
        ? [doc.archive.technology]
        : fallback?.archive?.tags && fallback.archive.tags.length > 0
          ? fallback.archive.tags
          : fallback?.archive?.technology
            ? [fallback.archive.technology]
            : ([doc.technology].filter(Boolean) as string[]);

  return {
    slug,
    title: doc.archive?.title || doc.title || fallback?.archive?.title || fallback?.title || "",
    technology:
      doc.archive?.technology ||
      doc.technology ||
      fallback?.archive?.technology ||
      fallback?.technology ||
      "Shopify / Shopify Plus",
    industry:
      doc.archive?.industry ??
      doc.industry ??
      fallback?.archive?.industry ??
      fallback?.industry ??
      "",
    tags,
    image: {
      src:
        resolveMediaUrl(doc.heroImage) ||
        fallback?.hero.image.src ||
        "/assets/case-studies/gnc-india.webp",
      alt:
        resolveMediaAlt(doc.heroImage, doc.title) ||
        fallback?.hero.image.alt ||
        doc.title,
      width:
        resolveMediaWidth(doc.heroImage, fallback?.hero.image.width || 1200) ||
        1200,
      height:
        resolveMediaHeight(doc.heroImage, fallback?.hero.image.height || 800) ||
        800,
    },
  };
}

export type PayloadCaseStudyArchiveDoc = Pick<
  CaseStudy,
  | "id"
  | "slug"
  | "title"
  | "clientName"
  | "projectTitle"
  | "technology"
  | "industry"
  | "summary"
  | "heroImage"
  | "archive"
  | "updatedAt"
>;

export function adaptPayloadCaseStudiesToItems(
  caseStudies: PayloadCaseStudyArchiveDoc[],
): CaseStudyItem[] {
  const canonicalOrder = new Map(
    caseStudiesItemsJson.map((item, index) => [item.slug, index]),
  );

  const items = caseStudies.map((cs) => {
    const slug = normalizeCaseStudySlug(cs.slug) || cs.slug;
    const fallbackItem = caseStudiesItemsJson.find((item) => item.slug === slug);
    const heroSrc = resolveMediaUrl(cs.heroImage) || fallbackItem?.image || "/assets/case-studies/gnc-india.webp";
    const heroAlt = resolveMediaAlt(cs.heroImage, cs.title) || fallbackItem?.alt || cs.title;
    const rawTags = cs.archive?.tags?.map((t) => t.tag).filter(Boolean) as string[] || [];
    const tags =
      rawTags.length > 0
        ? rawTags
        : (fallbackItem?.tags || ([cs.technology, cs.industry].filter(Boolean) as string[]));

    return {
      slug,
      title: cs.archive?.title || cs.title,
      technology: cs.archive?.technology || cs.technology || fallbackItem?.technology || "Shopify / Shopify Plus",
      industry: cs.archive?.industry ?? cs.industry ?? fallbackItem?.industry ?? "",
      excerpt: cs.archive?.excerpt || cs.summary || fallbackItem?.excerpt || "",
      image: heroSrc,
      alt: heroAlt,
      href: formatCaseStudyRoutePath(slug),
      tags: tags.length > 0 ? tags : ["Shopify / Shopify Plus"],
    };
  });

  return items.sort((a, b) => {
    const aIdx = canonicalOrder.get(a.slug);
    const bIdx = canonicalOrder.get(b.slug);
    if (aIdx !== undefined && bIdx !== undefined) return aIdx - bIdx;
    // Place newly created CMS case studies before legacy static entries while keeping newest-first query order.
    if (aIdx === undefined && bIdx !== undefined) return -1;
    if (aIdx !== undefined && bIdx === undefined) return 1;
    return 0;
  });
}

export function adaptPayloadCaseStudyToDetail(
  cs: CaseStudy,
  fallbackDetail?: CaseStudyDetail,
): CaseStudyDetail {
  const slug = normalizeCaseStudySlug(cs.slug) || cs.slug;
  const fallbackItem = caseStudiesItemsJson.find((item) => item.slug === slug);

  const heroSrc = resolveMediaUrl(cs.heroImage) || fallbackDetail?.hero.image.src || fallbackItem?.image || "/assets/case-studies/gnc-india.webp";
  const heroAlt = resolveMediaAlt(cs.heroImage, cs.title) || fallbackDetail?.hero.image.alt || fallbackItem?.alt || cs.title;
  const heroWidth = resolveMediaWidth(cs.heroImage, fallbackDetail?.hero.image.width || 1200) || 1200;
  const heroHeight = resolveMediaHeight(cs.heroImage, fallbackDetail?.hero.image.height || 800) || 800;

  const heroImage = {
    src: heroSrc,
    width: heroWidth,
    height: heroHeight,
    alt: heroAlt,
  };

  const keyMetrics =
    cs.keyMetrics && cs.keyMetrics.items && cs.keyMetrics.items.length > 0
      ? {
          heading: cs.keyMetrics.heading || fallbackDetail?.keyMetrics?.heading || "Key Results & Impact",
          items: cs.keyMetrics.items.map((m) => ({ stat: m.stat, label: m.label })),
        }
      : fallbackDetail?.keyMetrics;

  const resolveShowcase = (
    raw: CaseStudy["showcaseTop"] | CaseStudy["showcaseBottom"],
    fallback?: CaseStudyDetail["showcaseTop"],
  ): CaseStudyDetail["showcaseTop"] => {
    if (!raw && !fallback) return undefined;
    const desktopSrc = resolveMediaUrl(raw?.desktopImage) || fallback?.desktopImage.src;
    if (!desktopSrc) return fallback;

    const desktopImage = {
      src: desktopSrc,
      width: resolveMediaWidth(raw?.desktopImage, fallback?.desktopImage.width || 1400) || 1400,
      height: resolveMediaHeight(raw?.desktopImage, fallback?.desktopImage.height || 900) || 900,
      alt: resolveMediaAlt(raw?.desktopImage, fallback?.desktopImage.alt || cs.title) || fallback?.desktopImage.alt || cs.title,
    };

    const mobileSrc = resolveMediaUrl(raw?.mobileImage) || fallback?.mobileImage?.src;
    const mobileImage = mobileSrc
      ? {
          src: mobileSrc,
          width: resolveMediaWidth(raw?.mobileImage, fallback?.mobileImage?.width || 768) || 768,
          height: resolveMediaHeight(raw?.mobileImage, fallback?.mobileImage?.height || 500) || 500,
          alt: resolveMediaAlt(raw?.mobileImage, fallback?.mobileImage?.alt || cs.title) || fallback?.mobileImage?.alt || cs.title,
        }
      : undefined;

    return {
      eyebrow: raw?.eyebrow || fallback?.eyebrow,
      heading: raw?.heading || fallback?.heading,
      description: raw?.description || fallback?.description,
      desktopImage,
      mobileImage,
    };
  };

  const showcaseTop = resolveShowcase(cs.showcaseTop, fallbackDetail?.showcaseTop);
  const showcaseBottom = resolveShowcase(cs.showcaseBottom, fallbackDetail?.showcaseBottom);

  const challenge = cs.challenge
    ? {
        eyebrow: cs.challenge.eyebrow || fallbackDetail?.challenge?.eyebrow,
        heading: cs.challenge.heading || fallbackDetail?.challenge?.heading || "The Challenge",
        description: cs.challenge.description || fallbackDetail?.challenge?.description || "",
        items: cs.challenge.items && cs.challenge.items.length > 0
          ? cs.challenge.items.map((it) => ({
              number: it.number || "",
              title: it.title || "",
              description: it.description || "",
            }))
          : fallbackDetail?.challenge?.items || [],
      }
    : fallbackDetail?.challenge;

  const solutions = cs.solutions
    ? {
        eyebrow: cs.solutions.eyebrow || fallbackDetail?.solutions?.eyebrow,
        heading: cs.solutions.heading || fallbackDetail?.solutions?.heading || "Our Solution",
        lead: cs.solutions.lead || fallbackDetail?.solutions?.lead || "",
        items: cs.solutions.items && cs.solutions.items.length > 0
          ? cs.solutions.items.map((it) => ({
              number: it.number || "",
              text: it.text || "",
            }))
          : fallbackDetail?.solutions?.items || [],
      }
    : fallbackDetail?.solutions;

  const platformArchitecture =
    cs.platformArchitecture &&
    cs.platformArchitecture.flowRows &&
    cs.platformArchitecture.flowRows.length > 0
      ? {
          eyebrow:
            cs.platformArchitecture.eyebrow ||
            fallbackDetail?.platformArchitecture?.eyebrow,
          heading:
            cs.platformArchitecture.heading ||
            fallbackDetail?.platformArchitecture?.heading ||
            "Platform Architecture",
          description:
            cs.platformArchitecture.description ||
            fallbackDetail?.platformArchitecture?.description,
          coreRuleLabel:
            cs.platformArchitecture.coreRuleLabel ||
            fallbackDetail?.platformArchitecture?.coreRuleLabel,
          coreRuleText:
            cs.platformArchitecture.coreRuleText ||
            fallbackDetail?.platformArchitecture?.coreRuleText,
          flowRows: cs.platformArchitecture.flowRows.map((row) => ({
            showArrowAfter: Boolean(row.showArrowAfter),
            nodes: (row.nodes || []).map((node) => ({
              variant: node.variant || "default",
              category: node.category || "",
              title: node.title || "",
            })),
          })),
        }
      : fallbackDetail?.platformArchitecture;

  const keyFeatures =
    cs.keyFeatures && cs.keyFeatures.items && cs.keyFeatures.items.length > 0
      ? {
          eyebrow: cs.keyFeatures.eyebrow || fallbackDetail?.keyFeatures?.eyebrow,
          heading:
            cs.keyFeatures.heading ||
            fallbackDetail?.keyFeatures?.heading ||
            "Key Features Delivered",
          description:
            cs.keyFeatures.description ||
            fallbackDetail?.keyFeatures?.description,
          isTwoColumn: Boolean(cs.keyFeatures.isTwoColumn),
          items: cs.keyFeatures.items.map((it) => {
            const headers = (it.tableHeaders || [])
              .map((h) => h.text || "")
              .filter(Boolean);
            const rows = (it.tableRows || [])
              .map((row) => (row.cells || []).map((cell) => cell.text || ""))
              .filter((row) => row.length > 0);
            return {
              number: it.number || "",
              title: it.title || "",
              description: it.description || undefined,
              label: it.label || undefined,
              table:
                headers.length > 0 && rows.length > 0
                  ? { headers, rows }
                  : undefined,
            };
          }),
        }
      : fallbackDetail?.keyFeatures;

  const performanceSecurity =
    cs.performanceSecurity &&
    (cs.performanceSecurity.heading ||
      cs.performanceSecurity.leftTitle ||
      cs.performanceSecurity.rightTitle ||
      (cs.performanceSecurity.leftRows &&
        cs.performanceSecurity.leftRows.length > 0) ||
      (cs.performanceSecurity.rightItems &&
        cs.performanceSecurity.rightItems.length > 0))
      ? {
          eyebrow:
            cs.performanceSecurity.eyebrow ||
            fallbackDetail?.performanceSecurity?.eyebrow,
          heading:
            cs.performanceSecurity.heading ||
            fallbackDetail?.performanceSecurity?.heading ||
            "Performance & Security",
          description:
            cs.performanceSecurity.description ||
            fallbackDetail?.performanceSecurity?.description,
          leftTitle:
            cs.performanceSecurity.leftTitle ||
            fallbackDetail?.performanceSecurity?.leftTitle ||
            "",
          leftSubtitle:
            cs.performanceSecurity.leftSubtitle ||
            fallbackDetail?.performanceSecurity?.leftSubtitle,
          leftDescription:
            cs.performanceSecurity.leftDescription ||
            fallbackDetail?.performanceSecurity?.leftDescription,
          leftRows: (cs.performanceSecurity.leftRows || []).map((row) => ({
            title: row.title || "",
            detail: row.detail || "",
            metric: row.metric || "",
          })),
          leftNote:
            cs.performanceSecurity.leftNote ||
            fallbackDetail?.performanceSecurity?.leftNote,
          rightTitle:
            cs.performanceSecurity.rightTitle ||
            fallbackDetail?.performanceSecurity?.rightTitle,
          rightDescription:
            cs.performanceSecurity.rightDescription ||
            fallbackDetail?.performanceSecurity?.rightDescription,
          rightItems:
            cs.performanceSecurity.rightItems &&
            cs.performanceSecurity.rightItems.length > 0
              ? cs.performanceSecurity.rightItems.map((item) => ({
                  title: item.title || "",
                  description: item.description || "",
                }))
              : undefined,
          rightNote:
            cs.performanceSecurity.rightNote ||
            fallbackDetail?.performanceSecurity?.rightNote,
        }
      : fallbackDetail?.performanceSecurity;

  const measuredResults =
    cs.measuredResults &&
    cs.measuredResults.items &&
    cs.measuredResults.items.length > 0
      ? {
          eyebrow:
            cs.measuredResults.eyebrow ||
            fallbackDetail?.measuredResults?.eyebrow,
          heading:
            cs.measuredResults.heading ||
            fallbackDetail?.measuredResults?.heading ||
            "Measured Results",
          description:
            cs.measuredResults.description ||
            fallbackDetail?.measuredResults?.description,
          items: cs.measuredResults.items.map((item) => ({
            stat: item.stat || "",
            label: item.label || "",
            note: item.note || undefined,
          })),
        }
      : fallbackDetail?.measuredResults;

  const teamProcess =
    cs.teamProcess &&
    (cs.teamProcess.heading ||
      (cs.teamProcess.teamChips && cs.teamProcess.teamChips.length > 0) ||
      (cs.teamProcess.processSteps && cs.teamProcess.processSteps.length > 0))
      ? {
          eyebrow:
            cs.teamProcess.eyebrow || fallbackDetail?.teamProcess?.eyebrow,
          heading:
            cs.teamProcess.heading ||
            fallbackDetail?.teamProcess?.heading ||
            "",
          teamChips: (cs.teamProcess.teamChips || []).map((chip) => ({
            count: chip.count || "",
            role: chip.role || "",
          })),
          processHeading:
            cs.teamProcess.processHeading ||
            fallbackDetail?.teamProcess?.processHeading ||
            "",
          processDescription:
            cs.teamProcess.processDescription ||
            fallbackDetail?.teamProcess?.processDescription,
          processSteps: (cs.teamProcess.processSteps || []).map((step) => ({
            number: step.number || "",
            text: step.text || "",
          })),
        }
      : fallbackDetail?.teamProcess;

  const projectDelivery =
    cs.projectDelivery &&
    cs.projectDelivery.items &&
    cs.projectDelivery.items.length > 0
      ? {
          eyebrow:
            cs.projectDelivery.eyebrow ||
            fallbackDetail?.projectDelivery?.eyebrow,
          heading:
            cs.projectDelivery.heading ||
            fallbackDetail?.projectDelivery?.heading ||
            "Project Delivery & Technology",
          items: cs.projectDelivery.items.map((it) => ({
            category: it.category || undefined,
            name: it.name || "",
          })),
        }
      : fallbackDetail?.projectDelivery;

  const projectTakeaway =
    cs.projectTakeaway &&
    cs.projectTakeaway.paragraphs &&
    cs.projectTakeaway.paragraphs.length > 0
      ? {
          eyebrow:
            cs.projectTakeaway.eyebrow ||
            fallbackDetail?.projectTakeaway?.eyebrow,
          heading:
            cs.projectTakeaway.heading ||
            fallbackDetail?.projectTakeaway?.heading ||
            "Project Takeaway",
          paragraphs: cs.projectTakeaway.paragraphs.map((p) => ({
            text: p.text || "",
            highlight: Boolean(p.highlight),
          })),
        }
      : fallbackDetail?.projectTakeaway;

  const customSections = Array.isArray(cs.customSections)
    ? cs.customSections.length > 0
      ? cs.customSections.map((s) => ({
          eyebrow: s.eyebrow || undefined,
          heading: s.heading,
          lead: s.lead || undefined,
          description: s.description || undefined,
          items:
            s.items && s.items.length > 0
              ? s.items.map((i) => ({
                  number: i.number || undefined,
                  title: i.title || undefined,
                  description: i.description || undefined,
                  note: i.note || undefined,
                }))
              : undefined,
          takeaways:
            s.takeaways && s.takeaways.length > 0
              ? s.takeaways.map((t) => t.text || "").filter(Boolean)
              : undefined,
        }))
      : undefined
    : fallbackDetail?.customSections;

  const relatedCaseStudyItems = Array.isArray(cs.relatedCaseStudies)
    ? cs.relatedCaseStudies
        .map((r) =>
          typeof r === "object" && r !== null && "slug" in r
            ? adaptRelatedCaseStudyDoc(r as CaseStudy)
            : null,
        )
        .filter((item): item is CaseStudyRelatedItem => Boolean(item))
    : undefined;

  const relatedCaseStudies = Array.isArray(cs.relatedCaseStudies)
    ? cs.relatedCaseStudies.length > 0
      ? (relatedCaseStudyItems?.map((item) => item.slug) ?? [])
      : undefined
    : fallbackDetail?.relatedCaseStudies;

  const archiveTags =
    cs.archive?.tags && cs.archive.tags.length > 0
      ? (cs.archive.tags.map((t) => t.tag).filter(Boolean) as string[])
      : fallbackDetail?.archive.tags || fallbackItem?.tags;

  const heroEyebrows =
    cs.heroEyebrows && cs.heroEyebrows.length > 0
      ? cs.heroEyebrows.map((eb) => eb.text).filter(Boolean)
      : fallbackDetail?.heroEyebrows ||
        ([cs.technology, cs.industry].filter(Boolean) as string[]);

  const technology =
    cs.technology || fallbackDetail?.technology || "Shopify / Shopify Plus";
  const seoImageUrl = resolveMediaUrl(cs.seo?.metaImage);
  const seoImage = seoImageUrl
    ? {
        src: seoImageUrl,
        width: resolveMediaWidth(cs.seo?.metaImage, heroImage.width) || heroImage.width,
        height: resolveMediaHeight(cs.seo?.metaImage, heroImage.height) || heroImage.height,
        alt: resolveMediaAlt(cs.seo?.metaImage, cs.title) || cs.title,
      }
    : undefined;

  return {
    slug,
    clientName: cs.clientName || fallbackDetail?.clientName || cs.title,
    title: cs.title,
    summary: cs.summary || fallbackDetail?.summary || "",
    projectTitle: cs.projectTitle || fallbackDetail?.projectTitle || cs.title,
    industry: cs.industry ?? fallbackDetail?.industry ?? "",
    technology,
    location: cs.location || fallbackDetail?.location || "Surat, Gujarat, India",
    websiteUrl:
      normalizeCaseStudyExternalUrl(cs.websiteUrl) ||
      fallbackDetail?.websiteUrl ||
      undefined,
    appStoreUrl:
      normalizeCaseStudyExternalUrl(cs.appStoreUrl) ||
      fallbackDetail?.appStoreUrl ||
      undefined,
    playStoreUrl:
      normalizeCaseStudyExternalUrl(cs.playStoreUrl) ||
      fallbackDetail?.playStoreUrl ||
      undefined,
    heroEyebrows,
    archive: {
      title: cs.archive?.title || cs.title,
      technology:
        cs.archive?.technology ||
        cs.technology ||
        fallbackDetail?.archive.technology ||
        "Shopify / Shopify Plus",
      industry: cs.archive?.industry ?? cs.industry ?? fallbackDetail?.archive.industry ?? "",
      excerpt: cs.archive?.excerpt || cs.summary || fallbackDetail?.archive.excerpt || "",
      tags: archiveTags,
    },
    hero: {
      image: heroImage,
    },
    keyMetrics,
    showcaseTop,
    challenge,
    solutions,
    platformArchitecture,
    keyFeatures,
    performanceSecurity,
    showcaseBottom,
    measuredResults,
    teamProcess,
    projectDelivery,
    projectTakeaway,
    relatedCaseStudies,
    relatedCaseStudyItems:
      relatedCaseStudyItems && relatedCaseStudyItems.length > 0
        ? relatedCaseStudyItems
        : undefined,
    customSections,
    seo: {
      title: cs.seo?.metaTitle || fallbackDetail?.seo.title || cs.title,
      description:
        cs.seo?.metaDescription ||
        fallbackDetail?.seo.description ||
        cs.summary ||
        cs.archive?.excerpt ||
        `${cs.title} — ${technology} case study by Dynamic Dreamz.`,
      lastModified:
        cs.updatedAt ||
        fallbackDetail?.seo.lastModified ||
        new Date().toISOString(),
      canonicalPath: normalizeCaseStudyCanonicalPath(cs.seo?.canonicalUrl, slug),
      image: seoImage,
    },
  };
}

const getCachedPayloadTestimonials = unstable_cache(
  async (limit: number): Promise<Testimonial[]> => {
    const payload = await getPayload({ config });
    const res = await payload.find({
      collection: "testimonials",
      limit,
      sort: "id",
      depth: 1,
    });
    return res.docs;
  },
  ["payload-testimonials"],
  { tags: ["testimonials"], revalidate: 3600 },
);

export const getPayloadTestimonials = cache(
  async (limit = 100): Promise<Testimonial[]> => {
    try {
      return await getCachedPayloadTestimonials(limit);
    } catch (err) {
      console.warn("Payload getPayloadTestimonials warning:", err);
      return [];
    }
  },
);

export const getPayloadAdaptedTestimonials = cache(
  async (limit = 100): Promise<HappyClientTestimonialItem[]> => {
    const docs = await getPayloadTestimonials(limit);
    if (!docs || docs.length === 0) return [];

    return docs.map((t) => {
      const portraitMedia =
        typeof t.portrait === "object" && t.portrait !== null
          ? (t.portrait as Media)
          : typeof t.avatar === "object" && t.avatar !== null
            ? (t.avatar as Media)
            : null;
      const portraitUrl =
        resolveMediaUrl(t.portrait) ||
        resolveMediaUrl(t.avatar) ||
        "/assets/testimonials/shari-leidich.webp";
      const imageAlt =
        portraitMedia?.alt?.trim() ||
        (t.company ? `${t.clientName}, ${t.company}` : t.clientName);
      const logoUrl = resolveMediaUrl(t.companyLogo) || undefined;
      const logoMedia =
        typeof t.companyLogo === "object" && t.companyLogo !== null
          ? (t.companyLogo as Media)
          : null;

      return {
        name: t.clientName,
        company: t.company,
        quote: t.quote,
        videoId: t.videoId || "",
        image: portraitUrl,
        imageAlt,
        logo: logoUrl,
        logoAlt: t.companyLogoAlt || `${t.company} logo`,
        logoWidth: logoMedia?.width || 120,
        logoHeight: logoMedia?.height || 40,
      };
    });
  },
);

export function adaptPayloadTestimonial(
  t: Testimonial,
): {
  title: string;
  quote: string;
  name: string;
  company: string;
  companyHref?: string;
  avatar: string;
  portrait: string;
  logo?: string;
  logoAlt?: string;
  videoId: string;
  videoUploadDate: string;
} {
  return {
    title: t.title || t.quote.slice(0, 50),
    quote: t.quote,
    name: t.clientName,
    company: t.company,
    companyHref: t.companyHref || undefined,
    avatar: resolveMediaUrl(t.avatar) || "/assets/testimonials/shari-leidich.webp",
    portrait: resolveMediaUrl(t.portrait) || resolveMediaUrl(t.avatar) || "/assets/testimonials/shari-leidich.webp",
    logo: resolveMediaUrl(t.companyLogo) || undefined,
    logoAlt: t.companyLogoAlt || `${t.company} logo`,
    videoId: t.videoId || "",
    videoUploadDate: t.videoUploadDate || "2024-05-15",
  };
}

const getCachedPayloadCategories = unstable_cache(
  async (limit: number) => {
    const payload = await getPayload({ config });
    const res = await payload.find({
      collection: "categories",
      limit,
      sort: "name",
    });
    return res.docs;
  },
  ["payload-categories"],
  { tags: ["categories"], revalidate: 3600 },
);

export const getPayloadCategories = cache(async function getPayloadCategories(limit = 100) {
  try {
    return await getCachedPayloadCategories(limit);
  } catch (err) {
    console.warn("Payload getPayloadCategories warning:", err);
    return [];
  }
});

const getCachedPayloadCategoryBySlug = unstable_cache(
  async (slug: string) => {
    const payload = await getPayload({ config });
    const res = await payload.find({
      collection: "categories",
      where: { slug: { equals: slug } },
      limit: 1,
    });
    return res.docs[0] || null;
  },
  ["payload-category-by-slug"],
  { tags: ["categories"], revalidate: 3600 },
);

export const getPayloadCategoryBySlug = cache(async function getPayloadCategoryBySlug(slug: string) {
  try {
    return await getCachedPayloadCategoryBySlug(slug);
  } catch (err) {
    console.warn(`Payload getPayloadCategoryBySlug(${slug}) warning:`, err);
    return null;
  }
});

const getCachedPayloadAuthors = unstable_cache(
  async (limit: number) => {
    const payload = await getPayload({ config });
    const res = await payload.find({
      collection: "authors",
      limit,
      sort: "name",
    });
    return res.docs;
  },
  ["payload-authors"],
  { tags: ["authors"], revalidate: 3600 },
);

export const getPayloadAuthors = cache(async function getPayloadAuthors(limit = 50) {
  try {
    return await getCachedPayloadAuthors(limit);
  } catch (err) {
    console.warn("Payload getPayloadAuthors warning:", err);
    return [];
  }
});

const getCachedPayloadAuthorBySlug = unstable_cache(
  async (slug: string) => {
    const payload = await getPayload({ config });
    const res = await payload.find({
      collection: "authors",
      where: { slug: { equals: slug } },
      limit: 1,
    });
    return res.docs[0] || null;
  },
  ["payload-author-by-slug"],
  { tags: ["authors"], revalidate: 3600 },
);

export const getPayloadAuthorBySlug = cache(async function getPayloadAuthorBySlug(slug: string) {
  try {
    return await getCachedPayloadAuthorBySlug(slug);
  } catch (err) {
    console.warn(`Payload getPayloadAuthorBySlug(${slug}) warning:`, err);
    return null;
  }
});

const getCachedPayloadFormById = unstable_cache(
  async (normalizedId: number | string) => {
    const payload = await getPayload({ config });
    return await payload.findByID({
      collection: "forms",
      id: normalizedId,
      depth: 2,
    });
  },
  ["payload-form-by-id"],
  { tags: ["forms"], revalidate: 3600 },
);

export const getPayloadFormById = cache(async function getPayloadFormById(id: number | string) {
  try {
    const normalizedId = typeof id === "string" && !isNaN(Number(id)) ? Number(id) : id;
    return await getCachedPayloadFormById(normalizedId);
  } catch (err) {
    console.warn(`Payload getPayloadFormById(${id}) warning:`, err);
    return null;
  }
});

const getCachedPayloadFormByTitle = unstable_cache(
  async (title: string) => {
    const payload = await getPayload({ config });
    const res = await payload.find({
      collection: "forms",
      where: {
        title: { equals: title },
      },
      depth: 2,
      limit: 1,
    });
    return res.docs[0] || null;
  },
  ["payload-form-by-title"],
  { tags: ["forms"], revalidate: 3600 },
);

export const getPayloadFormByTitle = cache(async function getPayloadFormByTitle(title: string) {
  try {
    return await getCachedPayloadFormByTitle(title);
  } catch (err) {
    console.warn(`Payload getPayloadFormByTitle(${title}) warning:`, err);
    return null;
  }
});

const getCachedPayloadForms = unstable_cache(
  async (limit: number) => {
    const payload = await getPayload({ config });
    const res = await payload.find({
      collection: "forms",
      limit,
      sort: "title",
    });
    return res.docs;
  },
  ["payload-forms-list"],
  { tags: ["forms"], revalidate: 3600 },
);

export const getPayloadForms = cache(async function getPayloadForms(limit = 100) {
  try {
    return await getCachedPayloadForms(limit);
  } catch (err) {
    console.warn("Payload getPayloadForms warning:", err);
    return [];
  }
});

/**
 * Resolves a CMS form deterministically by its immutable `formKey` first,
 * falling back to case-insensitive or slugified title matching so admin
 * display title edits cannot silently break Server Action lead capture.
 */
export const getPayloadFormByKeyOrTitle = cache(
  async function getPayloadFormByKeyOrTitle(formKey: string, fallbackTitle: string) {
    try {
      const forms = await getPayloadForms(100);
      const targetKey = formKey.trim().toLowerCase();
      const targetTitle = fallbackTitle.trim().toLowerCase();

      const byKey = forms.find(
        (f) => typeof f.formKey === "string" && f.formKey.trim().toLowerCase() === targetKey,
      );
      if (byKey) return byKey;

      const byExactTitle = forms.find(
        (f) => typeof f.title === "string" && f.title.trim().toLowerCase() === targetTitle,
      );
      if (byExactTitle) return byExactTitle;

      return (
        forms.find(
          (f) =>
            typeof f.title === "string" &&
            f.title
              .trim()
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/^-+|-+$/g, "") === targetKey,
        ) || null
      );
    } catch (err) {
      console.warn(`Payload getPayloadFormByKeyOrTitle(${formKey}) warning:`, err);
      return null;
    }
  },
);

