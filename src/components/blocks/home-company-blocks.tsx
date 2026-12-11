import React from "react";
import dynamic from "next/dynamic";
import {
  resolveMediaUrl,
  resolveMediaAlt,
} from "@/components/blocks/helpers";
import type {
  BlockRenderContext,
  CmsSectionBlock,
  BlockAboutTimeline,
  BlockAboutFounders,
  BlockLifeGallery,
  BlockOurWorkProjects,
  BlockHoursComparison,
  BlockCroBarriers,
  BlockEvaluationFramework,
  BlockWhiteLabelDelivery,
  BlockB2bArchitecture,
  BlockResourcesHub,
  BlockThemeFeaturesBanner,
  BlockAiEmpoweredDelivery,
  BlockShopifyPlusAgencySplit,
  BlockCommerceSolutionsAccordion,
  BlockSelectedWorkVideo,
  BlockInsightsBlogGrid,
  BlockCredentialTabs,
  BlockPartnerDirectoryProof,
  BlockShopifyCroAssessment,
  BlockShopifySupportScenarios,
  BlockAboutStory,
  BlockAboutValues,
  BlockLifeCultureHiring,
  BlockCareerOpportunities,
  BlockShopifyHoursTasks,
} from "@/components/blocks/types";

const AboutTimelineSection = dynamic(() =>
  import("@/components/sections/about/about-timeline-section").then((m) => m.AboutTimelineSection),
);
const AboutFoundersSection = dynamic(() =>
  import("@/components/sections/about/about-founders-section").then((m) => m.AboutFoundersSection),
);
const LifeGallerySection = dynamic(() =>
  import("@/components/sections/life-dynamicdreamz/life-gallery-section").then(
    (m) => m.LifeGallerySection,
  ),
);
const OurWorkProjectsSection = dynamic(() =>
  import("@/components/sections/our-work/our-work-projects-section").then(
    (m) => m.OurWorkProjectsSection,
  ),
);
const ShopifyHoursComparisonSection = dynamic(() =>
  import("@/components/sections/buy-shopify-development-hours/shopify-hours-content-sections").then(
    (m) => m.ShopifyHoursComparisonSection,
  ),
);
const ShopifyCroBarriersSection = dynamic(() =>
  import("@/components/sections/shopify-cro/shopify-cro-barriers-section").then(
    (m) => m.ShopifyCroBarriersSection,
  ),
);
const EvaluationFrameworkSection = dynamic(() =>
  import("@/components/sections/shopify-plus-agency/evaluation-framework-section").then(
    (m) => m.EvaluationFrameworkSection,
  ),
);
const DeliveryModelComparisonSection = dynamic(() =>
  import("@/components/sections/white-label-shopify/delivery-model-comparison-section").then(
    (m) => m.DeliveryModelComparisonSection,
  ),
);
const ShopifyB2BApproachSection = dynamic(() =>
  import("@/components/sections/shopify-b2b/shopify-b2b-approach-section").then(
    (m) => m.ShopifyB2BApproachSection,
  ),
);
const ResourcesHubSection = dynamic(() =>
  import("@/components/sections/resources/resources-hub-section").then((m) => m.ResourcesHubSection),
);
const ThemeFeaturesBannerSection = dynamic(() =>
  import("@/components/sections/theme-customization/theme-features-banner-section").then(
    (m) => m.ThemeFeaturesBannerSection,
  ),
);
const AiEmpoweredDeliverySection = dynamic(() =>
  import("@/components/sections/ai-empowered-delivery-section").then(
    (m) => m.AiEmpoweredDeliverySection,
  ),
);
const ShopifyPlusAgencySection = dynamic(() =>
  import("@/components/sections/home/shopify-plus-agency-section").then(
    (m) => m.ShopifyPlusAgencySection,
  ),
);
const CommerceSolutionsSection = dynamic(() =>
  import("@/components/sections/home/commerce-solutions-section").then(
    (m) => m.CommerceSolutionsSection,
  ),
);
const SelectedWorkSection = dynamic(() =>
  import("@/components/sections/home/selected-work-section").then((m) => m.SelectedWorkSection),
);
const InsightsSection = dynamic(() =>
  import("@/components/sections/home/insights-section").then((m) => m.InsightsSection),
);
const CredentialTabsSection = dynamic(() =>
  import("@/components/sections/shopify-certified-developers/credential-tabs-section").then(
    (m) => m.CredentialTabsSection,
  ),
);
const PartnerDirectoryProofSection = dynamic(() =>
  import("@/components/sections/shopify-certified-developers/partner-directory-proof-section").then(
    (m) => m.PartnerDirectoryProofSection,
  ),
);
const ShopifyCroAssessmentSection = dynamic(() =>
  import("@/components/sections/shopify-cro/shopify-cro-assessment-section").then(
    (m) => m.ShopifyCroAssessmentSection,
  ),
);
const ShopifySupportScenariosSection = dynamic(() =>
  import("@/components/sections/white-label-shopify/shopify-support-scenarios-section").then(
    (m) => m.ShopifySupportScenariosSection,
  ),
);
const AboutStorySection = dynamic(() =>
  import("@/components/sections/about/about-story-section").then((m) => m.AboutStorySection),
);
const AboutValuesSection = dynamic(() =>
  import("@/components/sections/about/about-values-section").then((m) => m.AboutValuesSection),
);
const WorkCultureSection = dynamic(() =>
  import("@/components/sections/life-dynamicdreamz/work-culture-section").then(
    (m) => m.WorkCultureSection,
  ),
);
const LifeHiringSection = dynamic(() =>
  import("@/components/sections/life-dynamicdreamz/life-hiring-section").then(
    (m) => m.LifeHiringSection,
  ),
);
const CareerOpportunitiesSection = dynamic(() =>
  import("@/components/sections/career/career-opportunities-section").then(
    (m) => m.CareerOpportunitiesSection,
  ),
);
const ShopifyHoursTasksSection = dynamic(() =>
  import("@/components/sections/buy-shopify-development-hours/shopify-hours-content-sections").then(
    (m) => m.ShopifyHoursTasksSection,
  ),
);
import type { WorkPlatform } from "@/content/our-work";

