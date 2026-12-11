import type { Block } from "payload";

export const EngagementComparisonBlock: Block = {
  slug: "engagement-comparison",
  labels: {
    singular: "Engagement Model Comparison Table",
    plural: "Engagement Model Comparison Tables",
  },
  fields: [
    {
      name: "eyebrow",
      type: "text",
      label: "Eyebrow Text",
    },
    {
      name: "heading",
      type: "text",
      required: true,
      label: "Heading",
    },
    {
      name: "description",
      type: "textarea",
      label: "Description (Optional)",
    },
    {
      name: "sectionId",
      type: "text",
      label: "HTML Section ID (Optional)",
    },
    {
      name: "background",
      type: "select",
      defaultValue: "cream",
      options: [
        { label: "Cream (#F7F4E9)", value: "cream" },
        { label: "White (#FFFFFF)", value: "white" },
        { label: "Warm (#FAFAF7)", value: "warm" },
        { label: "Pista Green (#EFF4EF)", value: "pista" },
      ],
    },
    {
      name: "headers",
      type: "array",
      dbName: "ec_hdrs",
      label: "Table Column Headers",
      minRows: 4,
      maxRows: 4,
      fields: [
        {
          name: "label",
          type: "text",
          required: true,
          label: "Header Label",
        },
      ],
    },
    {
      name: "rows",
      type: "array",
      dbName: "ec_rows",
      label: "Comparison Rows",
      minRows: 1,
      fields: [
        {
          name: "model",
          type: "text",
          required: true,
          label: "Engagement Model",
        },
        {
          name: "rate",
          type: "text",
          required: true,
          label: "Pricing / Rate",
        },
        {
          name: "scope",
          type: "text",
          required: true,
          label: "Scope Summary",
        },
        {
          name: "bestFor",
          type: "text",
          required: true,
          label: "Best For",
        },
      ],
    },
    {
      name: "note",
      type: "textarea",
      label: "Footnote (Optional)",
    },
  ],
};
