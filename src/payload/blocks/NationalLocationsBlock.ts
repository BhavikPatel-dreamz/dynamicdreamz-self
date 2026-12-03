import type { Block } from "payload";

export const NationalLocationsBlock: Block = {
  slug: "national-locations",
  labels: {
    singular: "National Locations Grid",
    plural: "National Locations Grids",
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
      label: "Description",
    },
    {
      name: "sectionId",
      type: "text",
      defaultValue: "locations",
      label: "HTML Section ID",
    },
    {
      name: "locations",
      type: "array",
      dbName: "nl_locs",
      label: "Location Cards",
      fields: [
        {
          name: "region",
          type: "text",
          required: true,
          label: "State / Region Label",
        },
        {
          name: "label",
          type: "text",
          required: true,
          label: "Location Name",
        },
        {
          name: "href",
          type: "text",
          required: true,
          label: "Destination URL Path",
        },
      ],
    },
  ],
};
