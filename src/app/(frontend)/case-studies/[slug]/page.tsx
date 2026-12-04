import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";

import { CaseStudyDetailPage } from "@/components/case-studies/CaseStudyDetailHero";
import { RefreshRouteOnSave } from "@/components/preview";
import { caseStudyDetails, getCaseStudyBySlug } from "@/content/case-study-details";
import { createPageMetadata, type PageSeoConfig } from "@/data/seo";
import { formatCaseStudyRoutePath } from "@/lib/case-study-slug";
import {
  adaptPayloadCaseStudyDetailUi,
  adaptPayloadCaseStudyToDetail,
  getPayloadCaseStudiesPage,
  getPayloadCaseStudyBySlug,
  getPayloadUnpublishedCaseStudySlugs,
} from "@/lib/payload";
import { createCaseStudyDetailPageSchema, serializeJsonLd } from "@/lib/schema";
import { resolveSearchRobots } from "@/lib/search-indexing";
import { absoluteMediaUrl } from "@/lib/seo";

type CaseStudyRouteProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = true;

export function generateStaticParams() {
  return caseStudyDetails.map((caseStudy) => ({ slug: caseStudy.slug }));
}

export async function generateMetadata({ params }: CaseStudyRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const draft = await draftMode();
  const csLookup = await getPayloadCaseStudyBySlug(slug, { preview: draft.isEnabled });
  if (csLookup.status === "unpublished") {
    return {
      robots: resolveSearchRobots({ index: false, follow: false }),
    };
  }
  const rawPayloadCaseStudy = csLookup.doc;
  const fallbackCaseStudy = getCaseStudyBySlug(slug);

  const caseStudy = rawPayloadCaseStudy
    ? adaptPayloadCaseStudyToDetail(rawPayloadCaseStudy, fallbackCaseStudy)
    : fallbackCaseStudy;

  if (!caseStudy) return {};

  const ogImage = caseStudy.seo.image ?? caseStudy.hero.image;
  const page: PageSeoConfig = {
    path: caseStudy.seo.canonicalPath || formatCaseStudyRoutePath(caseStudy.slug),
    title: caseStudy.seo.title,
    description: caseStudy.seo.description,
    keywords: [
      `${caseStudy.clientName} case study`,
      `${caseStudy.technology} case study`,
      caseStudy.industry ? `${caseStudy.industry} case study` : "",
      "Dynamic Dreamz case studies",
    ].filter(Boolean),
    openGraphType: "article",
    modifiedTime: caseStudy.seo.lastModified,
    image: {
      path: absoluteMediaUrl(ogImage.src) ?? ogImage.src,
      width: ogImage.width,
      height: ogImage.height,
      alt: ogImage.alt,
    },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.7,
    },
  };

  return createPageMetadata(page);
}

export default async function CaseStudyRoute({ params }: CaseStudyRouteProps) {
  const { slug } = await params;
  const draft = await draftMode();
  const [csLookup, cmsCaseStudiesPage, unpublishedSlugs] = await Promise.all([
    getPayloadCaseStudyBySlug(slug, { preview: draft.isEnabled }),
    getPayloadCaseStudiesPage(),
    getPayloadUnpublishedCaseStudySlugs(),
  ]);
  if (csLookup.status === "unpublished") {
    notFound();
  }
  const rawPayloadCaseStudy = csLookup.doc;
  const fallbackCaseStudy = getCaseStudyBySlug(slug);

  const adapted = rawPayloadCaseStudy
    ? adaptPayloadCaseStudyToDetail(rawPayloadCaseStudy, fallbackCaseStudy)
    : fallbackCaseStudy;

  if (!adapted) notFound();

  const unpublishedSet = new Set(unpublishedSlugs);
  const caseStudy =
    unpublishedSet.size > 0
      ? {
          ...adapted,
          relatedCaseStudies: adapted.relatedCaseStudies?.filter(
            (relSlug) => !unpublishedSet.has(relSlug),
          ),
          relatedCaseStudyItems: adapted.relatedCaseStudyItems?.filter(
            (relItem) => !unpublishedSet.has(relItem.slug),
          ),
        }
      : adapted;

  const uiCopy = adaptPayloadCaseStudyDetailUi(cmsCaseStudiesPage);

  return (
    <main id="main-content" data-page="case-study-detail">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(createCaseStudyDetailPageSchema(caseStudy)),
        }}
      />
      {draft.isEnabled ? <RefreshRouteOnSave /> : null}
      <CaseStudyDetailPage caseStudy={caseStudy} uiCopy={uiCopy} />
    </main>
  );
}
