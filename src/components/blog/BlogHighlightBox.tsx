import Link from "next/link";

import { cn } from "@/lib/class-names";
import { resolveLinkProps } from "@/lib/link-utils";
import { normalizeInternalMarkdownHref } from "@/lib/text-formatting";
import type { BlogInlineNode } from "@/types/blog-post";
import { BlogInlineNodes } from "./BlogRichText";

export type BlogHighlightBoxLink = {
  text: string;
  href: string;
  target?: string;
  rel?: string;
};

export type BlogHighlightBoxProps = {
  title?: string;
  paragraphs: readonly (readonly BlogInlineNode[])[];
  link?: BlogHighlightBoxLink;
  className?: string;
};

/**
 * Renders the `.highlight-box` callout block inside blog articles with a
 * subtle tinted surface, left brand-red accent border, optional bold title,
 * body paragraphs, and an underlined bold CTA link.
 */
export function BlogHighlightBox({
  title,
  paragraphs,
  link,
  className,
}: BlogHighlightBoxProps) {
  const trimmedTitle = title?.trim();
  const hasLink = Boolean(link?.text?.trim() && link?.href?.trim());

  const resolvedLink = hasLink && link
    ? resolveLinkProps({
        href: normalizeInternalMarkdownHref(link.href.trim()),
        rel: link.rel,
        target: link.target,
      })
    : null;

  const linkClassName =
    "highlight-box__link inline-block text-sm font-bold leading-6 text-brand-red underline transition-colors duration-300 hover:text-[#282828] hover:underline focus-visible:text-[#282828]";

  return (
    <div
      className={cn(
        "highlight-box my-[28px] rounded-[6px] border-l-4 border-brand-red bg-[#f8f3f3] px-[24px] py-[20px] max-[767px]:p-4",
        className,
      )}
    >
      {trimmedTitle ? (
        <p className="highlight-box__title m-0 mb-2 font-sans text-[20px] font-bold leading-6 text-[#535353] max-[767px]:text-[18px]">
          {trimmedTitle}
        </p>
      ) : null}

      {paragraphs.map((paragraph, pIdx) => (
        <p
          className="m-0 mb-3 text-sm font-normal leading-6 text-[#535353]"
          key={pIdx}
        >
          <BlogInlineNodes nodes={paragraph} />
        </p>
      ))}

      {resolvedLink && link ? (
        <p className="m-0 mb-3 text-sm font-normal leading-6 text-[#535353]">
          {resolvedLink.isNativeAnchor ? (
            <a
              className={linkClassName}
              href={resolvedLink.normalizedHref}
              rel={resolvedLink.rel}
              target={resolvedLink.target}
            >
              {link.text}
            </a>
          ) : (
            <Link
              className={linkClassName}
              href={resolvedLink.normalizedHref}
              rel={resolvedLink.rel}
              target={resolvedLink.target}
            >
              {link.text}
            </Link>
          )}
        </p>
      ) : null}
    </div>
  );
}
