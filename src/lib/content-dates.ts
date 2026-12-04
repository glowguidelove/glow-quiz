/**
 * Editorial “Updated” dates for trust UI.
 * Prefer explicit dates when a page records one; otherwise use the site content
 * revision (real calendar date of the latest content ship — not invented).
 */
export const SITE_CONTENT_UPDATED = "2026-12-04";
export const LEGAL_UPDATED = "2026-12-04";
/** Sales / situation batch ship — keep in sync when those pages revise. */
export const SALES_GUIDES_UPDATED = "2026-12-04";

/** Format ISO date as "December 4, 2026". */
export function formatUpdatedDate(isoDate: string): string {
  const date = new Date(`${isoDate}T12:00:00Z`);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function updatedLabel(isoDate: string = SITE_CONTENT_UPDATED): string {
  return `Updated ${formatUpdatedDate(isoDate)}`;
}
