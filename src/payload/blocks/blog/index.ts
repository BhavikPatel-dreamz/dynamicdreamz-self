export * from "./BlogHeadingBlock";
export * from "./BlogParagraphBlock";
export * from "./BlogListBlock";
export * from "./BlogImageBlock";
export * from "./BlogImageWithContentBlock";
export * from "./BlogTableBlock";
export * from "./BlogDividerBlock";

import { BlogHeadingBlock } from "./BlogHeadingBlock";
import { BlogParagraphBlock } from "./BlogParagraphBlock";
import { BlogListBlock } from "./BlogListBlock";
import { BlogImageBlock } from "./BlogImageBlock";
import { BlogImageWithContentBlock } from "./BlogImageWithContentBlock";
import { BlogTableBlock } from "./BlogTableBlock";
import { BlogDividerBlock } from "./BlogDividerBlock";

export const blogContentBlocks = [
  BlogHeadingBlock,
  BlogParagraphBlock,
  BlogListBlock,
  BlogImageBlock,
  BlogImageWithContentBlock,
  BlogTableBlock,
  BlogDividerBlock,
];
