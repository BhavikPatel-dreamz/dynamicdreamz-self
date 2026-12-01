import Link from "next/link";
import { Fragment, type ReactNode } from "react";

import { resolveLinkProps } from "@/lib/link-utils";

const INTERNAL_IGNORE_PREFIXES = [
  "/assets/",
  "/api/",
  "/_next/",
  "/admin",
  "/.well-known/",
] as const;

const MARKDOWN_LINK_FILE_EXT_PATTERN = /\.[a-zA-Z0-9]+$/;

export function normalizeInternalMarkdownHref(rawHref: string): string {
  if (!rawHref.startsWith("/")) return rawHref;
  if (rawHref === "/") return "/";

  const suffixIndex = rawHref.search(/[?#]/);
  const pathname = suffixIndex === -1 ? rawHref : rawHref.slice(0, suffixIndex);
  const suffix = suffixIndex === -1 ? "" : rawHref.slice(suffixIndex);

  if (!pathname || pathname === "/") return "/" + suffix;
  if (
    INTERNAL_IGNORE_PREFIXES.some((prefix) => pathname.startsWith(prefix)) ||
    MARKDOWN_LINK_FILE_EXT_PATTERN.test(pathname)
  ) {
    return rawHref;
  }

  return pathname.endsWith("/")
    ? `${pathname}${suffix}`
    : `${pathname}/${suffix}`;
}

export type InlineMarkdownOptions = {
  linkClassName?: string;
  boldClassName?: string;
  codeClassName?: string;
};

type MarkdownRenderState = {
  bold: boolean;
  italic: boolean;
};

function findMatchingBracket(str: string, openIdx: number): number {
  let depth = 0;
  for (let i = openIdx; i < str.length; i++) {
    if (str[i] === "\\" && i + 1 < str.length) {
      i += 1;
      continue;
    }
    if (str[i] === "[") {
      depth += 1;
    } else if (str[i] === "]") {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function findMatchingParen(str: string, openIdx: number): number {
  let depth = 0;
  for (let i = openIdx; i < str.length; i++) {
    if (str[i] === "\\" && i + 1 < str.length) {
      i += 1;
      continue;
    }
    if (str[i] === "(") {
      depth += 1;
    } else if (str[i] === ")") {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function findClosingDelimiter(str: string, startIdx: number, delim: "***" | "**" | "*"): number {
  let i = startIdx;
  let singleStarCount = 0;
  while (i < str.length) {
    if (str[i] === "\\" && i + 1 < str.length) {
      i += 2;
      continue;
    }
    if (str[i] === "`") {
      const endCode = str.indexOf("`", i + 1);
      if (endCode !== -1) {
        i = endCode + 1;
        continue;
      }
    }
    if (delim === "***") {
      if (str.startsWith("***", i) && i > startIdx && !/\s/.test(str[i - 1])) {
        return i;
      }
      i += 1;
      continue;
    }
    if (delim === "**") {
      if (str.startsWith("***", i)) {
        if (singleStarCount % 2 === 0 && i > startIdx && !/\s/.test(str[i - 1])) {
          return i;
        }
        singleStarCount += 1;
        i += 3;
        continue;
      }
      if (str.startsWith("**", i)) {
        if (singleStarCount % 2 === 0 && i > startIdx && !/\s/.test(str[i - 1])) {
          return i;
        }
        i += 2;
        continue;
      }
      if (str[i] === "*") {
        singleStarCount += 1;
      }
      i += 1;
      continue;
    }
    if (str.startsWith("**", i)) {
      const closeBold = findClosingDelimiter(str, i + 2, "**");
      if (closeBold !== -1) {
        i = closeBold + 2;
        continue;
      }
    }
    if (str[i] === "*" && i > startIdx && !/\s/.test(str[i - 1])) {
      return i;
    }
    i += 1;
  }
  return -1;
}

function wrapStyledText(
  content: ReactNode,
  state: MarkdownRenderState,
  boldClassName: string,
  key: string,
): ReactNode {
  let node = content;
  if (state.italic) {
    node = <em className="italic">{node}</em>;
  }
  if (state.bold) {
    node = <strong className={boldClassName}>{node}</strong>;
  }
  return <Fragment key={key}>{node}</Fragment>;
}

function renderMarkdownNodes(
  text: string,
  state: MarkdownRenderState,
  options: Required<InlineMarkdownOptions>,
  keyPrefix: string,
): ReactNode[] {
  const elements: ReactNode[] = [];
  let buf = "";
  let tokenIndex = 0;

  const flush = () => {
    if (!buf) return;
    const key = `${keyPrefix}-t-${tokenIndex++}`;
    elements.push(
      state.bold || state.italic
        ? wrapStyledText(buf, state, options.boldClassName, key)
        : <Fragment key={key}>{buf}</Fragment>,
    );
    buf = "";
  };

  let i = 0;
  while (i < text.length) {
    // Hard line break: 2+ spaces before \n, or \\\n
    if (text[i] === " " && text[i + 1] === " ") {
      let spaceEnd = i + 2;
      while (spaceEnd < text.length && text[spaceEnd] === " ") spaceEnd += 1;
      if (text[spaceEnd] === "\n") {
        flush();
        elements.push(<br key={`${keyPrefix}-br-${tokenIndex++}`} />);
        i = spaceEnd + 1;
        continue;
      }
    }

    if (text[i] === "\\" && i + 1 < text.length) {
      const next = text[i + 1];
      if (next === "\n") {
        flush();
        elements.push(<br key={`${keyPrefix}-br-${tokenIndex++}`} />);
        i += 2;
        continue;
      }
      if ("*`\\[]()".includes(next)) {
        buf += next;
        i += 2;
        continue;
      }
    }

    if (text[i] === "`") {
      const end = text.indexOf("`", i + 1);
      if (end > i + 1) {
        flush();
        elements.push(
          <code className={options.codeClassName} key={`${keyPrefix}-c-${tokenIndex++}`}>
            {text.slice(i + 1, end)}
          </code>,
        );
        i = end + 1;
        continue;
      }
    }

    if (text[i] === "[") {
      const closeBracket = findMatchingBracket(text, i);
      if (closeBracket !== -1 && text[closeBracket + 1] === "(") {
        const closeParen = findMatchingParen(text, closeBracket + 1);
        if (closeParen !== -1) {
          const labelRaw = text.slice(i + 1, closeBracket);
          const rawHref = text.slice(closeBracket + 2, closeParen).trim();
          if (rawHref) {
            flush();
            const href = normalizeInternalMarkdownHref(rawHref);
            const resolved = resolveLinkProps({ href });
            const key = `${keyPrefix}-l-${tokenIndex++}`;
            const labelNodes = renderMarkdownNodes(
              labelRaw,
              state,
              { ...options, boldClassName: "font-bold" },
              `${key}-lbl`,
            );

            if (resolved.isNativeAnchor) {
              elements.push(
                <a
                  className={options.linkClassName}
                  href={resolved.normalizedHref}
                  key={key}
                  rel={resolved.rel}
                  target={resolved.target}
                >
                  {labelNodes}
                </a>,
              );
            } else {
              elements.push(
                <Link
                  className={options.linkClassName}
                  href={resolved.normalizedHref}
                  key={key}
                  rel={resolved.rel}
                  target={resolved.target}
                >
                  {labelNodes}
                </Link>,
              );
            }
            i = closeParen + 1;
            continue;
          }
        }
      }
    }

    if (!state.bold && !state.italic && text.startsWith("***", i) && i + 3 < text.length && !/\s/.test(text[i + 3])) {
      const close3 = findClosingDelimiter(text, i + 3, "***");
      if (close3 !== -1) {
        flush();
        const subKey = `${keyPrefix}-bi-${tokenIndex++}`;
        elements.push(
          ...renderMarkdownNodes(
            text.slice(i + 3, close3),
            { bold: true, italic: true },
            options,
            subKey,
          ),
        );
        i = close3 + 3;
        continue;
      }
    }

    if (!state.bold && text.startsWith("**", i) && i + 2 < text.length && !/\s/.test(text[i + 2])) {
      const close2 = findClosingDelimiter(text, i + 2, "**");
      if (close2 !== -1) {
        flush();
        const subKey = `${keyPrefix}-b-${tokenIndex++}`;
        elements.push(
          ...renderMarkdownNodes(
            text.slice(i + 2, close2),
            { bold: true, italic: state.italic },
            options,
            subKey,
          ),
        );
        i = close2 + 2;
        continue;
      }
    }

    if (!state.italic && text[i] === "*" && i + 1 < text.length && !/\s/.test(text[i + 1])) {
      const close1 = findClosingDelimiter(text, i + 1, "*");
      if (close1 !== -1) {
        flush();
        const subKey = `${keyPrefix}-i-${tokenIndex++}`;
        elements.push(
          ...renderMarkdownNodes(
            text.slice(i + 1, close1),
            { bold: state.bold, italic: true },
            options,
            subKey,
          ),
        );
        i = close1 + 1;
        continue;
      }
    }

    buf += text[i];
    i += 1;
  }

  flush();
  return elements;
}

/**
 * Renders inline Markdown syntax (`**bold**`, `*italic*`, `***bold italic***`,
 * `[label](url)`, `` `code` ``, and hard line breaks `  \n` / `\\\n`).
 */
export function renderInlineMarkdown(
  text: string,
  options: InlineMarkdownOptions = {},
): ReactNode {
  if (!text) return "";
  if (
    !text.includes("*") &&
    !text.includes("[") &&
    !text.includes("`") &&
    !text.includes("\\") &&
    !text.includes("  \n")
  ) {
    return text;
  }

  const resolvedOptions: Required<InlineMarkdownOptions> = {
    linkClassName:
      options.linkClassName ??
      "text-brand-red font-bold underline decoration-1 underline-offset-2 transition-colors duration-200 hover:no-underline",
    boldClassName: options.boldClassName ?? "font-bold text-[#535353]",
    codeClassName:
      options.codeClassName ??
      "rounded bg-[#f4f4f4] px-1.5 py-0.5 font-mono text-[13px] text-[#282828]",
  };

  return (
    <>
      {renderMarkdownNodes(
        text.replace(/\r\n/g, "\n"),
        { bold: false, italic: false },
        resolvedOptions,
        "md",
      )}
    </>
  );
}

/**
 * Strips inline Markdown syntax to plain text for accurate word counting and metadata.
 */
export function stripMarkdownFormatting(text: string): string {
  if (!text) return "";
  let stripped = text
    .replace(/\\([*`\\[\]()])/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1");
  let prev: string;
  do {
    prev = stripped;
    stripped = stripped.replace(/\*{1,3}([^*]+)\*{1,3}/g, "$1");
  } while (stripped !== prev);
  return stripped;
}

/**
 * Parses inline Markdown syntax:
 * - Links: `[label](url)`
 * - Bold-italic: `***text***`
 * - Bold: `**text**`
 * - Italic: `*text*`
 *
 * Defaults links to theme red styling matching live accordion content:
 * font-semibold text-[#ad5151] underline hover:no-underline
 */
function parseInlineFormatting(
  text: string,
  defaultLinkClassName = "font-semibold text-[#ad5151] underline hover:no-underline",
): ReactNode {
  if (!text.includes("**") && !text.includes("*") && !text.includes("[")) {
    return text;
  }

  const tokenRegex =
    /(\[[^\]]+\]\([^)]+\)|\*\*\*[^*]+\*\*\*|\*\*[^*]+\*\*|\*[^*]+\*)/g;
  const rawParts = text.split(tokenRegex);

  const elements: ReactNode[] = [];

  for (let i = 0; i < rawParts.length; i++) {
    const part = rawParts[i];
    if (!part) continue;

    // Check markdown link: [label](href)
    const mdLinkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (mdLinkMatch) {
      const label = mdLinkMatch[1];
      const rawHref = mdLinkMatch[2].trim();
      const href = normalizeInternalMarkdownHref(rawHref);
      const resolved = resolveLinkProps({ href });
      const key = `md-link-${i}`;

      if (resolved.isNativeAnchor) {
        elements.push(
          <a
            className={defaultLinkClassName}
            href={resolved.normalizedHref}
            key={key}
            rel={resolved.rel}
            target={resolved.target}
          >
            {label}
          </a>,
        );
      } else {
        elements.push(
          <Link className={defaultLinkClassName} href={resolved.normalizedHref} key={key}>
            {label}
          </Link>,
        );
      }
      continue;
    }

    // Check markdown bold-italic: ***text***
    const mdBoldItalicMatch = part.match(/^\*\*\*([^*]+)\*\*\*$/);
    if (mdBoldItalicMatch) {
      elements.push(
        <strong className="font-semibold text-ink italic" key={`md-bi-${i}`}>
          {mdBoldItalicMatch[1]}
        </strong>,
      );
      continue;
    }

    // Check markdown bold: **text**
    const mdBoldMatch = part.match(/^\*\*([^*]+)\*\*$/);
    if (mdBoldMatch) {
      elements.push(
        <strong className="font-bold text-[#535353]" key={`md-b-${i}`}>
          {mdBoldMatch[1]}
        </strong>,
      );
      continue;
    }

    // Check markdown italic: *text*
    const mdItalicMatch = part.match(/^\*([^*]+)\*$/);
    if (mdItalicMatch) {
      elements.push(
        <em className="italic" key={`md-i-${i}`}>
          {mdItalicMatch[1]}
        </em>,
      );
      continue;
    }

    // Plain text node
    elements.push(<Fragment key={`txt-${i}`}>{part}</Fragment>);
  }

  return <>{elements}</>;
}

/**
 * Formats a string or string array into React JSX.
 * When `text` is a string array (`string[]`), renders line breaks between elements.
 * When `brClassName` is provided, applies that class to the line break element
 * (e.g. "max-[1200px]:hidden" or "max-[992px]:hidden").
 * Also supports inline Markdown formatting (`**bold**`, `***bold-italic***`, `*italic*`, `[label](url)`).
 */
export function formatBrText(
  text: string | readonly string[] | undefined | null,
  brClassName?: string,
  linkClassName?: string,
): ReactNode {
  if (!text) return "";
  const parts: readonly string[] =
    typeof text === "string"
      ? text.includes("\n")
        ? text.split("\n")
        : [text]
      : text;

  if (
    parts.length === 1 &&
    !parts[0].includes("**") &&
    !parts[0].includes("*") &&
    !parts[0].includes("[")
  ) {
    return parts[0];
  }

  return (
    <>
      {parts.map((part, index) => {
        const nextPart = parts[index + 1];
        const needsSpace =
          Boolean(brClassName) &&
          index < parts.length - 1 &&
          !part.endsWith(" ") &&
          (!nextPart || !nextPart.startsWith(" "));

        return (
          <Fragment key={`part-${index}`}>
            {parseInlineFormatting(part, linkClassName)}
            {index < parts.length - 1 ? (
              brClassName ? (
                <>
                  {needsSpace ? " " : null}
                  <br className={brClassName} />
                </>
              ) : (
                <br />
              )
            ) : null}
          </Fragment>
        );
      })}
    </>
  );
}

export const formatText = formatBrText;
