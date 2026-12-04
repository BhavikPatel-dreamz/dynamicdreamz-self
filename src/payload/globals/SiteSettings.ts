import type { GlobalConfig } from "payload";

import { siteChromeCopy } from "@/content/common";
import { defaultLlmsProfile } from "@/content/llms";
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
    {
      name: "skipToContentLabel",
      type: "text",
      label: "Accessibility Skip-to-Content Link Label",
      defaultValue: siteChromeCopy.skipToContent,
    },
    {
      name: "llmsProfile",
      type: "group",
      label: "LLMs Profile (/llms.txt & /llms-full.txt Content)",
      admin: {
        description:
          "Controls core entity descriptions, metrics, services, tech stack, and regional coverage rendered dynamically on /llms.txt and /llms-full.txt.",
      },
      fields: [
        { name: "title", type: "text", defaultValue: defaultLlmsProfile.title },
        { name: "summary", type: "textarea", defaultValue: defaultLlmsProfile.summary },
        { name: "fullTitle", type: "text", defaultValue: defaultLlmsProfile.fullTitle },
        { name: "fullSummary", type: "textarea", defaultValue: defaultLlmsProfile.fullSummary },
        { name: "foundingYear", type: "text", defaultValue: defaultLlmsProfile.foundingYear },
        { name: "operatingExperience", type: "text", defaultValue: defaultLlmsProfile.operatingExperience },
        { name: "partnerStatus", type: "text", defaultValue: defaultLlmsProfile.partnerStatus },
        { name: "bigcommerceDirectoryUrl", type: "text", defaultValue: defaultLlmsProfile.bigcommerceDirectoryUrl },
        { name: "githubOrganizationUrl", type: "text", defaultValue: defaultLlmsProfile.githubOrganizationUrl },
        {
          name: "proofMetrics",
          type: "array",
          dbName: "ss_llms_met",
          label: "Authoritative Proof Metrics",
          fields: [
            { name: "shortLabel", type: "text", required: true },
            { name: "shortValue", type: "text", required: true },
            { name: "fullLabel", type: "text", label: "Full-Spec Label Override (Optional)" },
            { name: "fullValue", type: "text", label: "Full-Spec Value Override (Optional)" },
          ],
        },
        {
          name: "coreServices",
          type: "array",
          dbName: "ss_llms_srv",
          label: "Core Services (/llms.txt)",
          fields: [
            { name: "title", type: "text", required: true },
            { name: "path", type: "text", required: true },
            { name: "description", type: "textarea", required: true },
          ],
        },
        {
          name: "specializedMigrations",
          type: "array",
          dbName: "ss_llms_mig",
          label: "Specialized Migrations (/llms.txt)",
          fields: [
            { name: "title", type: "text", required: true },
            { name: "path", type: "text", required: true },
            { name: "description", type: "textarea", required: true },
          ],
        },
        {
          name: "extendedCapabilities",
          type: "array",
          dbName: "ss_llms_cap",
          label: "Extended Capabilities (/llms.txt)",
          fields: [
            { name: "title", type: "text", required: true },
            { name: "path", type: "text", required: true },
            { name: "description", type: "textarea", required: true },
          ],
        },
        {
          name: "flagshipCaseStudies",
          type: "array",
          dbName: "ss_llms_cs",
          label: "Flagship Case Studies (/llms.txt)",
          fields: [
            { name: "title", type: "text", required: true },
            { name: "slug", type: "text", required: true },
            { name: "summary", type: "textarea", required: true },
          ],
        },
        {
          name: "detailedCapabilities",
          type: "array",
          dbName: "ss_llms_det",
          label: "Full Technical Vertical Details (/llms-full.txt Section 2)",
          fields: [
            { name: "heading", type: "text", required: true },
            { name: "path", type: "text", required: true },
            { name: "bodyMarkdown", type: "textarea", required: true },
          ],
        },
        {
          name: "techStack",
          type: "array",
          dbName: "ss_llms_tech",
          label: "Technology Stack (/llms-full.txt Section 3)",
          fields: [
            { name: "category", type: "text", required: true },
            { name: "items", type: "textarea", required: true },
          ],
        },
        {
          name: "serviceReach",
          type: "array",
          dbName: "ss_llms_geo",
          label: "Geographic Service Reach (/llms-full.txt Section 4)",
          fields: [
            { name: "region", type: "text", required: true },
            { name: "details", type: "textarea", required: true },
          ],
        },
      ],
    },
  ],
};
