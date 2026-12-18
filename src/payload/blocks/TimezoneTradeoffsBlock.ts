import type { Block } from "payload";

export const TimezoneTradeoffsBlock: Block = {
  slug: "timezone-tradeoffs",
  labels: {
    singular: "Timezone Tradeoffs Table (LP)",
    plural: "Timezone Tradeoffs Tables (LP)",
  },
  fields: [
    {
      name: "sectionId",
      type: "text",
      required: true,
      defaultValue: "catch",
      label: "Section ID",
    },
    { name: "eyebrow", type: "text", required: true, label: "Eyebrow" },
    { name: "heading", type: "text", required: true, label: "Heading" },
    { name: "headingHighlight", type: "text", label: "Heading Highlight" },
    {
      name: "description",
      type: "textarea",
      required: true,
      label: "Description",
    },
    {
      name: "giveUpColumnLabel",
      type: "text",
      required: true,
      label: "Left Column Header",
    },
    {
      name: "insteadColumnLabel",
      type: "text",
      required: true,
      label: "Right Column Header",
    },
    {
      name: "rows",
      type: "array",
      dbName: "tt_rows",
      label: "Tradeoff Comparison Rows",
      fields: [
        { name: "giveUp", type: "text", required: true },
        { name: "insteadTitle", type: "text", required: true },
        { name: "insteadDescription", type: "textarea", required: true },
      ],
    },
  ],
};
