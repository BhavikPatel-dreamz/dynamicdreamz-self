import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";

import { BlogDetailPage } from "@/components/blog/BlogArticleHero";
import { RefreshRouteOnSave } from "@/components/preview";
import { blogPostIndex, getBlogPostBySlug, getRelatedBlogPosts } from "@/content/blog-post-details";
import { createPageMetadata, type PageSeoConfig } from "@/data/seo";
import { toIsoUtcTimestamp } from "@/lib/date";
import {
  adaptPayloadBlogDetailUi,
  adaptPayloadPostToBlogPostDetail,
  getPayloadAdjacentPosts,
  getPayloadBlogArchiveArticles,
  getPayloadBlogsPage,
  getPayloadPostBySlug,
  getPayloadPosts,
  getPayloadUnpublishedPostSlugs,
} from "@/lib/payload";
import { createBlogPostDetailPageSchema, serializeJsonLd } from "@/lib/schema";
import { blockedSearchRobots } from "@/lib/search-indexing";

type BlogRouteProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = true;

export async function generateStaticParams() {
  const [cmsPosts, unpublishedSlugs] = await Promise.all([
    getPayloadPosts(1000),
    getPayloadUnpublishedPostSlugs(),
  ]);

  const unpublishedSet = new Set(unpublishedSlugs);
  const slugs = new Set<string>(blogPostIndex.map((post) => post.slug));

  for (const doc of cmsPosts) {
    const slug =
      typeof doc.slug === "string"
        ? doc.slug.trim().replace(/^\/+|\/+$/g, "")
        : "";
    if (slug) slugs.add(slug);
  }

  return Array.from(slugs)
    .filter((slug) => !unpublishedSet.has(slug))
    .map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: BlogRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const draft = await draftMode();
  const [postLookup, fallbackPost] = await Promise.all([
    getPayloadPostBySlug(slug, { preview: draft.isEnabled }),
    getBlogPostBySlug(slug),
  ]);
  if (postLookup.status === "unpublished" || (!postLookup.doc && !fallbackPost)) {
    notFound();
  }
  const rawPayloadPost = postLookup.doc;

  const post = rawPayloadPost
    ? adaptPayloadPostToBlogPostDetail(rawPayloadPost, fallbackPost)
    : fallbackPost;

  if (!post) notFound();

  const page: PageSeoConfig = {
    path: `/blogs/${post.slug}/`,
    title: post.seo.title,
    description: post.seo.description,
    keywords: [
      `${post.category} blog`,
      `${post.title} guide`,
      "Dynamic Dreamz blog",
    ],
    openGraphType: "article",
    publishedTime: toIsoUtcTimestamp(post.date),
    modifiedTime: post.modified,
    image: post.featuredImage
      ? {
          path: post.featuredImage.src,
          width: post.featuredImage.width,
          height: post.featuredImage.height,
          alt: post.featuredImage.alt,
        }
      : {
          path: "/assets/og/homepage.png",
          width: 1200,
          height: 630,
          alt: post.title,
        },
    sitemap: {
      changeFrequency: "monthly",
      priority: 0.6,
    },
    ...(post.seo.preventIndexing ? { robots: blockedSearchRobots } : {}),
  };

  return createPageMetadata(page);
}

export default async function BlogRoute({ params }: BlogRouteProps) {
  const { slug } = await params;
  const draft = await draftMode();
  const [postLookup, fallbackPost] = await Promise.all([
    getPayloadPostBySlug(slug, { preview: draft.isEnabled }),
    getBlogPostBySlug(slug),
  ]);

  if (postLookup.status === "unpublished" || (!postLookup.doc && !fallbackPost)) {
    notFound();
  }
  const rawPayloadPost = postLookup.doc;

  const [adjacentPosts, payloadArchiveArticles, cmsBlogsPage, unpublishedSlugs] =
    await Promise.all([
      rawPayloadPost ? getPayloadAdjacentPosts(slug) : Promise.resolve(undefined),
      getPayloadBlogArchiveArticles(),
      getPayloadBlogsPage(),
      getPayloadUnpublishedPostSlugs(),
    ]);
  const unpublishedSlugSet = new Set(unpublishedSlugs);
  const uiCopy = adaptPayloadBlogDetailUi(cmsBlogsPage);

  const post = rawPayloadPost
    ? adaptPayloadPostToBlogPostDetail(
        rawPayloadPost,
        fallbackPost,
        adjacentPosts,
        unpublishedSlugSet,
      )
    : fallbackPost!;

  const relatedSource =
    payloadArchiveArticles.length > 0
      ? payloadArchiveArticles
      : unpublishedSlugs.length > 0
        ? []
        : undefined;
  const relatedPosts =
    relatedSource && relatedSource.length === 0
      ? []
      : getRelatedBlogPosts(post, 3, relatedSource);

  return (
    <main id="main-content" data-page="blog-detail">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(createBlogPostDetailPageSchema(post)),
        }}
      />
      {draft.isEnabled ? <RefreshRouteOnSave /> : null}
      <BlogDetailPage post={post} relatedPosts={relatedPosts} uiCopy={uiCopy} />
    </main>
  );
}
