const CANONICAL_ORIGIN = "https://www.glowguide.love";

export function siteOrigin(): string {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL || CANONICAL_ORIGIN).replace(/\/$/, "");
  try {
    const url = new URL(raw);
    if (url.hostname === "glowguide.love" || url.hostname === "www.glowguide.love") {
      return CANONICAL_ORIGIN;
    }
  } catch {
    return CANONICAL_ORIGIN;
  }
  return raw;
}
