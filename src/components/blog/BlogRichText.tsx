import Link from "next/link";
import { Fragment } from "react";

import { cn } from "@/lib/class-names";
import { resolveLinkProps } from "@/lib/link-utils";
import { normalizeInternalMarkdownHref, renderInlineMarkdown } from "@/lib/text-formatting";
import type { BlogHeadingVariant, BlogInlineNode } from "@/types/blog-post";

export const BLOG_INLINE_LINK_CLASS =
  "text-brand-red underline decoration-1 underline-offset-2 font-semibold transition-colors duration-200 hover:no-underline";

export const BLOG_PARAGRAPH_CLASS =
  "mb-[15px] text-sm font-normal leading-6 text-[#535353]";

function renderInlineNode(node: BlogInlineNode, index: number, insideTable = false) {
  if (typeof node === "string") {
    const normalized =
      insideTable && node.includes("\n")
        ? node.replace(/(?<!  |\\)\r?\n/g, "  \n")
        : node;
    return (
      <Fragment key={index}>
        {renderInlineMarkdown(normalized, { linkClassName: BLOG_INLINE_LINK_CLASS })}
      </Fragment>
    );
  }

  if (node.type === "break" || node.type === "br") {
    return insideTable ? <br key={index} /> : <br className="hidden" key={index} />;
  }

  if (node.type === "text") {
    let content = <Fragment>{node.text}</Fragment>;
    if (node.bold) {
      content = <strong className="font-bold text-[#535353]">{content}</strong>;
    }
    if (node.italic) {
      content = <em className="italic">{content}</em>;
    }
    return <Fragment key={index}>{content}</Fragment>;
  }

  if (node.type === "link") {
    const resolved = resolveLinkProps({
      href: normalizeInternalMarkdownHref(node.href),
      rel: node.rel,
      target: node.target,
    });

    let linkText = <Fragment>{node.text}</Fragment>;
    if (node.bold) {
      linkText = <strong className="font-bold">{linkText}</strong>;
    }
    if (node.italic) {
      linkText = <em className="italic">{linkText}</em>;
    }

    if (resolved.isNativeAnchor) {
      return (
        <a
          className={BLOG_INLINE_LINK_CLASS}
          href={resolved.normalizedHref}
          key={index}
          rel={resolved.rel}
          target={resolved.target}
        >
          {linkText}
        </a>
      );
    }

    return (
      <Link
        className={BLOG_INLINE_LINK_CLASS}
        href={resolved.normalizedHref}
        key={index}
        rel={resolved.rel}
        target={resolved.target}
      >
        {linkText}
      </Link>
    );
  }

  return null;
}

export function BlogInlineNodes({
  nodes,
  insideTable = false,
}: {
  nodes: readonly BlogInlineNode[];
  insideTable?: boolean;
}) {
  if (!nodes || nodes.length === 0) return null;
  return <>{nodes.map((node, i) => renderInlineNode(node, i, insideTable))}</>;
}

const BULLET_HEADING_CLASS =
  "relative mb-[15px] pl-[30px] text-[16px] leading-[1.7] tracking-[0.32px] font-normal text-[#282828] before:absolute before:top-[2px] before:left-0 before:block before:size-[22px] before:bg-[url('/assets/icons/gradient-check.svg')] before:bg-[length:22px_auto] before:bg-no-repeat before:content-['']";

export function BlogHeading({
  level = 2,
  text,
  id,
  variant = "default",
  className,
}: {
  level?: 2 | 3 | 4 | 5;
  text: string;
  id?: string;
  variant?: BlogHeadingVariant;
  className?: string;
}) {
  if (variant === "bullet") {
    const HeadingTag = (`h${level}`) as "h2" | "h3" | "h4" | "h5";
    return (
      <HeadingTag className={cn(BULLET_HEADING_CLASS, className)} id={id}>
        {text}
      </HeadingTag>
    );
  }

  if (level === 2) {
    return (
      <h2
        className={cn(
          "mt-[30px] mb-[15px] text-[24px] leading-[1.4] font-normal text-[#282828] max-[992px]:mt-5",
          className,
        )}
        id={id}
      >
        {text}
      </h2>
    );
  }
  if (level === 3) {
    return (
      <h3
        className={cn(
          "mb-2.5 text-[20px] leading-[28.8px] font-normal text-[#282828] max-[992px]:text-[18px] max-[992px]:leading-[26.8px]",
          className,
        )}
        id={id}
      >
        {text}
      </h3>
    );
  }
  if (level === 4) {
    return (
      <h4
        className={cn(
          "mb-2.5 text-[17px] leading-[24.92px] font-normal text-[#282828] max-[992px]:text-[16px] max-[992px]:leading-[23.92px]",
          className,
        )}
        id={id}
      >
        {text}
      </h4>
    );
  }
  return (
    <h5
      className={cn("mb-2.5 text-[14px] leading-6 font-normal text-[#282828]", className)}
      id={id}
    >
      {text}
    </h5>
  );
}
