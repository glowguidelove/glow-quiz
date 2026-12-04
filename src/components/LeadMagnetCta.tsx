import Link from "next/link";

type LeadMagnetCtaProps = {
  /** Where the primary button should send people who still need to sign up */
  href?: string;
  /** Compact variant for embedding under guide content */
  compact?: boolean;
};

export default function LeadMagnetCta({
  href = "/free-guide",
  compact = false,
}: LeadMagnetCtaProps) {
  return (
    <section
      className={
        compact
          ? "mt-8 p-5 rounded-2xl border border-border bg-card text-center"
          : "mt-12 p-6 sm:p-8 rounded-2xl border border-border bg-card text-center"
      }
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-primary-ink">
        Free printable
      </p>
      <h2
        className={
          compact
            ? "mt-2 text-lg font-bold text-foreground"
            : "mt-2 text-xl sm:text-2xl font-bold text-foreground"
        }
      >
        Your 7-Day Glow Reset
      </h2>
      <p
        className={
          compact
            ? "mt-2 text-sm text-muted max-w-md mx-auto"
            : "mt-3 text-sm sm:text-base text-muted max-w-lg mx-auto leading-relaxed"
        }
      >
        A simple one-week skincare reset PDF. Take the free quiz and leave your
        email — we send the guide with your routine notes.
      </p>
      <Link
        href={href}
        className="mt-5 inline-flex items-center px-6 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark transition-colors"
      >
        {href === "/quiz" ? "Take the quiz to get it" : "See the free guide"}
      </Link>
    </section>
  );
}
