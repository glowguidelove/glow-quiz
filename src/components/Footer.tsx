import Link from "next/link";
import BrandMark from "@/components/BrandMark";
import GlowResetSignup from "@/components/GlowResetSignup";

const SITE_LINKS = [
  { href: "/quiz", label: "Skin Quiz" },
  { href: "/guides", label: "Guides" },
  { href: "/brands", label: "Brands" },
  { href: "/dupes", label: "Dupes" },
  { href: "/ingredients", label: "Ingredients" },
  { href: "/routines", label: "Routines" },
  { href: "/tools", label: "Tools" },
  { href: "/embed", label: "Embed our tools" },
  { href: "/free-guide", label: "Free guide" },
  { href: "/about", label: "About" },
  { href: "/how-we-pick", label: "How we pick" },
  { href: "/contact", label: "Contact" },
  { href: "/affiliate-disclosure", label: "Affiliate disclosure" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
] as const;

const SOCIAL = [
  {
    href: "https://www.pinterest.com/glowguidelove/",
    label: "Pinterest",
  },
  {
    href: "https://www.youtube.com/@GlowGuideLove",
    label: "YouTube",
  },
  {
    href: "https://x.com/GlowGuideLove",
    label: "X",
  },
  {
    href: "https://bsky.app/profile/glowguide.bsky.social",
    label: "Bluesky",
  },
  {
    href: "https://medium.com/@glowguide",
    label: "Medium",
  },
  {
    href: "https://www.tumblr.com/glowguidelove",
    label: "Tumblr",
  },
  {
    href: "https://www.instagram.com/glowguidelove/",
    label: "Instagram",
  },
] as const;

export default function Footer() {
  return (
    <footer className="w-full border-t border-border mt-auto py-8 bg-white/50">
      <div className="max-w-5xl mx-auto px-4">
        <GlowResetSignup source="footer" compact />
        <div className="mt-8 flex flex-col gap-6">
          <div className="flex items-center gap-2">
            <BrandMark className="h-10 w-10" />
            <span className="text-sm font-medium text-foreground">GlowGuide</span>
          </div>

          <nav
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted"
            aria-label="Footer"
          >
            {SITE_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-primary-ink underline-offset-2 hover:underline transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <nav
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted"
            aria-label="Social"
          >
            {SOCIAL.map((item) => (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary-ink underline-offset-2 hover:underline transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-6 text-center space-y-1">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} GlowGuide.{" "}
            <Link
              href="/how-we-pick"
              className="underline underline-offset-2 hover:text-primary-ink"
            >
              How we pick
            </Link>
            {" · "}
            <Link
              href="/affiliate-disclosure"
              className="underline underline-offset-2 hover:text-primary-ink"
            >
              Affiliate disclosure
            </Link>
            : we earn commissions on qualifying purchases.
          </p>
          <p className="text-xs text-muted">
            Not medical advice. See{" "}
            <Link
              href="/terms"
              className="underline underline-offset-2 hover:text-primary-ink"
            >
              Terms
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
