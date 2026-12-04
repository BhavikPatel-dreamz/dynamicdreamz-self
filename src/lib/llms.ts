import {
  defaultLlmsProfile,
  type LlmsFlagshipCaseStudyEntry,
  type LlmsMetricEntry,
  type LlmsProfileContent,
  type LlmsServiceEntry,
  type LlmsServiceReachEntry,
  type LlmsTechStackEntry,
  type LlmsVerticalDetailEntry,
} from "@/content/llms";
import { pageSeoEntries } from "@/data/seo";
import { siteConfig } from "@/data/site";
import { formatCaseStudyRoutePath, normalizeCaseStudySlug } from "@/lib/case-study-slug";
import { formatPageRoutePath } from "@/lib/page-slug";
import {
  getPayloadCaseStudies,
  getPayloadPosts,
  getPayloadPublishedPages,
  getPayloadSiteSettings,
  getPayloadUnpublishedCaseStudySlugs,
} from "@/lib/payload";
import { isSearchIndexingEnabled, xRobotsTagNoIndex } from "@/lib/search-indexing";
import { absoluteUrl } from "@/lib/seo";

const DEFAULT_HQ_ADDRESS =
  "401-402, SNS Platina, Near Reliance Market, Vesu, Surat, Gujarat 395007, India";

const KNOWN_MIGRATED_PAGE_PATHS = new Set<string>(
  pageSeoEntries.map((entry) => entry.path),
);

function singleLineText(raw: unknown): string {
  if (typeof raw !== "string") return "";
  return raw.replace(/\s+/g, " ").trim();
}

function interpolateLlmsUrls(text: string): string {
  return text.replace(/\{\{URL:([^}]+)\}\}/g, (_, rawPath: string) =>
    absoluteUrl(rawPath.trim()),
  );
}

function nonEmptyArray<T>(items: readonly T[] | null | undefined, fallback: readonly T[]): readonly T[] {
  return items && items.length > 0 ? items : fallback;
}

function resolveLlmsContactInfo(settings: Awaited<ReturnType<typeof getPayloadSiteSettings>>) {
  const email = singleLineText(settings?.email) || siteConfig.email;
  const phone = singleLineText(settings?.phone) || siteConfig.phoneDisplay;
  const address =
    singleLineText(settings?.suratOffice?.address) ||
    singleLineText(settings?.address) ||
    DEFAULT_HQ_ADDRESS;

  return { email, phone, address };
}

function resolveLlmsProfile(
  settings: Awaited<ReturnType<typeof getPayloadSiteSettings>>,
): LlmsProfileContent {
  const cms = settings?.llmsProfile;
  if (!cms) return defaultLlmsProfile;

  const mapServices = (
    items: readonly { title: string; path: string; description: string }[] | null | undefined,
    fallback: readonly LlmsServiceEntry[],
  ): readonly LlmsServiceEntry[] =>
    nonEmptyArray(
      items?.map((item) => ({
        title: singleLineText(item.title),
        path: item.path?.trim() || "/",
        description: singleLineText(item.description),
      })),
      fallback,
    );

  const proofMetrics: readonly LlmsMetricEntry[] = nonEmptyArray(
    cms.proofMetrics?.map((m) => ({
      shortLabel: singleLineText(m.shortLabel),
      shortValue: singleLineText(m.shortValue),
      fullLabel: singleLineText(m.fullLabel),
      fullValue: singleLineText(m.fullValue),
    })),
    defaultLlmsProfile.proofMetrics,
  );

  const flagshipCaseStudies: readonly LlmsFlagshipCaseStudyEntry[] = nonEmptyArray(
    cms.flagshipCaseStudies?.map((c) => ({
      title: singleLineText(c.title),
      slug: normalizeCaseStudySlug(c.slug) || singleLineText(c.slug),
      summary: singleLineText(c.summary),
    })),
    defaultLlmsProfile.flagshipCaseStudies,
  );

  const detailedCapabilities: readonly LlmsVerticalDetailEntry[] = nonEmptyArray(
    cms.detailedCapabilities?.map((d) => ({
      heading: singleLineText(d.heading),
      path: d.path?.trim() || "/",
      bodyMarkdown: d.bodyMarkdown?.trim() || "",
    })),
    defaultLlmsProfile.detailedCapabilities,
  );

  const techStack: readonly LlmsTechStackEntry[] = nonEmptyArray(
    cms.techStack?.map((t) => ({
      category: singleLineText(t.category),
      items: singleLineText(t.items),
    })),
    defaultLlmsProfile.techStack,
  );

  const serviceReach: readonly LlmsServiceReachEntry[] = nonEmptyArray(
    cms.serviceReach?.map((r) => ({
      region: singleLineText(r.region),
      details: singleLineText(r.details),
    })),
    defaultLlmsProfile.serviceReach,
  );

  return {
    title: singleLineText(cms.title) || defaultLlmsProfile.title,
    summary: singleLineText(cms.summary) || defaultLlmsProfile.summary,
    fullTitle: singleLineText(cms.fullTitle) || defaultLlmsProfile.fullTitle,
    fullSummary: singleLineText(cms.fullSummary) || defaultLlmsProfile.fullSummary,
    foundingYear: singleLineText(cms.foundingYear) || defaultLlmsProfile.foundingYear,
    operatingExperience:
      singleLineText(cms.operatingExperience) || defaultLlmsProfile.operatingExperience,
    partnerStatus: singleLineText(cms.partnerStatus) || defaultLlmsProfile.partnerStatus,
    bigcommerceDirectoryUrl:
      singleLineText(cms.bigcommerceDirectoryUrl) || defaultLlmsProfile.bigcommerceDirectoryUrl,
    githubOrganizationUrl:
      singleLineText(cms.githubOrganizationUrl) || defaultLlmsProfile.githubOrganizationUrl,
    proofMetrics,
    coreServices: mapServices(cms.coreServices, defaultLlmsProfile.coreServices),
    specializedMigrations: mapServices(
      cms.specializedMigrations,
      defaultLlmsProfile.specializedMigrations,
    ),
    extendedCapabilities: mapServices(
      cms.extendedCapabilities,
      defaultLlmsProfile.extendedCapabilities,
    ),
    flagshipCaseStudies,
    detailedCapabilities,
    techStack,
    serviceReach,
  };
}

