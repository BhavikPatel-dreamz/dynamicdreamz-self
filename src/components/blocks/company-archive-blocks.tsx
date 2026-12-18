import React from "react";
import dynamic from "next/dynamic";
import {
  resolveMediaUrl,
  resolveMediaAlt,
  parseTextOrArray,
} from "@/components/blocks/helpers";
import type {
  CmsSectionBlock,
  BlockRendererProps,
  BlockAboutTeam,
  BlockOurWorkCaseStudies,
  BlockResourcesBlog,
  BlockResourcesStory,
  BlockResourcesTrust,
  BlockBookDiscoveryCall,
  BlockSiteMap,
  BlockPrivacyPolicy,
  BlockTermsOfService,
  BlockThankYou,
  BlockNationalLocations,
  BlockCaseStudiesArchive,
  BlockBlogsArchive,
} from "@/components/blocks/types";

const AboutTeamSection = dynamic(() =>
  import("@/components/sections/about/about-team-section").then((m) => m.AboutTeamSection),
);
const OurWorkCaseStudiesSection = dynamic(() =>
  import("@/components/sections/our-work/our-work-case-studies-section").then(
    (m) => m.OurWorkCaseStudiesSection,
  ),
);
const ResourcesBlogSection = dynamic(() =>
  import("@/components/sections/resources/resources-blog-section").then((m) => m.ResourcesBlogSection),
);
const ResourcesStorySection = dynamic(() =>
  import("@/components/sections/resources/resources-story-section").then(
    (m) => m.ResourcesStorySection,
  ),
);
const ResourcesTrustSection = dynamic(() =>
  import("@/components/sections/resources/resources-trust-section").then(
    (m) => m.ResourcesTrustSection,
  ),
);
const BookDiscoveryCallPage = dynamic(() =>
  import("@/components/sections/book-a-discovery-call-page").then((m) => m.BookDiscoveryCallPage),
);
const SiteMapPage = dynamic(() =>
  import("@/components/sections/site-map-page").then((m) => m.SiteMapPage),
);
const PrivacyPolicyPage = dynamic(() =>
  import("@/components/sections/privacy-policy-page").then((m) => m.PrivacyPolicyPage),
);
const TermsOfServicePage = dynamic(() =>
  import("@/components/sections/terms-of-service-page").then((m) => m.TermsOfServicePage),
);
const ThankYouPage = dynamic(() =>
  import("@/components/sections/thank-you-page").then((m) => m.ThankYouPage),
);
const NationalLocationsSection = dynamic(() =>
  import("@/components/sections/national-locations-section").then(
    (m) => m.NationalLocationsSection,
  ),
);
const BlogsPage = dynamic(() =>
  import("@/components/blog/BlogHubFeed").then((m) => m.BlogsPage),
);
const CaseStudiesListing = dynamic(() =>
  import("@/components/case-studies/CaseStudyHubFilterGrid").then((m) => m.CaseStudiesListing),
);
import {
  blogsPageContent,
} from "@/content/blogs";
import { caseStudiesContent } from "@/content/case-studies";
import { caseStudiesUiCopy } from "@/content/case-studies-ui";

