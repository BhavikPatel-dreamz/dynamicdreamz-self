import { Suspense, type ReactNode } from "react";

import { AOSProvider } from "@/components/providers/AOSProvider";
import { AttributionTracker } from "@/components/providers/AttributionTracker";
import SmoothScroll from "@/components/providers/SmoothScroll";
import { ContactWidget, SiteHeader } from "@/components/layout/Header";
import { SiteFooter } from "@/components/layout/Footer";
import { siteChromeCopy } from "@/content/common";
import {
  adaptPayloadFooterAwards,
  adaptPayloadFooterBottomLinks,
  adaptPayloadFooterColumns,
  adaptPayloadHeaderChrome,
  adaptPayloadNavToPrimary,
  getPayloadNavigation,
  getPayloadSiteSettings,
} from "@/lib/payload";

export type FrontendDocumentShellProps = {
  children: ReactNode;
  fontClassName: string;
};

/**
 * Shared HTML document shell for frontend routes and global 404 boundaries.
 */
export async function FrontendDocumentShell({
  children,
  fontClassName,
}: FrontendDocumentShellProps) {
  const [navData, settingsData] = await Promise.all([
    getPayloadNavigation(),
    getPayloadSiteSettings(),
  ]);

  const navigation = adaptPayloadNavToPrimary(navData?.headerNav);
  const headerChrome = adaptPayloadHeaderChrome(navData);
  const footerColumns = adaptPayloadFooterColumns(navData?.footerColumns);
  const footerAwards = adaptPayloadFooterAwards(navData?.footerAwards);
  const footerBottomLinks = adaptPayloadFooterBottomLinks(navData?.footerBottomLinks);

  return (
    <html lang="en" className={fontClassName}>
      <body>
        <Suspense fallback={null}>
          <AttributionTracker />
        </Suspense>
        <AOSProvider>
          <SmoothScroll />
          <a
            className="fixed top-3 left-3 z-[1000] -translate-y-[170%] rounded-[30px] bg-ink px-4 py-2.5 font-bold text-white transition-transform duration-160 focus:translate-y-0"
            href="#main-content"
          >
            {settingsData?.skipToContentLabel?.trim() || siteChromeCopy.skipToContent}
          </a>
          <SiteHeader
            contactEmail={settingsData?.email}
            navigation={navigation}
            logo={headerChrome.logo}
            logoAlt={headerChrome.logoAlt}
            ctaLabel={headerChrome.ctaLabel}
            ctaHref={headerChrome.ctaHref}
            contactLabel={headerChrome.contactLabel}
            contactHref={headerChrome.contactHref}
          />
          {children}
          <SiteFooter
            contactEmail={settingsData?.email}
            contactPhone={settingsData?.phone}
            copyrightText={navData?.copyright}
            footerAwards={footerAwards}
            footerBottomLinks={footerBottomLinks}
            footerColumns={footerColumns}
            socialLinks={settingsData?.socialLinks}
          />
          <ContactWidget
            whatsappNumber={settingsData?.whatsappNumber}
            enabled={settingsData?.whatsappWidget?.enabled}
            prompt={settingsData?.whatsappWidget?.prompt}
            ctaLabel={settingsData?.whatsappWidget?.cta}
            ariaLabel={settingsData?.whatsappWidget?.ariaLabel}
          />
        </AOSProvider>
      </body>
    </html>
  );
}
