import type { Block } from "payload";

export const ServicesGridBlock: Block = {
  slug: "services-grid",
  labels: {
    singular: "Services & Capabilities Grid",
    plural: "Services Grid Sections",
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
      name: "variant",
      type: "select",
      defaultValue: "stage-services",
      options: [
        { label: "Shopify Stage Services (Pills & Stage Cards)", value: "stage-services" },
        { label: "Theme Customization Boxes (Numbered Icon Cards)", value: "theme-boxes" },
        { label: "Agency Services (Interactive 3-Col Cards)", value: "agency-services" },
        { label: "Shopify Migration Services", value: "migration-services" },
        { label: "AI Services & Automations Grid", value: "ai-services" },
        { label: "Shopify App Features & Capabilities", value: "app-features" },
        { label: "Industries Served 4x3 Grid", value: "industries-grid" },
        { label: "Shopify Themes Catalog Grid", value: "theme-catalog" },
      ],
    },
    {
      name: "cardVariant",
      type: "select",
      defaultValue: "green",
      options: [
        { label: "Green Accent (#15c064)", value: "green" },
        { label: "Yellow Accent", value: "yellow" },
        { label: "Transparent Background", value: "transparent" },
        { label: "Services Box (City Services)", value: "services-box" },
      ],
    },
    {
      name: "boxLayout",
      type: "select",
      defaultValue: "cards",
      label: "Theme Box Layout Style",
      options: [
        { label: "Rounded Cards (With Icon / Number)", value: "cards" },
        { label: "Flush Bordered Grid (No Icons / Numbers)", value: "bordered-flat" },
      ],
      admin: {
        condition: (_, siblingData) => siblingData?.variant === "theme-boxes",
      },
    },
    {
      name: "columns",
      type: "select",
      defaultValue: "3",
      options: [
        { label: "2 Columns", value: "2" },
        { label: "3 Columns", value: "3" },
        { label: "4 Columns", value: "4" },
      ],
    },
    {
      name: "headerLayout",
      type: "select",
      defaultValue: "centered",
      options: [
        { label: "Centered Heading", value: "centered" },
        { label: "Split (Left Heading, Right Description)", value: "split" },
        { label: "Stacked", value: "stacked" },
      ],
    },
    {
      name: "sectionId",
      type: "text",
      label: "HTML Section ID (e.g. services)",
    },
    {
      name: "className",
      type: "text",
      label: "Custom CSS Class (e.g. pt-20, pb-0)",
    },
    {
      name: "catalogTheme",
      type: "select",
      defaultValue: "pista",
      label: "Theme Catalog Background",
      options: [
        { label: "Pista Green (#EFF4EF)", value: "pista" },
        { label: "White Background", value: "white" },
      ],
      admin: {
        condition: (data, siblingData) => siblingData?.variant === "theme-catalog",
      },
    },
    {
      name: "sharedIconName",
      type: "text",
      label: "Shared Card Icon Key (Optional — e.g. app-store-ready)",
    },
    {
      name: "hideCta",
      type: "checkbox",
      defaultValue: false,
      label: "Hide Section / Card CTAs",
    },
    {
      name: "ctaLabel",
      type: "text",
      label: "Section CTA Label (Agency Services)",
    },
    {
      name: "ctaHref",
      type: "text",
      label: "Section CTA Link (Agency Services)",
    },
    {
      name: "ctaAriaLabel",
      type: "text",
      label: "Section CTA Accessible Label",
    },
    {
      name: "themeSlug",
      type: "text",
      label: "Theme Slug (for bespoke theme SVGs)",
    },
    {
      name: "iconKind",
      type: "select",
      label: "Theme Icon Kind",
      options: [
        { label: "Features", value: "feature" },
        { label: "Benefits", value: "benefit" },
        { label: "Services", value: "service" },
      ],
    },
    {
      name: "removeBottomPadding",
      type: "checkbox",
      defaultValue: false,
      label: "Remove bottom padding (pb-0)",
    },
    {
      name: "sixCards",
      type: "checkbox",
      defaultValue: false,
      label: "Display 6-card grid layout",
    },
    {
      name: "lastColFull",
      type: "checkbox",
      defaultValue: false,
      label: "Expand last column to 100% width",
    },
    {
      name: "isRoundedNumber",
      type: "checkbox",
      defaultValue: false,
      label: "Display rounded circle badge numbers",
    },
    {
      name: "bottomNote",
      type: "text",
      label: "Bottom Note / Clarification Text",
    },
    {
      name: "image",
      type: "upload",
      relationTo: "media",
      label: "Center Feature Image (App Features)",
      admin: {
        condition: (_, siblingData) => siblingData?.variant === "app-features",
      },
    },
    {
      name: "imageSrc",
      type: "text",
      label: "Static Center Image Fallback Path",
      admin: {
        condition: (_, siblingData) => siblingData?.variant === "app-features",
      },
    },
    {
      name: "imageAlt",
      type: "text",
      label: "Center Image Alt Text",
      admin: {
        condition: (_, siblingData) => siblingData?.variant === "app-features",
      },
    },
    {
      name: "preserveBreaks",
      type: "checkbox",
      defaultValue: false,
      label: "Preserve line breaks in descriptions",
    },
    {
      name: "banner",
      type: "group",
      label: "Bottom Banner (for migration services)",
      fields: [
        { name: "badge", type: "text", label: "Banner Badge" },
        { name: "title", type: "text", label: "Banner Title" },
        { name: "description", type: "textarea", label: "Banner Description" },
        { name: "ctaLabel", type: "text", label: "Banner CTA Label" },
        { name: "ctaHref", type: "text", label: "Banner CTA Link" },
      ],
    },
    {
      name: "services",
      type: "array",
      dbName: "sg_items",
      label: "Service Cards",
      fields: [
        {
          name: "tag",
          type: "text",
          label: "Eyebrow / Category Tag",
        },
        {
          name: "number",
          type: "text",
          label: "Number / Sequence (e.g. 01)",
        },
        {
          name: "badge",
          type: "text",
          label: "Badge Text",
        },
        {
          name: "title",
          type: "text",
          required: true,
          label: "Card Title",
        },
        {
          name: "description",
          type: "textarea",
          label: "Card Description",
        },
        {
          name: "pills",
          type: "array",
          dbName: "sg_pills",
          label: "Feature Pills",
          fields: [
            {
              name: "text",
              type: "text",
              required: true,
            },
          ],
        },
        {
          name: "bullets",
          type: "array",
          dbName: "sg_blts",
          label: "Feature Bullets",
          fields: [
            {
              name: "text",
              type: "text",
              required: true,
            },
          ],
        },
        {
          name: "iconName",
          type: "text",
          label: "Theme Icon Name (for bespoke theme SVGs)",
        },
        {
          name: "icon",
          type: "upload",
          relationTo: "media",
          label: "Card Icon / Illustration",
        },
        {
          name: "iconSrc",
          type: "text",
          label: "Static Icon Fallback Path",
        },
        {
          name: "iconAlt",
          type: "text",
          label: "Icon Alt Text",
        },
        {
          name: "ctaLabel",
          type: "text",
          label: "Card CTA Label",
        },
        {
          name: "ctaHref",
          type: "text",
          label: "Card CTA Link",
        },
      ],
    },
  ],
};
