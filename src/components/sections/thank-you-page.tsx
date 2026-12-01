import Image from "next/image";

import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/class-names";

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
  variant?: "thank-you" | "not-found";
};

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
    contactHeading,
    contact,
  } = content;
  const isBelowContact = buttonPlacement === "below-contact";
  const isNotFound = variant === "not-found";

  return (
    <section
      className={cn(
        "thankyou-sec flex items-center justify-center bg-[linear-gradient(97.18deg,#e8f9ef_28.5%,#e6fafd_91.82%)] pt-[90px] max-[992px]:pt-[70px]",
        isNotFound ? "error-404 not-found h-dvh pb-0" : "min-h-dvh pb-10",
        className,
      )}
      aria-labelledby="thank-you-title"
    >
      <Container>
        <div className="thankyou-content mx-auto max-w-[800px] text-center">
          <h1
            id="thank-you-title"
            className={cn(
              "font-montreal-medium font-normal tracking-normal text-ink",
              isNotFound
                ? "mb-[30px] text-[24px] leading-normal max-[768px]:text-[22px]"
                : "text-[35px] leading-[49px] max-[768px]:text-[24px] max-[768px]:leading-[31.2px]",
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
                : cn(
                    "mt-4 text-sm font-small leading-[24px] text-[#535353] max-[768px]:mt-3",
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

          {!isBelowContact && (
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

          <div
            className={cn(
              "get-in-touch-wrap mx-auto max-w-[552px]",
              isBelowContact || isNotFound
                ? "mt-8 border-t border-[rgba(0,0,0,0.13)] pt-8"
                : "mt-[27px]",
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
                isNotFound ? "max-[768px]:py-[23px]" : "max-[768px]:py-4",
              )}
            >
              <li className="mr-[38px] last:mr-0 max-[768px]:mr-0 max-[768px]:min-w-[268px] max-[321px]:min-w-[250px]">
                <a
                  href={contact.phone.href}
                  className="flex items-center font-sans text-base font-bold leading-[23.28px] text-ink transition-colors duration-300 hover:text-brand-red focus-visible:text-brand-red max-[321px]:text-sm"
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
              <li className="max-[768px]:min-w-[268px] max-[321px]:min-w-[250px]">
                <a
                  href={contact.email.href}
                  className="flex items-center font-sans text-base font-bold leading-[23.28px] text-ink transition-colors duration-300 hover:text-brand-red focus-visible:text-brand-red max-[321px]:text-sm"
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

            {isBelowContact && (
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