export function renderHomeCompanyBlock(
  normalizedType: string,
  block: CmsSectionBlock,
  context: BlockRenderContext,
): React.ReactNode | undefined {
  const { blockKey } = context;
  switch (normalizedType) {
          case "about-timeline": {
            const atBlock = block as BlockAboutTimeline;
            const milestones = atBlock.milestones?.map((m) => {
              const mediaUrl = resolveMediaUrl(m.image);
              return {
                year: m.year || "",
                description: m.description || "",
                image: mediaUrl || m.imageSrc || "",
                alt: m.alt || resolveMediaAlt(m.image, m.year || "Milestone"),
                width: m.width || 400,
                height: m.height || 260,
              };
            });

            return (
              <AboutTimelineSection
                key={blockKey}
                title={atBlock.title || ""}
                description={atBlock.description || ""}
                milestones={milestones ?? []}
              />
            );
          }

          case "about-founders": {
            const afBlock = block as BlockAboutFounders;
            const founders = afBlock.founders?.map((f) => {
              const mediaUrl = resolveMediaUrl(f.image);
              return {
                name: f.name,
                role: f.role,
                biography: f.bio || "",
                image: mediaUrl || f.imageSrc || "",
                alt: f.alt || resolveMediaAlt(f.image, f.name),
                linkedIn: f.linkedin || "",
              };
            });

            return (
              <AboutFoundersSection
                key={blockKey}
                eyebrow={afBlock.eyebrow || undefined}
                title={afBlock.title || ""}
                descriptions={afBlock.description ? [afBlock.description] : []}
                founders={founders ?? []}
              />
            );
          }

          case "life-gallery": {
            const lgBlock = block as BlockLifeGallery;
            const images = lgBlock.images?.map((item) => {
              const mediaUrl = resolveMediaUrl(item.image);
              return {
                src: mediaUrl || item.src || "",
                alt: item.alt || resolveMediaAlt(item.image, item.caption || ""),
                width: item.width || 334,
                height: item.height || 406,
              };
            });

            return (
              <LifeGallerySection
                key={blockKey}
                images={images ?? []}
              />
            );
          }

          case "our-work-projects": {
            const owpBlock = block as BlockOurWorkProjects;
            const filters = (owpBlock.filters ?? [])
              .filter((f) => Boolean(f?.filterId && f?.label))
              .map((f) => ({
                id: f.filterId as WorkPlatform,
                label: f.label,
              }));
            const projects = (owpBlock.projects ?? []).map((p) => {
              const pmSrc =
                resolveMediaUrl(p.platformMark?.image) ||
                p.platformMark?.src ||
                "";
              const appLinks = (p.appLinks ?? [])
                .map((a) => ({
                  label: a.label,
                  href: a.href,
                  icon: resolveMediaUrl(a.icon) || a.iconSrc || "",
                }))
                .filter((a) => Boolean(a.icon));

              return {
                id: p.projectId,
                platform: p.platform,
                name: p.name,
                category: p.category,
                href: p.href || null,
                image: resolveMediaUrl(p.image) || p.imageSrc || "",
                imageAlt: p.imageAlt || resolveMediaAlt(p.image, p.name),
                platformMark: pmSrc
                  ? {
                      src: pmSrc,
                      width: p.platformMark?.width || 89,
                      height: p.platformMark?.height || 24,
                    }
                  : undefined,
                appLinks: appLinks.length > 0 ? appLinks : undefined,
              };
            });

            return (
              <OurWorkProjectsSection
                key={blockKey}
                eyebrow={owpBlock.eyebrow || undefined}
                title={owpBlock.title || ""}
                description={owpBlock.description || ""}
                filters={filters}
                projects={projects}
              />
            );
          }

          case "hours-comparison": {
            const hcBlock = block as BlockHoursComparison;
            const items = (hcBlock.items ?? []).map((item) => ({
              title: item.title,
              points: (item.points ?? [])
                .map((p) => (typeof p === "string" ? p : p?.text || ""))
                .filter(Boolean),
              note: item.note,
              cta: item.cta,
              href: item.href,
            }));

            return (
              <ShopifyHoursComparisonSection
                key={blockKey}
                eyebrow={hcBlock.eyebrow || undefined}
                heading={hcBlock.heading || ""}
                description={hcBlock.description || ""}
                badge={hcBlock.badge || ""}
                items={items}
              />
            );
          }

          case "cro-barriers": {
            const cbBlock = block as BlockCroBarriers;
            const items = cbBlock.items?.map((item) => {
              const iconUrl = resolveMediaUrl(item.icon);
              return {
                title: item.title,
                icon: iconUrl || item.iconSrc || "",
                alt: item.alt || resolveMediaAlt(item.icon, item.title),
              };
            });

            return (
              <ShopifyCroBarriersSection
                key={blockKey}
                content={{
                  eyebrow: cbBlock.eyebrow || undefined,
                  heading: cbBlock.heading,
                  description: cbBlock.description || "",
                  items: items && items.length > 0 ? items : [],
                }}
              />
            );
          }

          case "evaluation-framework": {
            const efBlock = block as BlockEvaluationFramework;
            const items = efBlock.items?.map((item) => ({
              number: item.number || undefined,
              title: item.title,
              description: item.description,
            }));

            return (
              <EvaluationFrameworkSection
                key={blockKey}
                id={(efBlock as { sectionId?: string }).sectionId || undefined}
                className={(efBlock as { className?: string }).className || undefined}
                theme={efBlock.theme || "white"}
                content={{
                  eyebrow: efBlock.eyebrow || undefined,
                  heading: efBlock.heading,
                  description: efBlock.description || undefined,
                  items: items && items.length > 0 ? items : [],
                }}
              />
            );
          }

          case "white-label-delivery": {
            const wldBlock = block as BlockWhiteLabelDelivery;
            const columns = (wldBlock.columns ?? []).map((c) => ({
              label: c.label,
              isWinner: Boolean(c.isWinner),
              kicker: c.kicker || undefined,
              pill: c.pill || undefined,
            }));
            const rows = (wldBlock.rows ?? []).map((r) => ({
              feature: r.feature,
              inHouse: r.inHouse,
              freelancer: r.freelancer,
              partner: r.partner,
            }));

            return (
              <DeliveryModelComparisonSection
                key={blockKey}
                eyebrow={wldBlock.eyebrow || undefined}
                heading={wldBlock.heading || undefined}
                description={wldBlock.description || undefined}
                columns={columns.length > 0 ? columns : undefined}
                rows={rows.length > 0 ? rows : undefined}
                primaryCta={
                  wldBlock.primaryCta?.label && wldBlock.primaryCta?.href
                    ? { label: wldBlock.primaryCta.label, href: wldBlock.primaryCta.href }
                    : undefined
                }
                secondaryCta={
                  wldBlock.secondaryCta?.label && wldBlock.secondaryCta?.href
                    ? { label: wldBlock.secondaryCta.label, href: wldBlock.secondaryCta.href }
                    : undefined
                }
              />
            );
          }

          case "b2b-architecture": {
            const b2bBlock = block as BlockB2bArchitecture;
            const approaches = b2bBlock.approaches?.map((app) => ({
              badge: app.badge || undefined,
              title: app.title,
              description: app.description || "",
              points: app.points?.map((p) => p.text) || [],
              isHighlighted: app.isHighlighted ?? false,
            }));
            const proofs = b2bBlock.proofs?.map((prf) => ({
              title: prf.title,
              description: prf.description || "",
            }));

            return (
              <ShopifyB2BApproachSection
                key={blockKey}
                id={b2bBlock.sectionId || undefined}
                content={{
                  eyebrow: b2bBlock.eyebrow || undefined,
                  heading: b2bBlock.heading,
                  description: b2bBlock.description || "",
                  approaches: approaches && approaches.length > 0 ? approaches : [],
                  proofs: proofs && proofs.length > 0 ? proofs : [],
                }}
              />
            );
          }

          case "resources-hub": {
            const rhBlock = block as BlockResourcesHub;
            const points = rhBlock.points?.map((p) => p.text);
            const categories = (rhBlock.categories ?? [])
              .filter((c) => Boolean(c?.title))
              .map((c) => ({
                title: c.title,
                links: (c.links ?? []).map((l) => ({
                  title: l.title,
                  href: l.href,
                })),
              }));

            return (
              <ResourcesHubSection
                key={blockKey}
                title={rhBlock.title || undefined}
                description={rhBlock.description || undefined}
                points={points && points.length > 0 ? points : undefined}
                categories={categories.length > 0 ? categories : undefined}
              />
            );
          }

          case "theme-features-banner": {
            const tfBlock = block as BlockThemeFeaturesBanner;
            const items = (tfBlock.items ?? [])
              .map((i) => (typeof i === "string" ? i : i?.text || ""))
              .filter(Boolean);

            return (
              <ThemeFeaturesBannerSection
                key={blockKey}
                content={{
                  eyebrow: tfBlock.eyebrow,
                  title: tfBlock.heading,
                  heading: tfBlock.heading,
                  description: tfBlock.description,
                  items,
                }}
              />
            );
          }

          case "ai-empowered-delivery": {
            const aedBlock = block as BlockAiEmpoweredDelivery;
            const tools = (aedBlock.tools ?? []).map((t) => ({
              name: t.name,
              description: t.description,
            }));

            const address = aedBlock.address?.title
              ? {
                  title: aedBlock.address.title,
                  address: aedBlock.address.address || "",
                  link: {
                    label: aedBlock.address.link?.label || "View contact details",
                    href: aedBlock.address.link?.href || "/contact-us/",
                  },
                }
              : undefined;

            return (
              <AiEmpoweredDeliverySection
                key={blockKey}
                variant={aedBlock.variant || "default"}
                content={{
                  eyebrow: aedBlock.eyebrow,
                  heading: aedBlock.heading,
                  description: aedBlock.description,
                  callout: aedBlock.callout,
                  cta:
                    aedBlock.cta?.label && aedBlock.cta?.href
                      ? { label: aedBlock.cta.label, href: aedBlock.cta.href }
                      : undefined,
                  tools,
                  address,
                }}
              />
            );
          }

          case "home-shopify-plus-agency": {
            const hspaBlock = block as BlockShopifyPlusAgencySplit;
            const paragraphs = (hspaBlock.paragraphs ?? [])
              .map((p) => (typeof p === "string" ? p : p?.text || ""))
              .filter(Boolean);
            const counters = (hspaBlock.counters ?? []).map((c) => ({
              value: c.value,
              label: c.label,
              note: c.note,
              tone: c.tone || "green",
            }));

            const poster =
              resolveMediaUrl(hspaBlock.poster) ||
              hspaBlock.posterSrc ||
              undefined;

            return (
              <ShopifyPlusAgencySection
                key={blockKey}
                content={{
                  eyebrow: hspaBlock.eyebrow || "",
                  title: hspaBlock.title || "",
                  intro: hspaBlock.intro || "",
                  paragraphs,
                  counters,
                  videoSrc:
                    resolveMediaUrl(hspaBlock.video) ||
                    hspaBlock.videoSrc ||
                    "",
                  poster,
                }}
              />
            );
          }

          case "home-commerce-solutions": {
            const hcsBlock = block as BlockCommerceSolutionsAccordion;
            const solutions = (hcsBlock.solutions ?? []).map((s) => ({
              title: s.title,
              summary: s.summary,
              body: s.body,
              href: s.href,
              cta: s.cta || "Learn More",
            }));

            return (
              <CommerceSolutionsSection
                key={blockKey}
                title={hcsBlock.title || ""}
                description={hcsBlock.description || ""}
                solutions={solutions}
              />
            );
          }

          case "home-selected-work": {
            const hswBlock = block as BlockSelectedWorkVideo;
            const projects = (hswBlock.projects ?? []).map((p) => ({
              name: p.name,
              technology: p.technology,
              href: p.href,
              media:
                p.mediaType === "video"
                  ? {
                      type: "video" as const,
                      src: resolveMediaUrl(p.video) || p.videoSrc || "",
                      poster:
                        resolveMediaUrl(p.videoPoster) ||
                        p.videoPosterSrc ||
                        undefined,
                    }
                  : {
                      type: "image" as const,
                      src: resolveMediaUrl(p.image) || p.imageSrc || "",
                      alt: p.imageAlt || resolveMediaAlt(p.image, p.name),
                    },
            }));

            return (
              <SelectedWorkSection
                key={blockKey}
                title={hswBlock.title || ""}
                description={hswBlock.description || ""}
                ctaLabel={hswBlock.ctaLabel || ""}
                ctaHref={hswBlock.ctaHref || "/our-work/"}
                projects={projects}
              />
            );
          }

          case "home-insights": {
            const hiBlock = block as BlockInsightsBlogGrid;
            const items = (hiBlock.insights ?? []).map((i) => ({
              title: i.title,
              href: i.href,
              image: resolveMediaUrl(i.image) || i.imageSrc || undefined,
              width: i.width || 1024,
              height: i.height || 774,
              date: i.date,
              displayDate: i.displayDate,
              category: i.category,
              categoryHref: i.categoryHref,
            }));

            return (
              <InsightsSection
                key={blockKey}
                title={hiBlock.title || ""}
                ctaLabel={hiBlock.ctaLabel || ""}
                ctaHref={hiBlock.ctaHref || "/blogs/"}
                items={items}
              />
            );
          }

          case "credential-tabs": {
            const ctBlock = block as BlockCredentialTabs;
            const items = (ctBlock.items ?? []).map((item) => ({
              id: item.tabId || item.title.toLowerCase().replace(/\s+/g, "-"),
              label: item.label,
              eyebrow: item.eyebrow || "",
              title: item.title,
              description: item.description,
              details: (item.details ?? []).map((d) => ({
                label: d.label,
                value: d.value,
              })),
            }));

            return (
              <CredentialTabsSection
                key={blockKey}
                content={{
                  eyebrow: ctBlock.eyebrow,
                  heading: ctBlock.heading,
                  description: ctBlock.description || "",
                  items,
                }}
              />
            );
          }

          case "partner-directory-proof": {
            const pdpBlock = block as BlockPartnerDirectoryProof;
            const items = (pdpBlock.items ?? []).map((item) => {
              if (item.kind === "image") {
                return {
                  kind: "image" as const,
                  image:
                    resolveMediaUrl(item.image) ||
                    item.imageSrc ||
                    "/assets/proof/shopify-badge.webp",
                  imageAlt: item.imageAlt || item.label,
                  label: item.label,
                };
              }
              return {
                kind: (item.kind || "text") as "rating" | "text",
                value: item.value || "",
                label: item.label,
              };
            });

            return (
              <PartnerDirectoryProofSection
                key={blockKey}
                content={{
                  heading: pdpBlock.heading,
                  description: pdpBlock.description || "",
                  href: pdpBlock.href && pdpBlock.href !== "#" ? pdpBlock.href : undefined,
                  items,
                }}
              />
            );
          }

          case "cro-assessment": {
            const caBlock = block as BlockShopifyCroAssessment;
            const points = (caBlock.points ?? [])
              .map((p) => (typeof p === "string" ? p : p?.text || ""))
              .filter(Boolean);

            return (
              <ShopifyCroAssessmentSection
                key={blockKey}
                content={{
                  heading: caBlock.heading,
                  description: caBlock.description || "",
                  points,
                  cta: {
                    label: caBlock.ctaLabel || "",
                    href: caBlock.ctaHref || "/request-quote/",
                  },
                }}
              />
            );
          }

          case "support-scenarios": {
            const ssBlock = block as BlockShopifySupportScenarios;
            const items = (ssBlock.items ?? []).map((item) => ({
              id: item.scenarioId || item.heading.toLowerCase().replace(/\s+/g, "-"),
              title: item.title || item.heading,
              subtitle: item.subtitle || undefined,
              kicker: item.kicker,
              heading: item.heading,
              description: item.description,
              features: (item.features ?? [])
                .map((f) => (typeof f === "string" ? f : f?.text || ""))
                .filter(Boolean),
              meta: item.meta || undefined,
              primaryCta: {
                label: item.primaryCtaLabel || "Discuss Scenario",
                href: item.primaryCtaHref || "/request-quote/",
              },
              secondaryCta: {
                label: item.secondaryCtaLabel || "View Details",
                href: item.secondaryCtaHref || "/contact-us/",
              },
            }));

            return (
              <ShopifySupportScenariosSection
                key={blockKey}
                content={{
                  eyebrow: ssBlock.eyebrow,
                  heading: ssBlock.heading,
                  description: ssBlock.description,
                  items,
                }}
              />
            );
          }

          case "about-story": {
            const asBlock = block as BlockAboutStory;
            const poster =
              resolveMediaUrl(asBlock.poster) ||
              asBlock.posterSrc ||
              "/assets/about/hero-video-poster.webp";
            const overlay =
              resolveMediaUrl(asBlock.overlay) ||
              asBlock.overlaySrc ||
              "";

            return (
              <AboutStorySection
                key={blockKey}
                title={asBlock.title || ""}
                description={asBlock.description || ""}
                caption={asBlock.caption || ""}
                videoId={asBlock.videoId || ""}
                videoTitle={asBlock.videoTitle || ""}
                poster={poster}
                posterAlt={asBlock.posterAlt || resolveMediaAlt(asBlock.poster, asBlock.title || "")}
                overlay={overlay}
              />
            );
          }

          case "about-values": {
            const avBlock = block as BlockAboutValues;
            const values = (avBlock.values ?? []).map((v) => ({
              title: v.title,
              description: v.description,
              iconName: v.iconName,
              icon: resolveMediaUrl(v.icon) || v.iconSrc || undefined,
            }));

            return (
              <AboutValuesSection
                key={blockKey}
                title={avBlock.title || ""}
                description={avBlock.description || ""}
                values={values}
              />
            );
          }

          case "life-culture-hiring": {
            const lchBlock = block as BlockLifeCultureHiring;

            if (lchBlock.variant === "hiring") {
              const imageUrl =
                resolveMediaUrl(lchBlock.image) ||
                lchBlock.imageSrc ||
                "";

              return (
                <LifeHiringSection
                  key={blockKey}
                  title={lchBlock.title || ""}
                  description={lchBlock.description || ""}
                  cta={lchBlock.cta || ""}
                  href={lchBlock.href || "/career/"}
                  image={imageUrl}
                  imageAlt={lchBlock.imageAlt || resolveMediaAlt(lchBlock.image, lchBlock.title || "")}
                />
              );
            }

            const values = (lchBlock.values ?? []).map((v) => ({
              title: v.title,
              description: v.description,
              icon: resolveMediaUrl(v.icon) || v.iconSrc,
              alt: v.iconAlt,
            }));

            return (
              <WorkCultureSection
                key={blockKey}
                title={lchBlock.title || ""}
                description={lchBlock.description || ""}
                values={values}
              />
            );
          }

          case "career-opportunities": {
            const coBlock = block as BlockCareerOpportunities;
            const locations = (coBlock.locations ?? []).map((loc) => ({
              slug: loc.slug,
              label: loc.label,
            }));
            const jobs = (coBlock.jobs ?? []).map((j) => ({
              slug: j.slug,
              title: j.title,
              applicationTitle: j.applicationTitle,
              experience: j.experience,
              jobType: j.jobType,
              postedOn: j.postedOn,
              postedDate: j.postedDate,
              positions: j.positions,
              locations: (j.locations ?? [])
                .map((l) => (typeof l === "string" ? l : l?.text || ""))
                .filter(Boolean),
              icon: resolveMediaUrl(j.icon) || j.iconSrc || "",
              iconAlt: j.iconAlt || undefined,
              summary: j.summary,
              jobDescription: resolveMediaUrl(j.jobDescriptionPdf) || j.jobDescription || "",
            }));

            return (
              <CareerOpportunitiesSection
                key={blockKey}
                eyebrow={coBlock.eyebrow || ""}
                title={coBlock.title || ""}
                description={coBlock.description || ""}
                locations={locations}
                jobs={jobs}
              />
            );
          }

          case "hours-tasks": {
            const htBlock = block as BlockShopifyHoursTasks;
            const items = (htBlock.items ?? [])
              .map((i) => (typeof i === "string" ? i : i?.text || ""))
              .filter(Boolean);

            return (
              <ShopifyHoursTasksSection
                key={blockKey}
                eyebrow={htBlock.eyebrow || undefined}
                heading={htBlock.heading || ""}
                description={htBlock.description || ""}
                items={items}
              />
            );
          }

    default:
      return undefined;
  }
}
