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
  {
    slug: "how-to-use-paulas-choice-2-percent-bha",
    title: "How to use Paula's Choice 2% BHA liquid",
    description:
      "The right way to apply Paula's Choice 2% BHA Liquid Exfoliant: how often, in what order, and when to expect results on clogged pores.",
    eyebrow: "Product guide",
    intro:
      "Paula's Choice 2% BHA Liquid Exfoliant is one of the most recommended leave-on exfoliants for clogged pores and uneven texture. This guide covers how to use it in your routine, how often to start, and what to expect as your skin adjusts. If you are building a full routine around it, our quiz can match the rest of your steps.",
    sections: [
      {
        heading: "What it does",
        paragraphs: [
          "The 2% salicylic acid (BHA) in this formula dissolves oil and dead skin inside your pores. That makes it effective for blackheads, whiteheads, and the rough texture that comes from buildup. It also has a mild anti-inflammatory effect, which is why some people see redness calm down after consistent use.",
          "This is not a cleanser. You are not rinsing it off. It stays on your skin and works over hours, which is why a leave-on liquid beats a wash-off scrub for most concerns.",
        ],
      },
      {
        heading: "Where it fits in your routine",
        paragraphs: [
          "Use it at night after cleansing and before moisturizer. Cleanse first, pat your face until it is mostly dry, then apply the BHA with a cotton pad or your clean hands. Wait a minute or two for it to dry, then follow with your moisturizer. The wait gives the acid time to settle at the right pH.",
          "If you are using a retinoid or prescription treatment, start the BHA on the nights you do not use that product. Many people cannot tolerate both on the same night, especially in the first month. Once your skin has adjusted, you can consider using the BHA in the morning and the retinoid at night, but that step requires testing and patience.",
          "Do not use a physical scrub on the same night. The BHA is already exfoliating, and layering it with grit can irritate. If your cleanser has beads or a grainy texture, switch to a simple gel or cream cleanser on BHA nights.",
        ],
      },
      {
        heading: "How often to use it",
        paragraphs: [
          "Start twice a week. Apply it after cleansing on Monday and Thursday, for example, and give your skin a week to show you how it responds. If you see no flaking or stinging, move to every other night after the first week. If your face feels tight or looks red, stay at twice a week for another week before you increase.",
          "Most people work up to nightly use, but that is not required for results. Three to four nights a week is enough for maintenance once your pores have cleared. If you are on a retinoid, alternating nights is a reasonable long-term plan.",
          "More is not better. Using it twice a day does not make your pores clear twice as fast. It just irritates the skin and can damage your barrier, which then makes your pores look worse because oil production goes up to compensate.",
        ],
      },
      {
        heading: "What to expect",
        paragraphs: [
          "The first week usually shows no visible change. That is normal. The acid is working inside the pore, and it takes time for the loosened debris to surface. By week two or three, you might see small whiteheads or dry patches as the buildup clears. That is not a bad reaction. It is the product doing its job.",
          "Full results take six to eight weeks of consistent use. If your pores are still clogged after two months, the issue might not be surface buildup. It could be hormonal acne, a reaction to another product, or a need for a prescription. A dermatologist can help sort that out.",
          "If your face stings, burns, or turns red and stays that way for more than a few minutes, stop using it and let your skin recover. Try again in a few days with a smaller amount or a thicker layer of moisturizer underneath. If it still stings, the product is not the right fit for your skin right now.",
        ],
      },
      {
        heading: "What to pair it with",
        paragraphs: [
          "A simple routine is the best routine when you are starting a new active. Use a gentle cleanser, the BHA, a basic moisturizer, and sunscreen in the morning. BHA makes your skin more sensitive to the sun, so skipping SPF is not an option.",
          "If your skin is oily and you want to add something for oil control, niacinamide in the morning pairs well with BHA at night. The Ordinary's Niacinamide 10% + Zinc 1% is the budget pick. Apply it after cleansing and before your morning moisturizer.",
          "Avoid layering it with vitamin C, retinol, or other acids in the same step. Those combinations can work, but they require a stable barrier and a tolerance you do not have in week one. Add complexity slowly.",
        ],
      },
      {
        heading: "Common mistakes to avoid",
        paragraphs: [
          "The biggest mistake is using too much too fast. Starting with nightly use from day one is how most people end up with a peeling, irritated face by week two. Your skin needs time to build tolerance to chemical exfoliation, even a relatively gentle one like salicylic acid at 2%. If you have never used a BHA before, twice a week for the first week is not being cautious. It is being smart.",
          "Another common error is applying it to wet skin. Water dilutes the product and can push the acid deeper into your skin than intended, which increases irritation. Pat your face until it is mostly dry before you apply the BHA. If your skin is very dry or sensitive, you can even wait until your face is completely dry. That will slow down how fast the acid works, but it also reduces the risk of stinging.",
          "Skipping moisturizer after the BHA is a third mistake. Some people think that if they are treating oily, clogged skin, they do not need to hydrate. That is backwards. Exfoliating without moisturizing damages your barrier, and a damaged barrier makes your oil glands produce more sebum to protect the skin. The result is a face that looks worse, not better. Even oily skin needs a lightweight, oil-free moisturizer after a leave-on exfoliant.",
          "Finally, do not expect instant results. Salicylic acid works by dissolving the debris inside your pores, and that process takes time. Most people see the first signs of improvement around week three or four. If you quit after one week because nothing has changed, you stopped right before it was about to work. Consistency over six to eight weeks is what clears clogged pores, not using the product every single night from the start.",
        ],
      },
      {
        heading: "Who should not use this product",
        paragraphs: [
          "If you are pregnant or nursing, check with your doctor before you start any salicylic acid product. Most dermatologists say that topical BHA at 2% is considered safe, but guidelines vary, and your doctor knows your situation better than a skincare guide does.",
          "If you have rosacea or very reactive skin, salicylic acid might be too irritating. Some people with rosacea can tolerate it, but many cannot. If redness and flushing are your main concerns, azelaic acid or a low-strength niacinamide is usually a safer first active. Paula's Choice also makes a 1% BHA that is gentler, though it is less widely available than the 2% version.",
          "If you have an active skin infection, open wounds, or a severe acne breakout with painful cysts, see a dermatologist before you start a new over-the-counter treatment. BHA can help with surface congestion and mild acne, but it is not strong enough for severe cystic acne that requires prescription treatment.",
        ],
      },
      {
        heading: "Frequently asked questions",
        paragraphs: [
          "Can I use this in the morning? Yes, but most people use it at night. If you want to use it in the morning, apply it after cleansing, wait for it to dry, then follow with moisturizer and sunscreen. Do not skip the sunscreen. BHA makes your skin more sensitive to UV, and morning use without SPF will cause more sun damage than you would get without the BHA.",
          "Can I use it around my eyes? No. The skin around your eyes is thinner and more sensitive than the rest of your face. Keep the BHA on your forehead, nose, cheeks, and chin, and stop at least half an inch away from your eyes. If you get it too close and it stings, rinse it off immediately.",
          "Can I use it with a retinoid? Yes, but not at first. Start the BHA alone and give your skin four to six weeks to adjust. Once you are using it three or four nights a week without irritation, you can add a retinoid on alternating nights. If that works well for a few weeks, you can try using the BHA in the morning and the retinoid at night. Some people can tolerate both in the same routine. Some cannot. Test slowly and watch for signs of over-exfoliation: redness, flaking, tightness, or new breakouts in places you do not usually get them.",
          "What if my skin gets worse before it gets better? A mild purge is normal. If you have clogged pores, the BHA will bring that congestion to the surface faster than it would have surfaced on its own. That can look like a cluster of small whiteheads or a rough texture for a week or two. That is not a bad reaction. It is the product working. If you get large, painful cysts, a spreading rash, or severe redness, stop using it and see a dermatologist. That is not a purge. That is irritation or an allergy.",
        ],
      },
    ],
    routines: [
      {
        id: "oily-acne-clinical-budget",
        title: "The Breakout Fighter",
        blurb: "A complete routine built around Paula's Choice BHA, niacinamide, and an oil-free SPF.",
      },
      {
        id: "oily-acne-clean-budget",
        title: "The Gentle Clarifier",
        blurb: "A milder option if fragrance-heavy or harsh formulas bother you.",
      },
    ],
  },
  {
    slug: "skin-barrier-repair-routine",
    title: "Skin barrier repair routine",
    description:
      "How to fix a damaged skin barrier: the routine that rebuilds it, the ingredients that help, and how long it takes.",
    eyebrow: "Barrier repair",
    intro:
      "A damaged barrier shows up as tight skin, stinging products, redness that does not fade, and sudden sensitivity to things that used to work. The fix is not a new serum. It is pulling back to basics: a gentle cleanser, a ceramide-rich moisturizer, and a few weeks of no strong actives. This guide walks through the routine that lets your skin rebuild itself. If you are starting from scratch, our quiz can match the rest of your steps.",
    sections: [
      {
        heading: "What a damaged barrier looks like",
        paragraphs: [
          "Your skin feels tight even after moisturizer. Products that never stung before now burn or itch. You see redness, flaking, or a rough texture that showed up suddenly. Your face looks dull or older than it did a month ago. Acne that was under control comes back, or you start breaking out in places you usually do not.",
          "The barrier is the outer layer of your skin that keeps water in and irritants out. It is made of skin cells held together by lipids, mostly ceramides, cholesterol, and fatty acids. When that layer is compromised, water evaporates faster and your skin reacts to things it used to tolerate.",
          "Common causes include over-exfoliation, using too many actives at once, skipping moisturizer, harsh cleansers, and very dry or cold weather. Fixing it requires stopping the damage and giving your skin the lipids it needs to repair itself.",
        ],
      },
      {
        heading: "The repair routine, in order",
        paragraphs: [
          "Morning: rinse with water or use a very gentle, non-foaming cleanser. Skip the cleanser entirely if your skin feels tight. Pat dry gently, then apply a ceramide moisturizer to damp skin. Finish with sunscreen. That is the full morning routine. No serum, no toner, no extra steps.",
          "Night: cleanse once with a milky or creamy cleanser to remove sunscreen and the day. If you wore heavy makeup, a gentle oil cleanser or micellar water first, then the milky cleanser. Pat dry, apply the same ceramide moisturizer, and stop. No retinoid, no acids, no treatments. If your skin is very dry or flaky, add a thin layer of a plain occlusive like Vaseline or Aquaphor over the moisturizer on the driest areas. That is called slugging, and it seals the moisture in overnight.",
          "The goal is to hydrate and protect. You are not correcting, brightening, or exfoliating. You are rebuilding. A boring routine is the right routine for the next few weeks.",
        ],
      },
      {
        heading: "Ingredients that help",
        paragraphs: [
          "Ceramides are the lipids your barrier needs to hold itself together. Look for a moisturizer with ceramides 1, 3, and 6-II, plus cholesterol and fatty acids. CeraVe Moisturizing Cream is the budget pick. It has the right lipid ratio and is widely available. La Roche-Posay Toleriane Double Repair Face Moisturizer is another solid option with ceramides and niacinamide.",
          "Niacinamide at a low strength can help rebuild the barrier without irritation. It increases ceramide production and calms inflammation. If your moisturizer already has it, you do not need a separate serum. If you want to add one, start at 5% and use it once a day. The Ordinary's Niacinamide 10% + Zinc 1% can sting on a compromised barrier, so test it first or dilute it with moisturizer.",
          "Avoid fragrance, essential oils, alcohol denat, strong acids, retinoids, and physical scrubs while you are repairing. Even gentle exfoliants like lactic acid can slow the process. Save those for later.",
        ],
      },
      {
        heading: "How long it takes",
        paragraphs: [
          "Most people see improvement in one to two weeks. The tightness eases, products stop stinging, and the redness fades. Full repair takes four to six weeks of consistent use. If you go back to harsh products or over-exfoliating before your barrier is solid, you will start the cycle again.",
          "Once your skin feels normal, you can slowly reintroduce actives. Start with one product, once or twice a week, and give it a week to show you how your skin responds. If you see no irritation, increase to every other night. If your face stings again, pull back and give it another week of basics.",
          "If your barrier does not improve after a month of this routine, or if you see worsening redness, pain, or a rash, see a dermatologist. You might have a condition like rosacea or eczema that needs prescription treatment, not just a better moisturizer.",
        ],
      },
      {
        heading: "What makes a barrier weak",
        paragraphs: [
          "Physical exfoliation is one of the fastest ways to damage your barrier. Scrubs with walnut shells, apricot kernels, or microbeads scratch the surface of your skin. That feels like deep cleaning, but it actually thins the outer layer and makes it easier for water to escape and irritants to get in. Even gentle scrubs with jojoba beads can be too much if you use them every day. If your skin is already compromised, skip all physical exfoliation until your barrier is repaired.",
          "Chemical over-exfoliation is just as damaging but harder to recognize. Using an AHA toner, a BHA serum, a retinoid, and a vitamin C product in the same week is a common routine on social media. It is also a recipe for a wrecked barrier. Your skin can only handle so much exfoliation at once. If you are using multiple actives, you need to space them out carefully and watch for signs of irritation. Stinging, flaking, and redness are all signals to pull back, not push through.",
          "Hot water and harsh cleansers strip the natural oils your barrier needs to stay intact. If your cleanser foams heavily or your face feels squeaky clean and tight after washing, you are using something too strong. That tight feeling is not clean. It is stripped. Switch to a milky or creamy cleanser that rinses off without leaving your skin feeling dry. And turn down the water temperature. Hot showers feel good, but they weaken your barrier over time.",
          "Environmental factors like cold, dry air and indoor heating also stress your barrier. Winter is when most people notice their skin getting tight and reactive. The cold air outside and the heated air inside both pull moisture out of your skin faster than it can replace it. If your barrier is already weak, those conditions make it worse. A heavier moisturizer or an occlusive layer at night can help, but it does not replace the need for a barrier-repair routine.",
        ],
      },
      {
        heading: "Products to avoid during repair",
        paragraphs: [
          "Skip all retinoids, including retinol, adapalene, tretinoin, and bakuchiol. They increase cell turnover, which is useful when your barrier is healthy. When your barrier is damaged, that turnover just makes the irritation worse. Wait until your skin feels normal for at least two weeks before you reintroduce a retinoid, and start slowly when you do.",
          "Avoid all acids: glycolic acid, lactic acid, salicylic acid, mandelic acid, and azelaic acid. Even gentle acids like lactic acid at a low percentage can slow down barrier repair. Your skin needs to focus on rebuilding, not exfoliating. You can add acids back in once your skin can tolerate your regular moisturizer without stinging.",
          "Do not use vitamin C serums, especially L-ascorbic acid at a high percentage. Vitamin C is acidic and can sting compromised skin. If you want antioxidant protection during repair, look for a moisturizer with niacinamide or green tea extract. Those are both calming and do not have the same irritation risk as vitamin C.",
          "Skip any product with fragrance, essential oils, or alcohol denat high on the ingredient list. Fragrance is a common irritant, and essential oils like lavender, tea tree, and peppermint can inflame reactive skin. Alcohol denat dries the skin and disrupts the barrier. If you are repairing, your product list should be short and bland. Exciting ingredients can wait.",
        ],
      },
      {
        heading: "Signs your barrier is healing",
        paragraphs: [
          "Your skin stops feeling tight within a few days of starting the repair routine. That is the first sign that the moisture loss is slowing down. Products that used to sting now go on without burning. That means the outer layer is starting to hold itself together again, and fewer irritants are getting through.",
          "Redness fades gradually over the first two weeks. If your cheeks or forehead were red and inflamed, they start to look calmer and more even. That inflammation was your skin reacting to everything it touched. As the barrier rebuilds, that reactivity decreases. The redness might not disappear completely in two weeks, but it should be noticeably better.",
          "Flaking and rough texture smooth out. If your skin was peeling or felt rough to the touch, those patches heal as the lipid layer fills back in. Healthy skin has a smooth, even surface. Damaged skin looks and feels uneven. The transition from rough to smooth is a clear sign that the repair is working.",
          "Your skin tolerates your moisturizer without any reaction. At the start of the repair routine, even a gentle moisturizer might have stung a little. Once your barrier is solid, your moisturizer should feel soothing and comfortable, not irritating. That is when you know it is safe to start thinking about reintroducing other products.",
        ],
      },
      {
        heading: "Frequently asked questions",
        paragraphs: [
          "Can I wear makeup while repairing my barrier? Yes, but keep it simple. Use a lightweight, non-comedogenic foundation or tinted moisturizer, and avoid anything with fragrance or long-wear claims. Long-wear makeup usually requires a stronger cleanser to remove, and that can re-damage your barrier. If your skin is very irritated, skipping makeup for a week or two gives it the best chance to heal.",
          "Do I need to use an occlusive at night? Not always. If your skin is very dry and flaky, an occlusive like Vaseline or Aquaphor over your moisturizer can help seal in moisture. That technique is called slugging. If your skin is only mildly compromised, a good ceramide moisturizer is enough. Try it without the occlusive first. If you wake up with tight, dry skin, add the occlusive the next night.",
          "Can I use a face oil instead of a moisturizer? No. Face oils do not contain ceramides, cholesterol, or the other lipids your barrier needs to repair itself. Oils can sit on top of your skin and slow water loss, but they do not rebuild the barrier structure. Use a ceramide moisturizer as your main product, and add an oil on top only if your skin is very dry and the moisturizer alone is not enough.",
          "How do I know if I have a damaged barrier or something else? If your skin started reacting suddenly after a new product or a period of heavy exfoliation, and it feels tight and stings with most products, that is usually a damaged barrier. If you have had red, sensitive skin for months or years, or if you have patches that are scaly and do not respond to moisturizer, that might be rosacea, eczema, or another condition. See a dermatologist if the barrier-repair routine does not improve things within four weeks.",
        ],
      },
    ],
    routines: [
      {
        id: "sensitive-redness-clean",
        title: "The Calm Restore",
        blurb: "A short, gentle routine with ceramides and a mineral sunscreen for reactive skin.",
      },
      {
        id: "dry-aging-clean-mid",
        title: "The Nourishing Glow",
        blurb: "A richer routine for dry, mature skin that needs barrier support and a mild retinol alternative.",
      },
    ],
  },
  {
    slug: "best-moisturizer-for-acne-prone-skin",
    title: "Best moisturizer for acne-prone skin",
    description:
      "How to pick a face moisturizer that hydrates without clogging pores, and what to look for in the ingredient list.",
    eyebrow: "Moisturizer",
    intro:
      "Skipping moisturizer does not make acne-prone skin less oily. It just leaves the barrier weak, which then tells your oil glands to produce more sebum to compensate. The right moisturizer for breakout-prone skin is light, oil-free, and pairs with your treatment actives instead of fighting them. This guide covers what to look for and which products work. If you are building a full acne routine, our quiz can match the rest of your steps.",
    sections: [
      {
        heading: "What to look for",
        paragraphs: [
          "Look for oil-free or non-comedogenic on the label. That is not a guarantee, but it is a useful filter. The texture should be a gel, gel-cream, or lightweight lotion that sinks in within a minute. If it sits on your skin or leaves a greasy film, it is too heavy for your face.",
          "Ingredients that help include niacinamide, hyaluronic acid, ceramides, and glycerin. Niacinamide controls oil and reduces inflammation. Hyaluronic acid pulls water into your skin without adding oil. Ceramides rebuild the barrier, which matters if you are using a retinoid or salicylic acid. Glycerin is a simple humectant that holds moisture.",
          "Avoid heavy oils like coconut oil, shea butter, and cocoa butter. Those can clog pores on acne-prone skin. Also avoid fragrance and essential oils if your skin is reactive. Many acne treatments already irritate the skin, and fragrance just adds to that load.",
          "The right moisturizer lets you use your acne treatments consistently without flaking or stinging. That consistency is what clears the skin, not skipping the moisturizer.",
        ],
      },
      {
        heading: "Where it fits in your routine",
        paragraphs: [
          "Moisturizer goes after your treatment and before sunscreen in the morning. At night, it goes after your treatment and is the last step. If you are using a leave-on exfoliant like salicylic acid or a retinoid, cleanse first, apply the treatment, wait a minute or two for it to dry, then apply moisturizer.",
          "If your treatment stings, you can apply the moisturizer first and then the treatment on top. That is called buffering, and it reduces irritation without eliminating the effect. It makes the active slightly less strong, but that is fine in the first month when your skin is still adjusting.",
          "Do not skip it on the nights you use a strong active, thinking your skin does not need it. That is when you need it most. The moisturizer keeps your barrier intact so you can keep using the treatment long enough to see results.",
        ],
      },
      {
        heading: "Product picks",
        paragraphs: [
          "Paula's Choice CLEAR Oil-Free Moisturizer is the top pick for oily, acne-prone skin. It is a lightweight gel-cream with niacinamide, ceramides, and hyaluronic acid. It pairs cleanly with BHA and retinoids without clogging pores. The price is higher than drugstore, but the formula is worth it if your budget allows.",
          "CeraVe PM Facial Moisturizing Lotion is the budget pick. It has niacinamide, ceramides, and hyaluronic acid in a lightweight lotion. It is oil-free, non-comedogenic, and widely available. The pump bottle is more hygienic than a jar, which matters if you are using it after touching your face.",
          "Neutrogena Hydro Boost Water Gel is another lightweight option. It is a gel texture with hyaluronic acid and no added oils. It sinks in fast and works well under makeup and sunscreen. It does not have ceramides, so it is best as a morning moisturizer when you are not using a strong treatment at night.",
          "If your acne routine is leaving your skin dry and flaky, any of these will help. If they are not enough, add a richer cream only on the dry patches, not the whole face. The T-zone can usually take the lighter layer.",
        ],
      },
      {
        heading: "What not to use",
        paragraphs: [
          "Avoid thick body lotions on your face. They are formulated for body skin, which is less prone to clogging. The same goes for heavy night creams and anything marketed as ultra-rich or deeply nourishing. Those are for very dry skin, not acne-prone skin.",
          "Skip products with high concentrations of oils, especially coconut oil, which is highly comedogenic. Some oils like squalane and jojoba are less likely to clog pores, but if you are actively breaking out, it is safer to stick with oil-free until your skin clears.",
          "Do not use a moisturizer with active ingredients like retinol or acids if you are already using a separate treatment. That doubles up on the active and increases irritation without improving results. Keep the moisturizer simple and let your treatment do the work.",
        ],
      },
      {
        heading: "Common moisturizer mistakes",
        paragraphs: [
          "The most common mistake is using too little. A pea-sized amount is not enough for your whole face. You need about a nickel-sized amount, and more if your skin is dry. Skimping on moisturizer because you think it will make you less oily does not work. It just leaves your barrier weak, and a weak barrier makes your skin produce more oil to compensate. Use enough to cover your whole face in a thin, even layer.",
          "Another mistake is applying moisturizer to dry skin when you should be applying it to damp skin. Damp skin absorbs moisturizer better, and the water on your face gives hyaluronic acid something to bind to. After you cleanse, pat your face with a towel until it is about 70% dry, then apply your moisturizer. That locks in more moisture than waiting until your face is completely dry.",
          "Waiting too long after your treatment before applying moisturizer is a third mistake. If you use salicylic acid or a retinoid at night, you should apply your moisturizer within a minute or two of the treatment drying. Waiting ten or fifteen minutes gives the active more time to irritate your skin without any extra benefit. The active does not work better on bare skin. It works better on skin that can tolerate it long enough to see results.",
          "Using a moisturizer that is too heavy for daytime is another error. A rich night cream under makeup and sunscreen can pill or make your face look greasy by noon. Use a lightweight, oil-free moisturizer in the morning and save the heavier cream for night if you need it. Your morning and night moisturizers do not have to be the same product.",
        ],
      },
      {
        heading: "How to test a new moisturizer",
        paragraphs: [
          "Start by patch-testing on your jawline for two nights. If you see no irritation or new breakouts in that area, you can move to your whole face. Patch-testing does not guarantee that a product will work for your whole face, but it catches obvious irritants before you have them all over your skin.",
          "When you try a new moisturizer, do not change anything else in your routine for at least a week. If you start a new moisturizer, a new cleanser, and a new treatment all in the same week, you will not know which product caused a problem if one shows up. Change one thing at a time and give it a week to show you how your skin responds.",
          "If your skin breaks out after starting a new moisturizer, wait a week before you blame the moisturizer. Acne takes a few days to form under the surface, so a breakout on day two or three might not be from the new product. If you are still breaking out in new places after a full week of consistent use, that is when you can say the moisturizer is clogging your pores. Stop using it and go back to what was working.",
        ],
      },
      {
        heading: "Frequently asked questions",
        paragraphs: [
          "Do I need a separate day and night moisturizer? Not necessarily. If your skin is oily and you are using a lightweight gel-cream, you can use the same product morning and night. If your skin is dry or you are using strong treatments at night, you might want a richer cream at night and a lighter one in the morning. The choice depends on how your skin feels, not on marketing.",
          "Can I skip moisturizer if I am using an oil? No. Facial oils do not replace a moisturizer. Oils sit on top of your skin and slow water loss, but they do not hydrate your skin or provide the lipids your barrier needs to stay intact. Use your moisturizer first, then add an oil on top if your skin is very dry. Do not use the oil alone.",
          "What if my moisturizer pills under my sunscreen? That is usually a compatibility issue between the moisturizer and the sunscreen. Try waiting a full two minutes for your moisturizer to absorb before you apply sunscreen. If it still pills, switch to a different sunscreen or a different moisturizer. Gel-based moisturizers tend to pill less than cream-based ones.",
          "Can I use a moisturizer with SPF as my only moisturizer? You can, but most dermatologists recommend using a separate moisturizer and sunscreen. Moisturizers with SPF usually do not have enough sun protection unless you apply the full recommended amount, which is about a quarter teaspoon for your face. Most people do not use that much moisturizer, so they end up under-protected. It is safer to use a lightweight moisturizer and a separate SPF 30 or higher sunscreen on top.",
        ],
      },
    ],
    routines: [
      {
        id: "oily-acne-clinical-budget",
        title: "The Breakout Fighter",
        blurb: "A targeted acne routine with salicylic acid, niacinamide, an oil-free moisturizer, and a lightweight SPF.",
      },
      {
        id: "oily-acne-clean-budget",
        title: "The Gentle Clarifier",
        blurb: "A clean, probiotic-powered routine for breakout-prone skin that reacts to harsh formulas.",
      },
    ],
  },
  {
    slug: "azelaic-acid-routine-for-beginners",
    title: "Azelaic acid routine for beginners",
    description:
      "How to start using azelaic acid for acne, redness, or uneven tone: the right strength, how often, and where it fits in your routine.",
    eyebrow: "Azelaic acid",
    intro:
      "Azelaic acid is a multi-tasking active that helps with acne, redness, and dark spots without the irritation of stronger acids or retinoids. It is gentler than salicylic acid and less drying than benzoyl peroxide, which makes it a good first treatment if your skin is reactive. This guide covers how to use it, what to expect, and what to pair it with. If you are building a full routine, our quiz can match the rest of your steps.",
    sections: [
      {
        heading: "What it does",
        paragraphs: [
          "Azelaic acid works in three ways. First, it is a mild exfoliant that unclogs pores and clears dead skin, which helps with acne and rough texture. Second, it has anti-inflammatory properties, which is why it calms redness and rosacea. Third, it inhibits melanin production, which fades dark spots and evens out skin tone.",
          "The strength you will find in over-the-counter products is 10%. Prescription azelaic acid is 15% or 20%, but those need a dermatologist. For most people starting out, 10% is enough to see results without irritation.",
          "It is slower than stronger actives, but it is also less likely to wreck your barrier. That makes it the right choice if you have tried salicylic acid or retinoids and had too much flaking or stinging.",
        ],
      },
      {
        heading: "Where it fits in your routine",
        paragraphs: [
          "Use it once a day, usually at night, after cleansing and before moisturizer. Cleanse, pat your face dry, apply a thin layer of azelaic acid to your whole face or just the areas that need it, and wait a minute for it to dry. Then follow with moisturizer.",
          "Some people use it in the morning under sunscreen, especially if they are treating redness and want the calming effect throughout the day. That works, but start at night first so you can see how your skin responds without worrying about how it layers under SPF.",
          "If you are using a retinoid, azelaic acid can go on the same night after the retinoid has dried, or it can go in the morning while the retinoid stays at night. That second option is safer if your skin is sensitive. Do not start both in the same week. Add one, give it a few weeks, then add the other if your skin tolerates it.",
        ],
      },
      {
        heading: "How often to use it",
        paragraphs: [
          "Start every other night for the first week. If you see no stinging, flaking, or redness, move to nightly use in week two. If your skin feels tight or looks irritated, stay at every other night for another week before you increase.",
          "Most people work up to daily use, but that is not required. Three to four nights a week is enough for maintenance once your skin clears. Some people use it only on breakouts or dark spots as a spot treatment, which is also fine. There is no rule that says you have to use it everywhere, every night.",
          "It can cause a mild tingling or warmth when you first apply it. That is normal and should fade in a few minutes. If it burns, stings, or turns your face red for more than five minutes, wash it off and try again the next night with a smaller amount or a layer of moisturizer underneath.",
        ],
      },
      {
        heading: "What to expect",
        paragraphs: [
          "The first week usually shows no visible change. By week three or four, you might see a reduction in redness and a smoother texture. Dark spots take longer, usually six to eight weeks of consistent use before they start to fade. If you stop using it, the spots can come back, so sunscreen every morning is not optional.",
          "Some people see an initial purge, where small breakouts surface in the first two weeks. That is the product clearing out clogged pores, not a bad reaction. If you get large, painful cysts or a spreading rash, stop using it and see a dermatologist.",
          "If you see no improvement after two months, the issue might not be surface buildup or pigment. It could be hormonal acne, a reaction to another product, or a condition like melasma that needs prescription treatment.",
        ],
      },
      {
        heading: "What to pair it with",
        paragraphs: [
          "A simple routine is the best routine when you are starting a new active. Use a gentle cleanser, the azelaic acid, a basic moisturizer, and sunscreen in the morning. Azelaic acid makes your skin more sensitive to the sun, so skipping SPF will undo the brightening effect.",
          "If you want to add something for hydration, a hyaluronic acid serum or niacinamide in the morning pairs well with azelaic acid at night. The Ordinary's Hyaluronic Acid 2% + B5 or Niacinamide 10% + Zinc 1% are both budget picks. Apply after cleansing and before your morning moisturizer.",
          "Avoid layering it with vitamin C, retinol, or other acids in the same step during the first month. Those combinations can work, but they require a stable barrier and a tolerance you do not have in week one. Add complexity slowly, one product at a time, with a week between each addition.",
        ],
      },
      {
        heading: "Common mistakes when using azelaic acid",
        paragraphs: [
          "Using too much too fast is the most common mistake. Some people think that if 10% is good, using it twice a day from day one is better. That just irritates your skin and makes you quit before the product has time to work. Start every other night and give your skin a week to adjust before you increase. If you see tingling that lasts more than a few minutes, you are using it too often or applying too much.",
          "Applying it to wet skin is another error. Water increases penetration, and increased penetration with an acid means increased irritation. Pat your face dry after cleansing, wait a minute if your skin is very damp, then apply the azelaic acid. If you have sensitive skin, you can wait until your face is completely dry. That will make the product work more slowly, but it also reduces the risk of stinging.",
          "Stopping too soon because you do not see results in the first week is a third mistake. Azelaic acid is not a fast-acting product. It takes three to four weeks to see any visible change, and six to eight weeks for dark spots to start fading. If you quit after one week because nothing has changed, you stopped right before it was about to work. Consistency over two months is what fades pigment and calms redness, not using the product every single night from the start.",
          "Not wearing sunscreen is the biggest mistake of all. Azelaic acid makes your skin more sensitive to UV, and UV is what causes the dark spots and uneven tone you are trying to fix. If you use azelaic acid at night and skip sunscreen the next morning, you are undoing the work the product did overnight. Sunscreen is not optional. It is the step that keeps new pigment from forming while the old pigment fades.",
        ],
      },
      {
        heading: "Who should use azelaic acid",
        paragraphs: [
          "If you have rosacea or persistent redness, azelaic acid is one of the few actives that can help without making the redness worse. It is anti-inflammatory, so it calms the skin instead of irritating it. That makes it safer than salicylic acid or retinoids if redness is your main concern. Some dermatologists prescribe 15% or 20% azelaic acid for rosacea, but the 10% over-the-counter version can still make a difference if used consistently.",
          "If you have post-inflammatory hyperpigmentation from old acne, azelaic acid can help fade those dark marks faster than they would fade on their own. It inhibits the enzyme that produces melanin, so it lightens the spots without bleaching the surrounding skin. That makes it safer than hydroquinone, which can cause rebound darkening if used for too long. Azelaic acid does not have that risk.",
          "If you have mild acne and reactive skin, azelaic acid is a good middle-ground option. It is not as strong as salicylic acid or benzoyl peroxide, but it is also less drying and less irritating. If you have tried those stronger treatments and ended up with red, flaky skin, azelaic acid might be the active you can actually tolerate long enough to see results.",
          "If you have melasma or stubborn dark spots that have not responded to other treatments, azelaic acid is worth trying, but set your expectations realistically. It is not as strong as prescription treatments like tretinoin or hydroquinone, and it will not work as fast. But it is safer for long-term use, and some people see good results after a few months of consistent use. If you see no improvement after three months, see a dermatologist for a prescription option.",
        ],
      },
      {
        heading: "Frequently asked questions",
        paragraphs: [
          "Can I use azelaic acid with a retinoid? Yes, but not at first. Start the azelaic acid alone and give your skin four to six weeks to adjust. Once you are using it three or four nights a week without irritation, you can add a retinoid on alternating nights. If that works well for a few weeks, you can try using the azelaic acid in the morning and the retinoid at night. Some people can tolerate both in the same routine. Some cannot. Test slowly and watch for signs of over-exfoliation.",
          "Can I use it around my eyes? No. The skin around your eyes is thinner and more sensitive. Keep the azelaic acid on your forehead, nose, cheeks, and chin, and stop at least half an inch away from your eyes. If you get it too close and it stings, rinse it off immediately.",
          "Can I use it if I am pregnant or nursing? Azelaic acid is generally considered safe during pregnancy and breastfeeding, but check with your doctor first. Every pregnancy is different, and your doctor knows your situation better than a skincare guide does. Most dermatologists say that topical azelaic acid at 10% is fine, but it is always better to confirm.",
          "What if my skin gets worse before it gets better? A mild purge is possible. If you have clogged pores, the azelaic acid might bring that congestion to the surface faster than it would have surfaced on its own. That can look like a cluster of small whiteheads or a rough texture for a week or two. That is not a bad reaction. It is the product working. If you get large, painful cysts, a spreading rash, or severe redness, stop using it and see a dermatologist. That is not a purge. That is irritation or an allergy.",
        ],
      },
    ],
    routines: [
      {
        id: "oily-acne-clinical-budget",
        title: "The Breakout Fighter",
        blurb: "A routine built around salicylic acid and niacinamide. Azelaic acid can replace the BHA if you prefer a gentler option.",
      },
      {
        id: "any-darkspots-clinical",
        title: "The Spot Eraser",
        blurb: "A brightening routine paired with a daily sunscreen for uneven tone and dark spots.",
      },
    ],
  },
  {
    slug: "how-to-get-rid-of-closed-comedones",
    title: "How to get rid of closed comedones",
    description:
      "What closed comedones are, why regular cleansing does not clear them, and the routine that actually works: salicylic acid, patience, and a light moisturizer.",
    eyebrow: "Closed comedones",
    intro:
      "Closed comedones are the small, flesh-colored bumps that do not hurt, do not come to a head, and do not go away with regular cleansing. They are clogged pores with a layer of skin over them, which is why scrubbing harder does not help. The fix is a leave-on exfoliant, a light moisturizer, and a few weeks of consistency. This guide covers what works. If you are building a full routine, our quiz can match the rest of your steps.",
    sections: [
      {
        heading: "What they are",
        paragraphs: [
          "Closed comedones are clogged pores where dead skin cells and oil get trapped under the surface. Unlike whiteheads, which have a visible white center, closed comedones are covered by a layer of skin. They show up as small, raised bumps, usually on the forehead, chin, or cheeks. They do not hurt and they do not turn red, but they make the skin look bumpy and uneven.",
          "They form when your skin sheds dead cells faster than they can be cleared, or when oil production is high and the pore opening is small. Makeup, heavy moisturizers, and humid weather can make them worse. They are not caused by dirt or poor hygiene. Washing your face more often does not fix them.",
          "The only way to clear them is to exfoliate inside the pore with a leave-on chemical exfoliant. Physical scrubs do not reach the buildup under the skin. They just irritate the surface.",
        ],
      },
      {
        heading: "What works",
        paragraphs: [
          "Salicylic acid is the most effective treatment for closed comedones. It is oil-soluble, which means it can get inside the pore and dissolve the oil and dead skin that are clogging it. Use a 2% salicylic acid leave-on treatment, not a cleanser. Cleansers rinse off too fast to do much.",
          "Paula's Choice 2% BHA Liquid Exfoliant is the most recommended product for this. Apply it at night after cleansing, before moisturizer. Use a cotton pad or clean hands, and let it dry before you move to the next step. Start with twice a week for the first week, then move to every other night if your skin tolerates it.",
          "A gentle cleanser in the morning and at night is enough. You do not need a scrub or a foaming wash that makes your face feel tight. That tightness is your barrier being stripped, and a weak barrier makes the bumps worse because your skin overproduces oil to compensate.",
        ],
      },
      {
        heading: "What to avoid",
        paragraphs: [
          "Do not use a physical scrub or a cleansing brush. The grit and friction do not reach the clog, and they can push bacteria deeper into the pore or damage the skin barrier. If you have been scrubbing for weeks and the bumps are still there, that is why.",
          "Avoid heavy moisturizers, thick face oils, and products with coconut oil or shea butter. Those can sit on the skin and block the pore opening, which makes closed comedones worse. Use a lightweight, oil-free moisturizer like a gel or gel-cream. CeraVe PM Facial Moisturizing Lotion or Neutrogena Hydro Boost Water Gel are both good options.",
          "Do not pick or squeeze them. Closed comedones do not have an opening, so there is nothing to extract. Picking just irritates the skin and can turn a painless bump into an inflamed breakout or a scar.",
        ],
      },
      {
        heading: "How long it takes",
        paragraphs: [
          "Most people see improvement in three to four weeks of consistent use. The bumps do not disappear overnight. They surface as small whiteheads or flake off as the salicylic acid loosens the clog. That is not a bad reaction. It is the product working.",
          "If you see no change after six weeks, the issue might not be closed comedones. It could be fungal acne, which looks similar but needs a different treatment, or milia, which are tiny cysts that need professional extraction. A dermatologist can tell the difference.",
          "Once your skin clears, you can drop back to using the salicylic acid three or four nights a week for maintenance. If you stop completely, the closed comedones can come back, especially if you are prone to them.",
        ],
      },
      {
        heading: "What to pair it with",
        paragraphs: [
          "Keep the routine simple while you are clearing the bumps. Use a gentle cleanser, the salicylic acid at night, a light moisturizer, and sunscreen in the morning. That is it. No extra serums, no toners, no clay masks. The more you add, the harder it is to tell what is helping.",
          "If your skin is oily, you can add niacinamide in the morning to control sebum production. The Ordinary's Niacinamide 10% + Zinc 1% is the budget pick. Apply it after cleansing and before moisturizer. Do not use it at the same time as the salicylic acid. Morning niacinamide and night BHA is the safer split.",
          "Sunscreen is not optional. Salicylic acid makes your skin more sensitive to the sun, and skipping SPF can lead to dark marks where the bumps were. Use a lightweight, oil-free sunscreen like EltaMD UV Clear SPF 46 or a drugstore option like Neutrogena Clear Face SPF 55.",
        ],
      },
      {
        heading: "Why closed comedones are stubborn",
        paragraphs: [
          "Closed comedones are harder to treat than other types of acne because they are sealed under a layer of skin. That means the clog cannot be manually extracted the way a whitehead or blackhead can. If you try to squeeze a closed comedone, you are just pressing on skin with no opening. That does not clear the pore. It just irritates the surface and can turn a painless bump into an inflamed breakout.",
          "They are also stubborn because they are often caused by ongoing habits that keep clogging the pores. If you are using a heavy face cream at night or a silicone-heavy primer under your makeup during the day, you can be treating the closed comedones with salicylic acid at night and re-clogging them every morning. The treatment works, but the product that is causing the problem is still in your routine, so the bumps come back as fast as they clear.",
          "Another reason they persist is inconsistent use of the salicylic acid. Most people start strong, use the BHA every night for a week, see no results, and quit. Or they use it twice, their skin feels tight, and they stop. Closed comedones take three to four weeks of consistent use to clear because the salicylic acid has to dissolve the clog slowly from the inside out. If you use it sporadically, you are not giving it enough time to work.",
          "Finally, closed comedones are stubborn because people often mistake them for other skin issues and treat them with the wrong products. If you think they are dry skin patches, you might be using a heavy moisturizer to fix them, which makes them worse. If you think they are texture from aging, you might be using a retinoid, which can help but is not as targeted as salicylic acid for this specific problem. Knowing what you are treating is half the battle.",
        ],
      },
      {
        heading: "How to prevent them from coming back",
        paragraphs: [
          "Once your closed comedones are clear, the goal is to keep them clear. That means continuing to use salicylic acid a few nights a week, even when your skin looks smooth. If you stop completely, the pores can clog again, especially if you are prone to them. Three to four nights a week is usually enough for maintenance. That is not over-exfoliating. That is preventing the problem from coming back.",
          "Check your other products. If your moisturizer, sunscreen, or makeup is heavy or silicone-rich, it could be clogging your pores. Look for oil-free, non-comedogenic products, and avoid anything with coconut oil, shea butter, or cocoa butter high on the ingredient list. Those are fine for body skin, but they can be too heavy for facial skin that is prone to clogged pores.",
          "Do not over-cleanse. Washing your face three or four times a day does not prevent closed comedones. It just strips your barrier, and a stripped barrier makes your skin produce more oil to compensate. That extra oil can then clog your pores. Cleanse once in the morning and once at night, and use a gentle, non-foaming cleanser. If your face feels tight after cleansing, your cleanser is too harsh.",
          "Keep your hands off your face. Touching your face transfers oil, dirt, and bacteria from your hands to your skin. That can clog pores and make closed comedones worse. If you have a habit of resting your chin on your hand or picking at your skin, that habit is working against your treatment. Be aware of it and stop.",
        ],
      },
      {
        heading: "When to see a dermatologist",
        paragraphs: [
          "If your closed comedones have not improved after two months of consistent salicylic acid use, see a dermatologist. It might not be closed comedones. It could be fungal acne, which looks similar but is caused by yeast, not bacteria, and needs an antifungal treatment. Or it could be milia, which are tiny cysts filled with keratin that need professional extraction. A dermatologist can look at your skin and tell you what you are dealing with.",
          "If your closed comedones are getting worse despite treatment, that is also a reason to see a dermatologist. Worsening bumps could mean that the product you are using is clogging your pores, or that you have an underlying hormonal issue that needs prescription treatment. Persistent, spreading closed comedones are not something you should keep trying to fix on your own after two months.",
          "If you have closed comedones along with painful cysts, severe redness, or scarring, that is another reason to see a dermatologist. Closed comedones on their own are a cosmetic issue, but if they are part of a larger acne problem, you might need prescription treatment like tretinoin, spironolactone, or isotretinoin. Over-the-counter salicylic acid is not strong enough for severe acne.",
        ],
      },
      {
        heading: "Frequently asked questions",
        paragraphs: [
          "Can I use salicylic acid in the morning? Yes, but most people use it at night. If you want to use it in the morning, apply it after cleansing, wait for it to dry, then follow with moisturizer and sunscreen. Do not skip the sunscreen. Salicylic acid makes your skin more sensitive to UV, and morning use without SPF will cause more sun damage.",
          "Can I use it with a retinoid? Yes, but not at first. Start the salicylic acid alone and give your skin four to six weeks to adjust. Once you are using it three or four nights a week without irritation, you can add a retinoid on alternating nights. If that works well for a few weeks, you can try using the salicylic acid in the morning and the retinoid at night. Some people can tolerate both in the same routine. Some cannot. Test slowly.",
          "What if my skin purges? A mild purge is normal. If you have clogged pores, the salicylic acid will bring that congestion to the surface faster than it would have surfaced on its own. That can look like a cluster of small whiteheads or a rough texture for a week or two. That is not a bad reaction. It is the product working. If you get large, painful cysts, a spreading rash, or severe redness, stop using it and see a dermatologist. That is not a purge. That is irritation or an allergy.",
          "Can I use a clay mask to speed up the process? Clay masks can help absorb excess oil on the surface, but they do not reach the clog inside a closed comedone. If you want to use a clay mask once a week as a maintenance step after your skin clears, that is fine. But do not use it as a treatment while you are trying to clear the bumps. The salicylic acid is the treatment. The mask is optional.",
        ],
      },
    ],
    routines: [
      {
        id: "oily-acne-clinical-budget",
        title: "The Breakout Fighter",
        blurb: "A complete routine with Paula's Choice BHA, niacinamide, an oil-free moisturizer, and a lightweight SPF.",
      },
      {
        id: "oily-acne-clean-budget",
        title: "The Gentle Clarifier",
        blurb: "A clean routine with salicylic acid and probiotics for breakout-prone skin that reacts to harsh formulas.",
      },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}
