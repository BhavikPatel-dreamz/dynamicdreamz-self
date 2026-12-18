import type { Block } from "payload";

export const SampleTaskBlock: Block = {
  slug: "sample-task",
  labels: {
    singular: "Sample Task Lead Form (LP)",
    plural: "Sample Task Lead Forms (LP)",
  },
  fields: [
    {
      name: "sectionId",
      type: "text",
      required: true,
      defaultValue: "start",
      label: "Section ID",
    },
    { name: "eyebrow", type: "text", required: true, label: "Eyebrow" },
    {
      name: "headingLine1",
      type: "text",
      required: true,
      label: "Heading Line 1",
    },
    { name: "headingHighlight", type: "text", label: "Heading Highlight" },
    {
      name: "steps",
      type: "array",
      dbName: "st_steps",
      label: "Onboarding Steps",
      fields: [
        { name: "number", type: "text", required: true },
        { name: "title", type: "text", required: true },
        { name: "description", type: "text", required: true },
      ],
    },
    {
      name: "trustPoints",
      type: "array",
      dbName: "st_trust",
      label: "Trust Points",
      fields: [{ name: "label", type: "text", required: true }],
    },
    { name: "cardTitle", type: "text", required: true, label: "Form Title" },
    {
      name: "thankYouHeading",
      type: "text",
      required: true,
      label: "Inline Thank-You Heading",
    },
    {
      name: "thankYouDescription",
      type: "text",
      required: true,
      label: "Inline Thank-You Description",
    },
    {
      name: "redirectHref",
      type: "text",
      required: true,
      label: "Redirect URL After Submit",
    },
    {
      name: "pageName",
      type: "text",
      required: true,
      label: "Submission Page Identifier",
    },
  ],
};