function getNewPublishedCmsPages(
  pages: Awaited<ReturnType<typeof getPayloadPublishedPages>>,
  excludePaths: ReadonlySet<string>,
  excludeStaticMigrated: boolean,
) {
  return pages
    .filter((doc) => {
      if (!doc || typeof doc.slug !== "string" || !doc.slug.trim()) return false;
      if (doc.seo?.preventIndexing) return false;
      const normalized = doc.slug.trim().replace(/^\/+|\/+$/g, "");
      if (!normalized || normalized.startsWith("thank-you-")) return false;
      const path = formatPageRoutePath(normalized);
      if (excludePaths.has(path)) return false;
      if (excludeStaticMigrated && KNOWN_MIGRATED_PAGE_PATHS.has(path)) return false;
      return true;
    })
    .map((doc) => {
      const path = formatPageRoutePath(doc.slug);
      const title =
        singleLineText(doc.seo?.metaTitle) ||
        singleLineText(doc.title) ||
        path;
      const cleanTitle = title.replace(/\s*\|\s*Dynamic Dreamz$/i, "").trim();
      const description = singleLineText(doc.seo?.metaDescription);
      return { path, title: cleanTitle, description };
    })
    .sort((a, b) => a.path.localeCompare(b.path));
}

function buildCuratedPathSet(profile: LlmsProfileContent): Set<string> {
  const paths = new Set<string>([
    "/",
    "/case-studies/",
    "/our-work/",
    "/request-quote/",
    "/book-a-discovery-call/",
    "/contact-us/",
    "/blogs/",
    "/shopify-development-usa/",
  ]);
  for (const s of [
    ...profile.coreServices,
    ...profile.specializedMigrations,
    ...profile.extendedCapabilities,
  ]) {
    paths.add(s.path.endsWith("/") ? s.path : `${s.path}/`);
  }
  return paths;
}

export function llmsTextResponse(body: string): Response {
  const headers: Record<string, string> = {
    "Content-Type": "text/plain; charset=utf-8",
    "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
  };
  if (!isSearchIndexingEnabled()) {
    headers["X-Robots-Tag"] = xRobotsTagNoIndex;
  }
  return new Response(body, { status: 200, headers });
}

