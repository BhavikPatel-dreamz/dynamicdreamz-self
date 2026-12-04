import Image from "next/image";

import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SmartLink } from "@/components/ui/smart-link";
import { caseStudiesUiCopy, type CaseStudiesUiCopy } from "@/content/case-studies-ui";
import { getCaseStudyBySlug } from "@/content/case-study-details";
import { cn } from "@/lib/class-names";
import type { CaseStudyDetail, CaseStudyRelatedItem } from "@/types/case-study";

import { CaseStudyKeyMetrics } from "./CaseStudyMetricsStrip";
import { CaseStudyChallenge, CaseStudySolutions } from "./CaseStudyOverviewSplit";
import { CaseStudyMeasuredResultsSection } from "./CaseStudyMeasuredResultsSection";
import { CaseStudyPerformanceSecuritySection } from "./CaseStudyPerformanceSecuritySection";
import { CaseStudyPlatformArchitectureSection } from "./CaseStudyPlatformArchitectureSection";
import { CaseStudyProjectTakeawaySection } from "./CaseStudyProjectTakeawaySection";
import { CaseStudyTeamProcessSection } from "./CaseStudyTeamProcessSection";
import {
  CaseStudyKeyFeatures,
  CaseStudyServiceDelivered,
  CaseStudyCustomSections,
} from "./CaseStudyVisualGallery";
import {
  CaseStudyShowcaseTop,
  CaseStudyShowcaseBottom,
} from "./CaseStudyShowcaseSection";
import { CaseStudyRelated } from "./RelatedCaseStudiesSection";

type CaseStudyHeroProps = {
  caseStudy: CaseStudyDetail;
  uiCopy?: CaseStudiesUiCopy;
};

