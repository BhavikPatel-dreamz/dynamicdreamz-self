import localFont from "next/font/local";

export const neueMontreal = localFont({
  src: [
    {
      path: "./fonts/neue--montreal-light-webfont.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "./fonts/neue--montreal-regular-webfont.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/neue--montreal-medium-webfont.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/neue--montreal-bold-webfont.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/neue--montreal-bold-webfont.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-neue-montreal-local",
  display: "swap",
  preload: false,
});

export const neueMontrealMedium = localFont({
  src: [
    {
      path: "./fonts/neue--montreal-medium-webfont.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/neue--montreal-medium-webfont.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/neue--montreal-medium-webfont.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/neue--montreal-medium-webfont.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-neue-montreal-medium-local",
  display: "swap",
  preload: true,
});

export const montserrat = localFont({
  src: "./fonts/montserrat-latin-fonts.woff2",
  weight: "400 800",
  style: "normal",
  variable: "--font-montserrat-local",
  display: "swap",
  preload: true,
});

export const frontendFontClassName = `${neueMontreal.variable} ${neueMontrealMedium.variable} ${montserrat.variable}`;
