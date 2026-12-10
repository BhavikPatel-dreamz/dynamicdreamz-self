import Image from "next/image";

import { cn } from "@/lib/class-names";
import type { BlogContentBlock, BlogListItem } from "@/types/blog-post";
import { BlogHighlightBox } from "./BlogHighlightBox";
import { BlogImageWithContent } from "./BlogImageWithContent";
import { BLOG_PARAGRAPH_CLASS, BlogHeading, BlogInlineNodes } from "./BlogRichText";

type BlogContentRendererProps = {
  blocks: readonly BlogContentBlock[];
  className?: string;
};

function ListItems({ items, ordered }: { items: readonly BlogListItem[]; ordered?: boolean }) {
  return (
    <>
      {items.map((item, index) => {
        if (ordered) {
          return (
            <li
              className="mb-[15px] text-[14px] font-normal leading-[24px] text-[#535353]"
              key={index}
            >
              <BlogInlineNodes nodes={item.content} />
              {item.children && item.children.length > 0 ? (
                <ol className="mt-4 list-decimal pl-6">
                  <ListItems items={item.children} ordered />
                </ol>
              ) : null}
            </li>
          );
        }

        return (
          <li
            className="relative mb-[15px] pl-[34px] text-[14px] font-normal leading-[24px] text-[#535353] before:absolute before:top-[1px] before:left-0 before:size-[22px] before:bg-[url('/assets/icons/gradient-check.svg')] before:bg-contain before:bg-no-repeat before:content-['']"
            key={index}
          >
            <BlogInlineNodes nodes={item.content} />
            {item.children && item.children.length > 0 ? (
              <ul className="mt-6 ml-0 list-none pl-0">
                <ListItems items={item.children} />
              </ul>
            ) : null}
          </li>
        );
      })}
    </>
  );
}

export function BlogContentRenderer({ blocks, className }: BlogContentRendererProps) {
  if (!blocks || blocks.length === 0) return null;

  return (
    <div className={cn("blog-content-renderer", className)}>
      {blocks.map((block, index) => {
        switch (block.type) {
          case "heading":
            return (
              <BlogHeading
                id={block.id}
                key={index}
                level={block.level}
                text={block.text}
                variant={block.variant}
              />
            );

          case "highlight-box":
            return (
              <BlogHighlightBox
                key={index}
                link={block.link}
                paragraphs={block.paragraphs}
                title={block.title}
              />
            );

          case "paragraph":
            return (
              <p className={cn(BLOG_PARAGRAPH_CLASS, "last:mb-0")} key={index}>
                <BlogInlineNodes nodes={block.children} />
              </p>
            );

          case "list":
            if (block.ordered) {
              return (
                <ol
                  className="mb-6 list-decimal pl-6 text-[#535353] [&>li::marker]:font-bold [&_ol]:list-[lower-alpha]"
                  key={index}
                >
                  <ListItems items={block.items} ordered />
                </ol>
              );
            }
            return (
              <ul className="mb-6 list-none pl-0 text-[#535353]" key={index}>
                <ListItems items={block.items} />
              </ul>
            );

          case "image":
            return (
              <figure className="my-6 text-center" key={index}>
                <Image
                  alt={block.alt}
                  className="h-auto w-full max-w-full"
                  height={block.height}
                  loading="lazy"
                  sizes="(max-width: 767px) 100vw, 750px"
                  src={block.src}
                  width={block.width}
                />
              </figure>
            );

          case "image-with-content":
            return (
              <BlogImageWithContent
                alt={block.alt}
                heading={block.heading}
                headingId={block.id}
                headingLevel={block.headingLevel}
                height={block.height}
                key={index}
                paragraphs={block.paragraphs}
                src={block.src}
                width={block.width}
              />
            );

          case "table": {
            const alignClass = block.textAlign === "left" ? "text-left" : "text-center";
            const wrapMode = block.wrapMode ?? "normal";

            return (
              <div
                className={cn(
                  "mt-0 mb-[21px] w-full overflow-x-auto",
                  wrapMode === "always-nowrap" && "whitespace-nowrap",
                  wrapMode === "tablet-nowrap" && "max-[1199px]:whitespace-nowrap",
                )}
                key={index}
              >
                <table className={cn("w-full border-collapse text-sm leading-6", alignClass)}>
                  {block.headers && block.headers.length > 0 ? (
                    <thead>
                      <tr>
                        {block.headers.map((header, hIdx) => (
                          <th
                            className={cn(
                              "border border-[#000] px-5 py-3 text-sm font-normal leading-6 text-[#535353]",
                              alignClass,
                            )}
                            key={hIdx}
                          >
                            <BlogInlineNodes
                              insideTable
                              nodes={Array.isArray(header) ? header : [header]}
                            />
                          </th>
                        ))}
                      </tr>
                    </thead>
                  ) : null}
                  <tbody>
                    {block.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => {
                          const isBoldCell =
                            (Boolean(block.boldFirstRow) && rIdx === 0) ||
                            (Boolean(block.boldFirstColumn) && cIdx === 0);

                          return (
                            <td
                              className={cn(
                                "border border-[#000] px-5 py-3 text-sm leading-6 text-[#535353]",
                                isBoldCell ? "font-bold" : "font-normal",
                                alignClass,
                                wrapMode === "mobile-nowrap" && "max-[767px]:whitespace-nowrap",
                              )}
                              key={cIdx}
                            >
                              <BlogInlineNodes insideTable nodes={cell} />
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          }

          case "hr":
            return <hr className="my-6 border-t border-[#dfdfdf]" key={index} />;

          default:
            return null;
        }
      })}
    </div>
  );
}
