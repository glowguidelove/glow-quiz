import type { Metadata } from "next";
import Link from "next/link";
import GuideVideoEmbed from "@/components/GuideVideoEmbed";
import JsonLd from "@/components/JsonLd";
import Quiz from "@/components/Quiz";
import { getPageVideo } from "@/data/guide-videos";
import {
  breadcrumbListSchema,
  faqPageSchema,
  webApplicationSchema,
} from "@/lib/schema";
import { siteOrigin } from "@/lib/site";

const SITE = siteOrigin();

const FAQS = [
  {
    question: "How long does the quiz take?",
    answer:
      "About a minute. Seven short questions cover skin type, main concern, sensitivity, age range, current routine, ingredient preference, and monthly budget — then you see a matched AM/PM routine.",
  },
  {
    question: "Do I need an account?",
    answer:
      "No. The quiz is free without sign-up. Answers stay in your browser so you can finish later if you leave mid-quiz.",
  },
  {
    question: "Can I use it if I have sensitive or acne-prone skin?",
    answer:
      "Yes. You can mark sensitivity and pick acne, redness, or other concerns. Results lean gentler when your skin reacts easily. For severe cystic acne, open sores, or a hard flare of a diagnosed condition, talk with a dermatologist before strong actives.",
  },
  {
    question: "How are product recommendations chosen?",
    answer:
      "We match your answers to pre-built routines by skin type, concern, sensitivity, and budget. Picks follow our editorial rules on ingredients, formula, fragrance, price, and US/Canada availability — not paid ranking slots.",
  },
  {
    question: "Can I check if my current products conflict?",
    answer:
      "Yes. Use the ingredient conflict checker for common actives, or paste a full label into the pore-clogging ingredient checker. Both are free and need no account.",
  },
  {
    question: "Is this medical advice?",
    answer:
      "No. GlowGuide is educational guidance for a basic over-the-counter routine. It does not diagnose skin disease, prescribe medication, or replace care from a clinician.",
  },
];

export const metadata: Metadata = {
  title: "Free Skincare Routine Quiz — GlowGuide",
  description:
    "Take GlowGuide's free skin type quiz: seven questions, no account, then a simple AM/PM routine with step order and budget-friendly product options.",
  alternates: {
    canonical: `${SITE}/quiz`,
  },
  openGraph: {
    title: "Free Skincare Routine Quiz — GlowGuide",
    description:
      "Seven questions. A personalized AM/PM routine in about a minute — free, no account required.",
    type: "website",
    url: `${SITE}/quiz`,
    siteName: "GlowGuide",
  },
};

