import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";

import { cn } from "@/lib/class-names";
import { resolveLinkProps } from "@/lib/link-utils";
import { normalizeInternalMarkdownHref, renderInlineMarkdown } from "@/lib/text-formatting";
import type { BlogContentBlock, BlogInlineNode, BlogListItem } from "@/types/blog-post";

type BlogContentRendererProps = {
  blocks: readonly BlogContentBlock[];
  className?: string;
};

function renderInlineNode(node: BlogInlineNode, index: number, insideTable = false) {
  if (typeof node === "string") {
    const normalized =
      insideTable && node.includes("\n")
        ? node.replace(/(?<!  |\\)\r?\n/g, "  \n")
        : node;
    return <Fragment key={index}>{renderInlineMarkdown(normalized)}</Fragment>;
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

    const linkClasses =
      "text-brand-red font-bold underline decoration-1 underline-offset-2 transition-colors duration-200 hover:no-underline";

    if (resolved.isNativeAnchor) {
      return (
        <a
          className={linkClasses}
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
        className={linkClasses}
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

function InlineNodes({
  nodes,
  insideTable = false,
}: {
  nodes: readonly BlogInlineNode[];
  insideTable?: boolean;
}) {
  if (!nodes || nodes.length === 0) return null;
  return <>{nodes.map((node, i) => renderInlineNode(node, i, insideTable))}</>;
}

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
              <InlineNodes nodes={item.content} />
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
            <InlineNodes nodes={item.content} />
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
          case "heading": {
            if (block.level === 2) {
              return (
                <h2
                  className="mt-[30px] mb-[15px] text-[24px] leading-[31.2px] font-normal text-[#282828] max-[992px]:mt-5"
                  id={block.id}
                  key={index}
                >
                  {block.text}
                </h2>
              );
            }
            if (block.level === 3) {
              return (
                <h3
                  className="mb-2.5 text-[20px] leading-[28.8px] font-normal text-[#282828] max-[992px]:text-[18px] max-[992px]:leading-[26.8px]"
                  id={block.id}
                  key={index}
                >
                  {block.text}
                </h3>
              );
            }
            if (block.level === 4) {
              return (
                <h4
                  className="mb-2.5 text-[17px] leading-[24.92px] font-normal text-[#282828] max-[992px]:text-[16px] max-[992px]:leading-[23.92px]"
                  id={block.id}
                  key={index}
                >
                  {block.text}
                </h4>
              );
            }
            return (
              <h5
                className="mb-2.5 text-[14px] leading-6 font-normal text-[#282828]"
                id={block.id}
                key={index}
              >
                {block.text}
              </h5>
            );
          }

          case "paragraph":
            return (
              <p
                className="mb-[15px] text-sm font-normal leading-6 text-[#535353] last:mb-0"
                key={index}
              >
                <InlineNodes nodes={block.children} />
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
                {/* {block.caption ? (
                  <figcaption className="mt-2 text-center text-sm text-[#535353]">
                    {block.caption}
                  </figcaption>
                ) : null} */}
              </figure>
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
                            <InlineNodes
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
                              <InlineNodes insideTable nodes={cell} />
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