export function CaseStudyHero({
  caseStudy,
  uiCopy = caseStudiesUiCopy,
}: CaseStudyHeroProps) {
  const eyebrowBadges =
    caseStudy.heroEyebrows && caseStudy.heroEyebrows.length > 0
      ? caseStudy.heroEyebrows
      : [caseStudy.technology, caseStudy.industry].filter(Boolean);
  const summaryParagraphs = caseStudy.summary
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
  const hasStoreLinks = Boolean(caseStudy.appStoreUrl || caseStudy.playStoreUrl);

  return (
    <section
      className="case-study-hero relative bg-[#F7F4E9] pt-[151px] pb-[60px] max-[1200px]:pt-[124px] max-[768px]:px-1"
      aria-labelledby="case-study-title"
    >
      <Container>
        <div className="wrapper flex flex-wrap items-center justify-between max-[992px]:flex-col-reverse max-[992px]:gap-0">
          <div className="left-col w-[47%] max-[1200px]:w-1/2 max-[992px]:mt-10 max-[992px]:w-full">
            <div className="hero-content">
              {eyebrowBadges.length > 0 && (
                <Eyebrow
                  as="div"
                  className="mb-[15px]"
                  items={eyebrowBadges}
                  linePosition="overlay"
                />
              )}
              <h1
                id="case-study-title"
                className="mb-3 font-montreal-medium text-[35px] font-normal leading-[49px] tracking-normal text-[#282828] max-[768px]:text-[24px] max-[768px]:leading-[31.2px]"
              >
                {caseStudy.title}
              </h1>
              {summaryParagraphs.map((paragraph, index) => (
                <p
                  key={`hero-summary-${index}`}
                  className="mb-[15px] font-montserrat text-sm font-normal leading-6 text-[#535353] whitespace-pre-line"
                >
                  {paragraph}
                </p>
              ))}
              <div className="btns_group flex flex-wrap items-center gap-2.5 pt-2.5 max-[576px]:w-full max-[576px]:flex-col max-[576px]:items-start">
                {hasStoreLinks ? (
                  <>
                    {caseStudy.appStoreUrl ? (
                      <SmartLink
                        href={caseStudy.appStoreUrl}
                        external
                        className="platform-logo inline-flex"
                      >
                        <Image
                          src={uiCopy.appStoreBadgeSrc}
                          alt={uiCopy.downloadAppStore}
                          width={123}
                          height={41}
                          className="h-[41px] w-[123px]"
                        />
                      </SmartLink>
                    ) : null}
                    {caseStudy.playStoreUrl ? (
                      <SmartLink
                        href={caseStudy.playStoreUrl}
                        external
                        className="platform-logo inline-flex"
                      >
                        <Image
                          src={uiCopy.playStoreBadgeSrc}
                          alt={uiCopy.downloadGooglePlay}
                          width={130}
                          height={41}
                          className="h-[41px] w-[130px]"
                        />
                      </SmartLink>
                    ) : null}
                  </>
                ) : caseStudy.websiteUrl ? (
                  <ButtonLink
                    href={caseStudy.websiteUrl}
                    external
                    variant="primary"
                    aria-label={uiCopy.visitWebsite}
                    className="max-[576px]:w-full"
                  >
                    {uiCopy.visitWebsite}
                  </ButtonLink>
                ) : null}
                <ButtonLink
                  href="#explore"
                  variant="outline"
                  aria-label={uiCopy.exploreCaseStudyAriaLabel}
                  className="max-[576px]:w-full"
                >
                  {uiCopy.exploreCaseStudy}
                </ButtonLink>
              </div>
            </div>
          </div>

          <div className="right-col w-[46%] max-[1200px]:w-[47%] max-[992px]:w-full">
            <div className="case-study-img relative flex w-full overflow-hidden rounded-[28px] pb-[68%]">
              <Image
                src={caseStudy.hero.image.src}
                alt={caseStudy.hero.image.alt}
                fill
                sizes="(max-width: 991px) calc(100vw - 40px), 571px"
                className="size-full object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

type CaseStudyAllInfoProps = {
  caseStudy: CaseStudyDetail;
  id?: string;
  uiCopy?: CaseStudiesUiCopy;
};

export function CaseStudyAllInfo({
  caseStudy,
  id,
  uiCopy = caseStudiesUiCopy,
}: CaseStudyAllInfoProps) {
  const items = [
    {
      label: uiCopy.facts.project,
      value: caseStudy.projectTitle || caseStudy.title,
      isPrimary: true,
    },
    {
      label: uiCopy.facts.industry,
      value: caseStudy.industry,
      isPrimary: false,
    },
    {
      label: uiCopy.facts.technology,
      value: caseStudy.technology,
      isPrimary: false,
    },
    {
      label: uiCopy.facts.location,
      value: caseStudy.location,
      isPrimary: false,
    },
  ];

  return (
    <section
      id={id}
      className={cn(
        "border-b border-[rgba(40,40,40,0.11)] bg-white max-[768px]:border-b-0",
        id ? "scroll-mt-20" : undefined,
      )}
      aria-label={uiCopy.keyMetricsHeading}
    >
      <Container>
        <div className="flex flex-wrap">
          {items.map((item) => (
            <div
              key={item.label}
              className={
                item.isPrimary
                  ? "w-[40%] border-l-0 py-6 pr-6 pl-0 max-[1200px]:w-1/2 max-[1200px]:p-5 max-[768px]:w-full max-[768px]:border-b max-[768px]:border-[rgba(40,40,40,0.11)] max-[768px]:py-4 max-[768px]:px-0"
                  : "w-[20%] border-l border-[rgba(40,40,40,0.11)] p-6 max-[1200px]:w-1/2 max-[1200px]:p-5 max-[1200px]:even:border-l max-[1200px]:odd:border-l-0 max-[768px]:w-full max-[768px]:border-l-0 max-[768px]:border-b max-[768px]:border-[rgba(40,40,40,0.11)] max-[768px]:py-4 max-[768px]:px-0"
              }
            >
              <span className="mb-1.5 block font-montserrat text-[14px] font-extrabold uppercase leading-[19px] tracking-[1.12px] text-[#282828]">
                {item.label}
              </span>
              <p className="m-0 font-sans text-sm font-normal leading-6 text-[#535353]">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export type CaseStudyDetailPageProps = {
  caseStudy: CaseStudyDetail;
  uiCopy?: CaseStudiesUiCopy;
};

function resolveStaticRelatedItems(
  relatedSlugs?: readonly string[],
): CaseStudyRelatedItem[] {
  if (!relatedSlugs || relatedSlugs.length === 0) return [];
  return relatedSlugs
    .map((slug) => getCaseStudyBySlug(slug))
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry))
    .map((entry) => ({
      slug: entry.slug,
      title: entry.archive?.title || entry.title,
      technology: entry.archive?.technology || entry.technology,
      industry: entry.archive?.industry || entry.industry,
      tags:
        entry.archive?.tags && entry.archive.tags.length > 0
          ? entry.archive.tags
          : entry.archive?.technology
            ? [entry.archive.technology]
            : [],
      image: entry.hero.image,
    }));
}

export function CaseStudyDetailPage({
  caseStudy,
  uiCopy = caseStudiesUiCopy,
}: CaseStudyDetailPageProps) {
  const hasKeyMetrics = Boolean(
    caseStudy.keyMetrics?.items && caseStudy.keyMetrics.items.length > 0,
  );
  const hasChallenge = Boolean(
    caseStudy.challenge?.items && caseStudy.challenge.items.length > 0,
  );
  const followsKeyFeatures = Boolean(
    caseStudy.keyFeatures?.items &&
      caseStudy.keyFeatures.items.length > 0 &&
      !caseStudy.performanceSecurity,
  );
  const relatedItems =
    caseStudy.relatedCaseStudyItems && caseStudy.relatedCaseStudyItems.length > 0
      ? caseStudy.relatedCaseStudyItems
      : resolveStaticRelatedItems(caseStudy.relatedCaseStudies);

  return (
    <div className="single-case-study overflow-x-clip">
      <CaseStudyHero caseStudy={caseStudy} uiCopy={uiCopy} />
      <CaseStudyAllInfo
        caseStudy={caseStudy}
        id={hasChallenge ? undefined : "explore"}
        uiCopy={uiCopy}
      />
      {caseStudy.keyMetrics && (
        <CaseStudyKeyMetrics keyMetrics={caseStudy.keyMetrics} />
      )}
      {caseStudy.showcaseTop && (
        <CaseStudyShowcaseTop
          showcase={caseStudy.showcaseTop}
          hasKeyMetrics={hasKeyMetrics}
        />
      )}
      <CaseStudyChallenge challenge={caseStudy.challenge} uiCopy={uiCopy} />
      <CaseStudySolutions solutions={caseStudy.solutions} uiCopy={uiCopy} />
      {caseStudy.platformArchitecture && (
        <CaseStudyPlatformArchitectureSection
          platformArchitecture={caseStudy.platformArchitecture}
          uiCopy={uiCopy}
        />
      )}
      {caseStudy.keyFeatures && (
        <CaseStudyKeyFeatures keyFeatures={caseStudy.keyFeatures} uiCopy={uiCopy} />
      )}
      {caseStudy.performanceSecurity && (
        <CaseStudyPerformanceSecuritySection
          performanceSecurity={caseStudy.performanceSecurity}
          uiCopy={uiCopy}
        />
      )}
      {caseStudy.showcaseBottom && (
        <CaseStudyShowcaseBottom
          showcase={caseStudy.showcaseBottom}
          followsKeyFeatures={followsKeyFeatures}
        />
      )}
      {caseStudy.measuredResults && (
        <CaseStudyMeasuredResultsSection
          measuredResults={caseStudy.measuredResults}
          uiCopy={uiCopy}
        />
      )}
      {caseStudy.teamProcess && (
        <CaseStudyTeamProcessSection teamProcess={caseStudy.teamProcess} uiCopy={uiCopy} />
      )}
      <CaseStudyServiceDelivered projectDelivery={caseStudy.projectDelivery} uiCopy={uiCopy} />
      {caseStudy.projectTakeaway && (
        <CaseStudyProjectTakeawaySection
          projectTakeaway={caseStudy.projectTakeaway}
          uiCopy={uiCopy}
        />
      )}
      {caseStudy.customSections && (
        <CaseStudyCustomSections sections={caseStudy.customSections} />
      )}
      <CaseStudyRelated items={relatedItems} uiCopy={uiCopy} />
    </div>
  );
}
