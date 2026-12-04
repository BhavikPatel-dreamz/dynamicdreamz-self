import type { GlobalConfig } from "payload";

import { siteChromeCopy } from "@/content/common";
import { siteConfig } from "@/data/site";
import { safeRevalidatePath, safeRevalidateTag } from "@/lib/revalidate";

export const Navigation: GlobalConfig = {
  slug: "navigation",
  label: "Header & Footer Menus",
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [
      () => {
        safeRevalidatePath("/", "layout");
        safeRevalidatePath("/");
        safeRevalidateTag("navigation");
      },
    ],
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Header & Navigation",
          fields: [
            {
              name: "headerLogo",
              type: "upload",
              relationTo: "media",
              label: "Header Brand Logo",
              admin: {
                description:
                  "Optional logo override shown in the header and mobile menu drawer.",
              },
            },
            {
              name: "headerLogoAlt",
              type: "text",
              label: "Header Logo Alt Text",
              defaultValue: "Dynamic Dreamz - Shopify Platinum Partner",
            },
            {
              name: "headerCta",
              type: "group",
              label: "Header Primary CTA Button",
              fields: [
                {
                  name: "label",
                  type: "text",
                  defaultValue: siteChromeCopy.headerCta,
                },
                {
                  name: "href",
                  type: "text",
                  defaultValue: siteConfig.quotePath,
                },
              ],
            },
            {
              name: "headerContactLink",
              type: "group",
              label: "Header Contact Link",
              fields: [
                {
                  name: "label",
                  type: "text",
                  defaultValue: siteChromeCopy.contactUs,
                },
                {
                  name: "href",
                  type: "text",
                  defaultValue: siteConfig.contactPath,
                },
              ],
            },
            {
              name: "headerNav",
              type: "array",
              label: "Header Navigation Items",
              fields: [
                {
                  name: "title",
                  type: "text",
                  required: true,
                },
                {
                  name: "href",
                  type: "text",
                },
                {
                  name: "columns",
                  type: "select",
                  enumName: "enum_nav_hn_cols",
                  defaultValue: "2",
                  label: "Desktop Dropdown Columns",
                  options: [
                    { label: "1 Column", value: "1" },
                    { label: "2 Columns", value: "2" },
                    { label: "3 Columns", value: "3" },
                  ],
                },
                {
                  name: "variant",
                  type: "select",
                  enumName: "enum_nav_hn_var",
                  defaultValue: "default",
                  label: "Dropdown Presentation",
                  options: [
                    { label: "Default Icon List", value: "default" },
                    { label: "Work Cards (With CTA Link)", value: "work" },
                  ],
                },
                {
                  name: "subItems",
                  type: "array",
                  label: "Dropdown Sub-Links",
                  fields: [
                    { name: "label", type: "text", required: true },
                    { name: "href", type: "text", required: true },
                    { name: "description", type: "text" },
                    { name: "badge", type: "text" },
                    {
                      name: "ctaLabel",
                      type: "text",
                      label: "Card CTA Label (Work Variant)",
                    },
                    {
                      name: "icon",
                      type: "upload",
                      relationTo: "media",
                      label: "Menu Item Icon",
                    },
                    {
                      name: "iconSrc",
                      type: "text",
                      label: "Static Icon Fallback Path",
                    },
                  ],
                },
                {
                  name: "promo",
                  type: "group",
                  label: "Bottom Promo Banner (Optional)",
                  fields: [
                    { name: "title", type: "text" },
                    { name: "details", type: "text" },
                    { name: "ctaLabel", type: "text" },
                    { name: "ctaHref", type: "text" },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: "Footer Menus & Legal",
          fields: [
            {
              name: "footerColumns",
              type: "array",
              label: "Footer Navigation Columns",
              fields: [
                {
                  name: "title",
                  type: "text",
                  required: true,
                },
                {
                  name: "links",
                  type: "array",
                  fields: [
                    { name: "label", type: "text", required: true },
                    { name: "href", type: "text", required: true },
                  ],
                },
              ],
            },
            {
              name: "footerAwards",
              type: "array",
              dbName: "nav_ft_awards",
              label: "Footer Partner & Review Badges",
              admin: {
                description:
                  "Partner and review badges rendered in the footer strip. Leave empty to use default badges.",
              },
              fields: [
                {
                  name: "logo",
                  type: "upload",
                  relationTo: "media",
                  label: "Badge Logo",
                },
                {
                  name: "src",
                  type: "text",
                  label: "Static Asset Fallback Path",
                },
                { name: "alt", type: "text", required: true },
                { name: "href", type: "text", required: true },
                { name: "width", type: "number", defaultValue: 140 },
                { name: "height", type: "number", defaultValue: 44 },
              ],
            },
            {
              name: "footerBottomLinks",
              type: "array",
              label: "Footer Bottom Legal Links",
              fields: [
                { name: "label", type: "text", required: true },
                { name: "href", type: "text", required: true },
              ],
            },
            {
              name: "copyright",
              type: "text",
              label: "Copyright Notice",
              defaultValue:
                "© 2026 Dynamic Dreamz Solutions LLP. All rights reserved.",
            },
          ],
        },
      ],
    },
  ],
};
