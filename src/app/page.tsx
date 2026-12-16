import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import HolidayGiftBanner from "@/components/HolidayGiftBanner";
import JsonLd from "@/components/JsonLd";
import { guides } from "@/data/guides";
import {
  faqPageSchema,
  organizationSchema,
  websiteSchema,
} from "@/lib/schema";
import { siteOrigin } from "@/lib/site";

const SITE = siteOrigin();

const HOME_TITLE = "GlowGuide — Find Your Perfect Skincare Routine";
const HOME_DESCRIPTION =
  "Take our 60-second skin quiz and get a personalized skincare routine matched to your skin type, concerns, and budget. Free, science-backed recommendations.";

export const metadata: Metadata = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: SITE,
  },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    type: "website",
    url: SITE,
    siteName: "GlowGuide",
    images: [
      {
        url: `${SITE}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "GlowGuide - Find Your Perfect Skincare Routine",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [`${SITE}/og-image.png`],
  },
};

const features = [
  { value: "7 Questions", label: "Quick Quiz" },
  { value: "100%", label: "Free Forever" },
  { value: "Brand Independent", label: "Honest Recs" },
];

const steps = [
  {
    number: "01",
    title: "Take the Quiz",
    description: "Take the free 60-second GlowGuide skin quiz for a personalized routine matched to your skin type, concerns, and budget \u2014 no account required.",
  },
  {
    number: "02",
    title: "Get Matched",
    description: "Our algorithm analyzes your profile and matches you with the right products.",
  },
  {
    number: "03",
    title: "Glow Up",
    description: "Follow your personalized routine and watch your skin transform.",
  },
];

const brands = [
  "Paula's Choice",
  "The Ordinary",
  "Neutrogena",
  "La Roche-Posay",
  "EltaMD",
  "TULA",
];

const howItHelps = [
  {
    icon: "🎯",
    title: "Matched to Your Skin",
    description: "The quiz analyzes your skin type, concerns, sensitivity level, and budget to recommend products that fit your specific needs.",
    color: "bg-rose-100 text-rose-600",
  },
  {
    icon: "🔬",
    title: "Ingredient-Focused",
    description: "We prioritize products with proven active ingredients backed by research, not marketing claims or packaging.",
    color: "bg-violet-100 text-violet-600",
  },
  {
    icon: "🛡️",
    title: "Brand Independent",
    description: "Unlike brand-owned quizzes, we recommend across 10+ trusted brands to find what works best for your skin.",
    color: "bg-amber-100 text-amber-600",
  },
];

const faqs = [
  {
    q: "Is this really free?",
    a: "Yes, 100% free. You take the quiz, we show you product recommendations. We earn a small affiliate commission if you purchase through our links, but you never pay extra.",
  },
  {
    q: "How do you choose the products you recommend?",
    a: "We curate products based on ingredient research, formulation quality, and user reviews across multiple sources. We match them to your specific skin type, concerns, sensitivity level, and budget.",
  },
  {
    q: "Do I need to create an account?",
    a: "No account required. You can take the quiz and see your results immediately. We only ask for an email if you want your routine saved and weekly skincare tips — and you can skip that too.",
  },
  {
    q: "How is this different from other skincare quizzes?",
    a: "Most quizzes are made by single brands to sell their own products. We're brand-independent and recommend across 10+ trusted brands to find what actually works best for your skin, not what makes one company the most money.",
  },
  {
    q: "Can I retake the quiz if my skin changes?",
    a: "Absolutely. Your skin changes with seasons, age, and lifestyle. Retake the quiz anytime to get updated recommendations.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      <HolidayGiftBanner />
      {/* Hero — copy + CTA first on mobile so the quiz button stays above the fold */}
      <section className="relative overflow-hidden py-12 sm:py-20 lg:py-24 px-4">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(242,209,220,0.65),_transparent_55%),radial-gradient(ellipse_at_bottom_left,_rgba(232,217,184,0.45),_transparent_50%)]"
          aria-hidden
        />
        <div className="relative max-w-5xl mx-auto grid lg:grid-cols-[1.05fr_0.95fr] gap-8 lg:gap-14 items-center">
          <div className="text-center lg:text-left order-1">
            <p className="text-sm font-semibold text-primary-ink mb-3 sm:mb-4">
              Personalized skincare in 60 seconds
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight tracking-tight">
              <span className="block text-primary-ink mb-2 text-3xl sm:text-4xl lg:text-5xl tracking-tight">
                GlowGuide
              </span>
              Find Your Perfect Skincare Routine
            </h1>
            <p className="mt-4 sm:mt-6 text-lg sm:text-xl text-muted max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Stop guessing which products to buy. Take our quick skin quiz and
              get a personalized routine matched to your skin type, concerns, and
              budget.
            </p>
            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-4">
              <Link
                href="/quiz"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-primary text-white text-lg font-semibold hover:bg-primary-dark transition-all shadow-lg hover:shadow-xl hover:scale-[1.02]"
              >
                Take the Free Quiz
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                  />
                </svg>
              </Link>
              <span className="text-sm text-muted self-center">
                No signup required to start
              </span>
            </div>
          </div>

          <div className="order-2 mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none">
            <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-[#FFF9F5] shadow-[0_18px_40px_-24px_rgba(154,63,88,0.45)] ring-1 ring-primary/15">
              <Image
                src="/images/hero/woman-serum-1280.webp"
                alt="Illustration of a woman with glowing skin holding a serum bottle"
                width={1280}
                height={1280}
                priority
                fetchPriority="high"
                sizes="(max-width: 640px) 88vw, (max-width: 1024px) 420px, 480px"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Strip */}
      <section className="py-8 border-y border-border bg-white/50">
        <div className="max-w-4xl mx-auto px-4 flex flex-wrap justify-center gap-12">
          {features.map((feature) => (
            <div key={feature.label} className="text-center">
              <p className="text-2xl sm:text-3xl font-bold text-foreground">
                {feature.value}
              </p>
              <p className="text-sm text-muted mt-1">{feature.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Trusted Brands */}
      <section className="py-10 px-4">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-muted mb-6">
          We recommend products from trusted brands
        </p>
        <div className="max-w-3xl mx-auto flex flex-wrap justify-center gap-x-10 gap-y-4">
          {brands.map((brand) => (
            <span
              key={brand}
              className="text-sm font-semibold text-muted whitespace-nowrap"
            >
              {brand}
            </span>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-foreground">
            How It Works
          </h2>
          <p className="mt-3 text-center text-muted text-lg">
            Three simple steps to your best skin ever.
          </p>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div
                key={step.number}
                className="relative p-6 rounded-2xl bg-card border border-border hover:shadow-md transition-shadow"
              >
                <span className="text-4xl font-black text-muted">
                  {step.number}
                </span>
                <h3 className="mt-3 text-lg font-bold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How GlowGuide Helps */}
      <section className="py-20 px-4 bg-white/50 border-y border-border">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-foreground">
            How GlowGuide Helps
          </h2>
          <p className="mt-3 text-center text-muted text-lg">
            Evidence-based recommendations, not marketing hype.
          </p>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            {howItHelps.map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-card border border-border"
              >
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${item.color} mb-4`}
                >
                  {item.icon}
                </div>
                <h3 className="font-bold text-lg text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-foreground/80 leading-relaxed text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-white/40">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-foreground">
            Read the routine, then shop it
          </h2>
          <p className="mt-3 text-center text-muted text-lg max-w-2xl mx-auto">
            Buyer guides and routines for acne, dry skin, sensitivity, dark
            spots, and more — then take the quiz to shop a matched list.
          </p>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {guides
              .filter((guide) =>
                [
                  "skincare-routine-order",
                  "best-eye-cream-for-dark-circles",
                  "best-hyaluronic-acid-serum",
                  "best-cleanser-for-dry-skin",
                  "best-glycolic-acid-toner-for-beginners",
                  "best-benzoyl-peroxide-cleanser-for-beginners",
                  "best-retinol-for-beginners",
                  "acne-skincare-routine",
                ].includes(guide.slug),
              )
              .map((guide) => (
                <Link
                  key={guide.slug}
                  href={`/guides/${guide.slug}`}
                  className="p-5 rounded-2xl bg-card border border-border hover:border-primary/40 transition-colors"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary-ink">
                    {guide.eyebrow}
                  </p>
                  <h3 className="mt-2 font-bold text-foreground">
                    {guide.title}
                  </h3>
                </Link>
              ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/guides"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary-ink hover:underline"
            >
              Browse all guides
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-foreground">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-center text-muted text-lg">
            Everything you need to know before you start.
          </p>

          <div className="mt-14 space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group p-5 rounded-2xl bg-card border border-border hover:shadow-sm transition-shadow"
              >
                <summary className="flex items-center justify-between cursor-pointer text-foreground font-semibold list-none">
                  {faq.q}
                  <svg
                    className="w-5 h-5 text-muted flex-shrink-0 transition-transform group-open:rotate-180"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                  </svg>
                </summary>
                <p className="mt-3 text-sm text-muted leading-relaxed">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>

        <JsonLd
          data={[
            websiteSchema(),
            organizationSchema(),
            faqPageSchema(
              faqs.map((faq) => ({ question: faq.q, answer: faq.a })),
            ),
          ]}
        />
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Ready to Find Your Routine?
          </h2>
          <p className="mt-4 text-lg text-muted">
            It takes 60 seconds and it&apos;s completely free. No signup required.
          </p>
          <Link
            href="/quiz"
            className="mt-8 inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-primary text-white text-lg font-semibold hover:bg-primary-dark transition-all shadow-lg hover:shadow-xl hover:scale-[1.02]"
          >
            Start the Quiz
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
              />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
}
