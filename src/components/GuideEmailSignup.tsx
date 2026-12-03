"use client";

import GlowResetSignup from "@/components/GlowResetSignup";

interface GuideEmailSignupProps {
  guideSlug: string;
  fallbackRoutineId?: string;
}

/** End-of-guide email capture — same Kit path as the quiz. */
export default function GuideEmailSignup({
  guideSlug,
  fallbackRoutineId,
}: GuideEmailSignupProps) {
  return (
    <GlowResetSignup
      source="guide-end"
      guideSlug={guideSlug}
      fallbackRoutineId={fallbackRoutineId}
    />
  );
}
