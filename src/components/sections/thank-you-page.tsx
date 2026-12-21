import Image from "next/image";

import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/class-names";

export type ThankYouPageCtaCard = {
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
};

export type ThankYouPageContent = {
  heading: string;
  illustration?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  descriptionLine1: string;
  descriptionLine2?: string;
  homeCta: {
    label: string;
    href: string;
  };
  hideHomeCta?: boolean;
  ctaCard?: ThankYouPageCtaCard;
  contactHeading?: string;
  contact: {
    phone: {
      label: string;
      href: string;
      icon: string;
      iconAlt: string;
    };
    email: {
      label: string;
      href: string;
      icon: string;
      iconAlt: string;
    };
  };
};

export type ThankYouPageProps = {
  content: ThankYouPageContent;
  buttonPlacement?: "above-contact" | "below-contact";
  className?: string;
  variant?: "thank-you" | "not-found" | "newyork";
};

function CalendarCtaIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-6 w-6 max-[768px]:h-auto max-[768px]:w-5"
      fill="none"
      height="24"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
      width="24"
    >
      <rect height="16" rx="2" width="18" x="3" y="5" />
      <path d="M16 3v4M8 3v4M3 10h18M7.5 14h.01M12 14h.01M16.5 14h.01M7.5 17.5h.01M12 17.5h.01" />
    </svg>
  );
}

