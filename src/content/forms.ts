export const formValidationCopy = {
  required: "Please fill out this field.",
  invalidEmail: "Please enter a valid email address.",
  invalidPhone: "Please enter a valid mobile phone number.",
  invalidFileType: "You are not allowed to upload files of this type.",
  fileTooLarge: "The uploaded file is too large.",
  validationError: "One or more fields have an error. Please check and try again.",
  serverError: "There was an error trying to send your message. Please try again later.",
  success: "Thank you for your message. It has been sent.",
} as const;

const sharedFormStatusCopy = {
  success: formValidationCopy.success,
  missingIdentity: formValidationCopy.validationError,
  invalidEmail: formValidationCopy.invalidEmail,
  validationError: formValidationCopy.validationError,
  required: formValidationCopy.required,
  invalidPhone: formValidationCopy.invalidPhone,
  serverError: formValidationCopy.serverError,
} as const;

export const contactFormCopy = {
  ariaLabel: "Contact form",
  labels: {
    name: "Name",
    email: "Email",
    phone: "Mobile phone",
    company: "Company name",
    project: "Brief about the project",
  },
  placeholders: {
    name: "Enter Your Name",
    email: "Enter Your Email Here",
    phone: "",
    company: "Enter Your Company name",
    project: "Share your questions or comments here",
  },
  phoneCountrySelectAriaLabel: "Select country code",
  phoneCountryListAriaLabel: "List of countries",
  note: "Your message will be directed to the appropriate team.",
  submit: "submit inquiry",
  sending: "sending inquiry",
  status: {
    ...sharedFormStatusCopy,
    unavailable: formValidationCopy.serverError,
  },
  validation: formValidationCopy,
} as const;

export const quoteFormCopy = {
  ariaLabel: "Request a quote form",
  labels: {
    name: "Full Name",
    email: "Email",
    phone: "Mobile Phone",
    company: "Company name",
    website: "Website URL",
    budget: "Estimated Budget (in US $)",
    project: "Brief about your project",
  },
  placeholders: {
    name: "Enter Your Name",
    email: "Enter Your Email",
    company: "Enter Your Company Name",
    website: "Enter Your Website Url",
    budget: "Select your budget",
    project: "Tell us what you want to build, redesign, migrate or improve.",
  },
  phoneCountrySelectAriaLabel: "Select country code",
  phoneCountryListAriaLabel: "List of countries",
  submit: "submit inquiry",
  sending: "sending inquiry",
  status: {
    ...sharedFormStatusCopy,
    unavailable: formValidationCopy.serverError,
  },
  validation: formValidationCopy,
} as const;

export const bookIntroCallFormCopy = {
  ariaLabel: "Intro call contact form",
  labels: {
    name: "Full Name",
    company: "Business name",
    email: "Email",
    website: "Website URL",
    message: "What are you looking for?",
  },
  placeholders: {
    name: "Enter Your Name",
    company: "Enter Your Business name",
    email: "Enter Your Email Here",
    website: "Enter Your Website Here",
    message: "Share your questions or comments here",
  },
  submit: "submit inquiry",
  sending: "sending inquiry",
  status: {
    ...sharedFormStatusCopy,
    unavailable: formValidationCopy.serverError,
  },
  validation: formValidationCopy,
} as const;

export const careerApplyFormCopy = {
  ariaLabel: "Contact form",
  labels: {
    position: "Position Applying For",
    location: "Location",
    name: "Name",
    email: "Email",
    phone: "Mobile phone",
    experience: "Years of Exp",
    message: "Your Message",
    resume: "Upload Your Resume Here",
  },
  placeholders: {
    position: "Select Position",
    name: "Enter Your Name",
    email: "info@email.com",
    experience: "1.5 Exp",
    message: "Enter Your Message",
  },
  phoneCountrySelectAriaLabel: "Select country code",
  phoneCountryListAriaLabel: "List of countries",
  upload: {
    button: "Upload a File",
    helpText: "(Only doc, docx and pdf file format allow. Max file upload limit: 5MB)",
    noFileChosen: "No file choosen",
  },
  submit: "apply now",
  submitting: "submitting...",
  status: {
    success: formValidationCopy.success,
    missingRequired: formValidationCopy.validationError,
    invalidEmail: formValidationCopy.invalidEmail,
    invalidFileType: formValidationCopy.invalidFileType,
    fileTooLarge: formValidationCopy.fileTooLarge,
    unavailable: formValidationCopy.serverError,
  },
  validation: formValidationCopy,
} as const;

export const cmsFormCopy = {
  ariaLabel: "Website form",
  phoneCountrySelectAriaLabel: "Select country code",
  phoneCountryListAriaLabel: "List of countries",
  defaultSubmit: "Submit",
  submitting: "Submitting...",
  defaultSuccess: formValidationCopy.success,
  defaultError: formValidationCopy.validationError,
  requiredMarker: "*",
  selectPlaceholder: "Select an option",
  countryPlaceholder: "Select country",
  statePlaceholder: "Select state",
  uploadButton: "Choose File",
  uploadNoFileChosen: "No file chosen",
  uploadHelpText: "(Only doc, docx, pdf and txt file formats allowed. Max limit: 5MB)",
  uploadError: formValidationCopy.serverError,
  maxFileSizePrefix: "Max file size: ",
  megabytesUnit: "MB",
  validation: formValidationCopy,
  placeholders: {
    name: "Enter Your Name",
    email: "Enter Your Email",
    phone: "Mobile phone",
    company: "Enter Your Company name",
    website: "Enter Your Website URL",
    websiteUrl: "Enter Your Website URL",
    project: "Share your questions or comments here",
    message: "Share your questions or comments here",
  },
} as const;

export const sampleTaskFormCopy = {
  ariaLabel: "Contact form",
  labels: {
    email: "Work Email",
    storeUrl: "Store URL",
    task: "One task you'd like us to try",
  },
  placeholders: {
    email: "you@brand.com",
    storeUrl: "yourbrand.com",
    task: "e.g. Our bundle discount breaks at checkout",
  },
  submit: "Get my task priced",
  sending: "Submitting...",
  status: {
    ...sharedFormStatusCopy,
    unavailable: formValidationCopy.serverError,
  },
  validation: formValidationCopy,
} as const;
