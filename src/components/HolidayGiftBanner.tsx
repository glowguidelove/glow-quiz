import Link from "next/link";
import {
  holidayGiftBannerPrimaryHref,
  holidayGiftBannerPrimaryLabel,
  showHolidayGiftBanner,
  showLastMinuteGiftLead,
} from "@/lib/holiday";

export default function HolidayGiftBanner() {
  if (!showHolidayGiftBanner()) return null;

  const primaryHref = holidayGiftBannerPrimaryHref();
  const primaryLabel = holidayGiftBannerPrimaryLabel();
  const leadLastMinute = showLastMinuteGiftLead();

  return (
    <div className="w-full border-b border-primary/20 bg-primary-light/50">
      <div className="max-w-5xl mx-auto px-4 py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm">
        <p className="text-foreground/85">
          <span className="font-semibold text-primary-ink">Holiday gifts:</span>{" "}
          {leadLastMinute ? (
            <>
              <Link
                href="/guides/last-minute-skincare-gifts"
                className="font-semibold text-primary-ink underline underline-offset-2"
              >
                Last-minute skincare gifts
              </Link>{" "}
              that can still arrive before Christmas, plus stocking stuffers,
              luxury picks, and{" "}
            </>
          ) : (
            <>Stocking stuffers, luxury picks, and </>
          )}
          <Link
            href="/guides#sales-guides"
            className="font-semibold text-primary-ink underline underline-offset-2"
          >
            after-Christmas / Boxing Day sales planners
          </Link>
          .
        </p>
        <Link
          href={primaryHref}
          className="font-semibold text-primary-ink underline underline-offset-2 whitespace-nowrap"
        >
          {primaryLabel}
        </Link>
      </div>
    </div>
  );
}
