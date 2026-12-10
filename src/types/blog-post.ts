export type BlogImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type BlogTocItem = {
  label: string;
  href: string;
  level: number;
};

export type BlogFaq = {
  question: string;
  answer: string;
};

export type BlogAuthor = {
  name: string;
  role: string;
  bio: string;
  image: string;
  linkedin?: string;
};

export type BlogPostNavigationItem = {
  slug: string;
  title: string;
};

export type BlogPostSeo = {
  title: string;
  description: string;
  preventIndexing?: boolean;
};

export type BlogInlineNode =
  | string
  | {
      type: "text";
      text: string;
      bold?: boolean;
      italic?: boolean;
    }
  | {
      type: "link";
      href: string;
      text: string;
      bold?: boolean;
      italic?: boolean;
      target?: string;
      rel?: string;
    }
  | {
      type: "break";
    }
  | {
      type: "br";
    };

export type BlogListItem = {
  content: (string | BlogInlineNode)[];
  children?: BlogListItem[];
};

export type BlogTableTextAlign = "center" | "left";

export type BlogTableWrapMode =
  | "normal"
  | "mobile-nowrap"
  | "tablet-nowrap"
  | "always-nowrap";

export type BlogHeadingVariant = "default" | "bullet";

export type BlogContentBlock =
  | {
      type: "heading";
      level: 2 | 3 | 4 | 5;
      id?: string;
      text: string;
      variant?: BlogHeadingVariant;
    }
  | {
      type: "paragraph";
      children: (string | BlogInlineNode)[];
    }
  | {
      type: "highlight-box";
      title?: string;
      paragraphs: (string | BlogInlineNode)[][];
      link?: {
        text: string;
        href: string;
        target?: string;
        rel?: string;
      };
    }
  | {
      type: "list";
      ordered?: boolean;
      items: BlogListItem[];
    }
  | {
      type: "image";
      src: string;
      alt: string;
      width: number;
      height: number;
      caption?: string;
    }
  | {
      type: "image-with-content";
      src: string;
      alt: string;
      width: number;
      height: number;
      heading?: string;
      headingLevel?: 2 | 3 | 4 | 5;
      id?: string;
      paragraphs: (string | BlogInlineNode)[][];
    }
  | {
      type: "table";
      headers?: (string | BlogInlineNode)[];
      rows: (string | BlogInlineNode)[][][];
      textAlign?: BlogTableTextAlign;
      boldFirstRow?: boolean;
      boldFirstColumn?: boolean;
      wrapMode?: BlogTableWrapMode;
    }
  | {
      type: "hr";
    };

export type BlogPostDetail = {
  slug: string;
  title: string;
  date: string;
  displayDate: string;
  modified: string;
  category: string;
  categoryValue: string;
  categoryHref: string;
  featuredImage: BlogImage | null;
  excerpt: string;
  author: BlogAuthor | null;
  contentBeforeToc: BlogContentBlock[];
  contentAfterToc: BlogContentBlock[];
  toc: BlogTocItem[];
  faqs: BlogFaq[];
  previous: BlogPostNavigationItem | null;
  next: BlogPostNavigationItem | null;
  seo: BlogPostSeo;
  wordCount: number;
};
