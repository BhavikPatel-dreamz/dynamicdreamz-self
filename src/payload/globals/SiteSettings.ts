import type { GlobalConfig } from "payload";

import { siteChromeCopy } from "@/content/common";
import { safeRevalidatePath, safeRevalidateTag } from "@/lib/revalidate";

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  label: "Company Information",
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [
      () => {
        safeRevalidatePath("/", "layout");
        safeRevalidatePath("/");
        safeRevalidatePath("/llms.txt");
        safeRevalidatePath("/llms-full.txt");
        safeRevalidateTag("site-settings");
      },
    ],
  },
  fields: [
    {
      name: "phone",
      type: "text",
      label: "Phone Number",
      defaultValue: "+91 9327642007",
      required: true,
    },
    {
      name: "whatsappNumber",
      type: "text",
      label: "WhatsApp Number (Digits only, e.g. 919327642007)",
      defaultValue: "919327642007",
      required: true,
    },
    {
      name: "whatsappWidget",
      type: "group",
      label: "Floating WhatsApp Widget Copy",
      fields: [
        {
          name: "enabled",
          type: "checkbox",
          defaultValue: true,
          label: "Show Floating WhatsApp Widget",
        },
        {
          name: "prompt",
          type: "text",
          defaultValue: siteChromeCopy.contactWidget.prompt,
          label: "Top Prompt Line",
        },
        {
          name: "cta",
          type: "text",
          defaultValue: siteChromeCopy.contactWidget.cta,
          label: "Bold CTA Line",
        },
        {
          name: "ariaLabel",
          type: "text",
          defaultValue: siteChromeCopy.contactWidget.ariaLabel,
          label: "Accessible Link Label",
        },
      ],
    },
    {
      name: "email",
      type: "email",
      label: "Contact Email",
      defaultValue: "info@dynamicdreamz.com",
      required: true,
    },
    {
      name: "skype",
      type: "text",
      label: "Skype ID",
      defaultValue: "live:dynamicdreamz",
    },
    {
      name: "address",
      type: "textarea",
      label: "Headquarters Address",
      defaultValue: "Surat, Gujarat, India",
    },
    {
      name: "socialLinks",
      type: "array",
      label: "Social Media Links",
      fields: [
        {
          name: "platform",
          type: "select",
          required: true,
          options: [
            { label: "LinkedIn", value: "linkedin" },
            { label: "Twitter / X", value: "twitter" },
            { label: "Facebook", value: "facebook" },
            { label: "Instagram", value: "instagram" },
            { label: "Clutch", value: "clutch" },
            { label: "Shopify Partner", value: "shopify" },
          ],
        },
        {
          name: "url",
          type: "text",
          required: true,
        },
        {
          name: "showInFooter",
          type: "checkbox",
          defaultValue: false,
          label: "Show Icon in Site Footer",
        },
      ],
    },
    {
      name: "suratOffice",
      type: "group",
      label: "Surat Office Details & Coordinates",
      fields: [
        { name: "address", type: "textarea" },
        { name: "phone", type: "text" },
        { name: "phoneHref", type: "text" },
        { name: "directionsHref", type: "text" },
        { name: "latitude", type: "number" },
        { name: "longitude", type: "number" },
      ],
    },
    {
      name: "ahmedabadOffice",
      type: "group",
      label: "Ahmedabad Office Details & Coordinates",
      fields: [
        { name: "address", type: "textarea" },
        { name: "phone", type: "text" },
        { name: "phoneHref", type: "text" },
        { name: "directionsHref", type: "text" },
        { name: "latitude", type: "number" },
        { name: "longitude", type: "number" },
      ],
    },
  ],
};
