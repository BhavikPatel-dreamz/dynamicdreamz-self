import type { AttributionField } from "@/lib/attribution";

const DEFAULT_WEBHOOK_TIMEOUT_MS = 10_000;
const MAX_UTM_FIELD_LENGTH = 200;

export function buildWebhookAttribution(
  attribution: Record<AttributionField, string>,
  formData: FormData,
) {
  const readUtmField = (name: string) => {
    const raw = formData.get(name);
    return typeof raw === "string" ? raw.trim().slice(0, MAX_UTM_FIELD_LENGTH) : "";
  };

  return {
    utmSource: attribution.utm_source,
    utmMedium: attribution.utm_medium,
    firstSource: attribution.first_source,
    firstMedium: attribution.first_medium,
    referrer: attribution.referrer,
    landingPage: attribution.landing_page,
    submissionPage: attribution.submission_page,
    utmCampaign: readUtmField("utm_campaign"),
    utmTerm: readUtmField("utm_term"),
    utmContent: readUtmField("utm_content"),
  };
}

export async function postFormWebhook(
  webhookUrl: string,
  webhookToken: string | undefined,
  payload: Record<string, unknown>,
  timeoutMs = DEFAULT_WEBHOOK_TIMEOUT_MS,
): Promise<void> {
  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(webhookToken ? { Authorization: `Bearer ${webhookToken}` } : {}),
    },
    body: JSON.stringify(payload),
    cache: "no-store",
    signal: AbortSignal.timeout(timeoutMs),
  });

  if (!response.ok) {
    throw new Error(`Webhook responded with ${response.status}`);
  }
}

/**
 * Sends a direct webhook only when Payload CMS did not persist the submission
 * (so Payload's formSubmissionOverrides.afterChange hook did not fire) or when
 * a distinct dedicated webhook URL is configured.
 */
export async function deliverFormWebhook({
  cmsSubmitted,
  payload,
  dedicatedWebhookUrl,
  dedicatedWebhookToken,
}: {
  cmsSubmitted: boolean;
  payload: Record<string, unknown>;
  dedicatedWebhookUrl?: string;
  dedicatedWebhookToken?: string;
}): Promise<boolean> {
  const contactWebhookUrl = process.env.CONTACT_FORM_WEBHOOK_URL;
  const hasDistinctDedicatedWebhook = Boolean(
    dedicatedWebhookUrl && dedicatedWebhookUrl !== contactWebhookUrl,
  );

  const targetUrl = !cmsSubmitted
    ? (dedicatedWebhookUrl ?? contactWebhookUrl)
    : hasDistinctDedicatedWebhook
      ? dedicatedWebhookUrl
      : undefined;

  if (!targetUrl) {
    return cmsSubmitted;
  }

  const targetToken =
    dedicatedWebhookUrl && targetUrl === dedicatedWebhookUrl
      ? (dedicatedWebhookToken ?? process.env.CONTACT_FORM_WEBHOOK_TOKEN)
      : process.env.CONTACT_FORM_WEBHOOK_TOKEN;

  try {
    await postFormWebhook(targetUrl, targetToken, payload);
    return true;
  } catch (err) {
    console.warn("Form webhook delivery notice:", err);
    return cmsSubmitted;
  }
}
