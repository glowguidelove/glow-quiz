import { formatUpdatedDate, SITE_CONTENT_UPDATED } from "@/lib/content-dates";

export default function UpdatedDate({
  date = SITE_CONTENT_UPDATED,
  className = "mt-2 text-sm text-muted",
}: {
  date?: string;
  className?: string;
}) {
  return (
    <p className={className}>
      <time dateTime={date}>Updated {formatUpdatedDate(date)}</time>
    </p>
  );
}
