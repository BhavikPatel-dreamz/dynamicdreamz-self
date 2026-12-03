import type { Block } from "payload";

export const CareerOpportunitiesBlock: Block = {
  slug: "career-opportunities",
  labels: {
    singular: "Career Opportunities & Job Openings",
    plural: "Career Opportunities Sections",
  },
  fields: [
    {
      name: "eyebrow",
      type: "text",
      label: "Eyebrow Text",
    },
    {
      name: "title",
      type: "text",
      required: true,
      defaultValue: "Current Opportunities",
      label: "Heading / Title",
    },
    {
      name: "description",
      type: "textarea",
      label: "Description",
    },
    {
      name: "locations",
      type: "array",
      dbName: "co_locs",
      required: true,
      minRows: 1,
      label: "Office Filter Locations",
      fields: [
        {
          name: "slug",
          type: "select",
          required: true,
          options: [
            { label: "Surat", value: "surat" },
            { label: "Ahmedabad", value: "ahmedabad" },
          ],
        },
        { name: "label", type: "text", required: true, label: "Display Label" },
      ],
    },
    {
      name: "jobs",
      type: "array",
      dbName: "co_jobs",
      required: true,
      minRows: 1,
      label: "Job Openings",
      fields: [
        { name: "slug", type: "text", required: true, label: "Job Slug" },
        { name: "title", type: "text", required: true, label: "Job Title" },
        { name: "applicationTitle", type: "text", required: true, label: "Application Form Position Title" },
        { name: "experience", type: "text", required: true, label: "Experience Required" },
        { name: "jobType", type: "text", required: true, label: "Job Type (e.g. Full time)" },
        { name: "postedOn", type: "text", required: true, label: "Posted Display Date" },
        { name: "postedDate", type: "text", required: true, label: "ISO Posted Date (YYYY-MM-DD)" },
        { name: "positions", type: "number", required: true, defaultValue: 1, label: "Open Positions Count" },
        {
          name: "locations",
          type: "array",
          dbName: "co_jlocs",
          label: "Available Locations",
          fields: [{ name: "text", type: "text", required: true }],
        },
        {
          name: "icon",
          type: "upload",
          relationTo: "media",
          label: "Job Icon",
        },
        {
          name: "iconSrc",
          type: "text",
          label: "Static Icon Fallback Path",
        },
        { name: "iconAlt", type: "text", label: "Icon Alt Text" },
        { name: "summary", type: "textarea", required: true, label: "Role Summary (JSON-LD)" },
        {
          name: "jobDescriptionPdf",
          type: "upload",
          relationTo: "documents",
          label: "Job Description PDF (Upload)",
          filterOptions: {
            mimeType: {
              equals: "application/pdf",
            },
          },
          admin: {
            description:
              "Upload a job description PDF directly in CMS (takes priority over the fallback path below).",
          },
        },
        {
          name: "jobDescription",
          type: "text",
          required: false,
          label: "Static Job Description PDF Fallback Path",
          admin: {
            description:
              "Optional local fallback path (e.g. /assets/career/jobs/role.pdf) used when no PDF is uploaded above.",
          },
          validate: (
            val: unknown,
            { siblingData }: { siblingData?: Record<string, unknown> },
          ) => {
            const hasString = typeof val === "string" && val.trim().length > 0;
            const hasUpload = Boolean(siblingData?.jobDescriptionPdf);
            if (!hasString && !hasUpload) {
              return "Upload a Job Description PDF or provide a static fallback path.";
            }
            return true;
          },
        },
      ],
    },
  ],
};
