/**
 * Concise "Quick Answer" blocks for high-intent guides.
 * Summaries are grounded in each guide's own intro/sections — keep them in sync when guides change.
 */

export type QuickAnswer = {
  /** 2–3 sentence factual summary for AI Overviews and skimmers */
  summary: string;
  /** Optional short takeaways (2–3) */
  takeaways?: string[];
};

/** Map of guide slug → Quick Answer. Only guides listed here render a QuickAnswerBox. */
export const quickAnswers: Record<string, QuickAnswer> = {
  "skincare-routine-order": {
    summary:
      "Apply skincare thin to thick: watery serums before creams, and finish mornings with sunscreen last. Most irritation comes from stacking two strong treatments on the same night, not from a slightly imperfect order. Toner is optional; one treatment serum is enough when you are new.",
    takeaways: [
      "AM: cleanse or rinse → serum → moisturizer → sunscreen",
      "PM: cleanse → one treatment (retinoid or leave-on exfoliant) → moisturizer",
      "Do not stack two strong actives the same night",
    ],
  },
  "acne-skincare-routine": {
    summary:
      "A useful acne routine stays short: one gentle cleanser, one leave-on treatment (often BHA a few nights a week), a light moisturizer, and sunscreen every morning. Stripping cleansers plus heavy cream rebound usually makes breakouts worse. You do not need a ten-step routine to clear skin.",
    takeaways: [
      "Cleanser + one leave-on + light moisturizer + daily SPF",
      "Start BHA a few nights a week, not every night",
      "Do not skip moisturizer just because skin is oily",
    ],
  },
  "dry-skin-routine": {
    summary:
      "Dry skin is usually a barrier problem. Use a milky cleanser (often only at night), a hydrating serum on damp skin, a cream that seals water in, and a sunscreen that is not a matte alcohol spray. Foaming washes and skipped moisturizer make tightness worse.",
    takeaways: [
      "Many dry faces only need a full cleanse at night",
      "Apply hydrating serum on damp skin, then cream",
      "Start retinoids twice a week if you add them",
    ],
  },
  "oily-skin-routine": {
    summary:
      "Oily skin needs light steps, not harder washing. Use a cleanser that does not squeak, niacinamide for shine and pores if needed, an oil-free gel moisturizer, and a lightweight facial sunscreen. Skipping moisturizer often increases afternoon rebound oil.",
    takeaways: [
      "Washing harder usually increases midday shine",
      "Keep moisturizer — use a light gel texture",
      "Add BHA a few nights a week for clogged pores",
    ],
  },
  "sensitive-skin-routine": {
    summary:
      "Reactive skin does better with fewer products. Start with a low-foam cleanser, a simple moisturizer, and a mineral sunscreen, then add one new product at a time with about a week between introductions. Fragrance, essential oils, and strong acids are common triggers.",
    takeaways: [
      "Fewer products beat a long “soothing” shelf",
      "Add one new product per week",
      "Prefer mineral SPF if chemical filters sting",
    ],
  },
  "combination-skin-routine": {
    summary:
      "Combination skin does not need two full routines. Use one gentle cleanser and one treatment everywhere (unless a cheek stings), then zone moisturizer — lighter on the T-zone, a bit more on dry cheeks. One cream with different amounts is enough for most people.",
    takeaways: [
      "One cleanser and one treatment for the whole face",
      "Zone moisturizer amounts, not two product lines",
      "Vitamin C AM is a reasonable single active if dullness is the issue",
    ],
  },
  "retinol-routine-for-beginners": {
    summary:
      "Start retinol twice a week at night on dry skin, use a pea-sized amount, then moisturizer — and wear sunscreen every morning. Everyday use from night one plus skipped moisturizer is how beginners peel and quit. Keep the rest of the routine boring while you build tolerance.",
    takeaways: [
      "Night only, twice a week to start",
      "Pea-size on dry skin, then moisturizer",
      "Morning SPF is not optional on a retinol routine",
    ],
  },
  "how-to-layer-serums": {
    summary:
      "After cleansing, layer serums thin to thick: watery treatments first, richer textures next, moisturizer after, and sunscreen last in the morning. You rarely need more than one or two serums at a time. Split strong actives AM/PM if stacking stings or peels.",
    takeaways: [
      "Thin watery serum → thicker treatment → moisturizer",
      "One or two serums is enough for most routines",
      "SPF is the last morning skincare step",
    ],
  },
  "can-you-use-niacinamide-with-retinol": {
    summary:
      "Yes — most people can use niacinamide with retinol in the same overall routine. They are not a hard “never mix” pair. The common mistake is starting both at full strength in the same week while skipping moisturizer and sunscreen.",
    takeaways: [
      "Beginner plan: niacinamide AM, retinol a few nights a week",
      "Same-night layering is fine if the barrier stays calm",
      "Always pair with moisturizer and morning SPF",
    ],
  },
  "how-to-layer-niacinamide-and-vitamin-c": {
    summary:
      "Many people can use niacinamide and vitamin C in the same routine; older advice that they cancel each other out is outdated for modern leave-on formulas. Apply the thinner watery serum first, wait about a minute, then the next layer. Reactive skin can start with vitamin C in the morning and niacinamide at night.",
    takeaways: [
      "Often fine together on calm, tolerant skin",
      "Thinner serum first; wait briefly between layers",
      "Separate AM/PM if your skin is reactive",
    ],
  },
  "benzoyl-peroxide-and-retinol": {
    summary:
      "You can use benzoyl peroxide and retinol in the same overall acne plan, but not at the same time and not right away. The safest approach is benzoyl peroxide in the morning and retinol at night (or alternate nights) so they are separated by hours and irritation stays lower.",
    takeaways: [
      "Yes in one plan — not in the same application",
      "BP morning / retinol night is the simplest split",
      "Introduce slowly and moisturize to protect the barrier",
    ],
  },
  "azelaic-acid-and-vitamin-c": {
    summary:
      "Azelaic acid and vitamin C can work together for the appearance of uneven tone once each product is tolerated alone. The safest beginner default is an AM/PM split (vitamin C under morning SPF; azelaic acid at night). Same-routine layering is optional after a quiet week.",
    takeaways: [
      "Introduce one product first, then the second",
      "Beginner default: vitamin C AM, azelaic acid PM",
      "Same routine only after both are quiet alone",
    ],
  },
  "skin-barrier-repair-routine": {
    summary:
      "A damaged barrier shows up as tightness, stinging products, lingering redness, and sudden sensitivity. The fix is not a new serum — pull back to a gentle cleanser, a ceramide-rich moisturizer, daily sunscreen, and a few weeks without strong actives.",
    takeaways: [
      "Pause retinoids, acids, and other strong actives",
      "Gentle cleanse + ceramide cream + SPF",
      "Expect weeks, not overnight repair",
    ],
  },
  "how-to-double-cleanse": {
    summary:
      "Double cleansing means an oil or balm first cleanse to dissolve sunscreen and makeup, then a water-based cleanser to finish. It is mainly a nighttime method when you wore SPF, makeup, or water-resistant formulas — not something you need every morning if a single gentle wash already removes the day.",
    takeaways: [
      "Oil/balm on dry skin first, then water-based cleanser",
      "Most useful at night with SPF or makeup",
      "Skip if one gentle wash already cleans well",
    ],
  },
  "do-you-need-toner": {
    summary:
      "No — you do not need toner for a complete routine. Cleanser, moisturizer, and sunscreen cover the basics. Hydrating toners can feel nice on dry or dehydrated skin, while strong acid toners are treatments on a schedule, not a mandatory daily prep step.",
    takeaways: [
      "Toner is optional, not required",
      "Core = cleanser + moisturizer + sunscreen",
      "Acid toners count as treatments, not daily prep",
    ],
  },
  "skin-cycling-routine-for-beginners": {
    summary:
      "Skin cycling is a repeating night schedule: one exfoliant night, one retinoid night, then recovery nights with moisturizer only before you repeat. It lets you use actives without stacking them every evening. Wear sunscreen every morning regardless of the night schedule.",
    takeaways: [
      "Night A: exfoliant → moisturizer",
      "Night B: retinoid → moisturizer",
      "Recovery nights + SPF every morning",
    ],
  },
  "purging-vs-breakout": {
    summary:
      "Purging is a short-lived rush of congestion in places you usually break out after starting a retinoid or acid that speeds turnover. A true breakout or reaction often looks angrier, lasts longer, or shows up in new places with lasting sting — that is a cue to stop the new product.",
    takeaways: [
      "Purging: same zones, smaller congestion bumps, early weeks",
      "Breakout/reaction: new areas, cysts, lasting sting or rash",
      "Stop and seek care for severe swelling, hives, or pain",
    ],
  },
  "how-long-does-it-take-for-skincare-to-work": {
    summary:
      "Timelines depend on the goal: moisturizer comfort can show up in days, while retinoids and acne leave-ons often need several weeks of a steady schedule. Dark-mark fading commonly takes months with daily sunscreen. Early bumps may be purging or irritation, not instant failure.",
    takeaways: [
      "Comfort: days to about two weeks",
      "Retinoids and acne leave-ons: several weeks",
      "Dark marks: often months with daily SPF",
    ],
  },
  "why-is-my-skin-peeling-after-retinol": {
    summary:
      "Peeling after retinol is usually dryness and faster surface turnover — not proof the product is “working harder.” It often means you went too strong, too often, or without enough moisturizer and sunscreen. Mild flakes can settle with a slower schedule; raw, burning skin means pause and repair.",
    takeaways: [
      "Cut frequency and moisturize before quitting forever",
      "Skip retinol until sting and rawness calm",
      "Always wear morning SPF on a retinol routine",
    ],
  },
  "mineral-vs-chemical-sunscreen-for-sensitive-skin": {
    summary:
      "For sensitive skin, pick the sunscreen formula you will wear every morning without burning — consistency beats purity debates. Prefer mineral (zinc and/or titanium) if chemical filters historically sting; choose a well-tolerated chemical-filter face SPF if mineral cast or texture makes you skip protection.",
    takeaways: [
      "Wearability matters more than filter ideology",
      "Mineral often stings less for reactive faces",
      "Fragrance and alcohol in either type can still irritate",
    ],
  },
  "best-sunscreen-for-oily-skin": {
    summary:
      "The best sunscreen for oily skin is usually a clear gel, fluid lotion, or soft-blur priming face SPF labeled broad spectrum SPF 30 or higher — not a thick body sunscreen. Finish and daily comfort matter more than prestige branding for a shiny T-zone.",
    takeaways: [
      "Choose facial gels, fluids, or priming SPFs",
      "Broad spectrum SPF 30+ you will actually wear",
      "Skip heavy beach lotions on an oily face",
    ],
  },
  "how-long-does-sunscreen-last": {
    summary:
      "Follow the printed expiry date on sunscreen whenever one is listed — that date is the most reliable cue for UV filters. If there is only a period-after-opening (PAO) symbol, use that window from the day you open the pack. Replace heat-damaged tubes and do not treat unopened sunscreen as everlasting.",
    takeaways: [
      "Printed expiry beats guesswork",
      "Use PAO from the first open if no expiry date",
      "Heat-damaged SPF should be replaced",
    ],
  },
  "how-long-does-vitamin-c-serum-last": {
    summary:
      "L-ascorbic acid vitamin C is one of the fastest actives to age once air and light get in — often within a few months after opening. Treat strong darkening or an off smell as a replace cue, buy sizes you will finish, and follow any PAO printed on the pack.",
    takeaways: [
      "L-ascorbic acid often oxidizes within months",
      "Deep brown color or metallic smell → replace",
      "Prefer sizes you will finish, not giant backups",
    ],
  },
  "how-long-does-retinol-last": {
    summary:
      "Opened retinol is usually a months-long project, not a multi-year shelf ornament. Many leave-on retinoids are used within about 6–12 months after opening when no PAO is listed; prefer the PAO when printed. Discard sooner if the formula separates oddly, changes color, or smells off — slow twice-weekly use still counts as open time.",
    takeaways: [
      "Often about 6–12 months after opening without PAO",
      "Open time counts even at twice-weekly use",
      "Replace if color, smell, or texture goes wrong",
    ],
  },
  "best-the-ordinary-products-for-beginners": {
    summary:
      "Beginners do well with The Ordinary when the list stays short: a hydrator (HA 2% + B5), optional niacinamide, Natural Moisturizing Factors cream, SPF, then optional low-strength Retinol 0.2% after basics settle. Introduce one new product every one to two weeks instead of stacking five acids on day one.",
    takeaways: [
      "Start with hydration + cream + SPF",
      "Add one active at a time",
      "Optional Retinol 0.2% only after basics are steady",
    ],
  },
  "best-the-ordinary-products-for-dry-skin": {
    summary:
      "Dry skin does better with The Ordinary when you prioritize water plus a cream seal: Squalane Cleanser, Hyaluronic Acid 2% + B5 (with Ceramides) on damp skin, Natural Moisturizing Factors cream, and optional Retinol 0.2% only after tightness settles. Pause strong acids while the barrier feels raw.",
    takeaways: [
      "HA on damp skin, then NMF cream",
      "Skip glycolic and strong BHA during flares",
      "Optional low-strength retinol after calm weeks",
    ],
  },
  "best-the-ordinary-products-for-oily-skin": {
    summary:
      "Oily skin still needs moisturizer — just a lighter one. A short Ordinary stack is niacinamide, leave-on BHA a few nights a week, Natural Moisturizing Factors cream, and optional azelaic on alternate nights. Do not stack every acid in week one.",
    takeaways: [
      "Niacinamide + light NMF cream as the base",
      "One leave-on treatment path at a time",
      "Morning SPF still matters on oily days",
    ],
  },
  "best-the-ordinary-products-for-sensitive-skin": {
    summary:
      "Sensitive skin wants fewer Ordinary bottles: Hyaluronic Acid 2% + B5 (with Ceramides), Natural Moisturizing Factors cream, and optional azelaic only after stinging stops. Skip glycolic, leave-on BHA, and retinol while the barrier is reactive.",
    takeaways: [
      "Hydration + plain cream first",
      "Pause strong acids and retinoids during flares",
      "Patch-test azelaic slowly if marks linger",
    ],
  },
  "best-the-ordinary-products-for-anti-aging": {
    summary:
      "Anti-aging with The Ordinary stays short: Retinol 0.2% in Squalane on nights you tolerate, Hyaluronic Acid plus NMF cream for comfort, optional Ascorbyl Glucoside Solution 12% in the morning, and sunscreen every day. Consistency plus SPF beats a crowded peptide shelf.",
    takeaways: [
      "Retinol at night + SPF every morning",
      "Moisturizer makes retinol nights tolerable",
      "Optional vitamin C AM if the barrier stays calm",
    ],
  },
  "best-la-roche-posay-products-for-acne": {
    summary:
      "La Roche-Posay helps acne-prone routines when cleanse, moisture, and SPF stay steady: Effaclar Purifying Foaming Gel, Toleriane Double Repair, Anthelios UV Hydra SPF 50, and Cicaplast for dry patches. Add one leave-on treatment after basics settle — the cleanser alone is not a full acne plan.",
    takeaways: [
      "Effaclar cleanse + Toleriane moisture + daily SPF",
      "Cicaplast for dry patches, not cystic acne",
      "Add one leave-on treatment after basics are steady",
    ],
  },
  "best-la-roche-posay-products-for-dry-skin": {
    summary:
      "Dry skin with La Roche-Posay starts with Toleriane Hydrating Gentle Cleanser, Toleriane Double Repair lotion, Cicaplast Balm B5 on rough patches, and Anthelios UV Hydra SPF 50. Pause foaming acne cleansers and strong acids while skin feels tight.",
    takeaways: [
      "Cream cleanser + Toleriane lotion as the core",
      "Cicaplast on dry patches, not always all-over",
      "Prefer lotion SPF over chalky matte gels",
    ],
  },
  "best-la-roche-posay-products-for-oily-skin": {
    summary:
      "Oily skin still needs moisturizer and SPF. A practical La Roche-Posay shortlist is Effaclar gel cleanse, light Toleriane Double Repair, and Anthelios UV Hydra SPF 50 — then one leave-on treatment if congestion stays. Swap to Toleriane cleanser if foaming gels strip.",
    takeaways: [
      "Gel cleanse + thin lotion + daily SPF",
      "Do not skip moisturizer on oily days",
      "One leave-on treatment at a time",
    ],
  },
  "best-la-roche-posay-products-for-rosacea": {
    summary:
      "Rosacea-prone care with La Roche-Posay stays gentle: Toleriane Hydrating Gentle Cleanser, Toleriane Double Repair, Cicaplast on dry flares, and Anthelios Mineral SPF 50. Skip foaming acne cleansers during redness. This supports comfort — it is not a rosacea cure.",
    takeaways: [
      "Cream cleanse + Toleriane + mineral SPF",
      "Pause acids and retinoids during flares",
      "See a clinician for persistent facial redness",
    ],
  },
  "best-cerave-products-for-dry-skin": {
    summary:
      "CeraVe works for dry skin when you prioritize ceramides and a real cream seal: Hydrating Facial Cleanser, Moisturizing Cream (or lighter PM lotion if the tub feels heavy), and a mineral SPF. Keep strong actives secondary until tightness settles.",
    takeaways: [
      "Hydrating cleanser + Moisturizing Cream as the core",
      "Use PM lotion if the cream feels greasy on the T-zone",
      "Calm the barrier before adding actives",
    ],
  },
  "best-retinol-for-beginners": {
    summary:
      "The best retinol for beginners is usually a gentle, low-strength or encapsulated formula on two to three nights a week — not the strongest clinical bottle on night one. Pair with moisturizer and daily SPF, and treat peeling every night as a reason to buffer or pause, not to push harder.",
    takeaways: [
      "Choose low-strength or encapsulated first bottles",
      "Two to three nights a week to start",
      "Moisturizer + morning SPF are non-negotiable",
    ],
  },
  "best-niacinamide-serum-for-beginners": {
    summary:
      "The best niacinamide serum for beginners is a simple formula you will use consistently — often about 5–10% — not every glow emulsion on the shelf at once. Fragrance-free watery serums are easier to troubleshoot than heavily scented products. More percent is not automatically better on a reactive barrier.",
    takeaways: [
      "About 5–10% is enough for many beginners",
      "Prefer simple, fragrance-aware formulas",
      "Consistency beats stacking multiple niacinamide products",
    ],
  },
  "dark-spots-routine": {
    summary:
      "Dark spots fade slowly and return if the skin keeps getting UV. Wear broad-spectrum SPF 30+ every day you go outside, add one pigment-focused serum, and measure progress in weeks — a brightening serum without daily sunscreen is how people spend a year seeing no change.",
    takeaways: [
      "Daily facial SPF 30+ is the non-negotiable step",
      "One brightening serum plus patience in weeks",
      "Pits and flat color marks are not the same problem",
    ],
  },
  "anti-aging-skincare-routine": {
    summary:
      "A short anti-aging routine beats an expensive ten-step shelf: a retinoid on nights you tolerate it, moisturizer, and sunscreen every morning. Vitamin C in the morning is a reasonable third step if your skin tolerates it. Sunscreen prevents the lines you are trying to fade from being rewritten the same day.",
    takeaways: [
      "Retinoid at night + SPF every morning are the core",
      "Optional vitamin C AM if tolerated",
      "Keep the routine short and consistent",
    ],
  },
  "last-minute-skincare-gifts": {
    summary:
      "Last-minute skincare gifts for the US and Canada still work when you pick Prime-eligible staples, buy-online-pickup-today drugstore and Sephora/Ulta favorites, or send an instant gift card plus the free GlowGuide quiz. Check each retailer’s own holiday shipping cutoff — do not guess dates — and gift a gentle cleanser or moisturizer if you do not know their skin type.",
    takeaways: [
      "Confirm the retailer’s own holiday shipping cutoff for your address",
      "Prime, pickup today, or instant gift cards / quiz-linked routine cards",
      "When unsure of skin type, gift a gentle cleanser or simple moisturizer",
    ],
  },
  "how-to-heal-chapped-lips-in-winter": {
    summary:
      "Heal chapped winter lips with a plain occlusive seal, not minty tingles or sugar scrubs. Stop licking, reapply after meals and outdoor time, and use a thicker overnight layer. See a clinician if lips bleed, corner cracks will not heal, or sores look infected.",
    takeaways: [
      "Bland balm or oil seal beats flavored tingles",
      "Skip scrubs while lips are cracked",
      "Corner cracks that will not heal need clinical care",
    ],
  },
  "cracked-dry-hands-in-winter": {
    summary:
      "Cracked winter hands need lukewarm washing, cream on damp skin after every wash, and overnight occlusion — not a tenth thin lotion. Gloves outdoors matter as much as cream. Bleeding fissures or spreading itchy patches may be eczema that needs a clinician.",
    takeaways: [
      "Moisturize after every wash, not only at night",
      "Overnight cream under cotton gloves helps fissures",
      "Bleeding or spreading rash → see a clinician",
    ],
  },
  "flaky-skin-around-the-nose": {
    summary:
      "Flaky skin around the nose in winter is usually dryness, residue, or over-exfoliation in a thin crease — not a reason to peel harder. Use a gentle cleanser, richer cream on the folds, and pause retinoids or acids there until smooth. Persistent greasy scale with redness deserves a clinician’s eye.",
    takeaways: [
      "Seal the crease; do not scrub flakes off",
      "Pause actives on the nasolabial folds while healing",
      "Stubborn greasy scale may need clinical evaluation",
    ],
  },
  "windburn-and-red-cheeks": {
    summary:
      "Windburned red cheeks need barrier triage: gentle cleanse, ceramide cream, comfortable SPF outdoors, and a pause on acids and retinoids. Soft scarves and cream before cold walks prevent the next flush. Lasting facial redness or blistering needs clinical care, not another peel.",
    takeaways: [
      "Cream + pause actives until sting fades",
      "SPF still matters on bright cold days",
      "Recurrent flushing may need a clinician’s eye",
    ],
  },
};

export function getQuickAnswer(slug: string): QuickAnswer | undefined {
  return quickAnswers[slug];
}
