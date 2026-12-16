/** Holiday gift promo window — set SHOW_UNTIL in the past to hide sitewide. */
export const HOLIDAY_GIFT_BANNER_UNTIL = new Date("2027-01-01T00:00:00-05:00");

/** Lead the banner CTA to last-minute gifts through Christmas Day. */
export const LAST_MINUTE_GIFTS_UNTIL = new Date("2026-12-26T00:00:00-05:00");

export const LAST_MINUTE_GIFTS_HREF = "/guides/last-minute-skincare-gifts";

export const HOLIDAY_GIFT_GUIDES_HREF = "/guides#gift-guides";

export function showHolidayGiftBanner(now: Date = new Date()): boolean {
  return now.getTime() < HOLIDAY_GIFT_BANNER_UNTIL.getTime();
}

export function showLastMinuteGiftLead(now: Date = new Date()): boolean {
  return now.getTime() < LAST_MINUTE_GIFTS_UNTIL.getTime();
}

export function holidayGiftBannerPrimaryHref(now: Date = new Date()): string {
  return showLastMinuteGiftLead(now)
    ? LAST_MINUTE_GIFTS_HREF
    : HOLIDAY_GIFT_GUIDES_HREF;
}

export function holidayGiftBannerPrimaryLabel(now: Date = new Date()): string {
  return showLastMinuteGiftLead(now)
    ? "Last-minute gifts →"
    : "Browse gift guides →";
}
