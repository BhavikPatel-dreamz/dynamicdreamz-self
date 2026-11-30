import type { Metadata } from "next";
import type { ReactNode } from "react";

import { FrontendDocumentShell } from "@/components/layout/frontend-document-shell";
import { rootMetadata } from "@/data/seo";

import { frontendFontClassName } from "./font-loaders";
import "./globals.css";
import "./aos.css";

export const metadata: Metadata = rootMetadata;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <FrontendDocumentShell fontClassName={frontendFontClassName}>
      {children}
    </FrontendDocumentShell>
  );
}
