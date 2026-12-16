import type { Metadata } from "next";
import GuideVideoEmbed from "@/components/GuideVideoEmbed";
import Quiz from "@/components/Quiz";
import { getPageVideo } from "@/data/guide-videos";
import { siteOrigin } from "@/lib/site";

const SITE = siteOrigin();

export const metadata: Metadata = {
  title: "Skin Quiz — GlowGuide",
  description:
    "Answer 7 quick GlowGuide questions and get a personalized skincare routine matched to your skin type, concerns, and budget in about a minute.",
  alternates: {
    canonical: `${SITE}/quiz`,
  },
  openGraph: {
    title: "Free Skincare Quiz — GlowGuide",
    description:
      "Take our 60-second quiz to discover your perfect skincare routine. Personalized product recommendations for every skin type.",
    type: "website",
    url: `${SITE}/quiz`,
    siteName: "GlowGuide",
  },
};

export default function QuizPage() {
  const skinTypeVideo = getPageVideo("quiz");

  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-2xl mx-auto px-4 text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
          Find Your Perfect Skincare Routine
        </h1>
        <p className="mt-3 text-muted leading-relaxed">
          Our 7-question quiz analyzes your skin type, concerns, and budget to recommend 
          products that actually work for your skin. No account required—see your personalized 
          routine in 60 seconds.
        </p>
      </div>
      {skinTypeVideo && (
        <div className="max-w-2xl mx-auto px-4 mb-10 text-left">
          <GuideVideoEmbed
            video={skinTypeVideo}
            heading="Not sure of your skin type?"
            priority
          />
        </div>
      )}
      <Quiz />
    </section>
  );
}
