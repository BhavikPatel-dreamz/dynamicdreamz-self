import { stripMarkdownFormatting } from "@/lib/text-formatting";
import type {
  BlogContentBlock,
  BlogInlineNode,
  BlogTableTextAlign,
  BlogTableWrapMode,
} from "@/types/blog-post";

export type BlogTableStyleConfig = {
  textAlign?: BlogTableTextAlign;
  boldFirstRow?: boolean;
  boldFirstColumn?: boolean;
  wrapMode?: BlogTableWrapMode;
};

type BlogTableBlock = Extract<BlogContentBlock, { type: "table" }>;

/**
 * Per-post table presentation overrides matching live WordPress `.entry-content`
 * wrapper/table classes (`text-left`, `.table-responsive`, `.table-reponsive`, `.tbl-reponsive`).
 * Tables omitted here default to center alignment, natural wrapping with horizontal
 * scroll fallback (`overflow-x-auto`), and inline cell bolding only.
 */
const blogTableStylesBySlug: Record<string, readonly BlogTableStyleConfig[]> = {
  "best-free-wordpress-themes": [
    { textAlign: "left", wrapMode: "mobile-nowrap" },
    { textAlign: "left", wrapMode: "mobile-nowrap" },
  ],
  "bigcommerce-to-woocommerce-migration": [
    { textAlign: "left", wrapMode: "mobile-nowrap" },
    { textAlign: "left", wrapMode: "mobile-nowrap" },
  ],
  "free-vs-paid-shopify-themes": [
    { textAlign: "left", wrapMode: "always-nowrap" },
  ],
  "magento-web-development": [
    { textAlign: "center", wrapMode: "mobile-nowrap" },
  ],
  "migrate-bigcommerce-to-shopify": [
    { textAlign: "left", wrapMode: "tablet-nowrap" },
  ],
  "shopify-apps-for-email-marketing": [
    {
      textAlign: "center",
      boldFirstRow: true,
      boldFirstColumn: true,
      wrapMode: "tablet-nowrap",
    },
  ],
  "shopify-collective": [
    { textAlign: "left", wrapMode: "always-nowrap" },
  ],
  "shopify-core-web-vitals": [
    { textAlign: "center", wrapMode: "always-nowrap" },
    { textAlign: "center", wrapMode: "always-nowrap" },
  ],
  "shopify-cro-checklist": [
    { textAlign: "left", wrapMode: "always-nowrap" },
  ],
  "shopify-development-tools": [
    { textAlign: "left", wrapMode: "always-nowrap" },
  ],
  "shopify-plus-headless-commerce": [
    { textAlign: "left", wrapMode: "always-nowrap" },
    { textAlign: "left", wrapMode: "always-nowrap" },
  ],
  "shopify-plus-in-action-success-stories-and-case-studies": [
    { textAlign: "center", wrapMode: "mobile-nowrap" },
  ],
  "shopify-vs-woocommerce": [
    { textAlign: "center", wrapMode: "always-nowrap" },
    { textAlign: "center", wrapMode: "always-nowrap" },
  ],
  "why-shopify-plus-is-better-than-shopify": [
    {
      textAlign: "left",
      boldFirstRow: true,
      boldFirstColumn: true,
      wrapMode: "tablet-nowrap",
    },
  ],
  "woocommerce-seo": [
    { textAlign: "left", wrapMode: "always-nowrap" },
  ],
};

export function getBlogTableStyle(
  slug: string,
  tableIndex: number,
): BlogTableStyleConfig | undefined {
  return blogTableStylesBySlug[slug]?.[tableIndex];
}

function inlineNodesToPlainText(
  nodes: readonly (string | BlogInlineNode)[],
): string {
  return nodes
    .map((node) => {
      if (typeof node === "string") return stripMarkdownFormatting(node);
      if (node.type === "br" || node.type === "break") return " ";
      if (node.type === "text" || node.type === "link") return node.text;
      return "";
    })
    .join("")
    .replace(/\s+/g, " ")
    .trim();
}

function hasExplicitMarkdown(text: string): boolean {
  return (
    text.includes("*") ||
    text.includes("[") ||
    text.includes("`") ||
    text.includes("\n")
  );
}

function hasRichInlineNodes(
  nodes: readonly (string | BlogInlineNode)[],
): boolean {
  return nodes.some((node) => typeof node !== "string" || hasExplicitMarkdown(node));
}

function mergeFormattedNodes(
  cmsNodes: readonly (string | BlogInlineNode)[],
  fallbackNodes: readonly (string | BlogInlineNode)[] | undefined,
): (string | BlogInlineNode)[] {
  if (!fallbackNodes || fallbackNodes.length === 0) return [...cmsNodes];
  if (cmsNodes.length !== 1 || typeof cmsNodes[0] !== "string") {
    return [...cmsNodes];
  }
  const cmsText = cmsNodes[0];
  if (hasExplicitMarkdown(cmsText) || !hasRichInlineNodes(fallbackNodes)) {
    return [...cmsNodes];
  }
  const normalizedCms = cmsText.replace(/\s+/g, " ").trim();
  const normalizedFallback = inlineNodesToPlainText(fallbackNodes);
  return normalizedCms === normalizedFallback ? [...fallbackNodes] : [...cmsNodes];
}

/**
 * Applies live-site table alignment, wrapping, and inline bold/break formatting
 * across a blog post's content sections without bypassing CMS text edits.
 */
export function resolveBlogContentTables(
  slug: string,
  beforeBlocks: readonly BlogContentBlock[],
  afterBlocks: readonly BlogContentBlock[],
  fallbackBefore: readonly BlogContentBlock[] = [],
  fallbackAfter: readonly BlogContentBlock[] = [],
): {
  contentBeforeToc: BlogContentBlock[];
  contentAfterToc: BlogContentBlock[];
} {
  const fallbackTables = [...fallbackBefore, ...fallbackAfter].filter(
    (block): block is BlogTableBlock => block.type === "table",
  );
  let tableIndex = 0;

  const mapSection = (blocks: readonly BlogContentBlock[]): BlogContentBlock[] =>
    blocks.map((block) => {
      if (block.type !== "table") return block;
      const idx = tableIndex++;
      const style = getBlogTableStyle(slug, idx);
      const fallback = fallbackTables[idx];

      const headers = block.headers?.map((header, hIdx) => {
        const cmsHeader = Array.isArray(header) ? header : [header];
        const fallbackHeaderRaw = fallback?.headers?.[hIdx];
        const fallbackHeader =
          fallbackHeaderRaw === undefined
            ? undefined
            : Array.isArray(fallbackHeaderRaw)
              ? fallbackHeaderRaw
              : [fallbackHeaderRaw];
        const merged = mergeFormattedNodes(cmsHeader, fallbackHeader);
        return merged.length === 1 ? merged[0] : (merged[0] ?? header);
      });

      const rows = block.rows.map((row, rIdx) =>
        row.map((cell, cIdx) =>
          mergeFormattedNodes(cell, fallback?.rows?.[rIdx]?.[cIdx]),
        ),
      );

      return {
        ...block,
        headers,
        rows,
        textAlign: block.textAlign ?? style?.textAlign,
        boldFirstRow: block.boldFirstRow ?? style?.boldFirstRow,
        boldFirstColumn: block.boldFirstColumn ?? style?.boldFirstColumn,
        wrapMode: block.wrapMode ?? style?.wrapMode,
      };
    });

  return {
    contentBeforeToc: mapSection(beforeBlocks),
    contentAfterToc: mapSection(afterBlocks),
  };
}
