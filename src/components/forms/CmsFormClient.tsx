"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { PhoneInput } from "@/components/ui/phone-input";
import { SmartLink } from "@/components/ui/smart-link";
import { careerApplyFormCopy, cmsFormCopy } from "@/content/forms";
import { countrySelectOptions } from "@/data/countries";
import { ATTRIBUTION_FIELDS, resolveAttributionMap } from "@/lib/attribution";
import type { Form as PayloadForm } from "@/types/payload-types";
import { Button } from "../ui/button-link";

type FormFieldBlock = NonNullable<PayloadForm["fields"]>[number];

export type CmsFormClientProps = {
  form: PayloadForm | number | string | null | undefined;
  className?: string;
  footerNote?: React.ReactNode;
  variant?: "default" | "career";
  onSuccess?: () => void;
};

function renderLexicalNode(node: any, key: number | string): React.ReactNode {
  if (!node) return null;

  if (typeof node === "string") {
    return node;
  }

  if (node.text) {
    let content: React.ReactNode = node.text;
    if (node.format & 1) {
      content = <strong className="font-bold">{content}</strong>;
    }
    if (node.format & 2) {
      content = <em className="italic">{content}</em>;
    }
    if (node.format & 4) {
      content = <s className="line-through">{content}</s>;
    }
    if (node.format & 8) {
      content = <u className="underline">{content}</u>;
    }
    return <React.Fragment key={key}>{content}</React.Fragment>;
  }

  const children = Array.isArray(node.children)
    ? node.children.map((child: any, idx: number) => renderLexicalNode(child, idx))
    : null;

  switch (node.type) {
    case "paragraph":
      return (
        <p key={key} className="mb-2 leading-relaxed text-[#090909] last:mb-0">
          {children}
        </p>
      );
    case "heading": {
      const Tag = (node.tag || "h3") as keyof React.JSX.IntrinsicElements;
      return (
        <Tag key={key} className="mb-3 font-semibold text-[#090909]">
          {children}
        </Tag>
      );
    }
    case "link": {
      const linkHref = node.fields?.url || node.url;
      if (!linkHref || linkHref === "#") {
        return <span key={key}>{children}</span>;
      }
      return (
        <SmartLink
          key={key}
          href={linkHref}
          target={node.fields?.newTab ? "_blank" : undefined}
          className="text-[#d92128] underline underline-offset-2 hover:no-underline"
        >
          {children}
        </SmartLink>
      );
    }
    case "list": {
      const ListTag = node.listType === "number" ? "ol" : "ul";
      const listStyle = node.listType === "number" ? "list-decimal pl-5 mb-3" : "list-disc pl-5 mb-3";
      return (
        <ListTag key={key} className={listStyle}>
          {children}
        </ListTag>
      );
    }
    case "listitem":
      return (
        <li key={key} className="mb-1 text-[#090909]">
          {children}
        </li>
      );
    default:
      return <React.Fragment key={key}>{children}</React.Fragment>;
  }
}

function renderLexicalRichText(data: any): React.ReactNode {
  if (!data) return null;
  if (typeof data === "string") return data;
  if (data.root && Array.isArray(data.root.children)) {
    return data.root.children.map((child: any, idx: number) => renderLexicalNode(child, idx));
  }
  return null;
}

