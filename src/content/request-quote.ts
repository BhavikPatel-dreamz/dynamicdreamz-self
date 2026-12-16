import { companyFacts } from "@/data/company";

export const requestQuoteContent = {
  hero: {
    title: "Get a Project Quote",
    description: "Please share your project details and our team will get back to you.",
  },
  counters: [
    {
      label: "Experience",
      count: companyFacts.yearsOfExperience.display,
      unit: "Years",
    },
    {
      label: "Projects",
      count: companyFacts.projectsCompleted.display,
    },
    {
      label: "Experts",
      count: companyFacts.experts.display,
    },
  ],
  badges: [
    {
      href: "https://www.shopify.com/partners/directory/partner/dynamic-dreamz",
      ariaLabel: "Shopify Platinum Partners Dynamic Dreamz",
      image: "/assets/awards/shopify-platinum-partner.svg",
      alt: "Shopify Platinum Partners Badge Dynamic Dreamz",
      width: 145,
      height: 43,
    },
    {
      href: "https://clutch.co/profile/dynamic-dreamz",
      ariaLabel: "Clutch Review for Dynamic Dreamz",
      image: "/assets/awards/clutch-rating.svg",
      alt: "Clutch Dynamic Dreamz",
      width: 150,
      height: 32,
    },
    {
      href: "https://www.upwork.com/ag/dynamicdreamz/",
      ariaLabel: "Upwork Top Rated",
      image: "/assets/awards/upwork-top-rated-plus.svg",
      alt: "Upwork Dynamic Dreamz",
      width: 153,
      height: 35,
    },
    {
      href: "https://www.trustpilot.com/review/dynamicdreamz.com",
      ariaLabel: "TrustPilot Dynamic Dreamz Review",
      image: "/assets/reviews/trustpilot-4-9-trustscore.svg",
      alt: "TrustPilot Badge Dynamic Dreamz",
      width: 145,
      height: 43,
    },
  ],
  testimonials: [
    {
      name: "Alec Torelli",
      avatar: "/assets/testimonials/alec-torelli.webp",
      quote:
        "I have used Gaurav at Dynamic Dreamz for all of my Web design and Web Development. He has great communication skills, very reliable, very consistent.",
    },
    {
      name: "William Petz",
      avatar: "/assets/testimonials/william-petz.webp",
      quote:
        "Just 7 days post-launch, our sales surged by 12% owing to its advanced features; their expertise and swift updates impressed us, genuinely recommending their services!",
    },
    {
      name: "William ST Baker",
      avatar: "/assets/testimonials/william-st-baker.webp",
      quote:
        "In six months, Dynamic Dreamz revamped our website, turning it from error-ridden to seamlessly functional and visually appealing, significantly enhancing our digital presence.",
    },
    {
      name: "Kerri Imrie",
      avatar: "/assets/testimonials/kerri-imrie.webp",
      quote:
        "Dynamic Dreamz and Gaurav's invaluable expertise and support were instrumental in our success, making them a reliable choice for any digital agency needs.",
    },
    {
      name: "Brandon",
      company: "My Rezults",
      avatar: "/assets/testimonials/brandon.webp",
      quote:
        "Dynamic Dreamz excels in web development with unmatched responsiveness, professionalism,",
    },
    {
      name: "Shari Leidich",
      company: "Max Sweets",
      avatar: "/assets/testimonials/shari-leidich.webp",
      quote:
        "We have been using dynamic dreamz for four, maybe five years now. I can't say anything but the most positive things. They are diligent, professional, competitively priced.",
    },
    {
      name: "Rebekah Wymer",
      company: "Myla Jane",
      avatar: "/assets/testimonials/rebekah-wymer.webp",
      quote:
        "Hi, I’m Rebekah, owner of Myla Jane. I’ve worked with Dynamic Dreams on several web development projects, and they always do an excellent job.",
    },
  ],
  form: {
    title: "Tell us about your project :)",
    proofLine: "Shopify Platinum Partner · 4.9 on Clutch from 134 reviews · 5,000+ projects delivered",
    reassuranceNote:
      "We reply within one working day. Your brief stays confidential and we can sign an NDA before any detail is shared.",
    budgetOptions: [
      "$1K - $2.5K",
      "$2.5K - $5K",
      "$5K - $7.5K",
      "$7.5K - $10K",
      "$10K - $15K",
      "$15K & Above",
    ],
  },
} as const;
