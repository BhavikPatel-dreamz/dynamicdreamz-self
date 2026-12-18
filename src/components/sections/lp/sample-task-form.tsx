"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect, useRef, useState } from "react";

import { ButtonLink } from "@/components/ui/button-link";
import { sampleTaskFormCopy } from "@/content/forms";
import {
  type SampleTaskFormState,
  submitSampleTaskForm,
} from "@/lib/actions/sample-task";
import { ATTRIBUTION_FIELDS, populateAttributionInputs } from "@/lib/attribution";

export type SampleTaskFormProps = {
  thankYouHeading: string;
  thankYouDescription: string;
  redirectHref?: string;
  pageName: string;
};

const initialSampleTaskState: SampleTaskFormState = {
  status: "idle",
  message: "",
};

const inputBaseClassName =
  "w-full rounded-[5px] border border-[#dfdfdf] bg-white px-4 py-3 text-[16px] max-[992px]:text-sm leading-[23px] max-[992px]:leading-5 font-medium text-[#090909] placeholder:text-[#9a9a9a] outline-none transition-colors focus:border-[#090909]";

export function SampleTaskForm({
  thankYouHeading,
  thankYouDescription,
  redirectHref,
  pageName,
}: SampleTaskFormProps) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction, isPending] = useActionState(
    submitSampleTaskForm,
    initialSampleTaskState,
  );
  const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
  const [clearedFields, setClearedFields] = useState<Record<string, boolean>>({});

  useEffect(() => {
    populateAttributionInputs(formRef.current);
  }, []);

  useEffect(() => {
    if (state.status !== "success") return;
    formRef.current?.reset();
    populateAttributionInputs(formRef.current);
    if (redirectHref) {
      router.push(redirectHref);
    }
  }, [state.status, redirectHref, router]);

  function clearFieldError(fieldName: string) {
    setClearedFields((prev) => ({ ...prev, [fieldName]: true }));
    setClientErrors((prev) => {
      if (!prev[fieldName]) return prev;
      const next = { ...prev };
      delete next[fieldName];
      return next;
    });
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    setClearedFields({});
    const form = event.currentTarget;
    populateAttributionInputs(form);
    const formData = new FormData(form);
    const email = ((formData.get("email") as string) || "").trim();
    const storeUrl = ((formData.get("storeUrl") as string) || "").trim();

    const errors: Record<string, string> = {};
    if (!email) {
      errors.email = sampleTaskFormCopy.validation.required;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = sampleTaskFormCopy.validation.invalidEmail;
    }

    if (!storeUrl) {
      errors.storeUrl = sampleTaskFormCopy.validation.required;
    }

    if (Object.keys(errors).length > 0) {
      event.preventDefault();
      setClientErrors(errors);
      return;
    }

    setClientErrors({});
  }

  const activeErrors: Record<string, string> = {
    ...(state.status === "error" ? state.fieldErrors : {}),
    ...clientErrors,
  };
  Object.keys(clearedFields).forEach((key) => {
    if (clearedFields[key]) {
      delete activeErrors[key];
    }
  });

  const hasClientErrors = Object.keys(clientErrors).some((k) => !clearedFields[k]);
  const errorMessage = hasClientErrors
    ? sampleTaskFormCopy.validation.validationError
    : state.status === "error"
      ? state.message
      : null;

  if (state.status === "success") {
    return (
      <div className="sample_task_thanks py-[30px] px-2.5 text-center" role="status">
        <h3 className="m-0 mb-2 font-montreal-medium text-[23px] font-normal text-[#282828]">
          {thankYouHeading}
        </h3>
        <p className="m-0 text-[15px] leading-6 text-[#535353]">
          {thankYouDescription}
        </p>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      action={formAction}
      onSubmit={handleSubmit}
      noValidate
      aria-label={sampleTaskFormCopy.ariaLabel}
    >
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="sr-only"
        aria-hidden="true"
      />
      <input name="pagename" type="hidden" value={pageName} />
      {ATTRIBUTION_FIELDS.map((name) => (
        <input key={name} type="hidden" name={name} />
      ))}

      <div className="form-row">
        <div className="col-md-12 mb-[15px]">
          <div className="form-group relative">
            <label
              htmlFor="contact_email"
              className="mb-[7px] block text-[13px] font-semibold text-[#282828]"
            >
              {sampleTaskFormCopy.labels.email}{" "}
              <em className="not-italic text-[#ad5151]">*</em>
            </label>
            <input
              id="contact_email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={400}
              required
              aria-required="true"
              aria-invalid={Boolean(activeErrors.email)}
              placeholder={sampleTaskFormCopy.placeholders.email}
              onChange={() => clearFieldError("email")}
              className={inputBaseClassName}
            />
            {activeErrors.email ? (
              <span
                className="mt-[7px] block font-montserrat text-[13px] leading-[16px] font-medium text-[#dc3232]"
                role="alert"
              >
                {activeErrors.email}
              </span>
            ) : null}
          </div>
        </div>

        <div className="col-md-12 mb-[15px]">
          <div className="form-group relative">
            <label
              htmlFor="contact_url"
              className="mb-[7px] block text-[13px] font-semibold text-[#282828]"
            >
              {sampleTaskFormCopy.labels.storeUrl}{" "}
              <em className="not-italic text-[#ad5151]">*</em>
            </label>
            <input
              id="contact_url"
              name="storeUrl"
              type="text"
              autoComplete="url"
              maxLength={400}
              required
              aria-required="true"
              aria-invalid={Boolean(activeErrors.storeUrl)}
              placeholder={sampleTaskFormCopy.placeholders.storeUrl}
              onChange={() => clearFieldError("storeUrl")}
              className={inputBaseClassName}
            />
            {activeErrors.storeUrl ? (
              <span
                className="mt-[7px] block font-montserrat text-[13px] leading-[16px] font-medium text-[#dc3232]"
                role="alert"
              >
                {activeErrors.storeUrl}
              </span>
            ) : null}
          </div>
        </div>

        <div className="col-md-12 mb-[15px]">
          <div className="form-group relative">
            <label
              htmlFor="contact_message"
              className="mb-[7px] block text-[13px] font-semibold text-[#282828]"
            >
              {sampleTaskFormCopy.labels.task}
            </label>
            <textarea
              id="contact_message"
              name="task"
              rows={5}
              maxLength={2000}
              placeholder={sampleTaskFormCopy.placeholders.task}
              className={`${inputBaseClassName} min-h-[135px] resize-none`}
            />
          </div>
        </div>

        <div className="col-md-12">
          <ButtonLink
            type="submit"
            variant="primary"
            disabled={isPending}
            className="w-full justify-center"
          >
            {isPending ? sampleTaskFormCopy.sending : sampleTaskFormCopy.submit}
          </ButtonLink>
        </div>

        {errorMessage ? (
          <div
            className="mt-4 block border-2 border-[#dc3232] px-[14px] py-[6px] text-center font-montserrat text-[13px] leading-normal font-medium text-[#535353]"
            role="status"
          >
            {errorMessage}
          </div>
        ) : null}
      </div>
    </form>
  );
}
