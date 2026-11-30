export interface GuideRoutineLink {
  id: string;
  title: string;
  blurb: string;
}

export interface GuideSection {
  heading: string;
  paragraphs: string[];
}

export interface Guide {
  slug: string;
  title: string;
  description: string;
  eyebrow: string;
  intro: string;
  sections: GuideSection[];
  routines: GuideRoutineLink[];
}

export const guides: Guide[] = [
  {
    slug: "acne-skincare-routine",
    title: "A simple skincare routine for acne-prone skin",
    description:
      "How to order a cleanser, treatment, moisturizer, and sunscreen when you get breakouts — plus two ready-made routines.",
    eyebrow: "Acne",
    intro:
      "Breakouts get worse when a routine strips the skin and then piles on heavy cream to compensate. The useful version is short: one cleanser, one leave-on exfoliant, a light moisturizer, and sunscreen every morning.",
    sections: [
      {
        heading: "What to use, in order",
        paragraphs: [
          "Morning: rinse or use a gentle cleanser, apply a niacinamide serum if oil and pores are the main issue, then an oil-free moisturizer and a sunscreen that does not clog pores. Sunscreen matters because many acne treatments make skin more sensitive to the sun.",
          "Night: cleanse, then a leave-on salicylic acid (BHA) treatment a few nights a week. Salicylic acid dissolves oil inside the pore. If your face stings or flakes, drop back to every other night and keep the moisturizer.",
          "Skip physical scrubs and stacking several strong acids on the same night. One active, used consistently, beats a 10-step shelf.",
        ],
      },
      {
        heading: "When this is not enough",
        paragraphs: [
          "Painful cysts, scarring, or acne that has not moved after a couple of months of a consistent routine are reasons to see a dermatologist. A quiz can match over-the-counter products. It cannot diagnose your skin.",
        ],
      },
    ],
    routines: [
      {
        id: "oily-acne-clinical-budget",
        title: "The Breakout Fighter",
        blurb: "Salicylic acid, niacinamide, an oil-free moisturizer, and a lightweight SPF.",
      },
      {
        id: "oily-acne-clean-budget",
        title: "The Gentle Clarifier",
        blurb: "A milder breakout routine if fragrance-heavy or harsh formulas bother you.",
      },
    ],
  },
  {
    slug: "dry-skin-routine",
    title: "A skincare routine for dry, tight skin",
    description:
      "How to stop the tight feeling after washing, and which steps actually hold water in dry skin.",
    eyebrow: "Dry skin",
    intro:
      "Dry skin is usually a barrier problem. Foaming cleansers and skipping moisturizer make it worse. The routine that helps is boring: a milky cleanser, a hydrating serum, a cream that seals water in, and sunscreen that is not a matte alcohol spray.",
    sections: [
      {
        heading: "Morning and night",
        paragraphs: [
          "Cleanse once at night to remove sunscreen and the day. In the morning, a water rinse is enough for many people with dry skin. Pat dry. Do not rub until the face feels squeaky.",
          "Put a hydrating serum on damp skin, then a cream. If you use a retinoid or vitamin C, that goes before the cream, at the time of day that product is meant for. Retinoids are a night step. Start twice a week.",
          "If cheeks flake, the first thing to change is the cleanser, not to add another acid.",
        ],
      },
    ],
    routines: [
      {
        id: "dry-aging-clean-mid",
        title: "The Nourishing Glow",
        blurb: "A gentler dry-skin routine with a retinol alternative and a richer cream.",
      },
      {
        id: "dry-aging-clinical-premium",
        title: "The Age-Defying Ritual",
        blurb: "Vitamin C, retinol, and a heavier cream when dryness and lines are both the goal.",
      },
    ],
  },
  {
    slug: "sensitive-skin-routine",
    title: "A skincare routine for skin that reacts easily",
    description:
      "A short routine for redness and stingy products, built around mineral sunscreen and one calming active.",
    eyebrow: "Sensitive skin",
    intro:
      "Reactive skin does better with fewer products, not a longer list of soothing serums. Fragrance, essential oils, and strong acids are the usual triggers. Start with a cleanser that does not foam hard, a simple moisturizer, and a mineral sunscreen.",
    sections: [
      {
        heading: "How to add anything new",
        paragraphs: [
          "Add one new product at a time and give it a week. If you add three things on Monday, you will not know which one caused the flush on Thursday.",
          "Niacinamide at a modest strength is a reasonable first treatment for redness. Strong retinoids, high-percentage vitamin C, and physical scrubs can wait.",
          "Mineral sunscreens (zinc oxide, titanium dioxide) are the safer default if chemical filters sting. A white cast is annoying. A broken barrier is worse.",
        ],
      },
    ],
    routines: [
      {
        id: "sensitive-redness-clean",
        title: "The Calm Restore",
        blurb: "A short redness routine with a mineral sunscreen and a light moisturizer.",
      },
    ],
  },
  {
    slug: "dark-spots-routine",
    title: "A skincare routine for dark spots",
    description:
      "Why sunscreen does more for dark spots than another brightening serum, and a routine that uses both.",
    eyebrow: "Dark spots",
    intro:
      "Dark spots fade slowly, and they come back if the skin keeps getting UV. A brightening serum without daily sunscreen is how people spend a year seeing no change. The routine is sunscreen every morning, a pigment-focused serum, and patience measured in weeks.",
    sections: [
      {
        heading: "What actually moves the needle",
        paragraphs: [
          "Wear a broad-spectrum SPF 30 or higher on the face every day you go outside, including cloudy days and errands. Reapply if you are outside for hours. This is the step that keeps new spots from forming while older ones fade.",
          "Ingredients with a track record for uneven tone include vitamin C, azelaic acid, and alpha arbutin. Use one, not all three at full strength on night one.",
          "Spots that are new, irregular, or changing shape should be looked at by a dermatologist before you try to bleach them at home.",
        ],
      },
    ],
    routines: [
      {
        id: "any-darkspots-clinical",
        title: "The Spot Eraser",
        blurb: "A brightening routine paired with a daily sunscreen.",
      },
    ],
  },
  {
    slug: "drugstore-skincare-routine",
    title: "A skincare routine under $50",
    description:
      "A four-step routine that stays around fifty dollars, using straightforward formulas instead of a luxury jar.",
    eyebrow: "Budget",
    intro:
      "A useful routine does not need a $150 serum. Cleanser, one treatment, moisturizer, and sunscreen cover almost everyone. The Ordinary and a basic facial sunscreen can land the whole set near $50 if you are not chasing a specific luxury texture.",
    sections: [
      {
        heading: "Where to spend and where to save",
        paragraphs: [
          "Spend attention on sunscreen and the one treatment that matches your concern (niacinamide for oil and pores, a retinoid alternative if you want smoother texture and your skin is not irritated). The cleanser and moisturizer can be simple.",
          "Buying backups of five serums is how a budget routine stops being a budget. Finish the bottle you opened.",
        ],
      },
    ],
    routines: [
      {
        id: "any-any-budget",
        title: "The Smart Start",
        blurb: "Cleanser, niacinamide, moisturizer, and a daily SPF, priced as a starter set.",
      },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}
