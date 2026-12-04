import type { Metadata } from "next";

import { BlockRenderer } from "@/components/RenderBlocks";
import { caseStudiesContent } from "@/content/case-studies";
import { createPageMetadata } from "@/data/seo";
import {
  adaptPayloadCaseStudiesPage,
  adaptPayloadCaseStudiesToItems,
  getPayloadAdaptedTestimonials,
  getPayloadCaseStudies,
  getPayloadCaseStudiesPage,
  getPayloadUnpublishedCaseStudySlugs,
} from "@/lib/payload";
import { createCaseStudiesPageSchema, serializeJsonLd } from "@/lib/schema";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const cmsPage = await getPayloadCaseStudiesPage();
  const pageData = adaptPayloadCaseStudiesPage(cmsPage);
  return createPageMetadata(pageData.seoConfig);
}

export default async function CaseStudiesRoute() {
  const [payloadStudies, cmsPage, unpublishedSlugs] = await Promise.all([
    getPayloadCaseStudies(),
    getPayloadCaseStudiesPage(),
    getPayloadUnpublishedCaseStudySlugs(),
  ]);

  const items =
    payloadStudies && payloadStudies.length > 0
      ? adaptPayloadCaseStudiesToItems(payloadStudies)
      : unpublishedSlugs.length > 0
        ? []
        : caseStudiesContent.items;
  const pageData = adaptPayloadCaseStudiesPage(cmsPage);

  const hasTestimonials = pageData.sections.some(
    (s) => s.blockType === "testimonials-carousel",
  );
  const testimonials = hasTestimonials
    ? await getPayloadAdaptedTestimonials()
    : undefined;

  return (
    <main id="main-content" data-page="case-studies">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            createCaseStudiesPageSchema(items, pageData.seoConfig),
          ),
        }}
      />
      <div className="overflow-x-clip" data-page="case-studies">
        <BlockRenderer
          sections={pageData.sections}
          caseStudiesItems={items}
          testimonials={testimonials}
        />
      </div>
    </main>
  );
}
