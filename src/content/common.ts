import type { CityContactCtaContent } from "@/components/sections/city-contact-cta-section";
import { siteConfig } from "@/data/site";

export const sharedUiCopy = {
  applyNow: "Apply now",
  goBack: "Go back",
  inquireNow: "inquire now",
  learnMore: "learn more",
  readMore: "Read More",
  requestQuote: "Request a quote",
  requestQuoteUpper: "REQUEST A QUOTE",
  reviewedOn: "REVIEWED ON",
  portfolioEyebrow: "PORTFOLIO",
  step: "Step",
  stepUpper: "STEP",
  viewCaseStudy: "View Case study",
  viewOurWork: "View our work",
  viewOurWorkUpper: "VIEW OUR WORK",
  viewProject: "View Project",
  whiteLabelServicesCta: "Let me give you a hand to help you",
  websiteQuote: {
    button: "GET QUOTATION",
    inputLabel: "Your website URL",
    placeholder: "www.yourwebsite.com",
    invalidUrl: "Please enter a valid website URL.",
  },
  ctaBanner: {
    heading: "Want us to help you with your online store?",
    label: "Request a quote",
  },
  viewSolutions: "View Solutions →",
  sourceLabel: "Source:",
  targetLabel: "Target",
  faq: {
    heading: "Frequently Asked Questions",
  },
  testimonials: {
    eyebrow: "Client Stories",
    ariaLabel: "Client video testimonials",
    previous: "Previous testimonial",
    next: "Next testimonial",
    defaultTitle: "Words From Our Global Clients",
    defaultDescription: "Read how we helped brands achieve operational excellence and scale revenues.",
  },
} as const;

export const siteChromeCopy = {
  contactUs: "Contact us",
  headerCta: "Get a quote",
  skipToContent: "Skip to content",
  contactWidget: {
    prompt: "Have a project in mind?",
    cta: "Let's talk",
    ariaLabel: "Have a project in mind? Let's talk - Chat with Dynamic Dreamz on WhatsApp",
  },
  footer: {
    copyrightPrefix: "© 2026",
    copyright: "All rights reserved.",
    terms: "Terms of Service",
    privacy: "Privacy Policy",
  },
  contactHeader: {
    skypeLabel: "Call us on Skype",
    skypeUsername: "dynamicdreamz",
    emailLabel: "Email us",
  },
} as const;

export const notFoundCopy = {
  heading: "Uh oh. That page doesn\u2019t exist.",
  illustration: {
    src: "/assets/thank-you/404-img.svg",
    alt: "404 Not Found Image",
    width: 450,
    height: 114,
  },
  descriptionLine1: "Feel free to explore our diverse range of services.",
  homeCta: {
    label: "back home",
    href: "/",
  },
  contactHeading: "Let\u2019s Get In Touch",
  contact: {
    phone: {
      label: "+91 93276 42007",
      href: "tel:+91 9327642007",
      icon: "/assets/thank-you/call-icon.svg",
      iconAlt: "Call Icon",
    },
    email: {
      label: "info@dynamicdreamz.com",
      href: "mailto:info@dynamicdreamz.com",
      icon: "/assets/thank-you/mail-icon.svg",
      iconAlt: "Mail Icon",
    },
  },
} as const;

export const revalidateApiCopy = {
  invalidToken: "Invalid token",
} as const;

export const indexNowApiCopy = {
  unauthorized: "Unauthorized request",
  missingUrls: "Missing or invalid urlList",
} as const;

export const mobileAppSharedCopy = {
  discussApp: "Discuss Your App",
  androidApp: "Android App",
  iosApp: "iOS App",
} as const;

export const frontendErrorCopy = {
  eyebrow: "Something went wrong",
  heading: "We ran into an unexpected issue loading this page.",
  description:
    "Please try loading the page again. If the problem persists, return to the homepage or reach out to our team.",
  retryCta: "Try Again",
  homeCta: {
    label: "Back To Home",
    href: "/",
  },
} as const;

export function createIndiaCityContactCta(city: string): CityContactCtaContent {
  const whatsappText = encodeURIComponent(`Hi, I want to discuss my ${city} project.`);
  return {
    heading: `Talk to the team about your ${city} project`,
    paragraph: `Call [+91 93276 42007](${siteConfig.phoneHref}), message us on WhatsApp, or email [${siteConfig.email}](mailto:${siteConfig.email}). We reply within one working day. Offices in Surat and Ahmedabad, working with clients across India.`,
    primaryCta: {
      label: "Call +91 93276 42007",
      href: siteConfig.phoneHref,
    },
    secondaryCta: {
      label: "Message on WhatsApp",
      href: `https://wa.me/919327642007?text=${whatsappText}`,
    },
  };
}
export const shopifyThemeHubReturnCta = {
  label: "Explore All Shopify Theme Customization Services",
  href: "/shopify-theme-customization/",
  ariaLabel: "Explore all Shopify theme customization services at Dynamic Dreamz",
} as const;

