import type { Metadata } from "next";
import { BlockRenderer } from "@/components/RenderBlocks";
import {
  BLOGS_PAGE_SIZE,
  blogArchiveArticles,
  filterBlogArchiveArticlesList,
  normalizeBlogArchiveCategory,
} from "@/content/blogs";
import { createPageMetadata } from "@/data/seo";
import {
  adaptPayloadBlogsPage,
  getPayloadAdaptedTestimonials,
  getPayloadBlogArchiveArticles,
  getPayloadBlogsPage,
  getPayloadUnpublishedPostSlugs,
} from "@/lib/payload";
import { createBlogsPageSchema, serializeJsonLd } from "@/lib/schema";
import { resolveSearchRobots } from "@/lib/search-indexing";
import { absoluteUrl } from "@/lib/seo";

type BlogsRouteProps = {
  searchParams: Promise<{
    s?: string | string[];
    category?: string | string[];
    page?: string | string[];
  }>;
};

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

export async function generateMetadata({ searchParams }: BlogsRouteProps): Promise<Metadata> {
  const [params, cmsBlogsPage] = await Promise.all([
    searchParams,
    getPayloadBlogsPage(),
  ]);
  const { metadataCopy, seoConfig } = adaptPayloadBlogsPage(cmsBlogsPage);
  const base = createPageMetadata(seoConfig);

  const page = Number(firstValue(params.page));
  const category = firstValue(params.category).trim();
  const search = firstValue(params.s).trim();

  const validPage = Number.isInteger(page) && page > 1 ? page : 1;

  let title = base.title;
  if (category) {
    const formattedCat = category.charAt(0).toUpperCase() + category.slice(1);
    title = `${formattedCat}${metadataCopy.categorySuffix}`;
  } else if (validPage > 1) {
    title = `${metadataCopy.pagePrefix}${validPage}${metadataCopy.titleSuffix}`;
  }

  const queryParams = new URLSearchParams();
  if (category) {
    queryParams.set("category", category);
  }
  if (validPage > 1) {
    queryParams.set("page", String(validPage));
  }
  const queryString = queryParams.toString();
  const canonicalPath = queryString ? `/blogs/?${queryString}` : "/blogs/";

  return {
    ...base,
    title,
    alternates: {
      canonical: absoluteUrl(canonicalPath),
    },
    robots: resolveSearchRobots(
      search ? { index: false, follow: true } : seoConfig.robots,
    ),
  };
}

export default async function BlogsRoute({ searchParams }: BlogsRouteProps) {
  const [params, payloadArticles, cmsBlogsPage, unpublishedSlugs] = await Promise.all([
    searchParams,
    getPayloadBlogArchiveArticles(),
    getPayloadBlogsPage(),
    getPayloadUnpublishedPostSlugs(),
  ]);

  const query = firstValue(params.s).trim();
  const requestedCategory = firstValue(params.category).toLowerCase();
  const activeCategory = normalizeBlogArchiveCategory(requestedCategory);
  const pageData = adaptPayloadBlogsPage(cmsBlogsPage);

  const allArticles =
    payloadArticles.length > 0
      ? payloadArticles
      : unpublishedSlugs.length > 0
        ? []
        : blogArchiveArticles;
  const filteredArticles = filterBlogArchiveArticlesList(
    allArticles,
    query,
    activeCategory,
  );

  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / BLOGS_PAGE_SIZE));
  const requestedPage = Number(firstValue(params.page));
  const currentPage = Number.isInteger(requestedPage) && requestedPage >= 1
    ? Math.min(requestedPage, totalPages)
    : 1;
  const start = (currentPage - 1) * BLOGS_PAGE_SIZE;
  const articles = filteredArticles.slice(start, start + BLOGS_PAGE_SIZE);
  const itemOffset = start;

  const hasTestimonials = pageData.sections.some(
    (s) => s.blockType === "testimonials-carousel",
  );
  const testimonials = hasTestimonials
    ? await getPayloadAdaptedTestimonials()
    : undefined;

  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            createBlogsPageSchema(articles, {
              itemOffset,
              seo: pageData.seoConfig,
            }),
          ),
        }}
      />
      <BlockRenderer
        sections={pageData.sections}
        blogsArchiveProps={{
          allArticles,
          query,
          activeCategory,
          currentPage,
        }}
        testimonials={testimonials}
      />
    </main>
  );
}
