import type { Guide, GuideShopProduct } from "@/data/guides";
import {
  amazonCaUrl,
  amazonUrl,
  canadaOptionForAsin,
  cjPaulasChoiceUrl,
} from "@/lib/affiliate";

const TO_NIAC = amazonUrl("B01MDTVZTZ");
const TO_NIAC_CA = amazonCaUrl("B01MDTVZTZ");
const TO_HA = amazonUrl("B01MYEZPC8");
const TO_HA_CA = amazonCaUrl("B01MYEZPC8");
const CERAVE_HYDRATING = amazonUrl("B01MSSDEPK");
const CERAVE_HYDRATING_CA = amazonCaUrl("B01MSSDEPK");
const CERAVE_FOAMING = amazonUrl("B00NQ3463K");
const CERAVE_CREAM = amazonUrl("B087GNBPXT");
const CERAVE_CREAM_CA = amazonCaUrl("B087GNBPXT");
const CERAVE_PM = amazonUrl("B00365DABC");
const CERAVE_MINERAL = amazonUrl("B07KL5K96X");
const CERAVE_RET = amazonUrl("B09NM9TFF2");
const CERAVE_RET_CA =
  canadaOptionForAsin("B09NM9TFF2")?.url ?? amazonCaUrl("B09NM9TFF2");
const LRP_ANTH_MIN = amazonUrl("B007U54P36");
const LRP_TOLERIANE = amazonUrl("B01N9SPQHQ");
const VANICREAM = amazonUrl("B00QY1XZ4W");
const ELTAMD = amazonUrl("B002MSN3QQ");
const PC_BHA = cjPaulasChoiceUrl(
  "/skin-perfecting-2pct-bha-liquid-exfoliant/201.html",
);

const DECIEM = "https://deciem.com/";
const ORDINARY = "https://theordinary.com/";
const PROVINCE = "https://provinceapothecary.com/";
const CONSONANT = "https://www.consonant.com/";

const DISCLOSURE =
  "Affiliate disclosure: product links may earn us a commission through Amazon.ca Associates (tag glowguidelo0a-20), Amazon.com (glowguidelove-20), Paula's Choice (CJ), and other approved partners. The price you pay stays the same. Retail prices change — always check the seller before you buy.";

function pick(
  category: string,
  brand: string,
  name: string,
  reason: string,
  affiliateUrl: string,
  canadaAffiliateUrl?: string,
): GuideShopProduct {
  return { category, brand, name, reason, affiliateUrl, canadaAffiliateUrl };
}

function shopLine(label: string, url: string, ca?: string): string {
  if (ca) return `${label} ([Amazon](${url}); [Amazon.ca](${ca}))`;
  return `${label} ([Amazon](${url}))`;
}