export default function QuizPage() {
  const skinTypeVideo = getPageVideo("quiz");

  return (
    <section className="py-12 sm:py-16">
      <JsonLd
        data={[
          breadcrumbListSchema([
            { name: "Home", path: "/" },
            { name: "Skin quiz", path: "/quiz" },
          ]),
          webApplicationSchema({
            name: "GlowGuide Free Skincare Routine Quiz",
            description:
              "Free skin type and routine quiz that recommends a simple AM/PM skincare routine matched to your concerns and budget.",
            path: "/quiz",
          }),
          faqPageSchema(FAQS),
        ]}
      />

      <div className="max-w-2xl mx-auto px-4 text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
          Free skincare routine quiz
        </h1>
        <p className="mt-3 text-muted leading-relaxed">
          Seven questions on skin type, concern, sensitivity, and budget. Get a
          simple AM/PM routine in about a minute — no account required.
        </p>
      </div>

      <Quiz />

      <div className="max-w-2xl mx-auto px-4 mt-16 text-left space-y-12">
        <section>
          <h2 className="text-2xl font-bold text-foreground">
            How the GlowGuide routine quiz works
          </h2>
          <p className="mt-3 text-foreground/80 leading-relaxed">
            The quiz asks the basics that change which products make sense: your
            skin type, your main concern (acne, aging, dark spots, redness, or
            dullness), how sensitive your skin is, your age range, what you
            already use, whether you prefer cleaner or more clinical formulas,
            and a monthly budget band.
          </p>
          <p className="mt-3 text-foreground/80 leading-relaxed">
            You get a matched morning and night routine with clear step order
            (cleanser through sunscreen), short notes on pairing actives, and
            product options across budget levels. No paywall and no email gate
            before results. For the editorial rules behind those picks, read{" "}
            <Link
              href="/how-we-pick"
              className="font-semibold text-primary-ink hover:underline"
            >
              how we pick products
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-foreground">
            Who this quiz is for (and when to see a dermatologist)
          </h2>
          <p className="mt-3 text-foreground/80 leading-relaxed">
            This quiz helps you build a basic daily routine with common
            over-the-counter steps — cleanser, treatment, moisturizer, and
            sunscreen — matched to everyday concerns. It is a starting point if
            you are overwhelmed by shelves or rebuilding after a routine that
            stopped working.
          </p>
          <p className="mt-3 text-foreground/80 leading-relaxed">
            It is not medical advice. See a dermatologist for severe or scarring
            acne, eczema flares, suspected infection, sudden rashes, or anything
            that needs a prescription. If a product burns, swells, or leaves an
            open wound, stop and get professional care. GlowGuide does not
            diagnose conditions or replace clinical judgment.
          </p>
        </section>

        {skinTypeVideo && (
          <GuideVideoEmbed
            video={skinTypeVideo}
            heading="Not sure of your skin type?"
          />
        )}

        <section>
          <h2 className="text-2xl font-bold text-foreground">
            Useful tools and guides next
          </h2>
          <p className="mt-3 text-foreground/80 leading-relaxed">
            Already own products? Check layering with the{" "}
            <Link
              href="/tools/ingredient-checker"
              className="font-semibold text-primary-ink hover:underline"
            >
              ingredient conflict checker
            </Link>{" "}
            or paste a label into the{" "}
            <Link
              href="/tools/pore-clogging-checker"
              className="font-semibold text-primary-ink hover:underline"
            >
              pore-clogging ingredient checker
            </Link>
            . Looking for cheaper swaps? Browse{" "}
            <Link
              href="/dupes"
              className="font-semibold text-primary-ink hover:underline"
            >
              drugstore dupes
            </Link>
            .
          </p>
          <ul className="mt-4 space-y-2 text-foreground/80">
            <li>
              <Link
                href="/guides/acne-skincare-routine"
                className="font-semibold text-primary-ink hover:underline"
              >
                Skincare routine for acne-prone skin
              </Link>
              {" — "}
              a short AM/PM plan for clogged pores and everyday pimples.
            </li>
            <li>
              <Link
                href="/guides/best-the-ordinary-products-for-hyperpigmentation"
                className="font-semibold text-primary-ink hover:underline"
              >
                Best The Ordinary for hyperpigmentation
              </Link>
              {" — "}
              budget tone and dark-mark options in a short stack.
            </li>
            <li>
              <Link
                href="/guides/best-la-roche-posay-products-for-rosacea"
                className="font-semibold text-primary-ink hover:underline"
              >
                La Roche-Posay for rosacea
              </Link>
              {" — "}
              Toleriane basics when flushing and triggers lead.
            </li>
            <li>
              <Link
                href="/guides/skincare-routine-in-your-40s"
                className="font-semibold text-primary-ink hover:underline"
              >
                Skincare routine for your 40s
              </Link>
              {" — "}
              SPF, barrier cream, and a slow retinoid for that decade.
            </li>
            <li>
              <Link
                href="/guides/skincare-routine-for-men"
                className="font-semibold text-primary-ink hover:underline"
              >
                Simple skincare routine for men
              </Link>
              {" — "}
              cleanser, moisturizer, and facial SPF without a ten-step shelf.
            </li>
            <li>
              <Link
                href="/guides/retinol-routine-for-beginners"
                className="font-semibold text-primary-ink hover:underline"
              >
                Retinol routine for beginners
              </Link>
              {" — "}
              pacing, buffer nights, and sunscreen habits before you ramp up.
            </li>
          </ul>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Prefer browsing first? See all{" "}
            <Link
              href="/tools"
              className="font-semibold text-primary-ink hover:underline"
            >
              free skincare tools
            </Link>{" "}
            or the{" "}
            <Link
              href="/guides"
              className="font-semibold text-primary-ink hover:underline"
            >
              guides library
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-foreground">FAQ</h2>
          <dl className="mt-5 space-y-5">
            {FAQS.map((faq) => (
              <div key={faq.question}>
                <dt className="font-semibold text-foreground">{faq.question}</dt>
                <dd className="mt-1 text-sm text-foreground/80 leading-relaxed">
                  {faq.answer}
                  {faq.question === "How are product recommendations chosen?" ? (
                    <>
                      {" "}
                      <Link
                        href="/how-we-pick"
                        className="font-semibold text-primary-ink hover:underline"
                      >
                        Read the full policy
                      </Link>
                      .
                    </>
                  ) : null}
                  {faq.question ===
                  "Can I check if my current products conflict?" ? (
                    <>
                      {" "}
                      <Link
                        href="/tools/ingredient-checker"
                        className="font-semibold text-primary-ink hover:underline"
                      >
                        Open the conflict checker
                      </Link>
                      {" · "}
                      <Link
                        href="/tools/pore-clogging-checker"
                        className="font-semibold text-primary-ink hover:underline"
                      >
                        Open the pore-clogging checker
                      </Link>
                      .
                    </>
                  ) : null}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <p className="text-xs text-muted leading-relaxed">
          Educational guidance only. Not a diagnosis, prescription, or
          substitute for professional care. Product links may be affiliate
          links; see{" "}
          <Link href="/how-we-pick" className="underline hover:text-primary-ink">
            how we pick products
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
