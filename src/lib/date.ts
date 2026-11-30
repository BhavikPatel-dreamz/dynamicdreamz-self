const ISO_DATE_PREFIX_RE = /^(\d{4}-\d{2}-\d{2})/;

/**
 * Normalizes a date or ISO timestamp string to `YYYY-MM-DD` without timezone drift.
 */
export function normalizeIsoDateOnly(
  value?: string | null,
  fallback = "",
): string {
  if (!value) return fallback;
  const trimmed = value.trim();
  const match = ISO_DATE_PREFIX_RE.exec(trimmed);
  if (match) return match[1];

  const parsed = new Date(trimmed);
  if (!Number.isNaN(parsed.getTime())) {
    return parsed.toISOString().slice(0, 10);
  }

  return fallback || trimmed;
}

/**
 * Formats a date or ISO timestamp string as `Month D, YYYY` in UTC (e.g. `August 11, 2026`).
 */
export function formatLongDisplayDate(
  value?: string | null,
  fallback = "",
): string {
  const dateOnly = normalizeIsoDateOnly(value);
  if (!dateOnly) return fallback;

  const [year, month, day] = dateOnly.split("-").map(Number);
  if (!year || !month || !day) return fallback || dateOnly;

  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

/**
 * Formats a date or ISO string as a UTC ISO timestamp (`YYYY-MM-DDT00:00:00+00:00`).
 */
export function toIsoUtcTimestamp(value?: string | null): string {
  const dateOnly = normalizeIsoDateOnly(value);
  return dateOnly ? `${dateOnly}T00:00:00+00:00` : "";
}
