import type { CmsMedia } from "@/components/blocks/types";

export function resolveMediaUrl(media?: CmsMedia | null): string {
  if (!media) return "";
  if (typeof media === "string") return media;
  return media.url || "";
}

export function resolveMediaAlt(media?: CmsMedia | null, fallback = ""): string {
  if (!media || typeof media === "string") return fallback;
  return media.alt?.trim() || fallback;
}

export function parseTextOrArray(val: unknown): string | readonly string[] {
  if (!val) return "";
  if (Array.isArray(val)) return val;
  if (typeof val !== "string") return String(val);
  const trimmed = val.trim();
  if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) return parsed;
    } catch {}
  }
  if (trimmed.startsWith("{\"") && trimmed.endsWith("\"}")) {
    try {
      const parts = trimmed
        .slice(1, -1)
        .split(/","/)
        .map((p) => p.replace(/^"|"$/g, "").replace(/\\"/g, '"'));
      if (parts.length > 0) return parts.length === 1 ? parts[0] : parts;
    } catch {}
  }
  if (trimmed.startsWith("{\\\"") && trimmed.endsWith("\\\"}")) {
    try {
      const unescaped = trimmed.replace(/\\"/g, '"');
      const parts = unescaped
        .slice(1, -1)
        .split(/","/)
        .map((p) => p.replace(/^"|"$/g, ""));
      if (parts.length > 0) return parts.length === 1 ? parts[0] : parts;
    } catch {}
  }
  return val;
}

export function toText(val: unknown): string {
  const parsed = parseTextOrArray(val);
  return Array.isArray(parsed) ? parsed.join(" ") : (parsed as string) || "";
}

export function mapHeroGalleryMedia(
  items: readonly {
    image?: CmsMedia;
    src?: string;
    alt?: string;
    width?: number;
    height?: number;
  }[] | undefined,
  defaultWidth: number,
  defaultHeight: number,
) {
  return (items ?? [])
    .map((item) => {
      const src = resolveMediaUrl(item.image) || item.src || "";
      if (!src) return null;
      return {
        src,
        alt: item.alt ?? resolveMediaAlt(item.image, ""),
        width: item.width || defaultWidth,
        height: item.height || defaultHeight,
      };
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
}
