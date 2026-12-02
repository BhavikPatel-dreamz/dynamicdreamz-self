import Image from "next/image";
import type { ReactNode } from "react";

import { cn } from "@/lib/class-names";
import type { BlogInlineNode } from "@/types/blog-post";
import { BLOG_PARAGRAPH_CLASS, BlogHeading, BlogInlineNodes } from "./BlogRichText";

export type BlogImageWithContentProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  heading?: string;
  headingLevel?: 2 | 3 | 4 | 5;
  headingId?: string;
  paragraphs?: readonly (readonly BlogInlineNode[])[];
  children?: ReactNode;
  className?: string;
};

/**
 * Renders the split image-and-content blog block (`.image-with-content`), placing the
 * visual in a 48% left column and the heading/paragraphs in a 48% right column on
 * tablet and desktop while stacking vertically on mobile viewports (`<= 767px`).
 */
export function BlogImageWithContent({
  src,
  alt,
  width,
  height,
  heading,
  headingLevel = 3,
  headingId,
  paragraphs,
  children,
  className,
}: BlogImageWithContentProps) {
  return (
    <div
      className={cn(
        "image-with-content mb-[30px] flex justify-between max-[767px]:mb-[9px] max-[767px]:flex-col",
        className,
      )}
    >
      <div className="image-container w-[48%] max-[767px]:mb-[7px] max-[767px]:w-full">
        {src ? (
          <Image
            alt={alt}
            className="block h-auto w-full max-w-full"
            height={height}
            loading="lazy"
            sizes="(max-width: 767px) calc(100vw - 32px), 341px"
            src={src}
            width={width}
          />
        ) : null}
      </div>
      <div className="content-container w-[48%] max-[767px]:w-full">
        {heading ? (
          <BlogHeading
            className={headingLevel === 2 ? "mt-0" : undefined}
            id={headingId}
            level={headingLevel}
            text={heading}
          />
        ) : null}
        {paragraphs?.map((paragraph, pIdx) => (
          <p className={BLOG_PARAGRAPH_CLASS} key={pIdx}>
            <BlogInlineNodes nodes={paragraph} />
          </p>
        ))}
        {children}
      </div>
    </div>
  );
}