export async function generateLlmsTxt(): Promise<string> {
  const [settings, publishedPages, caseStudies, unpublishedCsSlugs] = await Promise.all([
    getPayloadSiteSettings(),
    getPayloadPublishedPages(),
    getPayloadCaseStudies(1000),
    getPayloadUnpublishedCaseStudySlugs(),
  ]);

  const { email, phone, address } = resolveLlmsContactInfo(settings);
  const profile = resolveLlmsProfile(settings);
  const curatedPaths = buildCuratedPathSet(profile);
  const curatedStudySlugs = new Set(profile.flagshipCaseStudies.map((cs) => cs.slug));
  const unpublishedCsSet = new Set(unpublishedCsSlugs);
  const activeFlagships = profile.flagshipCaseStudies.filter(
    (cs) => !unpublishedCsSet.has(cs.slug),
  );

  const brandNewPages = getNewPublishedCmsPages(publishedPages, curatedPaths, true);
  const extraCaseStudies = caseStudies
    .map((cs) => {
      const slug = normalizeCaseStudySlug(cs.slug);
      if (!slug || curatedStudySlugs.has(slug)) return null;
      return {
        slug,
        title: singleLineText(cs.clientName || cs.title) || slug,
        summary: singleLineText(cs.summary || cs.projectTitle),
      };
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
    .slice(0, 10);

  const lines: string[] = [
    `# ${profile.title}`,
    "",
    `> ${profile.summary}`,
    "",
    "## Core Services",
    ...profile.coreServices.map(
      (s) => `- [${s.title}](${absoluteUrl(s.path)}): ${s.description}`,
    ),
    "",
    "## Specialized Migrations",
    ...profile.specializedMigrations.map(
      (s) => `- [${s.title}](${absoluteUrl(s.path)}): ${s.description}`,
    ),
    "",
    "## Extended Capabilities",
    ...profile.extendedCapabilities.map(
      (s) => `- [${s.title}](${absoluteUrl(s.path)}): ${s.description}`,
    ),
    "",
    "## Authoritative Proof & Metrics",
    ...profile.proofMetrics.map((m) => `- ${m.shortLabel}: ${m.shortValue}`),
    `- Partner Status: ${profile.partnerStatus}`,
    "",
    "## Flagship Case Studies & Proof",
    ...activeFlagships.map(
      (cs) =>
        `- **[${cs.title}](${absoluteUrl(formatCaseStudyRoutePath(cs.slug))}):** ${cs.summary}`,
    ),
    `- [Case Studies Overview](${absoluteUrl("/case-studies/")}): Detailed breakdowns of enterprise migrations, custom feature developments, and revenue scaling for global brands.`,
    `- [Our Work / Portfolio](${absoluteUrl("/our-work/")}): Curated showcase of Shopify, Shopify Plus, and mobile application builds.`,
    `- [Engineering & Ecommerce Blog](${absoluteUrl("/blogs/")}): Guides, tutorials, and technical insights on Shopify Plus, WordPress, and ecommerce architecture.`,
  ];

  for (const cs of extraCaseStudies) {
    const desc = cs.summary ? `: ${cs.summary}` : "";
    lines.push(
      `- [${cs.title} Case Study](${absoluteUrl(formatCaseStudyRoutePath(cs.slug))})${desc}`,
    );
  }

  if (brandNewPages.length > 0) {
    lines.push("", "## Additional Published Pages");
    for (const page of brandNewPages) {
      const desc = page.description ? `: ${page.description}` : "";
      lines.push(`- [${page.title}](${absoluteUrl(page.path)})${desc}`);
    }
  }

  lines.push(
    "",
    "## Contact & Engagement",
    `- [Request a Quote](${absoluteUrl("/request-quote/")}): Submit project requirements for a detailed proposal, scope estimate, and timeline.`,
    `- [Book a Discovery Call](${absoluteUrl("/book-a-discovery-call/")}): Schedule a direct technical consultation with eCommerce architects.`,
    `- [Contact Us](${absoluteUrl("/contact-us/")}): Global contact information, office locations, and direct inquiry channels.`,
    `- Headquarters: ${siteConfig.legalName}, ${address}`,
    `- Email: ${email}`,
    `- Telephone: ${phone}`,
    "",
    "## Optional",
    `- [Full LLM Knowledge Graph Specification](${absoluteUrl("/llms-full.txt")}): Comprehensive technical specifications, platform comparison matrices, and developer architecture details.`,
  );

  return lines.join("\n");
}

export async function generateLlmsFullTxt(): Promise<string> {
  const [settings, publishedPages, caseStudies, posts] = await Promise.all([
    getPayloadSiteSettings(),
    getPayloadPublishedPages(),
    getPayloadCaseStudies(1000),
    getPayloadPosts(1000),
  ]);

  const { email, phone, address } = resolveLlmsContactInfo(settings);
  const profile = resolveLlmsProfile(settings);
  const curatedPaths = buildCuratedPathSet(profile);
  const additionalPages = getNewPublishedCmsPages(publishedPages, curatedPaths, false);

  const lines: string[] = [
    `# ${profile.fullTitle}`,
    "",
    `> ${profile.fullSummary}`,
    "",
    "## 1. Organization & Entity Overview",
    "",
    `- **Legal Entity Name:** ${siteConfig.legalName}`,
    `- **Brand Name:** ${siteConfig.name}`,
    `- **Founding Year:** ${profile.foundingYear}`,
    `- **Operating Experience:** ${profile.operatingExperience}`,
    `- **Global Head Office:** ${address}`,
    `- **Primary Website:** ${absoluteUrl("/")}`,
    `- **Corporate Contact:** ${email} | ${phone}`,
    "- **Official Partner Accreditations:**",
    `  - Official Shopify Platinum Partner (Directory: ${siteConfig.social.shopify})`,
    `  - BigCommerce Certified Partner (Directory: ${profile.bigcommerceDirectoryUrl})`,
    `  - Official GitHub Organization: ${profile.githubOrganizationUrl}`,
    `  - Official LinkedIn: ${siteConfig.social.linkedin}`,
    "- **Verified Scale & Metrics:**",
    ...profile.proofMetrics
      .filter((m) => m.fullLabel && m.fullValue)
      .map((m) => `  - ${m.fullLabel}: ${m.fullValue}`),
    "",
    "## 2. Core Service Verticals & Technical Capabilities",
    "",
  ];

  for (const item of profile.detailedCapabilities) {
    lines.push(
      `### ${item.heading}`,
      `- **URL:** ${absoluteUrl(item.path)}`,
      interpolateLlmsUrls(item.bodyMarkdown),
      "",
    );
  }

  lines.push(
    "## 3. Technology Stack & Ecosystem Compatibility",
    "",
    ...profile.techStack.map((t) => `- **${t.category}:** ${t.items}`),
    "",
    "## 4. Geographic Service Reach",
    "",
    "Dynamic Dreamz serves mid-market and enterprise brands across primary global commerce hubs:",
    ...profile.serviceReach.map(
      (r) => `- **${r.region}:** ${interpolateLlmsUrls(r.details)}`,
    ),
    "",
    "## 5. Contact & Project Consultation",
    "",
    `- **Project Inquiry / RFP:** ${absoluteUrl("/request-quote/")}`,
    `- **Direct Technical Consultation:** ${absoluteUrl("/book-a-discovery-call/")}`,
    `- **Headquarters Address:** ${siteConfig.legalName}, ${address}`,
    `- **Direct Phone:** ${phone}`,
    `- **Official Inquiries:** ${email}`,
  );

  if (caseStudies.length > 0) {
    lines.push("", "## 6. Published Case Studies");
    for (const cs of caseStudies) {
      const slug = normalizeCaseStudySlug(cs.slug);
      if (!slug) continue;
      const title = singleLineText(cs.clientName || cs.title) || slug;
      const meta = [singleLineText(cs.technology), singleLineText(cs.industry)]
        .filter(Boolean)
        .join(" | ");
      const summary = singleLineText(cs.summary || cs.projectTitle);
      const detail = [meta, summary].filter(Boolean).join(" — ");
      lines.push(
        `- [${title}](${absoluteUrl(formatCaseStudyRoutePath(slug))})${detail ? `: ${detail}` : ""}`,
      );
    }
  }

  if (additionalPages.length > 0) {
    lines.push("", "## 7. Service & Landing Pages");
    for (const page of additionalPages) {
      lines.push(
        `- [${page.title}](${absoluteUrl(page.path)})${page.description ? `: ${page.description}` : ""}`,
      );
    }
  }

  if (posts.length > 0) {
    lines.push("", "## 8. Recent Engineering & Ecommerce Articles");
    for (const post of posts.slice(0, 40)) {
      const slug =
        typeof post.slug === "string" ? post.slug.trim().replace(/^\/+|\/+$/g, "") : "";
      if (!slug) continue;
      const title = singleLineText(post.title) || slug;
      const excerpt = singleLineText(post.excerpt);
      lines.push(
        `- [${title}](${absoluteUrl(`/blogs/${slug}/`)})${excerpt ? `: ${excerpt}` : ""}`,
      );
    }
  }

  return lines.join("\n");
}
