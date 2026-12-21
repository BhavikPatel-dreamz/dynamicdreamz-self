"use server";

import { headers } from "next/headers";
import { sampleTaskFormCopy } from "@/content/forms";
import { ATTRIBUTION_FIELDS, resolveServerAttribution } from "@/lib/attribution";
import { buildWebhookAttribution, deliverFormWebhook } from "@/lib/actions/webhook";
import { getPayloadFormByKeyOrTitle } from "@/lib/payload";
import { absoluteUrl } from "@/lib/seo";

export type SampleTaskFormState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: Record<string, string>;
};

const MAX_FIELD_LENGTH = 400;
const MAX_TASK_LENGTH = 2000;

function fieldValue(formData: FormData, name: string, maxLength = MAX_FIELD_LENGTH) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function submitSampleTaskForm(
  _previousState: SampleTaskFormState,
  formData: FormData,
): Promise<SampleTaskFormState> {
  if (fieldValue(formData, "website")) {
    return {
      status: "success",
      message: sampleTaskFormCopy.status.success,
    };
  }

  const email = fieldValue(formData, "email") || fieldValue(formData, "Email");
  const storeUrl = fieldValue(formData, "storeUrl") || fieldValue(formData, "URL");
  const task =
    fieldValue(formData, "task", MAX_TASK_LENGTH) ||
    fieldValue(formData, "Message", MAX_TASK_LENGTH);
  const pageName =
    fieldValue(formData, "pagename") || "shopify-plus-experts-new-york";

  const fieldErrors: Record<string, string> = {};

  if (!email) {
    fieldErrors.email = sampleTaskFormCopy.validation.required;
  } else if (!isValidEmail(email)) {
    fieldErrors.email = sampleTaskFormCopy.validation.invalidEmail;
  }

  if (!storeUrl) {
    fieldErrors.storeUrl = sampleTaskFormCopy.validation.required;
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: sampleTaskFormCopy.validation.validationError,
      fieldErrors,
    };
  }

  let cmsSubmitted = false;
  let remoteIp = "";
  let cityState = fieldValue(formData, "citystate");
  let pageUrl = absoluteUrl(`/lp/${pageName}/`);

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
    const headerCityState = [city, region, country].filter(Boolean).join("-");
    if (headerCityState) {
      cityState = headerCityState;
    }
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

  try {
    const targetForm = await getPayloadFormByKeyOrTitle(
      pageName,
      "Sample Task Form",
    );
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
            { field: "email", value: email },
            { field: "storeUrl", value: storeUrl },
            { field: "task", value: task },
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
    console.warn("Payload CMS sample task submission notice:", cmsErr);
  }

  const delivered = await deliverFormWebhook({
    cmsSubmitted,
    payload: {
      source: pageName,
      submittedAt: new Date().toISOString(),
      email,
      storeUrl,
      task,
      cityState,
      attribution: buildWebhookAttribution(attribution, formData),
    },
  });

  if (!delivered) {
    return {
      status: "error",
      message: sampleTaskFormCopy.status.unavailable,
    };
  }

  return {
    status: "success",
    message: sampleTaskFormCopy.status.success,
  };
}
