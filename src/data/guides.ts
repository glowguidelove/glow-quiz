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
    slug: "skincare-routine-order",
    title: "What order to apply skincare",
    description:
      "The morning and night order for cleanser, serum, moisturizer, and sunscreen, and where a retinoid fits if you are just starting.",
    eyebrow: "Routine order",
    intro:
      "Skincare works when the thin, watery steps go on first and the creams go on last. Sunscreen is the last step in the morning. Most irritation comes from using two strong treatments on the same night, not from getting the order slightly wrong.",
    sections: [
      {
        heading: "Morning order",
        paragraphs: [
          "Cleanser first, or just a water rinse if your skin is dry and you cleansed well the night before. Pat dry. Do not rub until the face feels squeaky.",
          "A treatment serum goes on next, if you use one. Vitamin C or niacinamide belongs here. If you are new, pick one. You do not need both on day one.",
          "Moisturizer third. Skipping it does not make oily skin less oily. It makes the sunscreen pill or sting.",
          "Sunscreen last, on the whole face, including the nose and hairline. Makeup goes over it. Do not put moisturizer on top of sunscreen.",
        ],
      },
      {
        heading: "Night order",
        paragraphs: [
          "Cleanse once to take off sunscreen and the day. A second cleanse is only useful if you wore a water-resistant sunscreen or long-wear makeup and the first pass did not remove it.",
          "Treatment goes on next, before moisturizer. A retinoid or a leave-on exfoliant, such as salicylic acid, is the usual choice. Use one of those, not both, on the nights you are still learning your skin.",
          "Moisturizer last. There is no sunscreen step at night. An eye cream is optional. It does not replace the retinoid if lines are the reason you started one.",
        ],
      },
      {
        heading: "If your skin stings",
        paragraphs: [
          "Add one new product at a time and give it a week. Three new bottles on Monday means you cannot tell which one caused Thursday's flush.",
          "A strong active can go on after moisturizer if your skin is reactive. That makes the treatment milder. It is a better first month than a raw face.",
          "Stinging that fades in a minute can be the product. Stinging that lasts, or a rash, means stop that product. Painful cysts, a changing spot, or acne that has not moved after a couple of months of a consistent routine are reasons to see a dermatologist.",
        ],
      },
    ],
    routines: [
      {
        id: "any-any-budget",
        title: "The Smart Start",
        blurb:
          "The four-step order above: cleanser, niacinamide, moisturizer, and a daily SPF, priced as a starter set.",
      },
      {
        id: "sensitive-redness-clean",
        title: "The Calm Restore",
        blurb:
          "The same short order, with a mineral sunscreen, if a lot of products sting.",
      },
    ],
  },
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
  {
    slug: "oily-skin-routine",
    title: "A skincare routine for oily skin",
    description:
      "How to cut midday shine without stripping your face, using a cleanser, niacinamide, a light moisturizer, and sunscreen.",
    eyebrow: "Oily skin",
    intro:
      "Oily skin is not dirty skin, and washing it harder usually makes the shine worse by afternoon. The routine that helps is light at every step: a cleanser that does not squeak, something that tells oil glands to calm down, a gel moisturizer, and a sunscreen that is not a heavy cream.",
    sections: [
      {
        heading: "Morning and night",
        paragraphs: [
          "Morning: cleanse, apply niacinamide if pores and shine are the complaint, then an oil-free moisturizer and sunscreen. Skipping moisturizer does not make you less oily. It makes the skin feel tight, and a lot of people then blot and pile on powder.",
          "Night: cleanse again. If you also get clogged pores, use a salicylic acid treatment a few nights a week instead of every night. If you only get shine and almost no breakouts, niacinamide is enough and you can skip the acid.",
          "Blotting papers are fine. Apricot scrub is not. The grit does not reach oil inside the pore, and it leaves the surface irritated.",
        ],
      },
    ],
    routines: [
      {
        id: "oily-acne-clinical-budget",
        title: "The Breakout Fighter",
        blurb: "For oily skin that also breaks out: salicylic acid, niacinamide, and a light SPF.",
      },
      {
        id: "normal-maintenance-any",
        title: "The Everyday Glow",
        blurb: "For skin that is shiny but mostly calm, and just needs a simple daily routine.",
      },
    ],
  },
  {
    slug: "combination-skin-routine",
    title: "A skincare routine for combination skin",
    description:
      "What to do when your T-zone is oily and your cheeks are dry, without buying two completely different routines.",
    eyebrow: "Combination",
    intro:
      "Combination skin does not need two full routines. It needs one routine, and a heavier cream only where the skin feels tight. The forehead, nose, and chin can take a lighter layer. The cheeks get the rest.",
    sections: [
      {
        heading: "One routine, two amounts",
        paragraphs: [
          "Use the same gentle cleanser everywhere. Put the treatment serum everywhere too, unless a cheek stings. Then use a light moisturizer on the T-zone and a bit more of the same cream on the cheeks.",
          "If the face looks dull rather than oily, a vitamin C serum in the morning is a reasonable single active. Do not add an acid on the same morning.",
          "Sunscreen goes on the whole face. A matte sunscreen on dry cheeks looks chalky. A dewy sunscreen on an oily nose looks greasy by noon. A lightweight facial SPF is the compromise.",
        ],
      },
    ],
    routines: [
      {
        id: "combo-dullness-clinical",
        title: "The Radiance Booster",
        blurb: "For combination skin that looks tired and uneven.",
      },
    ],
  },
  {
    slug: "retinol-routine-for-beginners",
    title: "How to start a retinol routine",
    description:
      "When to use a retinol, how often to start, and which step it replaces. Not a medical prescription.",
    eyebrow: "Retinol",
    intro:
      "A retinol routine fails when someone uses it every night from the start, skips moisturizer, and then quits because they are peeling. Start twice a week at night. Keep the rest of the routine boring.",
    sections: [
      {
        heading: "The order",
        paragraphs: [
          "Night, on the nights you use it: cleanse, let the face dry, apply a pea-sized amount of retinol, then moisturizer. Dry skin first reduces the sting. Moisturizer after reduces the peel.",
          "Morning: cleanser or a rinse, moisturizer, and sunscreen. Sunscreen is not optional on a retinol routine. The skin is easier to burn, and sun exposure works against the reason you started.",
          "Do not also start a strong acid and a vitamin C serum in the same week. If your face burns, skip the retinol until it feels normal, then go back to twice a week. A plant alternative such as bakuchiol is the slower option if retinol is too much.",
        ],
      },
    ],
    routines: [
      {
        id: "dry-aging-clean-mid",
        title: "The Nourishing Glow",
        blurb: "A gentler start, with a retinol alternative and a richer cream.",
      },
      {
        id: "dry-aging-clinical-premium",
        title: "The Age-Defying Ritual",
        blurb: "A stronger night retinol for dry skin that already tolerates actives.",
      },
    ],
  },
  {
    slug: "niacinamide-routine",
    title: "A simple niacinamide skincare routine",
    description:
      "Where niacinamide fits for pores, oil, and uneven tone, and the rest of the routine around it.",
    eyebrow: "Niacinamide",
    intro:
      "Niacinamide is the serum people add when they want smaller-looking pores, less shine, or a more even tone without jumping to a retinoid. It is usually used morning and night, on clean skin, under moisturizer.",
    sections: [
      {
        heading: "How to use it",
        paragraphs: [
          "After cleansing, apply a few drops and wait until it is dry before moisturizer. Ten percent is the common strength in inexpensive serums. If it itches, use it once a day or switch to a lower strength. Itching is a reason to stop, not a sign that it is working.",
          "It pairs with sunscreen in the morning and with a plain moisturizer at night. You do not need a second niacinamide product in the moisturizer if the serum is already there.",
          "For clogged pores, salicylic acid a few nights a week does the clearing. Niacinamide is the daily step. They can live in the same routine if they are not stacked in the same minute on a face that stings.",
        ],
      },
    ],
    routines: [
      {
        id: "any-any-budget",
        title: "The Smart Start",
        blurb: "Niacinamide plus a basic cleanser, moisturizer, and sunscreen.",
      },
      {
        id: "oily-acne-clinical-budget",
        title: "The Breakout Fighter",
        blurb: "Niacinamide next to salicylic acid when oil and breakouts show up together.",
      },
    ],
  },
  {
    slug: "sunscreen-for-acne-prone-skin",
    title: "Sunscreen for acne-prone skin",
    description:
      "How to pick a face sunscreen that will not clog pores, and where it sits in a breakout routine.",
    eyebrow: "Sunscreen",
    intro:
      "A breakout routine without sunscreen is half a routine. Several of the treatments that help acne also make the sun do more damage, and sun exposure makes dark marks from old spots last longer. The sunscreen has to be one you will actually wear on your face.",
    sections: [
      {
        heading: "What to look for",
        paragraphs: [
          "Choose a facial sunscreen, not a thick body lotion. Look for broad spectrum SPF 30 or higher, and a finish that is not a heavy oil. Oil-free and non-comedogenic on the label are useful filters, not guarantees.",
          "Apply it last in the morning, after moisturizer, on the whole face including the nose and the hairline. A dab on each cheek is not a face.",
          "If every chemical sunscreen stings, switch to a mineral sunscreen with zinc oxide. It can leave a white cast. That is still better than skipping it. Reapply if you are outside for hours.",
        ],
      },
    ],
    routines: [
      {
        id: "oily-acne-clinical-budget",
        title: "The Breakout Fighter",
        blurb: "An oil-free SPF at the end of a salicylic acid and niacinamide routine.",
      },
      {
        id: "sensitive-redness-clean",
        title: "The Calm Restore",
        blurb: "A mineral sunscreen for skin that reacts to a lot of filters.",
      },
    ],
  },
  {
    slug: "anti-aging-skincare-routine",
    title: "An anti-aging skincare routine that stays short",
    description:
      "The morning and night order for fine lines: vitamin C or a retinoid, a cream, and sunscreen. Not a ten-step shelf.",
    eyebrow: "Anti-aging",
    intro:
      "Anti-aging routines get expensive when every jar claims to be the one that matters. Two ingredients have the track record: a retinoid at night, and sunscreen every morning. Vitamin C in the morning is a reasonable third if your skin tolerates it.",
    sections: [
      {
        heading: "Morning and night",
        paragraphs: [
          "Morning: cleanse or rinse, vitamin C if you use it, moisturizer, sunscreen. Sunscreen prevents the lines you are trying to fade from being rewritten by the sun the same day.",
          "Night: cleanse, retinoid on the nights you tolerate it, then a cream that does not sting. Dry skin needs the cream more than oily skin does. Start the retinoid twice a week.",
          "Eye creams are optional. The retinoid, used carefully and kept off the eyelids, does more than a tiny jar of the same moisturizer. See a dermatologist for anything that is a changing spot rather than a line.",
        ],
      },
    ],
    routines: [
      {
        id: "dry-aging-clinical-premium",
        title: "The Age-Defying Ritual",
        blurb: "Vitamin C, retinol, cream, and mineral SPF for dry, mature skin.",
      },
      {
        id: "any-aging-premium-luxury",
        title: "The Luxury Reset",
        blurb: "A higher-strength version of the same idea, at a higher price.",
      },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}
