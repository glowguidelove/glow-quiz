import Link from "next/link";
import {
  HOLIDAY_GIFT_GUIDES_HREF,
  showHolidayGiftBanner,
} from "@/lib/holiday";

export default function HolidayGiftBanner() {
  if (!showHolidayGiftBanner()) return null;

  return (
    <div className="w-full border-b border-primary/20 bg-primary-light/50">
      <div className="max-w-5xl mx-auto px-4 py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm">
        <p className="text-foreground/85">
          <span className="font-semibold text-primary-ink">Holiday gifts:</span>{" "}
          Stocking stuffers, luxury picks, and{" "}
          <Link
            href="/guides#sales-guides"
            className="font-semibold text-primary-ink underline underline-offset-2"
          >
            after-Christmas / Boxing Day sales planners
          </Link>
          .
        </p>
        <Link
          href={HOLIDAY_GIFT_GUIDES_HREF}
          className="font-semibold text-primary-ink underline underline-offset-2 whitespace-nowrap"
        >
          Browse gift guides →
        </Link>
      </div>
    </div>
  );
}
