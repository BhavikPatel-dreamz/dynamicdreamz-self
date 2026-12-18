import type { Block } from "payload";

export const ThankYouBlock: Block = {
  slug: "thank-you",
  labels: {
    singular: "Thank You Page Section",
    plural: "Thank You Page Sections",
  },
  fields: [
    {
      name: "variant",
      type: "select",
      defaultValue: "thank-you",
      options: [
        { label: "Default Thank You", value: "thank-you" },
        { label: "New York Landing Thank You", value: "newyork" },
      ],
      label: "Layout Variant",
    },
    {
      name: "buttonPlacement",
      type: "select",
      defaultValue: "above-contact",
      required: true,
      options: [
        { label: "Above Contact Card (Enquiry)", value: "above-contact" },
        { label: "Below Contact Card (Career Apply)", value: "below-contact" },
      ],
    },
    { name: "heading", type: "text", required: true, label: "Heading (H1)" },
    {
      name: "hideHomeCta",
      type: "checkbox",
      defaultValue: false,
      label: "Hide Back Home CTA Button",
    },
    {
      name: "ctaCard",
      type: "group",
      label: "Discovery CTA Card (Optional)",
      fields: [
        { name: "title", type: "text", label: "Card Title" },
        { name: "description", type: "text", label: "Card Description" },
        { name: "ctaLabel", type: "text", label: "CTA Label" },
        { name: "ctaHref", type: "text", label: "CTA Link" },
      ],
    },
    { name: "descriptionLine1", type: "text", required: true, label: "Description Line 1" },
    { name: "descriptionLine2", type: "text", required: true, label: "Description Line 2" },
    {
      name: "homeCta",
      type: "group",
      label: "Back Home CTA",
      fields: [
        { name: "label", type: "text", required: true, defaultValue: "Back Home" },
        { name: "href", type: "text", required: true, defaultValue: "/" },
      ],
    },
    {
      name: "contactPhone",
      type: "group",
      label: "Phone Contact Item",
      fields: [
        { name: "label", type: "text", required: true, label: "Display Phone Number" },
        { name: "href", type: "text", required: true, label: "tel: Link" },
        { name: "icon", type: "upload", relationTo: "media", label: "Phone Icon" },
        {
          name: "iconSrc",
          type: "text",
          defaultValue: "/assets/thank-you/call-icon.svg",
          label: "Static Phone Icon Fallback Path",
        },
        { name: "iconAlt", type: "text", defaultValue: "Call Icon", label: "Icon Alt Text" },
      ],
    },
    {
      name: "contactEmail",
      type: "group",
      label: "Email Contact Item",
      fields: [
        { name: "label", type: "text", required: true, label: "Display Email" },
        { name: "href", type: "text", required: true, label: "mailto: Link" },
        { name: "icon", type: "upload", relationTo: "media", label: "Email Icon" },
        {
          name: "iconSrc",
          type: "text",
          defaultValue: "/assets/thank-you/mail-icon.svg",
          label: "Static Email Icon Fallback Path",
        },
        { name: "iconAlt", type: "text", defaultValue: "Mail Icon", label: "Icon Alt Text" },
      ],
    },
  ],
};
