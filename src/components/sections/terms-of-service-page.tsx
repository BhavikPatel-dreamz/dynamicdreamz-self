import { Fragment } from "react";
import { Container } from "@/components/ui/container";
import {
  termsOfServiceContent,
  type TermsOfServiceSection,
} from "@/content/terms-of-service";
import { formatBrText } from "@/lib/text-formatting";

export interface TermsOfServiceContentProps {
  heroTitle?: string;
  intro?: string;
  sections?: readonly TermsOfServiceSection[];
  contactEmail?: string;
}

export type TermsOfServicePageProps = {
  content?: TermsOfServiceContentProps;
};

export function TermsOfServicePage({ content }: TermsOfServicePageProps = {}) {
  const isCustom = content !== undefined;
  const heroTitle = isCustom
    ? (content.heroTitle ?? "")
    : termsOfServiceContent.heroTitle;
  const intro = isCustom ? (content.intro ?? "") : termsOfServiceContent.intro;
  const sections = isCustom ? (content.sections ?? []) : termsOfServiceContent.sections;
  const contactEmail = isCustom
    ? (content.contactEmail ?? "")
    : termsOfServiceContent.contactEmail;

  return (
    <>
      <section
        className="overflow-hidden bg-[linear-gradient(97.18deg,#e8f9ef_28.5%,#e6fafd_91.82%)] pt-40 pb-[85px] text-center max-[992px]:pt-[170px] max-[992px]:pb-20"
        aria-labelledby="terms-of-service-title"
      >
        <Container>
          <h1
            id="terms-of-service-title"
            className="inline-block max-w-full font-montreal-medium text-[50px] leading-[60px] font-normal tracking-normal text-ink max-[992px]:text-[40px] max-[992px]:leading-[50px] max-[768px]:text-[30px] max-[768px]:leading-10"
          >
            {heroTitle}
          </h1>
        </Container>
      </section>

      <section
        className="py-20 max-[992px]:py-15 max-[768px]:py-10"
        aria-label="Terms of service details"
      >
        <Container>
          <p className="mb-[15px] text-base leading-[30.4px] font-medium text-muted">
            {intro}
          </p>

          {sections.map((section) => (
            <Fragment key={section.title}>
              <h2 className="mb-3 font-montreal-medium text-2xl leading-[31.2px] font-normal tracking-[-0.48px] text-ink max-[768px]:mb-2.5 max-[768px]:text-xl max-[768px]:leading-[31.2px] max-[768px]:tracking-[-0.4px]">
                {section.title}
              </h2>
              {section.paragraphs?.map((paragraph, index) => (
                <p
                  className="mb-[15px] text-base leading-[30.4px] font-medium text-muted"
                  key={`${section.title}-p-${index}`}
                >
                  {formatBrText(
                    paragraph.includes("\n")
                      ? paragraph.split("\n")
                      : paragraph,
                  )}
                </p>
              ))}
              {section.items ? (
                <ul className="mb-6 ml-5 list-disc pl-0 text-base leading-[27px] font-medium tracking-[0.32px] text-muted">
                  {section.items.map((item, index) => (
                    <li
                      className="mb-[18px]"
                      key={`${section.title}-item-${index}`}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}
              {section.closingParagraphs?.map((paragraph, index) => (
                <p
                  className="mb-[15px] text-base leading-[30.4px] font-medium text-muted"
                  key={`${section.title}-closing-${index}`}
                >
                  {formatBrText(
                    paragraph.includes("\n")
                      ? paragraph.split("\n")
                      : paragraph,
                  )}
                </p>
              ))}
            </Fragment>
          ))}

          <div className="contacy_us_pp text-base leading-[30.4px] font-medium text-muted">
            <p className="mb-0">
              <a
                className="text-[#d92128] underline transition-colors duration-300 hover:no-underline focus-visible:text-brand-red"
                href={`mailto:${contactEmail}`}
              >
                {contactEmail}
              </a>
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
