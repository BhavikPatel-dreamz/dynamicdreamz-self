import Image from "next/image";

import { Container } from "@/components/ui/container";
import { SmartLink } from "@/components/ui/smart-link";
import { siteMapLinks, type SiteMapLinkItem } from "@/content/site-map";
import { siteMapCopy } from "@/content/site-map";

export type SiteMapPageProps = {
  title?: string;
  links?: readonly SiteMapLinkItem[];
  checkIcon?: string;
  className?: string;
};

export function SiteMapPage({
  title = siteMapCopy.title,
  links = siteMapLinks,
  checkIcon = "/assets/icons/gradient-check.svg",
  className = "standard-text-content pt-[150px] pb-20",
}: SiteMapPageProps) {
  return (
    <section className={className} data-section="sitemap" id="site-map-content">
      <Container>
        <h1 className="sr-only">{title}</h1>
        <ul className="mb-6 list-none p-0">
          {links.map((item) => (
            <li
              className="relative mb-2.5 pl-[34px] font-sans text-base font-medium leading-[27px] tracking-[0.32px] text-[#535353] last:mb-[18px]"
              key={`${item.href}-${item.label}`}
            >
              <Image
                alt=""
                aria-hidden="true"
                className="absolute top-[3px] left-0 size-[22px]"
                height={22}
                src={checkIcon}
                width={22}
              />
              <SmartLink
                className="text-base font-medium leading-normal tracking-[0.32px] text-[#252c15] transition-colors duration-200 hover:text-brand-red focus-visible:text-brand-red"
                href={item.href}
              >
                {item.label}
              </SmartLink>
              {item.children && item.children.length > 0 ? (
                <ul className="children mt-0 mb-6 ml-6 list-none p-0">
                  {item.children.map((child) => (
                    <li
                      className="relative mb-2.5 pl-[34px] font-sans text-base font-medium leading-[27px] tracking-[0.32px] text-[#535353] last:mb-[18px]"
                      key={`${child.href}-${child.label}`}
                    >
                      <Image
                        alt=""
                        aria-hidden="true"
                        className="absolute top-[3px] left-0 size-[22px]"
                        height={22}
                        src={checkIcon}
                        width={22}
                      />
                      <SmartLink
                        className="text-base font-medium leading-normal tracking-[0.32px] text-[#252c15] transition-colors duration-200 hover:text-brand-red focus-visible:text-brand-red"
                        href={child.href}
                      >
                        {child.label}
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
