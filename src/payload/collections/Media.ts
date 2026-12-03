import type { CollectionConfig } from "payload";

const getMediaBaseURL = () =>
  (process.env.MEDIA_SERVER_URL || "https://media.dynamicdreamz.net").replace(/\/+$/, "");

function deriveAltFromFilename(filename: unknown): string {
  if (typeof filename !== "string" || !filename.trim()) return "Uploaded media";
  const withoutExt = filename.replace(/\.[^.]+$/, "");
  const spaced = withoutExt.replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim();
  if (!spaced) return "Uploaded media";
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

export const Media: CollectionConfig = {
  slug: "media",
  hooks: {
    beforeValidate: [
      ({ data, req }) => {
        if (!data || typeof data !== "object") return data;
        const existingAlt = typeof data.alt === "string" ? data.alt.trim() : "";
        if (!existingAlt) {
          return {
            ...data,
            alt: deriveAltFromFilename(data.filename ?? req?.file?.name),
          };
        }
        return data;
      },
    ],
  },
  access: {
    read: () => true,
  },
  upload: {
    staticDir: "public/uploads",
    imageSizes: [
      {
        name: "thumbnail",
        width: 400,
        height: 300,
        position: "centre",
      },
      {
        name: "card",
        width: 768,
        height: 512,
        position: "centre",
      },
      {
        name: "hero",
        width: 1920,
        height: 1080,
        position: "centre",
      },
    ],
    adminThumbnail: ({ doc }) => {
      if (typeof doc?.mimeType === "string" && doc.mimeType.startsWith("video/")) {
        return null;
      }
      const baseURL = getMediaBaseURL();
      const thumb = (doc?.sizes as { thumbnail?: { filename?: string } } | undefined)?.thumbnail?.filename;
      const file = thumb || (doc?.filename as string | undefined);
      if (file) {
        return `${baseURL}/files/uploads/${encodeURIComponent(file)}`;
      }
      return (doc?.url as string) || null;
    },
    handlers: [
      async (_req, { params }) => {
        const filename = params?.filename;
        if (!filename) {
          return new Response("Not found", { status: 404 });
        }
        const baseURL = getMediaBaseURL();
        return Response.redirect(`${baseURL}/files/uploads/${encodeURIComponent(filename)}`, 307);
      },
    ],
    mimeTypes: ["image/*", "video/*"],
  },
  fields: [
    {
      name: "alt",
      type: "text",
      required: true,
      label: "Alt Text (Auto-filled from filename if left blank)",
      admin: {
        description:
          "Describe the image for SEO and accessibility. Leave blank to auto-generate a readable label from the filename.",
      },
    },
  ],
};
