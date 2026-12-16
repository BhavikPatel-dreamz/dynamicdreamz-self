import { HeaderTwo } from "@/components/sections/request-quote/header-two";
import { QuoteForm } from "@/components/sections/request-quote/quote-form";
import { CmsFormClient } from "@/components/forms/CmsFormClient";
import type { Form as PayloadForm } from "@/types/payload-types";
import { requestQuoteContent } from "@/content/request-quote";
import {
  QuoteBadgeItem,
  QuoteCounterItem,
  QuoteLeftColumn,
} from "@/components/sections/request-quote/quote-left-column";
import { QuoteTestimonialItem } from "@/components/sections/request-quote/quote-testimonials";
import { Container } from "@/components/ui/container";

export type RequestQuotePageProps = {
  hero?: {
    title: string;
    description: string;
    formTitle: string;
  };
  formProof?: string;
  formFooterNote?: string;
  counters?: readonly QuoteCounterItem[];
  badges?: readonly QuoteBadgeItem[];
  testimonials?: readonly QuoteTestimonialItem[];
  budgetOptions?: readonly string[];
  form?: PayloadForm | number | string | any | null;
};

export function RequestQuotePage({
  hero,
  formProof = requestQuoteContent.form.proofLine,
  formFooterNote = requestQuoteContent.form.reassuranceNote,
  counters,
  badges,
  testimonials,
  budgetOptions,
  form,
}: RequestQuotePageProps = {}) {
  return (
    <div className="overflow-x-clip">
      <HeaderTwo />
      <section className="request-quote-sec relative -mt-[111px] overflow-hidden p-0">
        <Container variant="form">
          <div className="request-quote-main">
            <div className="wrapper flex max-[992px]:flex-col-reverse">
              <div className="left-col-wrapper relative w-1/2 before:absolute before:top-0 before:right-0 before:-z-10 before:h-full before:w-[100vw] before:bg-[#fbf7ed] before:content-[''] max-[992px]:w-full max-[992px]:before:left-1/2 max-[992px]:before:right-1/2 max-[992px]:before:-ml-[50vw] max-[992px]:before:-mr-[50vw]">
                <QuoteLeftColumn
                  badges={badges}
                  counters={counters}
                  hero={hero}
                  testimonials={testimonials}
                />
              </div>
              {form ? (
                <div className="right-col w-1/2 pt-[126px] pb-[110px] pl-[46px] max-[1200px]:pl-[30px] max-[992px]:w-full max-[992px]:pt-[126px] max-[992px]:pl-0 max-[992px]:pb-[50px] max-[768px]:pt-[122px] max-[768px]:pb-[50px]">
                  {formProof ? (
                    <p className="mb-1.5 text-[13px] leading-[1.4] font-medium text-[#535353]">
                      {formProof}
                    </p>
                  ) : null}
                  <h2 className="mb-3 font-display text-[35px] leading-[48.475px] font-medium text-ink max-[1200px]:text-[29px] max-[768px]:leading-[33.24px] max-[768px]:tracking-[-.48px] max-[992px]:mb-10 max-[359px]:text-2xl">
                    {(typeof form === "object" && form !== null && "title" in form && hero?.formTitle ? hero.formTitle : form.title ? form.title : requestQuoteContent.form.title)}
                  </h2>
                  <CmsFormClient
                    form={form}
                    footerNote={formFooterNote}
                  />
                </div>
              ) : (
                <QuoteForm
                  budgetOptions={budgetOptions}
                  footerNote={formFooterNote}
                  proofLine={formProof}
                />
              )}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