export function ThankYouPage({
  content,
  buttonPlacement = "above-contact",
  className,
  variant = "thank-you",
}: ThankYouPageProps) {
  const {
    heading,
    illustration,
    descriptionLine1,
    descriptionLine2,
    homeCta,
    hideHomeCta = false,
    ctaCard,
    contactHeading,
    contact,
  } = content;
  const isBelowContact = buttonPlacement === "below-contact";
  const isNotFound = variant === "not-found";
  const isNewYork = variant === "newyork";

  return (
    <section
      className={cn(
        "thankyou-sec flex items-center justify-center bg-[linear-gradient(97.18deg,#e8f9ef_28.5%,#e6fafd_91.82%)] pt-[90px] max-[992px]:pt-[70px]",
        isNotFound || isNewYork ? "pb-0" : "pb-10",
        isNotFound ? "error-404 not-found h-dvh" : "min-h-dvh",
        isNewYork && "newyork",
        className,
      )}
      aria-labelledby="thank-you-title"
    >
      <Container>
        <div
          className={cn(
            "thankyou-content text-center",
            !isNewYork && "mx-auto max-w-[800px]",
          )}
        >
          <h1
            id="thank-you-title"
            className={cn(
              "font-montreal-medium font-normal tracking-normal text-ink",
              isNotFound
                ? "mb-[30px] text-[24px] leading-normal max-[768px]:text-[22px]"
                : cn(
                    "text-[35px] leading-[49px] max-[768px]:text-[24px] max-[768px]:leading-[31.2px]",
                    isNewYork && "mb-3",
                  ),
            )}
          >
            {heading}
          </h1>
          {illustration ? (
            <Image
              src={illustration.src}
              alt={illustration.alt}
              width={illustration.width}
              height={illustration.height}
              priority={isNotFound}
              className="not-found-img mx-auto block h-auto max-[768px]:max-w-[80%]"
            />
          ) : null}
          <p
            className={cn(
              isNotFound
                ? "mt-[15px] mb-0 font-sans text-base font-medium text-[#090909] max-[768px]:text-sm"
                : isNewYork
                  ? "m-0 mb-[15px] font-sans text-sm leading-[24px] font-normal text-[#535353]"
                  : cn(
                      "mt-4 text-sm leading-[24px] text-[#535353] max-[768px]:mt-3",
                      isBelowContact ? "mb-0" : "mb-6 max-[768px]:mb-5",
                    ),
            )}
          >
            {descriptionLine1}
            {descriptionLine2 ? (
              <>
                {" "}
                <br className="max-[768px]:hidden" />
                {descriptionLine2}
              </>
            ) : null}
          </p>

          {!isBelowContact && !hideHomeCta && (
            <ButtonLink
              variant="primary"
              href={homeCta.href}
              className={cn(
                isNotFound
                  ? "mt-[47px] min-w-[171px] max-[992px]:min-w-[150px] max-[768px]:mt-8"
                  : "min-w-[170px]",
              )}
            >
              {homeCta.label}
            </ButtonLink>
          )}

          {ctaCard ? (
            <div className="cta-banner mx-auto mt-5 max-w-[704px] text-left">
              <div className="cta-card flex items-center gap-3 rounded-[14px] border border-[#cfeadb] bg-white p-4 max-[768px]:flex-col max-[768px]:flex-wrap max-[768px]:justify-center max-[768px]:text-center">
                <span
                  aria-hidden="true"
                  className="cta-icon flex h-12 w-12 flex-[0_0_48px] items-center justify-center rounded-[12px] bg-[#f9e9e8] text-[#ad5252] max-[768px]:h-[35px] max-[768px]:w-[35px] max-[768px]:flex-[0_0_35px] max-[768px]:rounded-[6px]"
                >
                  <CalendarCtaIcon />
                </span>
                <div className="cta-content min-w-0 flex-1">
                  <h2 className="cta-title m-0 mb-[7px] p-0 font-montreal-medium text-[16px] leading-[1.3] font-normal text-[#171717]">
                    {ctaCard.title}
                  </h2>
                  <p className="cta-text m-0 p-0 text-[14px] leading-[1.4] text-[#5c6662]">
                    {ctaCard.description}
                  </p>
                </div>
                <ButtonLink
                  className="max-[992px]:h-[42px]! max-[992px]:min-h-[42px]!"
                  href={ctaCard.ctaHref}
                  variant="primary"
                >
                  {ctaCard.ctaLabel}
                </ButtonLink>
              </div>
            </div>
          ) : null}

          <div
            className={cn(
              "get-in-touch-wrap mx-auto",
              isNewYork
                ? "mt-5 max-w-[704px] border-0 p-0"
                : cn(
                    "max-w-[552px]",
                    isBelowContact || isNotFound
                      ? "mt-8 border-t border-[rgba(0,0,0,0.13)] pt-8"
                      : "mt-[27px]",
                  ),
            )}
          >
            {contactHeading ? (
              <h2 className="h3 mb-6 font-montreal-medium text-[20px] leading-[28.8px] font-normal tracking-normal text-ink max-[992px]:text-[18px] max-[992px]:leading-[26px]">
                {contactHeading}
              </h2>
            ) : null}
            <ul
              className={cn(
                "flex flex-wrap items-center justify-center rounded-[20px] border border-[rgba(0,0,0,0.12)] py-[23px] mx-auto max-[768px]:flex-col max-[768px]:items-center max-[768px]:gap-2.5",
                !isNotFound && !isNewYork && "max-[768px]:py-4",
              )}
            >
              <li
                className={cn(
                  "mr-[38px] last:mr-0 max-[768px]:mr-0 max-[768px]:min-w-[268px] max-[321px]:min-w-[250px]",
                  isNewYork && "leading-normal",
                )}
              >
                <a
                  href={contact.phone.href}
                  className={cn(
                    "flex items-center font-sans text-base font-bold leading-[23.28px] transition-colors duration-300 hover:text-brand-red focus-visible:text-brand-red max-[321px]:text-sm",
                    isNewYork ? "text-[#252c15]" : "text-ink",
                  )}
                >
                  <Image
                    src={contact.phone.icon}
                    alt={contact.phone.iconAlt}
                    width={33}
                    height={32}
                    className="mr-2.5 shrink-0"
                  />
                  {contact.phone.label}
                </a>
              </li>
              <li
                className={cn(
                  "max-[768px]:min-w-[268px] max-[321px]:min-w-[250px]",
                  isNewYork && "leading-normal",
                )}
              >
                <a
                  href={contact.email.href}
                  className={cn(
                    "flex items-center font-sans text-base font-bold leading-[23.28px] transition-colors duration-300 hover:text-brand-red focus-visible:text-brand-red max-[321px]:text-sm",
                    isNewYork ? "text-[#252c15]" : "text-ink",
                  )}
                >
                  <Image
                    src={contact.email.icon}
                    alt={contact.email.iconAlt}
                    width={33}
                    height={32}
                    className="mr-2.5 shrink-0"
                  />
                  {contact.email.label}
                </a>
              </li>
            </ul>

            {isBelowContact && !hideHomeCta && (
              <ButtonLink
                variant="primary"
                href={homeCta.href}
                className="mt-8 min-w-[170px]"
              >
                {homeCta.label}
              </ButtonLink>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
