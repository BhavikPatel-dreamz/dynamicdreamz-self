import type { GlobalConfig } from "payload";

import { notFoundCopy } from "@/content/common";
import { notFoundMetadata } from "@/data/seo";
import { safeRevalidatePath, safeRevalidateTag } from "@/lib/revalidate";

const defaultMetaTitle =
  typeof notFoundMetadata.title === "object" &&
  notFoundMetadata.title !== null &&
  "absolute" in notFoundMetadata.title
    ? notFoundMetadata.title.absolute
    : "Page Not Found | Dynamic Dreamz";

export const NotFoundPage: GlobalConfig = {
  slug: "not-found-page",
  dbName: "nfp",
  label: "404 Page (Not Found)",
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [
      () => {
        safeRevalidatePath("/_not-found/");
        safeRevalidatePath("/", "layout");
        safeRevalidateTag("not-found-page");
      },
    ],
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Page Content",
          fields: [
            {
              name: "heading",
              type: "text",
              defaultValue: notFoundCopy.heading,
              required: true,
            },
            {
              name: "illustration",
              type: "group",
              fields: [
                {
                  name: "image",
                  type: "upload",
                  relationTo: "media",
                },
                {
                  name: "alt",
                  type: "text",
                  defaultValue: notFoundCopy.illustration.alt,
                },
                {
                  name: "width",
                  type: "number",
                  defaultValue: notFoundCopy.illustration.width,
                },
                {
                  name: "height",
                  type: "number",
                  defaultValue: notFoundCopy.illustration.height,
                },
              ],
            },
            {
              name: "descriptionLine1",
              type: "textarea",
              defaultValue: notFoundCopy.descriptionLine1,
              required: true,
            },
            {
              name: "descriptionLine2",
              type: "textarea",
            },
            {
              name: "homeCta",
              type: "group",
              label: "Primary Button",
              fields: [
                {
                  name: "label",
                  type: "text",
                  defaultValue: notFoundCopy.homeCta.label,
                },
                {
                  name: "href",
                  type: "text",
                  defaultValue: notFoundCopy.homeCta.href,
                },
              ],
            },
            {
              name: "contactHeading",
              type: "text",
              defaultValue: notFoundCopy.contactHeading,
            },
            {
              name: "contact",
              type: "group",
              label: "Direct Contact Block",
              fields: [
                {
                  name: "phone",
                  type: "group",
                  fields: [
                    {
                      name: "label",
                      type: "text",
                      defaultValue: notFoundCopy.contact.phone.label,
                    },
                    {
                      name: "href",
                      type: "text",
                      defaultValue: notFoundCopy.contact.phone.href,
                    },
                    {
                      name: "icon",
                      type: "upload",
                      relationTo: "media",
                    },
                    {
                      name: "iconAlt",
                      type: "text",
                      defaultValue: notFoundCopy.contact.phone.iconAlt,
                    },
                  ],
                },
                {
                  name: "email",
                  type: "group",
                  fields: [
                    {
                      name: "label",
                      type: "text",
                      defaultValue: notFoundCopy.contact.email.label,
                    },
                    {
                      name: "href",
                      type: "text",
                      defaultValue: notFoundCopy.contact.email.href,
                    },
                    {
                      name: "icon",
                      type: "upload",
                      relationTo: "media",
                    },
                    {
                      name: "iconAlt",
                      type: "text",
                      defaultValue: notFoundCopy.contact.email.iconAlt,
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: "SEO & Metadata",
          fields: [
            {
              name: "seo",
              type: "group",
              fields: [
                {
                  name: "metaTitle",
                  type: "text",
                  defaultValue: defaultMetaTitle,
                },
                {
                  name: "metaDescription",
                  type: "textarea",
                  defaultValue:
                    notFoundMetadata.description ||
                    "The page you are looking for does not exist.",
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};
