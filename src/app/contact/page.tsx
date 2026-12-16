import type { Metadata } from "next";
import Link from "next/link";
import { siteOrigin } from "@/lib/site";

const SITE = siteOrigin();

export const metadata: Metadata = {
  title: "Contact — GlowGuide",
  description:
    "Contact the GlowGuide team about guide corrections, affiliate questions, or partnership ideas. We read every note and reply when a response is needed.",
  alternates: { canonical: `${SITE}/contact` },
  openGraph: {
    title: "Contact — GlowGuide",
    description:
      "Reach GlowGuide by email for general questions or privacy requests.",
    type: "website",
    url: `${SITE}/contact`,
    siteName: "GlowGuide",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact — GlowGuide",
    description:
      "Reach GlowGuide by email for general questions or privacy requests.",
  },
};

export default function ContactPage() {
  return (
    <section className="py-16 sm:py-20 px-4">
      <div className="max-w-2xl mx-auto">
        <p className="text-sm font-semibold text-primary-ink">Contact</p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
          Contact GlowGuide
        </h1>
        <p className="mt-4 text-lg text-muted leading-relaxed">
          We read every message. Email is the only contact option — no contact
          form, and no phone support.
        </p>

        <div className="mt-10 space-y-6">
          <div className="p-5 rounded-2xl border border-border bg-card">
            <h2 className="text-lg font-bold text-foreground">General questions</h2>
            <p className="mt-2 text-foreground/80 leading-relaxed">
              Product picks, quiz feedback, partnerships, or anything else about
              the site.
            </p>
            <a
              href="mailto:hello@glowguide.love"
              className="mt-3 inline-flex font-semibold text-primary-ink underline underline-offset-2"
            >
              hello@glowguide.love
            </a>
          </div>

          <div className="p-5 rounded-2xl border border-border bg-card">
            <h2 className="text-lg font-bold text-foreground">Privacy requests</h2>
            <p className="mt-2 text-foreground/80 leading-relaxed">
              Access, deletion, or questions about how we handle data. See our{" "}
              <Link
                href="/privacy"
                className="font-semibold text-primary-ink underline underline-offset-2"
              >
                Privacy Policy
              </Link>
              .
            </p>
            <a
              href="mailto:privacy@glowguide.love"
              className="mt-3 inline-flex font-semibold text-primary-ink underline underline-offset-2"
            >
              privacy@glowguide.love
            </a>
          </div>
        </div>

        <p className="mt-10 text-sm text-muted leading-relaxed">
          GlowGuide provides general skincare information, not medical advice.
          For skin conditions or treatment decisions, talk with a qualified
          clinician.
        </p>
      </div>
    </section>
  );
}
