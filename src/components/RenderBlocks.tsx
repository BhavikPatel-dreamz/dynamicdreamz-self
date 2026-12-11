import React from "react";
import { cn } from "@/lib/class-names";
import { getBlockBackgroundCategory, shouldCollapseTopPadding } from "@/lib/section-spacing";
import { renderHeroBlock } from "@/components/blocks/hero-blocks";
import { renderCoreMarketingBlock } from "@/components/blocks/core-marketing-blocks";
import { renderHomeCompanyBlock } from "@/components/blocks/home-company-blocks";
import { renderShopifyVerticalBlock } from "@/components/blocks/shopify-vertical-blocks";
import { renderCompanyArchiveBlock } from "@/components/blocks/company-archive-blocks";
import type {
  BlockRenderContext,
  BlockRendererProps,
  CmsSectionBlock,
} from "@/components/blocks/types";

export * from "@/components/blocks/types";

function dispatchBlock(
  normalizedType: string,
  block: CmsSectionBlock,
  context: BlockRenderContext,
): React.ReactNode {
  const hero = renderHeroBlock(normalizedType, block, context);
  if (hero !== undefined) return hero;

  const core = renderCoreMarketingBlock(normalizedType, block, context);
  if (core !== undefined) return core;

  const homeCompany = renderHomeCompanyBlock(normalizedType, block, context);
  if (homeCompany !== undefined) return homeCompany;

  const vertical = renderShopifyVerticalBlock(normalizedType, block, context);
  if (vertical !== undefined) return vertical;

  const archive = renderCompanyArchiveBlock(normalizedType, block, context);
  if (archive !== undefined) return archive;

  return null;
}

export function BlockRenderer({
  sections,
  testimonials,
  caseStudiesItems,
  blogsArchiveProps,
}: BlockRendererProps) {
  if (!sections || !Array.isArray(sections) || sections.length === 0) {
    return null;
  }

  return (
    <>
      {sections.map((block, index) => {
        const rawType =
          (block as { blockType?: string }).blockType ||
          (block as { __component?: string }).__component ||
          "";
        const normalizedType = rawType.replace(/^sections\./, "");
        const blockKey = `${rawType || "block"}-${(block as { id?: string | number }).id || index}`;

        const prevBlock = index > 0 ? sections[index - 1] : undefined;
        const nextBlock = index < sections.length - 1 ? sections[index + 1] : undefined;
        const nextType = nextBlock
          ? ((nextBlock as { blockType?: string }).blockType ||
              (nextBlock as { __component?: string }).__component ||
              "").replace(/^sections\./, "")
          : "";
        const currentBg = getBlockBackgroundCategory(block);

        // Intelligently drop redundant top padding only when appropriate (never after heroes or for standalone sections)
        const shouldRemoveTopPadding = shouldCollapseTopPadding(block, prevBlock, index);
        const shouldAddBottomPadding =
          normalizedType === "text-box" && (!nextBlock || nextType === "cta-banner");

        const renderedBlock = dispatchBlock(normalizedType, block, {
          blockKey,
          shouldRemoveTopPadding,
          shouldAddBottomPadding,
          testimonials,
          caseStudiesItems,
          blogsArchiveProps,
        });
        if (!renderedBlock) return null;

        return (
          <div
            key={blockKey}
            data-block-type={normalizedType}
            data-block-bg={currentBg}
            className={cn(
              shouldRemoveTopPadding &&
                "[&>section]:!pt-0 [&>div>section]:!pt-0 [&>section]:max-[992px]:!pt-0 [&>section]:max-[768px]:!pt-0",
            )}
          >
            {renderedBlock}
          </div>
        );
      })}
    </>
  );
}

export const RenderBlocks = BlockRenderer;
export type RenderBlocksProps = BlockRendererProps;
