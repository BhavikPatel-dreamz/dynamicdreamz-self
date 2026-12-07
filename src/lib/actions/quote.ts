"use server";

import { headers } from "next/headers";
import { quoteFormCopy } from "@/content/forms";
import { ATTRIBUTION_FIELDS, resolveServerAttribution } from "@/lib/attribution";
import { getPayloadFormByKeyOrTitle } from "@/lib/payload";

export type QuoteFormState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: Record<string, string>;
};

const MAX_FIELD_LENGTH = 400;
const MAX_PROJECT_LENGTH = 2000;
const WEBHOOK_TIMEOUT_MS = 10_000;

function fieldValue(formData: FormData, name: string, maxLength = MAX_FIELD_LENGTH) {
  const value = formData.get(name);

  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function submitQuoteForm(
  _previousState: QuoteFormState,
  formData: FormData,
): Promise<QuoteFormState> {
  // Quietly accept bots that complete the visually hidden field without forwarding their data.
  if (fieldValue(formData, "website")) {
    return {
      status: "success",
      message: quoteFormCopy.status.success,
    };
  }

  const name = fieldValue(formData, "name");
  const email = fieldValue(formData, "email");
  const rawPhone = fieldValue(formData, "phone") || fieldValue(formData, "tel");
  const phoneDialCode =
    fieldValue(formData, "phone_dial_code") || fieldValue(formData, "tel_dial_code");
  const phone =
    rawPhone && phoneDialCode && !rawPhone.startsWith("+")
      ? `${phoneDialCode} ${rawPhone}`
      : rawPhone;
  const company = fieldValue(formData, "company");
  const websiteUrl = fieldValue(formData, "websiteUrl");
  const budget = fieldValue(formData, "budget");
  const project = fieldValue(formData, "project", MAX_PROJECT_LENGTH);

  const fieldErrors: Record<string, string> = {};

  if (!name) {
    fieldErrors.name = quoteFormCopy.validation.required;
    fieldErrors.EnterYourName = quoteFormCopy.validation.required;
  }

  if (!email) {
    fieldErrors.email = quoteFormCopy.validation.required;
    fieldErrors.Email = quoteFormCopy.validation.required;
  } else if (!isValidEmail(email)) {
    fieldErrors.email = quoteFormCopy.validation.invalidEmail;
    fieldErrors.Email = quoteFormCopy.validation.invalidEmail;
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: quoteFormCopy.validation.validationError,
      fieldErrors,
    };
  }

  let cmsSubmitted = false;

  let remoteIp = "";
  let cityState = "";
  let pageUrl = "https://www.dynamicdreamz.com/request-quote";
  const pageName = "request-quote";

  try {
    const headerList = await headers();
    remoteIp =
      headerList.get("cf-connecting-ip") ||
      headerList.get("x-real-ip") ||
      headerList.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "";
    const city = headerList.get("x-vercel-ip-city") || headerList.get("cf-ipcity") || "";
    const region =
      headerList.get("x-vercel-ip-country-region") || headerList.get("cf-region") || "";
    const rawCountry =
      headerList.get("x-vercel-ip-country") || headerList.get("cf-ipcountry") || "";
    let country = rawCountry;
    if (rawCountry && rawCountry.length === 2) {
      try {
        country = new Intl.DisplayNames(["en"], { type: "region" }).of(rawCountry) || rawCountry;
      } catch {
        // fallback to raw
      }
    }
    cityState = [city, region, country].filter(Boolean).join("-");
    const referer = headerList.get("referer");
    if (referer) {
      pageUrl = referer;
    }
  } catch {
    // Graceful fallback if headers() is unavailable
  }

  const attribution = resolveServerAttribution(
    (field) => formData.get(field),
    {
      fallbackLandingPage: pageUrl,
      fallbackSubmissionPage: pageUrl,
    },
  );

  // Record submission in Payload CMS form-submissions collection
  try {
    const targetForm = await getPayloadFormByKeyOrTitle("request-quote", "Request a Quote");
    const formId = targetForm?.id;
    if (formId) {
      const { getPayload } = await import("payload");
      const config = (await import("@payload-config")).default;
      const cmsPayload = await getPayload({ config });
      await cmsPayload.create({
        collection: "form-submissions",
        data: {
          form: formId,
          submissionData: [
            { field: "name", value: name },
            { field: "email", value: email },
            { field: "phone", value: phone },
            { field: "company", value: company },
            { field: "websiteUrl", value: websiteUrl },
            { field: "budget", value: budget },
            { field: "project", value: project },
            { field: "_remote_ip", value: remoteIp },
            { field: "citystate", value: cityState },
            { field: "pagename", value: pageName },
            { field: "_url", value: pageUrl },
            ...ATTRIBUTION_FIELDS.map((field) => ({
              field,
              value: attribution[field],
            })),
          ],
        },
      });
      cmsSubmitted = true;
    }
  } catch (cmsErr) {
    console.warn("Payload CMS quote submission notice:", cmsErr);
  }

  const webhookUrl = process.env.CONTACT_FORM_WEBHOOK_URL;

  if (!webhookUrl && !cmsSubmitted) {
    return {
      status: "error",
      message: quoteFormCopy.status.unavailable,
    };
  }

  if (webhookUrl) {
    const webhookToken = process.env.CONTACT_FORM_WEBHOOK_TOKEN;
    const payload = {
      source: "request-quote",
      submittedAt: new Date().toISOString(),
      name,
      email,
      phone,
      company,
      websiteUrl,
      budget,
      project,
      attribution: {
        utmSource: attribution.utm_source,
        utmMedium: attribution.utm_medium,
        firstSource: attribution.first_source,
        firstMedium: attribution.first_medium,
        referrer: attribution.referrer,
        landingPage: attribution.landing_page,
        submissionPage: attribution.submission_page,
        utmCampaign: fieldValue(formData, "utm_campaign"),
        utmTerm: fieldValue(formData, "utm_term"),
        utmContent: fieldValue(formData, "utm_content"),
      },
    };

    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(webhookToken ? { Authorization: `Bearer ${webhookToken}` } : {}),
        },
        body: JSON.stringify(payload),
        cache: "no-store",
        signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
      });

      if (!response.ok) {
        throw new Error(`Webhook responded with ${response.status}`);
      }
    } catch {
      if (!cmsSubmitted) {
        return {
          status: "error",
          message: quoteFormCopy.status.unavailable,
        };
      }
    }
  }

  return {
    status: "success",
    message: quoteFormCopy.status.success,
  };
}
