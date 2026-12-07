"use client";

import { useEffect } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { frontendErrorCopy } from "@/content/common";

type FrontendErrorProps = {
  error: unknown;
  reset: () => void;
  retry?: () => void;
};

export default function FrontendError({ error, reset, retry }: FrontendErrorProps) {
  useEffect(() => {
    console.error("Frontend route error:", error);
  }, [error]);

  const handleRetry = () => {
    if (typeof retry === "function") {
      retry();
      return;
    }
    reset();
  };

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(97.18deg,#e8f9ef_28.5%,#e6fafd_91.82%)] py-20 md:py-28">
      <Container>
        <div className="mx-auto max-w-[680px] rounded-[20px] border border-[#011819]/10 bg-white/95 px-6 py-12 text-center shadow-[0_20px_60px_rgba(1,24,25,0.06)] sm:px-12 sm:py-16">
          <p className="font-montreal-medium text-[13px] tracking-[0.14em] text-[#0b7a5c] uppercase">
            {frontendErrorCopy.eyebrow}
          </p>
          <h1 className="font-montreal-medium mt-4 text-[30px] leading-[1.15] text-ink sm:text-[40px]">
            {frontendErrorCopy.heading}
          </h1>
          <p className="mt-4 text-[16px] leading-[1.6] text-ink/75 sm:text-[18px]">
            {frontendErrorCopy.description}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <ButtonLink type="button" variant="primary" onClick={handleRetry}>
              {frontendErrorCopy.retryCta}
            </ButtonLink>
            <ButtonLink href={frontendErrorCopy.homeCta.href} variant="outline">
              {frontendErrorCopy.homeCta.label}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