export function renderCompanyArchiveBlock(
  normalizedType: string,
  block: CmsSectionBlock,
  context: Omit<BlockRendererProps, "sections"> & {
    blockKey: string;
  },
): React.ReactNode | undefined {
  const { caseStudiesItems, blogsArchiveProps, blockKey } = context;
  switch (normalizedType) {
          case "about-team": {
            const atBlock = block as BlockAboutTeam;
            const mapPeople = (
              list: BlockAboutTeam["keyManagers"],
            ) =>
              (list ?? []).map((p) => ({
                name: p.name,
                role: p.role,
                image: resolveMediaUrl(p.image) || p.imageSrc || "",
                alt: p.alt || resolveMediaAlt(p.image, p.name),
              }));
            const km = mapPeople(atBlock.keyManagers);
            const dl = mapPeople(atBlock.departmentLeaders);

            return (
              <AboutTeamSection
                key={blockKey}
                keyManagers={km}
                departmentLeaders={dl}
              />
            );
          }

          case "our-work-case-studies": {
            const owcsBlock = block as BlockOurWorkCaseStudies;
            const items = (owcsBlock.items ?? []).map((item) => ({
              slug: item.slug,
              category: item.category,
              industry: item.industry || "",
              title: item.title,
              excerpt: item.excerpt || "",
              chips: (item.chips ?? [])
                .map((c) => (typeof c === "string" ? c : c?.text || ""))
                .filter(Boolean),
              image: resolveMediaUrl(item.image) || item.imageSrc || "",
              imageAlt: item.imageAlt || resolveMediaAlt(item.image, item.title),
            }));

            return (
              <OurWorkCaseStudiesSection
                key={blockKey}
                eyebrow={owcsBlock.eyebrow || undefined}
                title={owcsBlock.title || ""}
                description={owcsBlock.description || ""}
                viewCaseStudyLabel={owcsBlock.viewCaseStudyLabel || ""}
                items={items}
              />
            );
          }

          case "resources-blog": {
            const rbBlock = block as BlockResourcesBlog;
            const articles = (rbBlock.articles ?? []).map((a) => ({
              title: a.title,
              href: a.href,
              image: resolveMediaUrl(a.image) || a.imageSrc || undefined,
              width: a.width || 1024,
              height: a.height || 515,
              date: a.date,
              displayDate: a.displayDate,
              category: a.category,
              categoryHref: a.categoryHref,
            }));

            return (
              <ResourcesBlogSection
                key={blockKey}
                title={rbBlock.title || ""}
                articles={articles}
              />
            );
          }

          case "resources-story": {
            const rsBlock = block as BlockResourcesStory;
            const paragraphs = (rsBlock.paragraphs ?? [])
              .map((p) => (typeof p === "string" ? p : p?.text || ""))
              .filter(Boolean);
            const reviews = (rsBlock.reviews ?? []).map((r) => ({
              name: r.name,
              href: r.href,
              reviews: r.reviews,
              rating: r.rating,
              logo: resolveMediaUrl(r.logo) || r.logoSrc || "",
              logoWidth: r.logoWidth || 78,
              logoHeight: r.logoHeight || 23,
              logoClassName: r.logoClassName || undefined,
            }));

            return (
              <ResourcesStorySection
                key={blockKey}
                title={rsBlock.title || ""}
                subtitle={rsBlock.subtitle || ""}
                paragraphs={paragraphs}
                videoId={rsBlock.videoId || ""}
                videoTitle={rsBlock.videoTitle || ""}
                poster={
                  resolveMediaUrl(rsBlock.poster) || rsBlock.posterSrc || undefined
                }
                videoPosterAlt={rsBlock.videoPosterAlt || ""}
                overlay={
                  resolveMediaUrl(rsBlock.overlay) || rsBlock.overlaySrc || undefined
                }
                starIcon={
                  resolveMediaUrl(rsBlock.starIcon) || rsBlock.starIconSrc || undefined
                }
                reviews={reviews}
              />
            );
          }

          case "resources-trust": {
            const rtBlock = block as BlockResourcesTrust;
            const stats = (rtBlock.stats ?? []).map((s) => ({
              value: s.value,
              suffix: s.suffix ?? "+",
              label: s.label,
            }));

            return (
              <ResourcesTrustSection
                key={blockKey}
                title={rtBlock.title || ""}
                description={rtBlock.description || ""}
                stats={stats}
              />
            );
          }

          case "book-discovery-call": {
            const bdcBlock = block as BlockBookDiscoveryCall;
            const hostImage =
              resolveMediaUrl(bdcBlock.host?.image) ||
              bdcBlock.host?.imageSrc ||
              "";

            return (
              <BookDiscoveryCallPage
                key={blockKey}
                content={{
                  eyebrow: bdcBlock.eyebrow || "",
                  title: bdcBlock.title || "",
                  description: bdcBlock.description || "",
                  host: {
                    name: bdcBlock.host?.name || "",
                    role: bdcBlock.host?.role || "",
                    image: hostImage,
                    imageAlt:
                      bdcBlock.host?.imageAlt ||
                      resolveMediaAlt(bdcBlock.host?.image, bdcBlock.host?.name || ""),
                  },
                  benefits: bdcBlock.benefits ?? [],
                  calendar: {
                    heading: bdcBlock.calendar?.heading || "",
                    details: bdcBlock.calendar?.details || "",
                    iframeTitle: bdcBlock.calendar?.iframeTitle || "",
                    src: bdcBlock.calendar?.src || "",
                  },
                }}
              />
            );
          }

          case "site-map": {
            const smBlock = block as BlockSiteMap;
            const checkIcon =
              resolveMediaUrl(smBlock.checkIcon) ||
              smBlock.checkIconSrc ||
              undefined;
            const links = (smBlock.links ?? []).map((l) => ({
              label: l.label,
              href: l.href,
              children:
                l.children && l.children.length > 0
                  ? l.children.map((c) => ({ label: c.label, href: c.href }))
                  : undefined,
            }));

            return (
              <SiteMapPage
                key={blockKey}
                title={smBlock.title || ""}
                checkIcon={checkIcon}
                links={links}
              />
            );
          }

          case "privacy-policy": {
            const ppBlock = block as BlockPrivacyPolicy;
            const sectionsData = (ppBlock.sections ?? []).map((sec) => ({
              title: sec.title,
              level: (sec.level === "3" ? 3 : 2) as 2 | 3,
              paragraphs:
                sec.paragraphs && sec.paragraphs.length > 0
                  ? sec.paragraphs
                      .map((p) => (typeof p === "string" ? p : p?.text || ""))
                      .filter(Boolean)
                  : undefined,
              items:
                sec.items && sec.items.length > 0
                  ? sec.items.map((item) =>
                      (item.parts ?? []).map((part) => ({
                        text: part.text,
                        strong: part.strong,
                      })),
                    )
                  : undefined,
            }));

            return (
              <PrivacyPolicyPage
                key={blockKey}
                content={{
                  heroTitle: ppBlock.heroTitle || "",
                  contactLabels: {
                    email: ppBlock.contactLabels?.email || "",
                    phone: ppBlock.contactLabels?.phone || "",
                    address: ppBlock.contactLabels?.address || "",
                  },
                  contact: ppBlock.contact,
                  sections: sectionsData,
                }}
              />
            );
          }

          case "terms-of-service": {
            const tosBlock = block as BlockTermsOfService;
            const sectionsData = (tosBlock.sections ?? []).map((sec) => ({
              title: sec.title,
              paragraphs:
                sec.paragraphs && sec.paragraphs.length > 0
                  ? sec.paragraphs
                      .map((p) => (typeof p === "string" ? p : p?.text || ""))
                      .filter(Boolean)
                  : undefined,
              items:
                sec.items && sec.items.length > 0
                  ? sec.items
                      .map((it) => (typeof it === "string" ? it : it?.text || ""))
                      .filter(Boolean)
                  : undefined,
              closingParagraphs:
                sec.closingParagraphs && sec.closingParagraphs.length > 0
                  ? sec.closingParagraphs
                      .map((p) => (typeof p === "string" ? p : p?.text || ""))
                      .filter(Boolean)
                  : undefined,
            }));

            return (
              <TermsOfServicePage
                key={blockKey}
                content={{
                  heroTitle: tosBlock.heroTitle || "",
                  intro: tosBlock.intro || "",
                  sections: sectionsData,
                  contactEmail: tosBlock.contactEmail || "",
                }}
              />
            );
          }

          case "thank-you": {
            const tyBlock = block as BlockThankYou;
            const phoneIcon =
              resolveMediaUrl(tyBlock.contactPhone?.icon) ||
              tyBlock.contactPhone?.iconSrc ||
              "/assets/thank-you/call-icon.svg";
            const emailIcon =
              resolveMediaUrl(tyBlock.contactEmail?.icon) ||
              tyBlock.contactEmail?.iconSrc ||
              "/assets/thank-you/mail-icon.svg";

            return (
              <ThankYouPage
                key={blockKey}
                variant={tyBlock.variant || "thank-you"}
                buttonPlacement={tyBlock.buttonPlacement || "above-contact"}
                content={{
                  heading: tyBlock.heading || "",
                  descriptionLine1: tyBlock.descriptionLine1 || "",
                  descriptionLine2: tyBlock.descriptionLine2 || "",
                  homeCta: {
                    label: tyBlock.homeCta?.label || "",
                    href: tyBlock.homeCta?.href || "/",
                  },
                  hideHomeCta: Boolean(tyBlock.hideHomeCta),
                  ctaCard:
                    tyBlock.ctaCard?.title &&
                    tyBlock.ctaCard?.description &&
                    tyBlock.ctaCard?.ctaLabel &&
                    tyBlock.ctaCard?.ctaHref
                      ? {
                          title: tyBlock.ctaCard.title,
                          description: tyBlock.ctaCard.description,
                          ctaLabel: tyBlock.ctaCard.ctaLabel,
                          ctaHref: tyBlock.ctaCard.ctaHref,
                        }
                      : undefined,
                  contact: {
                    phone: {
                      label: tyBlock.contactPhone?.label || "",
                      href: tyBlock.contactPhone?.href || "",
                      icon: phoneIcon,
                      iconAlt:
                        tyBlock.contactPhone?.iconAlt ||
                        resolveMediaAlt(
                          tyBlock.contactPhone?.icon,
                          "Call Icon",
                        ),
                    },
                    email: {
                      label: tyBlock.contactEmail?.label || "",
                      href: tyBlock.contactEmail?.href || "",
                      icon: emailIcon,
                      iconAlt:
                        tyBlock.contactEmail?.iconAlt ||
                        resolveMediaAlt(
                          tyBlock.contactEmail?.icon,
                          "Mail Icon",
                        ),
                    },
                  },
                }}
              />
            );
          }

          case "national-locations": {
            const nlBlock = block as BlockNationalLocations;
            const locations = (nlBlock.locations ?? []).map((item) => ({
              region: item.region,
              label: item.label,
              href: item.href,
            }));

            if (locations.length === 0) return null;

            return (
              <NationalLocationsSection
                key={blockKey}
                sectionId={nlBlock.sectionId || undefined}
                content={{
                  eyebrow: nlBlock.eyebrow || undefined,
                  heading: parseTextOrArray(nlBlock.heading),
                  description: nlBlock.description
                    ? parseTextOrArray(nlBlock.description)
                    : undefined,
                  sectionId: nlBlock.sectionId || undefined,
                  items: locations,
                }}
              />
            );
          }

          case "case-studies-archive": {
            const csArchiveBlock = block as BlockCaseStudiesArchive;
            const blockTechs = (csArchiveBlock.technologies ?? [])
              .map((t) => t.label?.trim())
              .filter((v): v is string => Boolean(v));
            const blockInds = (csArchiveBlock.industries ?? [])
              .map((i) => i.label?.trim())
              .filter((v): v is string => Boolean(v));

            return (
              <CaseStudiesListing
                key={blockKey}
                content={{
                  sectionTitle: {
                    eyebrow:
                      csArchiveBlock.eyebrow?.trim() ||
                      caseStudiesContent.sectionTitle.eyebrow,
                    heading:
                      csArchiveBlock.heading?.trim() ||
                      caseStudiesContent.sectionTitle.heading,
                    description:
                      csArchiveBlock.description?.trim() ||
                      caseStudiesContent.sectionTitle.description,
                  },
                  filter: {
                    technologies:
                      blockTechs.length > 0
                        ? blockTechs
                        : caseStudiesContent.filter.technologies,
                    industries:
                      blockInds.length > 0
                        ? blockInds
                        : caseStudiesContent.filter.industries,
                  },
                  items: caseStudiesItems ?? caseStudiesContent.items,
                }}
                ui={{
                  ...caseStudiesUiCopy,
                  searchPlaceholder:
                    csArchiveBlock.ui?.searchPlaceholder?.trim() ||
                    caseStudiesUiCopy.searchPlaceholder,
                  allTechnologies:
                    csArchiveBlock.ui?.allTechnologies?.trim() ||
                    caseStudiesUiCopy.allTechnologies,
                  allIndustries:
                    csArchiveBlock.ui?.allIndustries?.trim() ||
                    caseStudiesUiCopy.allIndustries,
                  clearFilters:
                    csArchiveBlock.ui?.clearFilters?.trim() ||
                    caseStudiesUiCopy.clearFilters,
                  viewCaseStudy:
                    csArchiveBlock.ui?.viewCaseStudy?.trim() ||
                    caseStudiesUiCopy.viewCaseStudy,
                  empty:
                    csArchiveBlock.ui?.empty?.trim() || caseStudiesUiCopy.empty,
                }}
              />
            );
          }

          case "blogs-archive": {
            const bArchiveBlock = block as BlockBlogsArchive;
            const cmsCategories = (bArchiveBlock.categories ?? [])
              .filter((c) => Boolean(c?.label?.trim() && c?.value))
              .map((c) => ({
                label: c.label.trim(),
                value: c.value,
                href: `/blogs/?category=${c.value}`,
              }));

            return (
              <BlogsPage
                key={blockKey}
                allArticles={blogsArchiveProps?.allArticles ?? []}
                query={blogsArchiveProps?.query ?? ""}
                activeCategory={blogsArchiveProps?.activeCategory}
                currentPage={blogsArchiveProps?.currentPage ?? 1}
                pageContent={{
                  heroTitle:
                    bArchiveBlock.heroTitle?.trim() ||
                    blogsPageContent.heroTitle,
                  allCategoryLabel:
                    bArchiveBlock.allCategoryLabel?.trim() ||
                    blogsPageContent.allCategoryLabel,
                  categoriesLabel:
                    bArchiveBlock.categoriesLabel?.trim() ||
                    blogsPageContent.categoriesLabel,
                  categories:
                    cmsCategories.length > 0
                      ? cmsCategories
                      : blogsPageContent.categories,
                  search: {
                    action: blogsPageContent.search.action,
                    label:
                      bArchiveBlock.search?.label?.trim() ||
                      blogsPageContent.search.label,
                    placeholder:
                      bArchiveBlock.search?.placeholder?.trim() ||
                      blogsPageContent.search.placeholder,
                    submitLabel:
                      bArchiveBlock.search?.submitLabel?.trim() ||
                      blogsPageContent.search.submitLabel,
                    noResults:
                      bArchiveBlock.search?.noResults?.trim() ||
                      blogsPageContent.search.noResults,
                  },
                  paginationLabel:
                    bArchiveBlock.paginationLabel?.trim() ||
                    blogsPageContent.paginationLabel,
                }}
              />
            );
          }
    default:
      return undefined;
  }
}
