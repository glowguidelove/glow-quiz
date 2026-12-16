/**
 * Published GlowGuide YouTube Shorts mapped to matching guide / tool / page keys.
 * Only live public Shorts — do not add still-scheduled videos here.
 */

export type GuideVideo = {
  videoId: string;
  title: string;
  description: string;
  /** ISO-8601 upload datetime */
  uploadDate: string;
  thumbnailUrl: string;
  embedUrl: string;
  contentUrl: string;
};

function shortVideo(params: {
  videoId: string;
  title: string;
  description: string;
  uploadDate: string;
}): GuideVideo {
  const { videoId, title, description, uploadDate } = params;
  return {
    videoId,
    title,
    description,
    uploadDate,
    thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}`,
    contentUrl: `https://www.youtube.com/shorts/${videoId}`,
  };
}

/**
 * Guide slug → published Short.
 * Every key must exist in `src/data/guides.ts`.
 */
export const guideVideos: Record<string, GuideVideo> = {
  "skincare-routine-order": shortVideo({
    videoId: "FlENoYhaC-s",
    title: "Skincare Routine Order: Morning vs Night",
    description:
      "A quick GlowGuide breakdown of morning vs night skincare order — what to apply first, what to save for PM, and why sequence matters.",
    uploadDate: "2026-12-03T17:00:11+00:00",
  }),
  "vitamin-c-vs-niacinamide-for-dull-skin": shortVideo({
    videoId: "sPF6CvN8-lw",
    title: "Niacinamide vs Vitamin C for Dull Skin",
    description:
      "GlowGuide compares niacinamide and vitamin C for dull skin — who each suits, how to choose one first, and how to keep the routine simple.",
    uploadDate: "2026-12-05T17:00:05+00:00",
  }),
  "oily-skin-routine": shortVideo({
    videoId: "kL8_2iRybkk",
    title: "Oily Skin Routine: Why Washing Harder Backfires",
    description:
      "Why scrubbing oily skin harder often makes shine and breakouts worse, and the gentler GlowGuide oily-skin routine approach that works better.",
    uploadDate: "2026-12-06T17:00:13+00:00",
  }),
  "retinol-routine-for-beginners": shortVideo({
    videoId: "P1FhTGZFFG4",
    title: "How to Start Retinol (Beginner Routine)",
    description:
      "How to start retinol as a beginner — slow frequency, moisturizer buffer, and a short GlowGuide routine that reduces peel and panic.",
    uploadDate: "2026-12-07T17:00:21+00:00",
  }),
  "best-sunscreen-for-acne-prone-skin": shortVideo({
    videoId: "YDVPv_8mcpw",
    title: "Sunscreen Myths for Breakout-Prone Skin",
    description:
      "Common sunscreen myths for breakout-prone skin, and how GlowGuide picks a face SPF you will actually wear without clogging the routine.",
    uploadDate: "2026-12-08T17:00:37+00:00",
  }),
  "niacinamide-routine": shortVideo({
    videoId: "fNZuTqwMPaQ",
    title: "Niacinamide Basics: How to Use It",
    description:
      "Niacinamide basics from GlowGuide — when to apply it, how often, and how it fits into a simple morning and night routine.",
    uploadDate: "2026-12-09T17:00:11+00:00",
  }),
  "how-to-calm-irritated-red-skin": shortVideo({
    videoId: "SkFv3Yzczm0",
    title: "How to Calm Irritated Red Skin: A Simple Plan",
    description:
      "A simple GlowGuide plan to calm irritated red skin — what to pause, what to keep, and how to rebuild comfort without stacking actives.",
    uploadDate: "2026-12-10T17:00:02+00:00",
  }),
  "dehydrated-oily-skin-routine": shortVideo({
    videoId: "DMeD4kTAIYc",
    title: "Oily but Tight? Dehydrated Skin Explained",
    description:
      "Why skin can feel oily and tight at once, what dehydrated oily skin means, and the GlowGuide fix that stops the wash-and-strip cycle.",
    uploadDate: "2026-12-11T17:00:28+00:00",
  }),
  "how-to-patch-test-skincare": shortVideo({
    videoId: "UDX_0oHR1L4",
    title: "How to Patch Test Skincare Products",
    description:
      "How to patch test skincare products the GlowGuide way before putting a new formula on your whole face.",
    uploadDate: "2026-12-12T17:00:39+00:00",
  }),
};

/**
 * Ingredient-checker pair slug → Short (when the topic matches a pair page
 * instead of — or as well as — a guide).
 */
export const toolPairVideos: Record<string, GuideVideo> = {
  "retinol-and-vitamin-c": shortVideo({
    videoId: "uTO_MU6EnC0",
    title: "Can You Use Retinol and Vitamin C Together?",
    description:
      "Can you use retinol and vitamin C together? GlowGuide explains the conservative timing approach so beginners avoid irritation.",
    uploadDate: "2026-12-02T23:10:59+00:00",
  }),
};

/**
 * Non-guide page keys (e.g. quiz) for Shorts without a dedicated guide slug.
 * "How to Tell Your Skin Type in 30 Seconds" maps to the skin quiz.
 */
export const pageVideos: Record<string, GuideVideo> = {
  quiz: shortVideo({
    videoId: "RGeGD8wEzu8",
    title: "How to Tell Your Skin Type in 30 Seconds",
    description:
      "A 30-second GlowGuide check for oily, dry, combination, normal, or sensitive skin — then take the quiz for a matched routine.",
    uploadDate: "2026-12-04T17:00:31+00:00",
  }),
};

export function getGuideVideo(slug: string): GuideVideo | undefined {
  return guideVideos[slug];
}

export function getToolPairVideo(pairSlug: string): GuideVideo | undefined {
  return toolPairVideos[pairSlug];
}

export function getPageVideo(pageKey: string): GuideVideo | undefined {
  return pageVideos[pageKey];
}
