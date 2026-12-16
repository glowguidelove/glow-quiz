/**
 * Editorial date helpers for trust UI.
 * Prefer per-page published/reviewed dates from `src/data/page-dates.ts`.
 * SITE_CONTENT_UPDATED remains only as a last-resort fallback for pages
 * that still lack an entry (should be rare).
 */
export const SITE_CONTENT_UPDATED = "2026-12-14";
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

/** "Published X · Last reviewed Y" or just "Published X". */
export function publishedReviewedLabel(
  published: string,
  reviewed?: string,
): string {
  const pub = `Published ${formatUpdatedDate(published)}`;
  if (reviewed && reviewed !== published) {
    return `${pub} · Last reviewed ${formatUpdatedDate(reviewed)}`;
  }
  if (reviewed && reviewed === published) {
    return `${pub} · Last reviewed ${formatUpdatedDate(reviewed)}`;
  }
  return pub;
}
