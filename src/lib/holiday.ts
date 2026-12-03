/** Holiday gift promo window — set SHOW_UNTIL in the past to hide sitewide. */
export const HOLIDAY_GIFT_BANNER_UNTIL = new Date("2027-01-01T00:00:00-05:00");

export const HOLIDAY_GIFT_GUIDES_HREF = "/guides#gift-guides";

export function showHolidayGiftBanner(now: Date = new Date()): boolean {
  return now.getTime() < HOLIDAY_GIFT_BANNER_UNTIL.getTime();
}
