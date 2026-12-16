import {
  formatUpdatedDate,
  publishedReviewedLabel,
  SITE_CONTENT_UPDATED,
} from "@/lib/content-dates";

type UpdatedDateProps = {
  /** @deprecated Prefer published/reviewed for honest per-page dates. */
  date?: string;
  published?: string;
  reviewed?: string;
  className?: string;
};

export default function UpdatedDate({
  date,
  published,
  reviewed,
  className = "mt-2 text-sm text-muted",
}: UpdatedDateProps) {
  if (published) {
    const label = publishedReviewedLabel(published, reviewed);
    const dateTime = reviewed ?? published;
    return (
      <p className={className}>
        <time dateTime={dateTime}>{label}</time>
      </p>
    );
  }

  const fallback = date ?? SITE_CONTENT_UPDATED;
  return (
    <p className={className}>
      <time dateTime={fallback}>Updated {formatUpdatedDate(fallback)}</time>
    </p>
  );
}