export function CmsFormClient({
  form,
  className = "",
  footerNote,
  variant = "default",
  onSuccess,
}: CmsFormClientProps) {
  const isCareer = variant === "career";
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const reactId = useId();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const clearFieldError = (fieldName: string) => {
    if (fieldErrors[fieldName]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[fieldName];
        if (Object.keys(next).length === 0) {
          setErrorMessage(null);
        }
        return next;
      });
    }
  };

  const isObjectForm = typeof form === "object" && form !== null;
  const [asyncForm, setAsyncForm] = useState<PayloadForm | null>(null);

  useEffect(() => {
    if (typeof form === "number" || (typeof form === "string" && form.trim() !== "")) {
      let isMounted = true;
      fetch(`/api/forms/${form}/`)
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (isMounted && data && typeof data === "object") {
            setAsyncForm(data);
          }
        })
        .catch(() => { });
      return () => {
        isMounted = false;
      };
    }
  }, [form]);

  const parsedForm = isObjectForm ? form : asyncForm;
  const formId = parsedForm?.id;
  const fields = parsedForm?.fields || [];
  const submitLabel = parsedForm?.submitButtonLabel || cmsFormCopy.defaultSubmit;

  const formMessages = parsedForm?.messages;
  const messages = {
    validationError: formMessages?.validationError || cmsFormCopy.validation.validationError,
    required: formMessages?.required || cmsFormCopy.validation.required,
    invalidEmail: formMessages?.invalidEmail || cmsFormCopy.validation.invalidEmail,
    invalidPhone: formMessages?.invalidPhone || cmsFormCopy.validation.invalidPhone,
    fileTooLarge: formMessages?.fileTooLarge || cmsFormCopy.validation.fileTooLarge,
    invalidFileType: formMessages?.invalidFileType || cmsFormCopy.validation.invalidFileType,
    serverError: formMessages?.serverError || cmsFormCopy.validation.serverError,
    successMessage: formMessages?.successMessage || cmsFormCopy.defaultSuccess,
  };

  useEffect(() => {
    if (isSubmitted) {
      onSuccess?.();
    }
  }, [isSubmitted, onSuccess]);

  useEffect(() => {
    if (typeof window === "undefined" || !formRef.current) return;
    const searchParams = new URLSearchParams(window.location.search);
    for (const [key, val] of searchParams.entries()) {
      if (!val) continue;
      const elements = Array.from(formRef.current.elements);
      const match = elements.find((el) => {
        const name = (el as HTMLInputElement).name;
        if (!name) return false;
        const normKey = key.toLowerCase().replace(/[^a-z0-9]/g, "");
        const normName = name.toLowerCase().replace(/[^a-z0-9]/g, "");
        return normKey === normName || normName.includes(normKey) || normKey.includes(normName);
      }) as HTMLInputElement | HTMLSelectElement | undefined;

      if (match) {
        if (match.tagName === "SELECT") {
          const select = match as HTMLSelectElement;
          const option = Array.from(select.options).find(
            (opt) =>
              opt.value.toLowerCase() === val.toLowerCase() ||
              opt.text.toLowerCase() === val.toLowerCase(),
          );
          if (option) {
            select.value = option.value;
          }
        } else if (match.tagName === "INPUT" && (match as HTMLInputElement).type !== "file") {
          match.value = val;
        }
      }
    }
  }, [parsedForm]);

  if (!parsedForm || !formId) {
    return null;
  }

  if (isSubmitted && parsedForm.confirmationType === "message") {
    return (
      <div
        role="status"
        className="rounded-[8px] border border-[#2e7d32] bg-[#edf7ed] p-6 text-[#1e4620]"
      >
        {parsedForm.confirmationMessage ? (
          renderLexicalRichText(parsedForm.confirmationMessage)
        ) : (
          <p className="text-base font-medium">{messages.successMessage}</p>
        )}
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    const formData = new FormData(formRef.current);
    const errors: Record<string, string> = {};

    for (const field of fields) {
      if (!field || !("name" in field) || !field.name) continue;
      const val = formData.get(field.name);
      const isReq = Boolean((field as any).required);

      if (field.blockType === "checkbox") {
        if (isReq && !val) {
          errors[field.name] = messages.required;
        }
      } else if (field.blockType === "upload") {
        const files = formData
          .getAll(field.name)
          .filter((f): f is File => f instanceof File && f.size > 0);
        if (isReq && files.length === 0) {
          errors[field.name] = messages.required;
        } else {
          const maxBytes =
            typeof (field as any).maxFileSize === "number" && (field as any).maxFileSize > 0
              ? (field as any).maxFileSize * 1024 * 1024
              : 5 * 1024 * 1024;
          const configuredTypes: string[] = Array.isArray((field as any).mimeTypes)
            ? (field as any).mimeTypes
                .map((m: any) => String(m?.mimeType ?? m ?? "").trim().toLowerCase())
                .filter(Boolean)
            : [];

          for (const f of files) {
            if (f.size > maxBytes) {
              errors[field.name] = messages.fileTooLarge;
              break;
            }
            if (configuredTypes.length > 0) {
              const fileType = (f.type || "").toLowerCase();
              const fileExt = f.name.includes(".")
                ? `.${f.name.split(".").pop()?.toLowerCase() || ""}`
                : "";
              const matchesType = configuredTypes.some((pattern) => {
                if (pattern.startsWith(".")) return fileExt === pattern;
                if (pattern.endsWith("/*")) {
                  return fileType.startsWith(pattern.slice(0, -1));
                }
                return fileType === pattern;
              });
              if (!matchesType) {
                errors[field.name] = messages.invalidFileType;
                break;
              }
            }
          }
        }
      } else {
        const strVal = typeof val === "string" ? val.trim() : "";
        const isPhoneField =
          field.name === "phone" ||
          field.name === "tel" ||
          field.name.toLowerCase().includes("phone");
        if (isReq && !strVal) {
          errors[field.name] = messages.required;
        } else if (
          strVal &&
          field.blockType === "email" &&
          !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(strVal)
        ) {
          errors[field.name] = messages.invalidEmail;
        } else if (strVal && isPhoneField) {
          const digits = strVal.replace(/\D/g, "");
          if (!/^[+\d\s().-]+$/.test(strVal) || digits.length < 7 || digits.length > 15) {
            errors[field.name] = messages.invalidPhone;
          }
        }
      }
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setErrorMessage(messages.validationError);
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);
    setErrorMessage(null);

    try {

      // Honeypot check: anti-bot trap
      const hpVal = formData.get("_dd_hp_website");
      const legacyWebsite = formData.get("website");
      const formHasWebsiteField = fields.some(
        (f) => "name" in f && f.name === "website",
      );
      if (
        (hpVal && typeof hpVal === "string" && hpVal.trim() !== "") ||
        (!formHasWebsiteField &&
          legacyWebsite &&
          typeof legacyWebsite === "string" &&
          legacyWebsite.trim() !== "")
      ) {
        // Pretend success for spam bots
        setIsSubmitted(true);
        setIsSubmitting(false);
        return;
      }

      const submissionData: Array<{ field: string; value: string }> = [];

      for (const field of fields) {
        if ("name" in field && field.name) {
          if (field.blockType === "upload") {
            const files = formData.getAll(field.name);
            const validFiles = files.filter(
              (f): f is File => f instanceof File && f.size > 0,
            );
            if (validFiles.length > 0) {
              const uploadCollection = (field as any).uploadCollection || "documents";
              const uploadedIds: string[] = [];
              for (const file of validFiles) {
                const fileFormData = new FormData();
                fileFormData.append("file", file);
                const upRes = await fetch(`/api/${uploadCollection}/`, {
                  method: "POST",
                  body: fileFormData,
                });
                if (!upRes.ok) {
                  const upErr = await upRes.json().catch(() => null);
                  throw new Error(
                    upErr?.errors?.[0]?.message || cmsFormCopy.uploadError,
                  );
                }
                const upDoc = await upRes.json();
                if (upDoc?.doc?.id) {
                  uploadedIds.push(String(upDoc.doc.id));
                }
              }
              if (uploadedIds.length > 0) {
                submissionData.push({
                  field: field.name,
                  value: uploadedIds.join(","),
                });
              }
            }
          } else {
            const rawValue = formData.get(field.name);
            if (rawValue !== null) {
              const dialCode = formData.get(`${field.name}_dial_code`);
              const trimmedRaw = typeof rawValue === "string" ? rawValue.trim() : "";
              const finalValue =
                dialCode &&
                typeof dialCode === "string" &&
                trimmedRaw !== "" &&
                !trimmedRaw.startsWith("+")
                  ? `${dialCode} ${trimmedRaw}`
                  : String(rawValue);
              submissionData.push({
                field: field.name,
                value: finalValue,
              });
            }
          }
        }
      }

      // Add attribution and system navigation fields
      const attribution = resolveAttributionMap(formData, { preferFormData: true });
      for (const key of ATTRIBUTION_FIELDS) {
        const finalVal = attribution[key];
        const existingIdx = submissionData.findIndex((s) => s.field === key);
        if (existingIdx >= 0) {
          submissionData[existingIdx].value = finalVal;
        } else {
          submissionData.push({ field: key, value: finalVal });
        }
      }

      submissionData.push({
        field: "pagename",
        value:
          parsedForm?.title ||
          (typeof document !== "undefined" && document.title ? document.title : "Career Apply Now"),
      });

      submissionData.push({
        field: "_url",
        value:
          typeof window !== "undefined" && window.location.href
            ? window.location.href
            : "https://www.dynamicdreamz.com/career-apply-now",
      });

      const response = await fetch("/api/form-submissions/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          form: formId,
          submissionData,
        }),
      });

      if (!response.ok) {
        const errJson = await response.json().catch(() => null);
        const serverError = errJson?.errors?.[0]?.message || cmsFormCopy.defaultError;
        throw new Error(serverError);
      }

      setIsSubmitted(true);

      // Handle redirect confirmation
      if (parsedForm.confirmationType === "redirect" && parsedForm.redirect) {
        const { redirect } = parsedForm;
        if (redirect.type === "custom" && redirect.url) {
          if (redirect.url.startsWith("http://") || redirect.url.startsWith("https://")) {
            window.location.href = redirect.url;
          } else {
            router.push(redirect.url);
          }
        } else if (redirect.type === "reference" && redirect.reference?.value) {
          const ref = redirect.reference.value;
          const targetSlug = typeof ref === "object" && "slug" in ref ? String(ref.slug) : "";
          const targetPath = targetSlug && targetSlug !== "home" ? `/${targetSlug}/` : "/";
          router.push(targetPath);
        }
      }
    } catch (err: any) {
      setErrorMessage(err.message || messages.serverError);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-label={parsedForm.title || cmsFormCopy.ariaLabel}
      className={className}
    >
      {/* Honeypot field for anti-spam bots */}
      <input
        name="_dd_hp_website"
        tabIndex={-1}
        autoComplete="new-password"
        className="sr-only"
        aria-hidden="true"
      />

      <div className="-mx-[7px] flex flex-wrap max-[768px]:mx-0">
        {fields.map((field: FormFieldBlock, index: number) => {
          if (!field) return null;

          if (field.blockType === "message") {
            return (
              <div key={field.id || index} className="mb-5 w-full px-[7px] max-[768px]:px-0">
                <div className="rounded-[5px] bg-[#f8f8f8] p-4 text-sm text-[#090909]">
                  {renderLexicalRichText(field.message)}
                </div>
              </div>
            );
          }

          const fieldWidth = (field as any).width || 100;
          const isHalfWidth = fieldWidth <= 50 && field.blockType !== "textarea";
          const fieldMarginClass = isCareer ? "mb-7 max-[992px]:mb-5" : "mb-4";
          const colClass = isHalfWidth
            ? `${fieldMarginClass} w-1/2 px-[7px] max-[768px]:w-full max-[768px]:px-0`
            : `${fieldMarginClass} w-full px-[7px] max-[768px]:px-0`;

          const fieldId = `${reactId}-${(field as any).name}-${index}`;
          const isRequired = Boolean((field as any).required);
          const fieldLabel = (field as any).label || (field as any).name;
          const fieldName = (field as any).name as string;
          const careerPlaceholder = isCareer
            ? careerApplyFormCopy.placeholders[
                fieldName as keyof typeof careerApplyFormCopy.placeholders
              ]
            : undefined;
          const fieldPlaceholder =
            (field as any).placeholder ||
            careerPlaceholder ||
            cmsFormCopy.placeholders[
              fieldName as keyof typeof cmsFormCopy.placeholders
            ] ||
            "";
          const uploadButtonLabel = isCareer
            ? careerApplyFormCopy.upload.button
            : cmsFormCopy.uploadButton;
          const uploadHelpText = isCareer
            ? careerApplyFormCopy.upload.helpText
            : cmsFormCopy.uploadHelpText;
          const uploadNoFileText = isCareer
            ? careerApplyFormCopy.upload.noFileChosen
            : cmsFormCopy.uploadNoFileChosen;

          return (
            <div key={field.id || index} className={colClass}>
              {field.blockType === "checkbox" ? (
                <div className="flex items-center gap-2 pt-2">
                  <input
                    id={fieldId}
                    name={(field as any).name}
                    type="checkbox"
                    required={isRequired}
                    defaultChecked={Boolean((field as any).defaultValue)}
                    className="h-4 w-4 rounded border-[#dfdfdf] text-[#090909] focus:ring-black"
                  />
                  <label
                    htmlFor={fieldId}
                    className="text-sm font-semibold text-[#090909]"
                  >
                    {fieldLabel}
                    {isRequired && (
                      <em className="ml-1 not-italic text-[#d92128] text-lg font-semibold leading-none">
                        {cmsFormCopy.requiredMarker}
                      </em>
                    )}
                  </label>
                </div>
              ) : (
                <>
                  <label
                    htmlFor={fieldId}
                    className={
                      isCareer
                        ? "mb-4 block text-lg font-semibold leading-[26.19px] text-[#090909] max-[1200px]:mb-2.5 max-[992px]:text-base max-[992px]:leading-normal"
                        : "mb-2.5 block text-base leading-normal font-semibold text-[#090909] max-[992px]:text-sm"
                    }
                  >
                    {fieldLabel}
                    {isRequired && (
                      <em
                        className={
                          isCareer
                            ? "not-italic text-[#d92128]"
                            : "ml-1 not-italic text-[#d92128] text-lg font-semibold leading-none"
                        }
                      >
                        {cmsFormCopy.requiredMarker}
                      </em>
                    )}
                  </label>

                  {field.blockType === "textarea" ? (
                    <textarea
                      id={fieldId}
                      name={(field as any).name}
                      required={isRequired}
                      aria-required={isRequired ? "true" : undefined}
                      aria-invalid={Boolean(fieldErrors[(field as any).name])}
                      onChange={() => clearFieldError((field as any).name)}
                      defaultValue={(field as any).defaultValue || ""}
                      placeholder={fieldPlaceholder}
                      rows={isCareer ? 10 : 4}
                      className={
                        isCareer
                          ? "block h-[136px] w-full resize-none rounded-[5px] border-[1.5px] border-[#dfdfdf] bg-white px-4 py-3 text-base leading-[23px] font-medium text-[#090909] placeholder:text-[#9a9a9a] focus:border-[#090909] focus:outline-none max-[1200px]:text-sm"
                          : "w-full rounded-[5px] border-[1.5px] border-[#dfdfdf] p-4 text-base font-medium text-[#090909] resize-none placeholder:text-[#9a9a9a] focus:border-[#090909] focus:outline-none max-[1200px]:text-sm"
                      }
                    />
                  ) : field.blockType === "select" ? (
                    <div className="relative">
                      <select
                        id={fieldId}
                        name={(field as any).name}
                        required={isRequired}
                        aria-required={isRequired ? "true" : undefined}
                        aria-invalid={Boolean(fieldErrors[(field as any).name])}
                        onChange={() => clearFieldError((field as any).name)}
                        defaultValue={(field as any).defaultValue || ""}
                        className="h-[49px] w-full cursor-pointer appearance-none rounded-[5px] border-[1.5px] border-[#dfdfdf] bg-[rgba(254,254,254,0.93)] bg-[url('/assets/request-quote/icons/select-arrow.svg')] bg-[position:calc(100%-16px)_center] bg-[length:12px] bg-no-repeat px-4 pr-9 text-base font-medium text-[#090909] focus:border-[#090909] focus:outline-none max-[1200px]:text-sm max-[992px]:h-[44px]"
                      >
                        <option value="">
                          {(field as any).placeholder || cmsFormCopy.selectPlaceholder}
                        </option>
                        {Array.isArray((field as any).options) &&
                          (field as any).options.map((opt: any, optIdx: number) => (
                            <option key={opt.id || opt.value || optIdx} value={opt.value}>
                              {opt.label || opt.value}
                            </option>
                          ))}
                      </select>
                    </div>
                  ) : field.blockType === "country" ? (
                    <div className="relative">
                      <select
                        id={fieldId}
                        name={(field as any).name}
                        required={isRequired}
                        aria-required={isRequired ? "true" : undefined}
                        aria-invalid={Boolean(fieldErrors[(field as any).name])}
                        onChange={() => clearFieldError((field as any).name)}
                        defaultValue={(field as any).defaultValue || ""}
                        className="h-[49px] w-full cursor-pointer appearance-none rounded-[5px] border-[1.5px] border-[#dfdfdf] bg-[rgba(254,254,254,0.93)] bg-[url('/assets/request-quote/icons/select-arrow.svg')] bg-[position:calc(100%-16px)_center] bg-no-repeat px-4 pr-9 text-base font-medium text-[#090909] focus:border-[#090909] focus:outline-none max-[1200px]:text-sm max-[992px]:h-[44px]"
                      >
                        <option value="">{cmsFormCopy.countryPlaceholder}</option>
                        {countrySelectOptions.map((country) => (
                          <option key={country} value={country}>
                            {country}
                          </option>
                        ))}
                      </select>
                    </div>
                  ) : field.blockType === "upload" ? (
                    <div className="upload_file">
                      <div className="flex flex-wrap items-center">
                        <input
                          id={fieldId}
                          name={(field as any).name}
                          type="file"
                          required={isRequired}
                          aria-required={isRequired ? "true" : undefined}
                          aria-invalid={Boolean(fieldErrors[(field as any).name])}
                          multiple={Boolean((field as any).multiple)}
                          accept={
                            Array.isArray((field as any).mimeTypes)
                              ? (field as any).mimeTypes
                                .map((m: any) => m.mimeType || m)
                                .join(",")
                              : undefined
                          }
                          className="sr-only"
                          onChange={(e) => {
                            clearFieldError((field as any).name);
                            const fileName = e.target.files?.[0]?.name;
                            const labelEl = document.getElementById(`${fieldId}-filename`);
                            if (labelEl) {
                              labelEl.textContent = fileName || uploadNoFileText;
                            }
                          }}
                        />
                        <label
                          htmlFor={fieldId}
                          className="inline-block cursor-pointer rounded-[5px] border-[1.5px] border-[#dfdfdf] bg-[url('/assets/career/icons/upload-icon.svg')] bg-[position:6px_center] bg-[length:52px] bg-no-repeat py-5 pr-5 pl-20 text-base font-medium leading-[23.28px] text-[#090909] transition-colors hover:border-[#090909] max-[992px]:py-4 max-[992px]:pl-16 max-[992px]:text-sm"
                        >
                          {uploadButtonLabel}
                        </label>
                        <span className="ml-4 text-xs font-medium leading-[17.46px] text-[#090909] max-[1300px]:ml-2.5 max-[1300px]:text-[11px] max-[1200px]:mt-2.5 max-[1200px]:block max-[1200px]:w-full max-[1200px]:ml-0">
                          {uploadHelpText}
                        </span>
                      </div>
                      <div className="no_file mt-[5px] text-xs font-medium leading-[17.46px] text-[#090909]">
                        <p id={`${fieldId}-filename`} className="m-0 leading-[17.46px]">
                          {uploadNoFileText}
                        </p>
                      </div>
                    </div>
                  ) : (field as any).name === "phone" ||
                    (field as any).name === "tel" ||
                    (field as any).name?.toLowerCase().includes("phone") ? (
                    <PhoneInput
                      id={fieldId}
                      name={(field as any).name}
                      required={isRequired}
                      ariaInvalid={Boolean(fieldErrors[(field as any).name])}
                      onChange={() => clearFieldError((field as any).name)}
                      placeholder={(field as any).placeholder || undefined}
                      defaultIso2="in"
                      selectAriaLabel={cmsFormCopy.phoneCountrySelectAriaLabel}
                      listAriaLabel={cmsFormCopy.phoneCountryListAriaLabel}
                    />
                  ) : (
                    <input
                      id={fieldId}
                      name={(field as any).name}
                      type={
                        field.blockType === "email"
                          ? "email"
                          : field.blockType === "number"
                            ? "number"
                            : "text"
                      }
                      required={isRequired}
                      aria-required={isRequired ? "true" : undefined}
                      aria-invalid={Boolean(fieldErrors[(field as any).name])}
                      onChange={() => clearFieldError((field as any).name)}
                      defaultValue={(field as any).defaultValue || ""}
                      placeholder={fieldPlaceholder}
                      className={
                        isCareer
                          ? "h-[49px] w-full rounded-[5px] border-[1.5px] border-[#dfdfdf] bg-white px-4 py-3 text-base leading-[23px] font-medium text-[#090909] placeholder:text-[#9a9a9a] focus:border-[#090909] focus:outline-none max-[1200px]:text-sm max-[992px]:h-[44px]"
                          : "h-[49px] w-full rounded-[5px] border-[1.5px] border-[#dfdfdf] px-4 text-base font-medium text-[#090909] placeholder:text-[#9a9a9a] focus:border-[#090909] focus:outline-none max-[1200px]:text-sm max-[992px]:h-[44px]"
                      }
                    />
                  )}
                  {fieldErrors[(field as any).name] && (
                    <span className="wpcf7-not-valid-tip mt-[7px] block font-montserrat text-[14px] leading-[14px] font-medium text-[#dc3232]" aria-hidden="true">
                      {fieldErrors[(field as any).name]}
                    </span>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>

      {errorMessage && (
        <div
          className="wpcf7-response-output mt-7 mb-3.5 block border-2 border-[#dc3232] px-[14px] py-[2.8px] font-montserrat text-[14px] leading-normal font-medium text-[#535353] text-center"
          aria-hidden="true"
        >
          {errorMessage}
        </div>
      )}

      <div
        className={
          footerNote
            ? "flex items-center justify-between gap-5 pt-2 max-[768px]:flex-col-reverse max-[768px]:items-center [&_button]:max-[768px]:w-full"
            : isCareer
              ? "[&_button]:max-[768px]:w-full"
              : "pt-2"
        }
      >
        {footerNote && (
          <div>
            <p className="text-xs font-normal text-[#090909]">
              {footerNote}
            </p>
          </div>
        )}
        <Button
          type="submit"
          disabled={isSubmitting}>
          {isSubmitting ? cmsFormCopy.submitting : submitLabel}
        </Button>
      </div>
    </form>
  );
}