/** Canada-focused shopping and brand guides. */
export const canadaGuides: Guide[] = [
  {
    slug: "best-sunscreens-you-can-buy-in-canada",
    title: "Best sunscreens you can buy in Canada",
    description:
      "How Health Canada sunscreen filters work in plain language, plus drugstore and pharmacy SPF picks commonly sold in Canada — with Amazon.ca links where they exist.",
    eyebrow: "Canada",
    intro: `Sunscreen sold in Canada must be authorized by Health Canada — look for a DIN (drug) or NPN (natural health product) on the label. Filters and claims are limited to what the Primary Sunscreen Monograph allows; that is why some viral US-only formulas never appear on Canadian shelves. This guide sticks to products you can actually buy here. Match finish with the [sunscreen finder](/tools/sunscreen-finder), check bottle age in [how long does sunscreen last](/guides/how-long-does-sunscreen-last), and pair with the [quiz](/quiz) or [routine builder](/tools/routine-builder) if you still need a full routine.`,
    quickPicks: [
      pick(
        "Mineral SPF",
        "CeraVe",
        "Hydrating Mineral Sunscreen SPF 30",
        "Drugstore mineral option with ceramides.",
        CERAVE_MINERAL,
      ),
      pick(
        "Mineral SPF",
        "La Roche-Posay",
        "Anthelios mineral SPF",
        "Pharmacy mineral finish many sensitive faces use.",
        LRP_ANTH_MIN,
      ),
      pick(
        "Daily SPF",
        "EltaMD",
        "UV Clear SPF 46",
        "Often stocked via Canadian retailers and Amazon.ca searches.",
        ELTAMD,
      ),
    ],
    sections: [
      {
        heading: "Health Canada filters, simply",
        paragraphs: [
          "In Canada, sunscreens are regulated as drugs or natural health products — not as ordinary cosmetics. Authorized products carry a DIN or NPN.",
          "Mineral-only formulas use zinc oxide and/or titanium dioxide (NPN route when those are the only filters). Chemical filters such as avobenzone, octocrylene, or octisalate put a product on the drug (DIN) path.",
          "Not every US SPF is legal to sell here. Buying from a Canadian pharmacy, Shoppers, Sephora Canada, or Amazon.ca listing that ships in Canada is safer than assuming a US jar will clear the border.",
          "We do not claim one filter family is “stronger” than another — both routes follow Health Canada’s monograph rules. Choose by finish, skin feel, and what you will reapply.",
        ],
      },
      {
        heading: "Drugstore and pharmacy picks",
        paragraphs: [
          `${shopLine("CeraVe Hydrating Mineral Sunscreen SPF 30", CERAVE_MINERAL)} — a ceramide-friendly mineral cream many dry and sensitive faces recognize from Canadian pharmacies.`,
          `${shopLine("La Roche-Posay Anthelios mineral SPF", LRP_ANTH_MIN)} — pharmacy mineral option; check the exact Anthelios SKU’s DIN/NPN on the box you buy.`,
          `${shopLine("EltaMD UV Clear SPF 46", ELTAMD)} — widely recommended for acne-prone and sensitive faces; confirm the Canadian listing ships to your province.`,
          "For oily skin that hates cream SPF, see our [best sunscreen for oily skin](/guides/best-sunscreen-for-oily-skin) and compare finishes in store when possible.",
        ],
      },
      {
        heading: "How to shop SPF in Canada",
        paragraphs: [
          "Read the active ingredients and the DIN/NPN — not just the marketing front.",
          "Prefer sellers you trust for SPF (pharmacy chains, brand sites, Amazon.ca sold-by-Amazon when available).",
          "Pair morning SPF with a simple moisturizer from our [best drugstore skincare in Canada](/guides/best-drugstore-skincare-in-canada) list so the filter does not pill.",
          "Boxing Day and late-December sales often discount SPF — see [Boxing Day skincare sales 2026](/guides/boxing-day-skincare-sales-2026).",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "any-any-budget",
        title: "Budget starter",
        blurb: "Short set if you still need cleanser and moisturizer under SPF.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-drugstore-skincare-in-canada",
        label: "Best drugstore skincare in Canada",
      },
      {
        slug: "canadian-skincare-brands",
        label: "Canadian skincare brands",
      },
      {
        slug: "best-sunscreen-for-oily-skin",
        label: "Best sunscreen for oily skin",
      },
      {
        slug: "mineral-vs-chemical-sunscreen-for-sensitive-skin",
        label: "Mineral vs chemical sunscreen for sensitive skin",
      },
      {
        slug: "how-long-does-sunscreen-last",
        label: "How long does sunscreen last?",
      },
      {
        slug: "boxing-day-skincare-sales-2026",
        label: "Boxing Day skincare sales 2026",
      },
    ],
    faqs: [
      {
        question: "Why can’t I find some US sunscreens in Canada?",
        answer:
          "Health Canada only authorizes filters and claims that meet its monograph. Formulas sold only in the US may never get a Canadian DIN or NPN.",
      },
      {
        question: "Is mineral SPF always better for sensitive skin?",
        answer:
          "Not automatically. Mineral and chemical routes are both regulated; sensitivity is personal. Patch-test and pick a finish you will wear daily.",
      },
      {
        question: "Do I still need SPF in a Canadian winter?",
        answer:
          "UV still reaches skin on bright days and near snow. Daily SPF on exposed face skin remains the usual dermatology advice.",
      },
    ],
  },
  {
    slug: "best-drugstore-skincare-in-canada",
    title: "Best drugstore skincare in Canada",
    description:
      "Cleansers, moisturizers, serums, and beginner treatments you can actually find at Shoppers, Rexall, London Drugs, and Amazon.ca — with Canada affiliate links where they help.",
    eyebrow: "Canada",
    intro: `Canadian drugstore skincare is less about chasing viral US-only jars and more about knowing which Shoppers aisle, Rexall end-cap, or Amazon.ca listing will still be in stock next month. This GlowGuide map sticks to barrier-friendly staples that show up nationwide: CeraVe cleansers and creams, The Ordinary leave-ons made in Toronto, La Roche-Posay pharmacy moisturizers, and a few fragrance-free backups when your face is already angry. It is a shopping shortlist, not a live price ticker — CAD figures below are approximate as of Dec 2026 and move with Optimum points, Optimum offers, and Amazon.ca sellers. Sort AM/PM order in the [routine builder](/tools/routine-builder), rough out a cart in the [routine cost calculator](/tools/routine-cost-calculator), or take the [quiz](/quiz) when you want a matched four-step instead of picking bottles one by one.`,
    quickPicks: [
      pick(
        "Cleanser",
        "CeraVe",
        "Hydrating Facial Cleanser",
        "Fragrance-free cleanse for dry and sensitive skin.",
        CERAVE_HYDRATING,
        CERAVE_HYDRATING_CA,
      ),
      pick(
        "Moisturizer",
        "CeraVe",
        "Moisturizing Cream",
        "Ceramide cream for face and body.",
        CERAVE_CREAM,
        CERAVE_CREAM_CA,
      ),
      pick(
        "Serum",
        "The Ordinary",
        "Niacinamide 10% + Zinc 1%",
        "Toronto-made Deciem serum sold widely in Canada.",
        TO_NIAC,
        TO_NIAC_CA,
      ),
      pick(
        "Treatment",
        "CeraVe",
        "Resurfacing Retinol Serum",
        "Beginner retinol you can also find on Amazon.ca.",
        CERAVE_RET,
        CERAVE_RET_CA,
      ),
    ],
    sections: [
      {
        heading: "Where Canadians actually buy these",
        paragraphs: [
          "Shoppers Drug Mart and Pharmaprix stock CeraVe, La Roche-Posay, and rotating The Ordinary SKUs in most provinces; Optimum points and Beauty Bonus events often matter more than the sticker when you are choosing between a 237 ml cleanser and a travel size. Rexall and Independent pharmacies lean the same pharmacy brands with different flyer weeks. London Drugs is a strong Western Canada check for CeraVe tubs and Anthelios SPF when central Canada shelves look thin.",
          "Amazon.ca is useful when your nearest Shoppers is out of a specific pump or you want The Ordinary delivered to a rural address — prefer Sold by / Shipped by Amazon when the buy box is noisy, and still read the product title so you do not get a US-only filter SPF that will not clear a Canadian return. Sephora Canada is the other reliable Ordinary and Consonant lane; it is not a drugstore, but many Canadians cross-shop it for the same Toronto-made serums we list below.",
          "Cross-border Amazon.com carts look cheaper until duties, shipping, and a refused SPF show up. For anything with a DIN or NPN (especially sunscreen), buy through a Canadian pharmacy, Shoppers, Sephora Canada, or an Amazon.ca listing that ships in Canada. Pair this shelf map with [best sunscreens you can buy in Canada](/guides/best-sunscreens-you-can-buy-in-canada) before you treat SPF as just another cream.",
        ],
      },
      {
        heading: "Shelf map: role, where to look, CAD ballpark",
        paragraphs: [
          "Use the table as a first pass, then swap texture by skin type — foaming cleanser for oilier faces, cream jar for dry winters, lighter PM lotion under makeup. Prices are approximate Amazon.ca or pharmacy shelf ranges as of Dec 2026, not a promise at checkout.",
        ],
        table: {
          caption:
            "Canadian drugstore and pharmacy staples GlowGuide shops most often. CAD ranges are approximate (Dec 2026) and vary by province, size, and seller.",
          headers: [
            "Role",
            "Product",
            "Where Canadians find it",
            "Approx. CAD",
            "Notes",
          ],
          rows: [
            [
              "Gentle cleanse",
              "CeraVe Hydrating Facial Cleanser",
              "Shoppers, Rexall, Amazon.ca",
              "$18–$21 (larger)",
              "Dry / sensitive default",
            ],
            [
              "Oil-aware cleanse",
              "CeraVe Foaming Facial Cleanser",
              "Shoppers, pharmacies, Amazon",
              "$16–$20",
              "When Hydrating feels too creamy",
            ],
            [
              "Reactive cleanse",
              "Vanicream Gentle Facial Cleanser",
              "Amazon.ca / specialty shelves",
              "Varies",
              "Minimalist fragrance-free backup",
            ],
            [
              "Rich cream",
              "CeraVe Moisturizing Cream",
              "Shoppers, Rexall, Amazon.ca",
              "$18–$25 (tub)",
              "Face + body winter workhorse",
            ],
            [
              "Light lotion",
              "CeraVe PM Facial Moisturizing Lotion",
              "Pharmacies, Amazon",
              "$18–$22",
              "Niacinamide lotion under SPF",
            ],
            [
              "Pharmacy cream",
              "La Roche-Posay Toleriane Double Repair",
              "Shoppers / pharmacy counters",
              "$25–$35",
              "Sensitive-skin staple",
            ],
            [
              "Budget serum",
              "The Ordinary Niacinamide 10% + Zinc 1%",
              "Shoppers, Sephora CA, Amazon.ca",
              "~$6.60 / 30 ml",
              "Toronto-made; start every other day if you flush",
            ],
            [
              "Hydrator",
              "The Ordinary HA 2% + B5 (with Ceramides)",
              "Shoppers, Sephora CA, Amazon.ca",
              "~$10–$12",
              "On damp skin before cream",
            ],
            [
              "Beginner retinol",
              "CeraVe Resurfacing Retinol Serum",
              "Amazon.ca, some pharmacies",
              "$25–$26",
              "A few nights/week after cream is covered",
            ],
          ],
        },
      },
      {
        heading: "Cleansers that survive Canadian winters",
        paragraphs: [
          `${shopLine("CeraVe Hydrating Facial Cleanser", CERAVE_HYDRATING, CERAVE_HYDRATING_CA)} is the default GlowGuide wash for dry and sensitive faces: fragrance-free, ceramides, and large bottles that stretch across months of twice-daily use. Expect roughly CAD $18–$21 for bigger sizes on Amazon.ca as of Dec 2026; Shoppers Optimum events can undercut that if you already shop in store.`,
          `${shopLine("CeraVe Foaming Facial Cleanser", CERAVE_FOAMING)} earns a spot when Hydrating leaves an oily T-zone feeling coated. Foam once at night is enough for many people; morning water rinse plus a cream SPF often feels better than stripping the face twice.`,
          `${shopLine("Vanicream Gentle Facial Cleanser", VANICREAM)} is the minimalist backup when fragrance, essential oils, or “beauty” surfactants are the problem. Stock is patchier than CeraVe at every Shoppers, so Amazon.ca or a specialty pharmacy is the practical path — not a reason to skip cleanser entirely.`,
        ],
      },
      {
        heading: "Moisturizers for dry heat and pharmacy humidity",
        paragraphs: [
          `${shopLine("CeraVe Moisturizing Cream", CERAVE_CREAM, CERAVE_CREAM_CA)} in the tub is the winter face-and-neck cream many Canadians already own for body. A pea-sized amount after serum is enough on the face; more is not better if you clog easily. See [best CeraVe for dry skin](/guides/best-cerave-products-for-dry-skin) when you want SKU-level swaps.`,
          `${shopLine("CeraVe PM Facial Moisturizing Lotion", CERAVE_PM)} is the lighter night (or day-under-SPF) option with niacinamide when a jar feels heavy under makeup. It is not a retinol — do not treat the “PM” label as permission to skip sunscreen the next morning.`,
          `${shopLine("La Roche-Posay Toleriane Double Repair", LRP_TOLERIANE)} shows up at Shoppers pharmacy counters and is the cream many sensitive routines already trust. If fragrance-free drugstore brands are your whole lane, keep [drugstore brands for sensitive skin](/guides/best-drugstore-brands-for-sensitive-skin) open beside this page.`,
        ],
      },
      {
        heading: "Treatments and serums worth the leave-on step",
        paragraphs: [
          `${shopLine("The Ordinary Niacinamide 10% + Zinc 1%", TO_NIAC, TO_NIAC_CA)} is often about CAD $6.60 for 30 ml on Amazon.ca as of Dec 2026, and the same bottle sits at Sephora Canada and many Shoppers beauty walls. It is made in Toronto under DECIEM — ownership is Estée Lauder now, manufacturing is still Canadian for many SKUs. Start a few nights a week if you flush easily; more detail in [is The Ordinary niacinamide worth it](/guides/is-the-ordinary-niacinamide-worth-it).`,
          `${shopLine("The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides)", TO_HA, TO_HA_CA)} goes on damp skin before cream when the barrier feels tight but not inflamed. It is a hydrator, not a moisturizer — skip it if your air is so dry that water-only serums feel sticky without a cream seal.`,
          `${shopLine("CeraVe Resurfacing Retinol Serum", CERAVE_RET, CERAVE_RET_CA)} is a beginner retinol path on Amazon.ca (about CAD $25–$26 as of Dec 2026). Cover cleanser, cream, and SPF first; then add a few nights a week. Paula's Choice 2% BHA Liquid ([Paula's Choice](${PC_BHA})) ships to many Canadian addresses from the brand site when a local Shoppers shelf or Amazon.ca buy box is empty — availability in-store varies by location, so brand-site checkout is the reliable fallback.`,
        ],
      },
      {
        heading: "A simple Canadian AM / PM from this shelf",
        paragraphs: [
          "Keep watery steps before cream, and sunscreen last in the morning. One leave-on treatment is enough in month one — niacinamide or retinol, not both at full strength on night one. If you are building a full budget cart rather than hunting individual SKUs, the priced roles on [skincare routine under $50](/guides/skincare-routine-under-50) reuse many of these same bottles.",
        ],
        table: {
          caption:
            "Sample schedule using products commonly sold at Canadian drugstores and Amazon.ca. Lower frequency if you sting or peel.",
          headers: ["Step", "Morning", "Night", "Frequency"],
          rows: [
            [
              "1. Cleanse",
              "Water rinse or CeraVe Hydrating",
              "CeraVe Hydrating or Foaming",
              "Daily",
            ],
            [
              "2. Treatment",
              "Optional: Ordinary niacinamide",
              "Niacinamide most nights; retinol 2–3 nights/week once calm",
              "Build slowly",
            ],
            [
              "3. Moisturizer",
              "CeraVe PM or Toleriane",
              "CeraVe cream or Toleriane",
              "Daily",
            ],
            [
              "4. SPF",
              "DIN/NPN face SPF 30+",
              "—",
              "Every morning",
            ],
          ],
        },
      },
      {
        heading: "Build the rest of the plan without aisle overwhelm",
        paragraphs: [
          "SPF belongs on every morning face that goes outdoors — or sits near a bright window. Use [best sunscreens you can buy in Canada](/guides/best-sunscreens-you-can-buy-in-canada) for DIN/NPN context instead of importing a US-only filter. Brand deep-dives that stay drugstore-honest: [best CeraVe for dry skin](/guides/best-cerave-products-for-dry-skin), [best The Ordinary for beginners](/guides/best-the-ordinary-products-for-beginners).",
          "Made-in-Canada vs Canadian-owned is a separate shopping question — The Ordinary is Toronto-made under US ownership; Province Apothecary and Consonant are the Canadian-owned contrast on [Canadian skincare brands](/guides/canadian-skincare-brands).",
          "Seasonal stock-ups: [Boxing Day skincare sales 2026](/guides/boxing-day-skincare-sales-2026) and late-December pharmacy flyers often discount the same CeraVe tubs and Ordinary droppers listed here. Finish bottles before you buy backups just because the flyer looks good.",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "any-any-budget",
        title: "The Smart Start",
        blurb: "Budget four-step direction if you want a matched quiz routine.",
      },
      {
        id: "dry-aging-clean-mid",
        title: "Dry-skin calm",
        blurb: "Richer moisture when pharmacy cream is the main need.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-sunscreens-you-can-buy-in-canada",
        label: "Best sunscreens you can buy in Canada",
      },
      {
        slug: "canadian-skincare-brands",
        label: "Canadian skincare brands",
      },
      {
        slug: "best-cerave-products-for-dry-skin",
        label: "Best CeraVe products for dry skin",
      },
      {
        slug: "best-the-ordinary-products-for-beginners",
        label: "Best The Ordinary products for beginners",
      },
      {
        slug: "skincare-routine-under-50",
        label: "Skincare routine under $50",
      },
      {
        slug: "boxing-day-skincare-sales-2026",
        label: "Boxing Day skincare sales 2026",
      },
    ],
    faqs: [
      {
        question: "Are these CAD prices guaranteed?",
        answer:
          "No. Figures here are approximate Shoppers, Rexall, or Amazon.ca ranges as of Dec 2026. Optimum offers, bottle size, province, and seller all move the total — check the shelf or buy box before you commit.",
      },
      {
        question: "Shoppers or Amazon.ca — which should I use?",
        answer:
          "Shoppers (and Pharmaprix) when you want same-day pickup, Optimum points, or to read a DIN/NPN on an SPF box in person. Amazon.ca when your local wall is empty, you need The Ordinary delivered, or a rural address makes pharmacy runs costly. Prefer clear Amazon.ca sellers for actives and SPF.",
      },
      {
        question: "Can I buy Paula’s Choice at Shoppers?",
        answer:
          "Sometimes, but not reliably in every store. Brand-site checkout (linked above) and authorized online retailers are the fallback when the local beauty wall is empty.",
      },
      {
        question: "Is The Ordinary still Canadian?",
        answer:
          "DECIEM/The Ordinary products are still made in Toronto for many SKUs. Ownership is under Estée Lauder, so “Canadian-owned” no longer applies. See [Canadian skincare brands](/guides/canadian-skincare-brands) for that distinction.",
      },
      {
        question: "Do I need every product in the table?",
        answer:
          "No. A workable Canadian drugstore start is cleanser + moisturizer + SPF, then one serum. Adding retinol and BHA in the same week is how irritation — and wasted bottles — starts.",
      },
      {
        question: "What if my skin is reactive to fragrance?",
        answer:
          "Stay with CeraVe Hydrating or Vanicream, a plain cream, and mineral SPF with a DIN/NPN. Skip scented “glow” kits and essential-oil cleansers even if they sit beside CeraVe at Shoppers.",
      },
    ],
  },
  {
    slug: "canadian-skincare-brands",
    title: "Canadian skincare brands worth knowing",
    description:
      "The Ordinary/DECIEM, Province Apothecary, and Consonant — what “made in Canada” vs “Canadian-owned” actually means, plus honest shopping notes for Amazon.ca and brand sites.",
    eyebrow: "Canada",
    intro: `“Canadian skincare” gets used three different ways in marketing: made in Canada, Canadian-owned today, or Canadian-founded years ago. GlowGuide keeps those labels separate so you are not buying a story that the ownership fine print contradicts. This page focuses on three brands already familiar to Canadian shoppers — The Ordinary / DECIEM (Toronto-made, now Estée Lauder–owned), Province Apothecary (Toronto-based, Canadian-owned, plant-forward), and Consonant Skincare (Toronto-made, Canadian-owned clean beauty) — with brand-site links and Amazon.ca notes where Ordinary staples actually sell. It is not a complete directory of every indie label in the country, and it does not invent clinical credentials. Shop droppers on [Amazon.ca](https://www.amazon.ca/?tag=glowguidelo0a-20) or brand sites, then match cleanser–cream–SPF order with the [quiz](/quiz) or [routine builder](/tools/routine-builder).`,
    quickPicks: [
      pick(
        "Serum",
        "The Ordinary",
        "Niacinamide 10% + Zinc 1%",
        "Toronto-made DECIEM staple.",
        TO_NIAC,
        TO_NIAC_CA,
      ),
      pick(
        "Serum",
        "The Ordinary",
        "Hyaluronic Acid 2% + B5 (with Ceramides)",
        "Budget hydrator made in Toronto.",
        TO_HA,
        TO_HA_CA,
      ),
    ],
    sections: [
      {
        heading: "Three meanings of “Canadian” — pick which you care about",
        paragraphs: [
          "Made in Canada means manufacturing and often R&D sit here — The Ordinary’s Toronto labs are the clearest mass-market example on this page. That label can still be true after a foreign acquisition.",
          "Canadian-owned means the company that controls the brand is still Canadian. Province Apothecary and Consonant are widely described that way; confirm on their sites if ownership is your main filter, because acquisitions happen.",
          "Canadian-founded only tells you where the story started. It does not guarantee current ownership or that every SKU is compounded in Canada. When a homepage leads with maple leaves and buries the parent company, read the About page before you treat the brand as a local indie.",
        ],
        table: {
          caption:
            "How GlowGuide frames the three brands on this page. Ownership can change — verify on brand sites when that criterion matters to you.",
          headers: [
            "Brand",
            "Base / manufacturing",
            "Ownership (as commonly described)",
            "Best known for",
            "Where to shop",
          ],
          rows: [
            [
              "The Ordinary / DECIEM",
              "Toronto labs; many SKUs made in Canada",
              "Estée Lauder–owned (not Canadian-owned)",
              "Budget actives: niacinamide, HA, acids",
              "Sephora Canada, Shoppers, Amazon.ca, brand site",
            ],
            [
              "Province Apothecary",
              "Toronto-based; organic / plant-forward line",
              "Canadian-owned (confirm on site)",
              "Reactive and sensitive-leaning rituals; spa + products",
              "provinceapothecary.com",
            ],
            [
              "Consonant Skincare",
              "Toronto-made clean beauty",
              "Canadian-owned (confirm on site)",
              "Clean retail staples; Canadian clean-beauty history",
              "consonant.com and clean-beauty retailers",
            ],
          ],
        },
      },
      {
        heading: "The Ordinary / DECIEM — Toronto-made, not Canadian-owned",
        paragraphs: [
          "DECIEM launched The Ordinary from Toronto and still develops and produces many formulas in Toronto labs. Estée Lauder’s acquisition means “Canadian-owned” is the wrong claim even when the bottle still says made in Canada. GlowGuide treats Ordinary as a made-in-Canada value brand, not as an indie ownership story.",
          `${shopLine("Niacinamide 10% + Zinc 1%", TO_NIAC, TO_NIAC_CA)} and ${shopLine("Hyaluronic Acid 2% + B5 (with Ceramides)", TO_HA, TO_HA_CA)} are the two Ordinary bottles Canadians see most often at Sephora Canada, Shoppers beauty walls, and Amazon.ca. Niacinamide is the oil-and-pore look serum; HA is the damp-skin hydrator before cream — not a cream replacement. Approximate Amazon.ca pricing for niacinamide hovered near CAD $6.60 / 30 ml as of Dec 2026; always check the live listing.`,
          `Brand hubs: [The Ordinary](${ORDINARY}) and [DECIEM](${DECIEM}). For shortlists beyond this page, see [best The Ordinary for beginners](/guides/best-the-ordinary-products-for-beginners), [for acne](/guides/best-the-ordinary-products-for-acne), and [is The Ordinary niacinamide worth it](/guides/is-the-ordinary-niacinamide-worth-it). Pair Ordinary leave-ons with a boring drugstore cleanser and cream from [best drugstore skincare in Canada](/guides/best-drugstore-skincare-in-canada) so you are not buying four serums and no moisturizer.`,
        ],
      },
      {
        heading: "Province Apothecary — Toronto, plant-forward, Canadian-owned",
        paragraphs: [
          "Province Apothecary is a Toronto-based, Canadian-owned organic skincare brand with a spa practice beside the product line. The brand is known for reactive and sensitive-leaning rituals that lean botanical — a different lane from DECIEM’s clinical-looking droppers. GlowGuide does not claim dermatologist certification or medical outcomes for the line; shop it when you want a Canadian-owned, plant-forward option and you already tolerate botanical formulas.",
          `Buy directly at [provinceapothecary.com](${PROVINCE}) and check the live site for current prices, kits, and stock. Brand-site checkout is the honest path — we are not inventing Amazon.ca ASINs for every spa SKU.`,
          "If your face flares on essential oils or rich plant oils, keep a fragrance-free drugstore backup (CeraVe Hydrating or Vanicream plus a plain cream) while you patch-test anything new. Sensitive-skin drugstore context: [best drugstore brands for sensitive skin](/guides/best-drugstore-brands-for-sensitive-skin).",
        ],
      },
      {
        heading: "Consonant Skincare — Toronto clean beauty with Canadian roots",
        paragraphs: [
          "Consonant is a Toronto-made, Canadian-owned clean-skincare brand with a long presence in Canadian clean beauty retail. “Clean” here is a marketing and formulation philosophy — not a regulated medical category — so still read INCI lists if fragrance or a specific oil is your trigger.",
          `Shop at [consonant.com](${CONSONANT}) and through retailers that already carry the line. Consonant sits in a higher price band than The Ordinary; treat it as a Canadian-owned upgrade lane, not as a replacement for a CAD $7 niacinamide when budget is the constraint.`,
          "Morning SPF still needs a Health Canada–authorized DIN or NPN whether the moisturizer is Consonant or CeraVe. Pair any Canadian cream with pharmacy SPF guidance in [best sunscreens you can buy in Canada](/guides/best-sunscreens-you-can-buy-in-canada).",
        ],
      },
      {
        heading: "How to shop Canadian without the maple-leaf hype",
        paragraphs: [
          "Decide your priority before the homepage copy decides it for you. Care about manufacturing jobs? Lean made-in-Canada (Ordinary still qualifies for many SKUs). Care about ownership and keeping spend with Canadian companies? Prioritize Province Apothecary and Consonant, and re-check About pages after big industry news.",
          "Cross-check SPF for DIN/NPN and skip scented “Canadian wildcraft” claims if you are reactive. Maple branding does not make a filter legal to sell here, and it does not make a fragrance-free formula.",
          "Drugstore staples that ship nationally when you want Ordinary pricing without a full indie cart: [best drugstore skincare in Canada](/guides/best-drugstore-skincare-in-canada). Seasonal Canadian stock-ups: [Boxing Day skincare sales 2026](/guides/boxing-day-skincare-sales-2026).",
          "A practical split many GlowGuide readers use: Ordinary niacinamide + CeraVe cleanser/cream for the daily stack, then one Canadian-owned brand product (Consonant or Province Apothecary) as the “support local” spend — not six overlapping serums.",
        ],
      },
      { heading: "Affiliate disclosure", paragraphs: [DISCLOSURE] },
    ],
    routines: [
      {
        id: "any-any-budget",
        title: "Smart Start",
        blurb: "When you want Ordinary-level pricing in a full matched set.",
      },
    ],
    relatedGuides: [
      {
        slug: "best-drugstore-skincare-in-canada",
        label: "Best drugstore skincare in Canada",
      },
      {
        slug: "best-sunscreens-you-can-buy-in-canada",
        label: "Best sunscreens you can buy in Canada",
      },
      {
        slug: "best-the-ordinary-products-for-beginners",
        label: "Best The Ordinary products for beginners",
      },
      {
        slug: "is-the-ordinary-niacinamide-worth-it",
        label: "Is The Ordinary niacinamide worth it?",
      },
      {
        slug: "best-drugstore-brands-for-sensitive-skin",
        label: "Best drugstore brands for sensitive skin",
      },
    ],
    faqs: [
      {
        question: "Is The Ordinary still Canadian-owned?",
        answer:
          "No. Estée Lauder owns DECIEM. Many products are still made in Toronto — ownership and manufacturing are different labels. Do not treat Ordinary as a Canadian indie ownership story.",
      },
      {
        question: "Are Province Apothecary and Consonant Canadian-owned?",
        answer:
          "Both are widely described as Toronto-based Canadian-owned brands. Confirm current ownership on their sites if that is your main buying filter — GlowGuide will not invent a corporate chart.",
      },
      {
        question: "Where should I start if I only buy drugstore?",
        answer:
          "CeraVe cleanser and cream plus The Ordinary niacinamide cover most beginners. Use [best drugstore skincare in Canada](/guides/best-drugstore-skincare-in-canada) for Shoppers / Rexall / Amazon.ca links.",
      },
      {
        question: "Does “clean” on Consonant mean safer for sensitive skin?",
        answer:
          "Not automatically. Clean beauty is a brand philosophy, not a medical guarantee. Patch-test, read the ingredient list, and keep a fragrance-free pharmacy cream as backup if botanicals bother you.",
      },
      {
        question: "Can I buy Province Apothecary at Shoppers?",
        answer:
          "Do not count on every Shoppers wall. Brand-site checkout at provinceapothecary.com is the reliable path; local stock varies by city and season.",
      },
      {
        question: "Should I avoid The Ordinary because ownership changed?",
        answer:
          "Only if Canadian ownership is your hard rule. If you care about Toronto manufacturing and budget actives, Ordinary still fits that narrower definition — just do not market it to yourself as Canadian-owned.",
      },
    ],
  },
];
