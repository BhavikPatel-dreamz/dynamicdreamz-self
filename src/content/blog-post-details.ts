import blogPostIndexJson from "@/content/blog-posts/index.json";
import { resolveBlogPostNavigation } from "@/content/blog-post-navigation";
import { resolveBlogContentTables } from "@/content/blog-table-styles";
import {
  BLOG_PLACEHOLDER_IMAGE,
  BLOG_PLACEHOLDER_IMAGE_HEIGHT,
  BLOG_PLACEHOLDER_IMAGE_WIDTH,
  type BlogArchiveArticle,
} from "@/content/blogs";
import type { BlogPostDetail } from "@/types/blog-post";

export type BlogDetailUiCopy = {
  goBack: string;
  metaSeparator: string;
  shareHeading: string;
  shareLabels: {
    facebook: string;
    x: string;
    linkedin: string;
  };
  postedInPrefix: string;
  previousLabel: string;
  nextLabel: string;
  postNavigationLabel: string;
  tableOfContents: string;
  tableOfContentsToggle: string;
  authorLinkedinLabel: string;
  googleBadgeUrl: string;
  googleBadgeAriaLabel: string;
  googleBadgePrefix: string;
  googleBadgeBrand: string;
  googleBadgeLine2: string;
  googleBadgeLine3: string;
  relatedEyebrow: string;
  relatedHeading: string;
  relatedDescription: string;
};

export const blogDetailUiCopy: BlogDetailUiCopy = {
  goBack: "Go back",
  metaSeparator: "·",
  shareHeading: "Share this article",
  shareLabels: {
    facebook: "Share this article on Facebook",
    x: "Share this article on X",
    linkedin: "Share this article on LinkedIn",
  },
  postedInPrefix: "Posted in",
  previousLabel: "Previous",
  nextLabel: "Next",
  postNavigationLabel: "Posts",
  tableOfContents: "Table of Contents",
  tableOfContentsToggle: "Toggle Table of Content",
  authorLinkedinLabel: "View author profile on LinkedIn",
  googleBadgeUrl: "https://www.google.com/preferences/source?q=dynamicdreamz.com",
  googleBadgeAriaLabel: "Add Dynamic Dreamz as a preferred source on Google",
  googleBadgePrefix: "Add ",
  googleBadgeBrand: "DYNAMIC DREAMZ",
  googleBadgeLine2: "as a preferred",
  googleBadgeLine3: "source on Google",
  relatedEyebrow: "Latest Insights",
  relatedHeading: "Related Blogs",
  relatedDescription: "Explore practical Shopify, eCommerce, and conversion insights to help you make better decisions for your online store.",
};

export const blogPostIndex = blogPostIndexJson;
export const blogPostSlugs = blogPostIndex.map((post) => post.slug);
export { resolveBlogPostNavigation, blogPostChronologicalNavItems } from "@/content/blog-post-navigation";

const blogPostSlugSet = new Set(blogPostSlugs);

export async function getBlogPostBySlug(slug: string): Promise<BlogPostDetail | undefined> {
  if (!blogPostSlugSet.has(slug)) return undefined;
  const postModule = await import(`@/content/blog-posts/posts/${slug}.json`);
  const rawPost = postModule.default as BlogPostDetail;
  const nav = resolveBlogPostNavigation(slug, {
    previous: rawPost.previous,
    next: rawPost.next,
  });
  const { contentBeforeToc, contentAfterToc } = resolveBlogContentTables(
    slug,
    rawPost.contentBeforeToc,
    rawPost.contentAfterToc,
  );
  return {
    ...rawPost,
    contentBeforeToc,
    contentAfterToc,
    previous: nav.previous,
    next: nav.next,
  };
}

type RelatedCandidate = {
  slug?: string;
  title: string;
  href: string;
  image?: string | null;
  date: string;
  displayDate: string;
  category: string;
  categoryValue?: string;
  categoryHref: string;
  width?: number | null;
  height?: number | null;
  excerpt?: string;
};

function resolveRelatedCandidateSlug(candidate: RelatedCandidate): string {
  return candidate.slug ?? candidate.href.replace(/^\/blogs\/|\/+$/g, "");
}

export function getRelatedBlogPosts(
  currentPost: { slug: string; category?: string; categoryValue?: string },
  count = 3,
  archiveArticles?: readonly BlogArchiveArticle[],
) {
  const sourcePool: RelatedCandidate[] = [];
  const seenSourceSlugs = new Set<string>();

  if (archiveArticles && archiveArticles.length > 0) {
    for (const article of archiveArticles) {
      const slug = resolveRelatedCandidateSlug(article);
      if (slug && !seenSourceSlugs.has(slug)) {
        seenSourceSlugs.add(slug);
        sourcePool.push(article);
      }
    }
  }

  for (const post of blogPostIndex) {
    if (!seenSourceSlugs.has(post.slug)) {
      seenSourceSlugs.add(post.slug);
      sourcePool.push(post);
    }
  }

  const currentCategory = (currentPost.categoryValue ?? currentPost.category ?? "").toLowerCase();
  const sameCategory = sourcePool.filter((post) => {
    const postSlug = resolveRelatedCandidateSlug(post);
    const postCategory = (post.categoryValue ?? post.category).toLowerCase();
    return (
      postSlug !== currentPost.slug &&
      (postCategory === currentCategory || post.category.toLowerCase() === currentCategory)
    );
  });

  const pool = [...sameCategory];
  if (pool.length < count) {
    const existingSlugs = new Set([
      currentPost.slug,
      ...sameCategory.map((p) => resolveRelatedCandidateSlug(p)),
    ]);
    for (const post of sourcePool) {
      const postSlug = resolveRelatedCandidateSlug(post);
      if (!existingSlugs.has(postSlug)) {
        pool.push(post);
        existingSlugs.add(postSlug);
        if (pool.length >= count) break;
      }
    }
  }

  return pool.slice(0, count).map((post) => ({
    title: post.title,
    href: post.href,
    image: post.image || BLOG_PLACEHOLDER_IMAGE,
    date: post.date,
    displayDate: post.displayDate,
    category: post.category,
    categoryHref: post.categoryHref,
    width: post.image ? (post.width ?? 1200) : BLOG_PLACEHOLDER_IMAGE_WIDTH,
    height: post.image ? (post.height ?? 630) : BLOG_PLACEHOLDER_IMAGE_HEIGHT,
    excerpt: post.excerpt ?? "",
  }));
}
