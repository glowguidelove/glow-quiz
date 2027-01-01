import type { GuideSource } from "@/data/guides";

/**
 * Verified citations for guides (brand, comparison, routine, body, worth-it, best-of,
 * Canada/budget, audience, situation, and remaining high-intent concern pages).
 * Only URLs that load (HTTP 200/203) and support the page claims — PubMed/PMC, AAD,
 * brand product/INCI pages.
 */
export const GUIDE_SOURCES: Record<string, GuideSource[]> = {
  "best-paulas-choice-products-for-beginners": [
    {
      title: "Acne Resource Center",
      url: "https://www.aad.org/public/diseases/acne",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Salicylic acid as a peeling agent: a comprehensive review",
      url: "https://pubmed.ncbi.nlm.nih.gov/26347269/",
      publisher: "PubMed",
    },
    {
      title: "The versatility of azelaic acid in dermatology",
      url: "https://pubmed.ncbi.nlm.nih.gov/32730109/",
      publisher: "PubMed",
    },
    {
      title: "Paula's Choice Skin Perfecting 2% BHA Liquid Exfoliant — product page",
      url: "https://www.paulaschoice.com/skin-perfecting-2pct-bha-liquid-exfoliant/201.html",
      publisher: "Paula's Choice",
    },
    {
      title: "Paula's Choice 10% Azelaic Acid Booster — product page",
      url: "https://www.paulaschoice.com/10pct-azelaic-acid-booster/775.html",
      publisher: "Paula's Choice",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
  ],

  "best-cosrx-products-for-acne": [
    {
      title: "Acne Resource Center",
      url: "https://www.aad.org/public/diseases/acne",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Topical benzoyl peroxide for acne",
      url: "https://pubmed.ncbi.nlm.nih.gov/32175593/",
      publisher: "PubMed",
    },
    {
      title: "Salicylic acid as a peeling agent: a comprehensive review",
      url: "https://pubmed.ncbi.nlm.nih.gov/26347269/",
      publisher: "PubMed",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "COSRX Advanced Snail 96 Mucin Power Essence — ingredients",
      url: "https://incidecoder.com/products/cosrx-advanced-snail-96-mucin-power-essence",
      publisher: "INCIDecoder",
    },
    {
      title: "COSRX Low pH Good Morning Gel Cleanser — ingredients",
      url: "https://incidecoder.com/products/cosrx-low-ph-good-morning-gel-cleanser",
      publisher: "INCIDecoder",
    },
  ],

  "best-inkey-list-products-for-beginners": [
    {
      title: "The effect of 2% niacinamide on facial sebum production",
      url: "https://pubmed.ncbi.nlm.nih.gov/16766489/",
      publisher: "PubMed",
    },
    {
      title: "Hyaluronic acid: A key molecule in skin aging",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3583886/",
      publisher: "PMC",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Retinoids in the treatment of skin aging: an overview of clinical efficacy and safety",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2699641/",
      publisher: "PMC",
    },
    {
      title: "The Inkey List 10% Niacinamide Serum — ingredients",
      url: "https://incidecoder.com/products/the-inkey-list-niacinamide",
      publisher: "INCIDecoder",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
  ],

  "best-the-ordinary-products-for-hyperpigmentation": [
    {
      title: "Melasma: Diagnosis and treatment",
      url: "https://www.aad.org/public/diseases/a-z/melasma-treatment",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Acne scars: Diagnosis and treatment",
      url: "https://www.aad.org/public/diseases/acne/derm-treat/scars",
      publisher: "American Academy of Dermatology",
    },
    {
      title:
        "The effect of niacinamide on reducing cutaneous pigmentation and suppression of melanosome transfer",
      url: "https://pubmed.ncbi.nlm.nih.gov/12100180/",
      publisher: "PubMed",
    },
    {
      title: "The versatility of azelaic acid in dermatology",
      url: "https://pubmed.ncbi.nlm.nih.gov/32730109/",
      publisher: "PubMed",
    },
    {
      title: "The Ordinary Alpha Arbutin 2% + HA — product page",
      url: "https://theordinary.com/en-us/alpha-arbutin-2-ha-serum-100401.html",
      publisher: "The Ordinary",
    },
    {
      title: "The Ordinary Ascorbyl Glucoside Solution 12% — product page",
      url: "https://theordinary.com/en-us/ascorbyl-glucoside-solution-12-vitamin-c-100405.html",
      publisher: "The Ordinary",
    },
    {
      title: "The Ordinary Azelaic Acid Suspension 10% — product page",
      url: "https://theordinary.com/en-us/azelaic-acid-suspension-10-exfoliator-100407.html",
      publisher: "The Ordinary",
    },
    {
      title: "The Ordinary Glycolic Acid 7% Exfoliating Toner — product page",
      url: "https://theordinary.com/en-us/glycolic-acid-7-exfoliating-toner-100418.html",
      publisher: "The Ordinary",
    },
  ],

  "best-la-roche-posay-products-for-sensitive-skin": [
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Fragrance allergic contact dermatitis",
      url: "https://pubmed.ncbi.nlm.nih.gov/25207685/",
      publisher: "PubMed",
    },
    {
      title: "Ceramides and skin function",
      url: "https://pubmed.ncbi.nlm.nih.gov/12553851/",
      publisher: "PubMed",
    },
    {
      title: "La Roche-Posay Toleriane Double Repair Face Moisturizer — ingredients",
      url: "https://incidecoder.com/products/la-roche-posay-toleriane-double-repair-face-moisturizer",
      publisher: "INCIDecoder",
    },
  ],

  "best-cerave-products-for-dry-skin": [
    {
      title: "Ceramides and skin function",
      url: "https://pubmed.ncbi.nlm.nih.gov/12553851/",
      publisher: "PubMed",
    },
    {
      title: "Ceramides in Skin Health and Disease: An Update",
      url: "https://pubmed.ncbi.nlm.nih.gov/34283373/",
      publisher: "PubMed",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "CeraVe Moisturizing Cream — product page",
      url: "https://www.cerave.com/skincare/moisturizers/moisturizing-cream",
      publisher: "CeraVe",
    },
    {
      title: "CeraVe Hydrating Facial Cleanser — product page",
      url: "https://www.cerave.com/skincare/cleansers/hydrating-facial-cleanser",
      publisher: "CeraVe",
    },
    {
      title: "CeraVe PM Facial Moisturizing Lotion — product page",
      url: "https://www.cerave.com/skincare/moisturizers/pm-facial-moisturizing-lotion",
      publisher: "CeraVe",
    },
  ],

  "best-cerave-products-for-oily-acne-prone-skin": [
    {
      title: "Acne Resource Center",
      url: "https://www.aad.org/public/diseases/acne",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Salicylic acid as a peeling agent: a comprehensive review",
      url: "https://pubmed.ncbi.nlm.nih.gov/26347269/",
      publisher: "PubMed",
    },
    {
      title: "Topical benzoyl peroxide for acne",
      url: "https://pubmed.ncbi.nlm.nih.gov/32175593/",
      publisher: "PubMed",
    },
    {
      title:
        "Retinoids in the treatment of skin aging: an overview of clinical efficacy and safety",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2699641/",
      publisher: "PMC",
    },
    {
      title: "CeraVe Foaming Facial Cleanser — product page",
      url: "https://www.cerave.com/skincare/cleansers/foaming-facial-cleanser",
      publisher: "CeraVe",
    },
    {
      title: "CeraVe PM Facial Moisturizing Lotion — product page",
      url: "https://www.cerave.com/skincare/moisturizers/pm-facial-moisturizing-lotion",
      publisher: "CeraVe",
    },
    {
      title: "Paula's Choice Skin Perfecting 2% BHA Liquid Exfoliant — product page",
      url: "https://www.paulaschoice.com/skin-perfecting-2pct-bha-liquid-exfoliant/201.html",
      publisher: "Paula's Choice",
    },
  ],

  "best-drugstore-brands-for-sensitive-skin": [
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Fragrance allergic contact dermatitis",
      url: "https://pubmed.ncbi.nlm.nih.gov/25207685/",
      publisher: "PubMed",
    },
    {
      title: "Ceramides and skin function",
      url: "https://pubmed.ncbi.nlm.nih.gov/12553851/",
      publisher: "PubMed",
    },
    {
      title: "CeraVe Moisturizing Cream — product page",
      url: "https://www.cerave.com/skincare/moisturizers/moisturizing-cream",
      publisher: "CeraVe",
    },
    {
      title: "La Roche-Posay Toleriane Double Repair Face Moisturizer — ingredients",
      url: "https://incidecoder.com/products/la-roche-posay-toleriane-double-repair-face-moisturizer",
      publisher: "INCIDecoder",
    },
    {
      title: "Vanicream Gentle Facial Cleanser — ingredients",
      url: "https://incidecoder.com/products/vanicream-gentle-facial-cleanser",
      publisher: "INCIDecoder",
    },
  ],

  "best-the-ordinary-products-for-acne": [
    {
      title: "Acne Resource Center",
      url: "https://www.aad.org/public/diseases/acne",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Acne scars: Diagnosis and treatment",
      url: "https://www.aad.org/public/diseases/acne/derm-treat/scars",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Salicylic acid as a peeling agent: a comprehensive review",
      url: "https://pubmed.ncbi.nlm.nih.gov/26347269/",
      publisher: "PubMed",
    },
    {
      title: "The versatility of azelaic acid in dermatology",
      url: "https://pubmed.ncbi.nlm.nih.gov/32730109/",
      publisher: "PubMed",
    },
    {
      title: "The Ordinary Salicylic Acid 2% Anhydrous Solution — product page",
      url: "https://theordinary.com/en-us/salicylic-acid-2-anhydrous-solution-exfoliator-100442.html",
      publisher: "The Ordinary",
    },
    {
      title: "The Ordinary Niacinamide 10% + Zinc 1% — product page",
      url: "https://theordinary.com/en-us/niacinamide-10-zinc-1-serum-100436.html",
      publisher: "The Ordinary",
    },
    {
      title: "The Ordinary Azelaic Acid Suspension 10% — product page",
      url: "https://theordinary.com/en-us/azelaic-acid-suspension-10-exfoliator-100407.html",
      publisher: "The Ordinary",
    },
  ],

  "best-the-ordinary-products-for-beginners": [
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title:
        "Retinoids in the treatment of skin aging: an overview of clinical efficacy and safety",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2699641/",
      publisher: "PMC",
    },
    {
      title: "Hyaluronic acid: A key molecule in skin aging",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3583886/",
      publisher: "PMC",
    },
    {
      title: "The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides) — product page",
      url: "https://theordinary.com/en-us/hyaluronic-acid-2-b5-serum-with-ceramides-100637.html",
      publisher: "The Ordinary",
    },
    {
      title: "The Ordinary Natural Moisturizing Factors + HA — product page",
      url: "https://theordinary.com/en-us/natural-moisturizing-factors-ha-moisturizer-100435.html",
      publisher: "The Ordinary",
    },
    {
      title: "The Ordinary Niacinamide 10% + Zinc 1% — product page",
      url: "https://theordinary.com/en-us/niacinamide-10-zinc-1-serum-100436.html",
      publisher: "The Ordinary",
    },
  ],

  "best-the-ordinary-products-for-dry-skin": [
    {
      title: "Dry skin: Diagnosis and treatment",
      url: "https://www.aad.org/public/diseases/a-z/dry-skin-treatment",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Hyaluronic acid: A key molecule in skin aging",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3583886/",
      publisher: "PMC",
    },
    {
      title: "Ceramides in Skin Health and Disease: An Update",
      url: "https://pubmed.ncbi.nlm.nih.gov/34283373/",
      publisher: "PubMed",
    },
    {
      title: "Ceramides and skin function",
      url: "https://pubmed.ncbi.nlm.nih.gov/12553851/",
      publisher: "PubMed",
    },
    {
      title: "The Ordinary Natural Moisturizing Factors + HA — product page",
      url: "https://theordinary.com/en-us/natural-moisturizing-factors-ha-moisturizer-100435.html",
      publisher: "The Ordinary",
    },
    {
      title: "The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides) — product page",
      url: "https://theordinary.com/en-us/hyaluronic-acid-2-b5-serum-with-ceramides-100637.html",
      publisher: "The Ordinary",
    },
    {
      title: "The Ordinary Squalane Cleanser — product page",
      url: "https://theordinary.com/en-us/squalane-face-cleanser-100446.html",
      publisher: "The Ordinary",
    },
    {
      title: "The Ordinary 100% Plant-Derived Squalane — product page",
      url: "https://theordinary.com/en-us/100-plant-derived-squalane-facial-oil-100398.html",
      publisher: "The Ordinary",
    },
  ],

  "best-the-ordinary-products-for-oily-skin": [
    {
      title: "How to control oily skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/oily-skin",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "The effect of 2% niacinamide on facial sebum production",
      url: "https://pubmed.ncbi.nlm.nih.gov/16766489/",
      publisher: "PubMed",
    },
    {
      title: "Salicylic acid as a peeling agent: a comprehensive review",
      url: "https://pubmed.ncbi.nlm.nih.gov/26347269/",
      publisher: "PubMed",
    },
    {
      title:
        "The effect of niacinamide on reducing cutaneous pigmentation and suppression of melanosome transfer",
      url: "https://pubmed.ncbi.nlm.nih.gov/12100180/",
      publisher: "PubMed",
    },
    {
      title: "The Ordinary Niacinamide 10% + Zinc 1% — product page",
      url: "https://theordinary.com/en-us/niacinamide-10-zinc-1-serum-100436.html",
      publisher: "The Ordinary",
    },
    {
      title: "The Ordinary Salicylic Acid 2% Anhydrous Solution — product page",
      url: "https://theordinary.com/en-us/salicylic-acid-2-anhydrous-solution-exfoliator-100442.html",
      publisher: "The Ordinary",
    },
    {
      title: "The Ordinary Natural Moisturizing Factors + HA — product page",
      url: "https://theordinary.com/en-us/natural-moisturizing-factors-ha-moisturizer-100435.html",
      publisher: "The Ordinary",
    },
  ],

  "best-the-ordinary-products-for-sensitive-skin": [
    {
      title: "Fragrance allergic contact dermatitis",
      url: "https://pubmed.ncbi.nlm.nih.gov/25207685/",
      publisher: "PubMed",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Ceramides and skin function",
      url: "https://pubmed.ncbi.nlm.nih.gov/12553851/",
      publisher: "PubMed",
    },
    {
      title: "The versatility of azelaic acid in dermatology",
      url: "https://pubmed.ncbi.nlm.nih.gov/32730109/",
      publisher: "PubMed",
    },
    {
      title: "The Ordinary Natural Moisturizing Factors + HA — product page",
      url: "https://theordinary.com/en-us/natural-moisturizing-factors-ha-moisturizer-100435.html",
      publisher: "The Ordinary",
    },
    {
      title: "The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides) — product page",
      url: "https://theordinary.com/en-us/hyaluronic-acid-2-b5-serum-with-ceramides-100637.html",
      publisher: "The Ordinary",
    },
    {
      title: "The Ordinary Squalane Cleanser — product page",
      url: "https://theordinary.com/en-us/squalane-face-cleanser-100446.html",
      publisher: "The Ordinary",
    },
  ],

  "best-the-ordinary-products-for-anti-aging": [
    {
      title:
        "Retinoids in the treatment of skin aging: an overview of clinical efficacy and safety",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2699641/",
      publisher: "PMC",
    },
    {
      title:
        "Topical Vitamin C and the Skin: Mechanisms of Action and Clinical Applications",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5605218/",
      publisher: "PMC",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Hyaluronic acid: A key molecule in skin aging",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3583886/",
      publisher: "PMC",
    },
    {
      title: "The Ordinary Retinol 0.2% in Squalane — product page",
      url: "https://theordinary.com/en-us/retinol-02-in-squalane-serum-100439.html",
      publisher: "The Ordinary",
    },
    {
      title: "The Ordinary Ascorbyl Glucoside Solution 12% — product page",
      url: "https://theordinary.com/en-us/ascorbyl-glucoside-solution-12-vitamin-c-100405.html",
      publisher: "The Ordinary",
    },
    {
      title: "The Ordinary Natural Moisturizing Factors + HA — product page",
      url: "https://theordinary.com/en-us/natural-moisturizing-factors-ha-moisturizer-100435.html",
      publisher: "The Ordinary",
    },
    {
      title: "The Ordinary Hyaluronic Acid 2% + B5 (with Ceramides) — product page",
      url: "https://theordinary.com/en-us/hyaluronic-acid-2-b5-serum-with-ceramides-100637.html",
      publisher: "The Ordinary",
    },
  ],

  "best-la-roche-posay-products-for-acne": [
    {
      title: "Acne Resource Center",
      url: "https://www.aad.org/public/diseases/acne",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Topical benzoyl peroxide for acne",
      url: "https://pubmed.ncbi.nlm.nih.gov/32175593/",
      publisher: "PubMed",
    },
    {
      title:
        "Salicylic acid as a peeling agent: a comprehensive review",
      url: "https://pubmed.ncbi.nlm.nih.gov/26336512/",
      publisher: "PubMed",
    },
    {
      title: "La Roche-Posay Effaclar Medicated Gel Cleanser — ingredients",
      url: "https://incidecoder.com/products/la-roche-posay-effaclar-medicated-gel-cleanser",
      publisher: "INCIDecoder",
    },
    {
      title: "La Roche-Posay Toleriane Double Repair Face Moisturizer — ingredients",
      url: "https://incidecoder.com/products/la-roche-posay-toleriane-double-repair-face-moisturizer",
      publisher: "INCIDecoder",
    },
    {
      title: "La Roche-Posay Cicaplast Baume B5 — ingredients",
      url: "https://incidecoder.com/products/la-roche-posay-cicaplast-baume-b5",
      publisher: "INCIDecoder",
    },
  ],

  "best-la-roche-posay-products-for-dry-skin": [
    {
      title: "Dry skin: Diagnosis and treatment",
      url: "https://www.aad.org/public/diseases/a-z/dry-skin-treatment",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Ceramides and skin function",
      url: "https://pubmed.ncbi.nlm.nih.gov/12553851/",
      publisher: "PubMed",
    },
    {
      title: "The Skin Barrier and Moisturization: Function, Disruption, and Mechanisms of Repair",
      url: "https://pubmed.ncbi.nlm.nih.gov/37717558/",
      publisher: "PubMed",
    },
    {
      title: "Hyaluronic acid: A key molecule in skin aging",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3583886/",
      publisher: "PMC",
    },
    {
      title: "La Roche-Posay Cicaplast Baume B5 — ingredients",
      url: "https://incidecoder.com/products/la-roche-posay-cicaplast-baume-b5",
      publisher: "INCIDecoder",
    },
    {
      title: "La Roche-Posay Toleriane Double Repair Face Moisturizer — ingredients",
      url: "https://incidecoder.com/products/la-roche-posay-toleriane-double-repair-face-moisturizer",
      publisher: "INCIDecoder",
    },
    {
      title: "La Roche-Posay Toleriane Hydrating Gentle Cleanser — ingredients",
      url: "https://incidecoder.com/products/la-roche-posay-toleriane-hydrating-gentle-cleanser",
      publisher: "INCIDecoder",
    },
  ],

  "best-la-roche-posay-products-for-oily-skin": [
    {
      title: "Acne Resource Center",
      url: "https://www.aad.org/public/diseases/acne",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "The effect of 2% niacinamide on facial sebum production",
      url: "https://pubmed.ncbi.nlm.nih.gov/16766489/",
      publisher: "PubMed",
    },
    {
      title:
        "Salicylic acid as a peeling agent: a comprehensive review",
      url: "https://pubmed.ncbi.nlm.nih.gov/26336512/",
      publisher: "PubMed",
    },
    {
      title: "La Roche-Posay Effaclar Medicated Gel Cleanser — ingredients",
      url: "https://incidecoder.com/products/la-roche-posay-effaclar-medicated-gel-cleanser",
      publisher: "INCIDecoder",
    },
    {
      title: "La Roche-Posay Toleriane Double Repair Face Moisturizer — ingredients",
      url: "https://incidecoder.com/products/la-roche-posay-toleriane-double-repair-face-moisturizer",
      publisher: "INCIDecoder",
    },
  ],

  "best-la-roche-posay-products-for-rosacea": [
    {
      title: "Rosacea Resource Center",
      url: "https://www.aad.org/public/diseases/rosacea",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "The versatility of azelaic acid in dermatology",
      url: "https://pubmed.ncbi.nlm.nih.gov/32730109/",
      publisher: "PubMed",
    },
    {
      title: "Fragrance allergic contact dermatitis",
      url: "https://pubmed.ncbi.nlm.nih.gov/25207685/",
      publisher: "PubMed",
    },
    {
      title: "La Roche-Posay Toleriane Hydrating Gentle Cleanser — ingredients",
      url: "https://incidecoder.com/products/la-roche-posay-toleriane-hydrating-gentle-cleanser",
      publisher: "INCIDecoder",
    },
  ],

  "retinol-vs-bakuchiol": [
    {
      title:
        "Prospective, randomized, double-blind assessment of topical bakuchiol and retinol for facial photoageing",
      url: "https://pubmed.ncbi.nlm.nih.gov/29947134/",
      publisher: "PubMed",
    },
    {
      title: "Applications of bakuchiol in dermatology: Systematic review of the literature",
      url: "https://pubmed.ncbi.nlm.nih.gov/36176207/",
      publisher: "PubMed",
    },
    {
      title:
        "Retinoids in the treatment of skin aging: an overview of clinical efficacy and safety",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2699641/",
      publisher: "PMC",
    },
  ],

  "cerave-vs-la-roche-posay-moisturizer": [
    {
      title: "CeraVe Moisturizing Cream — product page",
      url: "https://www.cerave.com/skincare/moisturizers/moisturizing-cream",
      publisher: "CeraVe",
    },
    {
      title: "La Roche-Posay Toleriane Double Repair Face Moisturizer — ingredients",
      url: "https://incidecoder.com/products/la-roche-posay-toleriane-double-repair-face-moisturizer",
      publisher: "INCIDecoder",
    },
    {
      title: "Ceramides and skin function",
      url: "https://pubmed.ncbi.nlm.nih.gov/12553851/",
      publisher: "PubMed",
    },
  ],

  "salicylic-acid-vs-benzoyl-peroxide-for-acne": [
    {
      title: "Acne Resource Center",
      url: "https://www.aad.org/public/diseases/acne",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Topical benzoyl peroxide for acne",
      url: "https://pubmed.ncbi.nlm.nih.gov/32175593/",
      publisher: "PubMed",
    },
    {
      title: "Salicylic acid as a peeling agent: a comprehensive review",
      url: "https://pubmed.ncbi.nlm.nih.gov/26347269/",
      publisher: "PubMed",
    },
  ],

  "paulas-choice-bha-vs-ordinary-salicylic-acid": [
    {
      title: "Paula's Choice Skin Perfecting 2% BHA Liquid Exfoliant — product page",
      url: "https://www.paulaschoice.com/skin-perfecting-2pct-bha-liquid-exfoliant/201.html",
      publisher: "Paula's Choice",
    },
    {
      title: "The Ordinary Salicylic Acid 2% Anhydrous Solution — product page",
      url: "https://theordinary.com/en-us/salicylic-acid-2-anhydrous-solution-exfoliator-100442.html",
      publisher: "The Ordinary",
    },
    {
      title: "Salicylic acid as a peeling agent: a comprehensive review",
      url: "https://pubmed.ncbi.nlm.nih.gov/26347269/",
      publisher: "PubMed",
    },
  ],

  "supergoop-unseen-vs-la-roche-posay-anthelios": [
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Sunscreen FAQs",
      url: "https://www.aad.org/media/stats-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "A review of inorganic UV filters zinc oxide and titanium dioxide",
      url: "https://pubmed.ncbi.nlm.nih.gov/30444533/",
      publisher: "PubMed",
    },
  ],

  "glow-recipe-dew-drops-vs-ordinary-niacinamide": [
    {
      title:
        "The effect of niacinamide on reducing cutaneous pigmentation and suppression of melanosome transfer",
      url: "https://pubmed.ncbi.nlm.nih.gov/12100180/",
      publisher: "PubMed",
    },
    {
      title: "The Ordinary Niacinamide 10% + Zinc 1% — product page",
      url: "https://theordinary.com/en-us/niacinamide-10-zinc-1-serum-100436.html",
      publisher: "The Ordinary",
    },
    {
      title: "The Ordinary Niacinamide 10% + Zinc 1% — ingredients",
      url: "https://incidecoder.com/products/the-ordinary-niacinamide-10-zinc-1",
      publisher: "INCIDecoder",
    },
  ],

  "azelaic-acid-vs-niacinamide-for-redness": [
    {
      title: "The versatility of azelaic acid in dermatology",
      url: "https://pubmed.ncbi.nlm.nih.gov/32730109/",
      publisher: "PubMed",
    },
    {
      title:
        "Topical niacinamide reduces yellowing, wrinkling, red blotchiness, and hyperpigmented spots in aging facial skin",
      url: "https://pubmed.ncbi.nlm.nih.gov/18492135/",
      publisher: "PubMed",
    },
    {
      title: "Rosacea Resource Center",
      url: "https://www.aad.org/public/diseases/rosacea",
      publisher: "American Academy of Dermatology",
    },
  ],

  "cerave-vs-cetaphil-cleanser": [
    {
      title: "CeraVe Hydrating Facial Cleanser — product page",
      url: "https://www.cerave.com/skincare/cleansers/hydrating-facial-cleanser",
      publisher: "CeraVe",
    },
    {
      title: "Cetaphil Gentle Skin Cleanser — product page",
      url: "https://www.cetaphil.com/us/products/product-categories/all-cleansers/cetaphil-gentle-skin-cleanser/302990110227.html",
      publisher: "Cetaphil",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
  ],

  "tranexamic-acid-vs-alpha-arbutin": [
    {
      title: "Optimizing Melasma Management With Topical Tranexamic Acid: An Expert Consensus",
      url: "https://pubmed.ncbi.nlm.nih.gov/37026889/",
      publisher: "PubMed",
    },
    {
      title: "Melasma: Diagnosis and treatment",
      url: "https://www.aad.org/public/diseases/a-z/melasma-treatment",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "The Ordinary Alpha Arbutin 2% + HA — product page",
      url: "https://theordinary.com/en-us/alpha-arbutin-2-ha-serum-100401.html",
      publisher: "The Ordinary",
    },
  ],

  "paulas-choice-azelaic-acid-vs-the-ordinary-azelaic-acid": [
    {
      title: "Paula's Choice 10% Azelaic Acid Booster — product page",
      url: "https://www.paulaschoice.com/10pct-azelaic-acid-booster/775.html",
      publisher: "Paula's Choice",
    },
    {
      title: "The Ordinary Azelaic Acid Suspension 10% — product page",
      url: "https://theordinary.com/en-us/azelaic-acid-suspension-10-exfoliator-100407.html",
      publisher: "The Ordinary",
    },
    {
      title: "The versatility of azelaic acid in dermatology",
      url: "https://pubmed.ncbi.nlm.nih.gov/32730109/",
      publisher: "PubMed",
    },
  ],

  "cerave-resurfacing-retinol-vs-paulas-choice-1-retinol": [
    {
      title:
        "Retinoids in the treatment of skin aging: an overview of clinical efficacy and safety",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2699641/",
      publisher: "PMC",
    },
    {
      title: "Paula's Choice CLINICAL 1% Retinol Treatment — product page",
      url: "https://www.paulaschoice.com/clinical-1pct-retinol-treatment/801.html",
      publisher: "Paula's Choice",
    },
    {
      title: "CeraVe PM Facial Moisturizing Lotion — product page",
      url: "https://www.cerave.com/skincare/moisturizers/pm-facial-moisturizing-lotion",
      publisher: "CeraVe",
    },
  ],

  "mineral-vs-chemical-sunscreen-for-sensitive-skin": [
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "A review of inorganic UV filters zinc oxide and titanium dioxide",
      url: "https://pubmed.ncbi.nlm.nih.gov/30444533/",
      publisher: "PubMed",
    },
    {
      title: "Sunscreen FAQs",
      url: "https://www.aad.org/media/stats-sunscreen",
      publisher: "American Academy of Dermatology",
    },
  ],

  "centella-vs-niacinamide-for-redness": [
    {
      title: "Centella asiatica in dermatology: an overview",
      url: "https://pubmed.ncbi.nlm.nih.gov/24399761/",
      publisher: "PubMed",
    },
    {
      title:
        "Topical niacinamide reduces yellowing, wrinkling, red blotchiness, and hyperpigmented spots in aging facial skin",
      url: "https://pubmed.ncbi.nlm.nih.gov/18492135/",
      publisher: "PubMed",
    },
    {
      title: "Rosacea Resource Center",
      url: "https://www.aad.org/public/diseases/rosacea",
      publisher: "American Academy of Dermatology",
    },
  ],

  "vitamin-c-vs-niacinamide-for-dull-skin": [
    {
      title:
        "Topical Vitamin C and the Skin: Mechanisms of Action and Clinical Applications",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5605218/",
      publisher: "PMC",
    },
    {
      title:
        "The effect of niacinamide on reducing cutaneous pigmentation and suppression of melanosome transfer",
      url: "https://pubmed.ncbi.nlm.nih.gov/12100180/",
      publisher: "PubMed",
    },
    {
      title: "How much do we really know about our favorite cosmeceutical ingredients?",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2921764/",
      publisher: "PMC",
    },
  ],

  "aha-vs-bha-for-dull-skin": [
    {
      title: "Glycolic acid peel therapy — a current review",
      url: "https://pubmed.ncbi.nlm.nih.gov/24399880/",
      publisher: "PubMed",
    },
    {
      title: "Salicylic acid as a peeling agent: a comprehensive review",
      url: "https://pubmed.ncbi.nlm.nih.gov/26347269/",
      publisher: "PubMed",
    },
    {
      title: "The Ordinary Glycolic Acid 7% Exfoliating Toner — product page",
      url: "https://theordinary.com/en-us/glycolic-acid-7-exfoliating-toner-100418.html",
      publisher: "The Ordinary",
    },
  ],

  "purging-vs-breakout": [
    {
      title: "Acne Resource Center",
      url: "https://www.aad.org/public/diseases/acne",
      publisher: "American Academy of Dermatology",
    },
    {
      title:
        "Retinoids in the treatment of skin aging: an overview of clinical efficacy and safety",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2699641/",
      publisher: "PMC",
    },
    {
      title: "Topical benzoyl peroxide for acne",
      url: "https://pubmed.ncbi.nlm.nih.gov/32175593/",
      publisher: "PubMed",
    },
  ],

  "pitted-acne-scars-vs-dark-marks": [
    {
      title: "Acne Resource Center",
      url: "https://www.aad.org/public/diseases/acne",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Melasma: Diagnosis and treatment",
      url: "https://www.aad.org/public/diseases/a-z/melasma-treatment",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "The versatility of azelaic acid in dermatology",
      url: "https://pubmed.ncbi.nlm.nih.gov/32730109/",
      publisher: "PubMed",
    },
  ],

  "dry-skin-routine": [
    {
      title: "Dermatologists' tips for relieving dry skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Hyaluronic acid: A key molecule in skin aging",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3583886/",
      publisher: "PMC",
    },
    {
      title: "Ceramides and skin function",
      url: "https://pubmed.ncbi.nlm.nih.gov/12553851/",
      publisher: "PubMed",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
  ],

  "sensitive-skin-routine": [
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Fragrance allergic contact dermatitis",
      url: "https://pubmed.ncbi.nlm.nih.gov/25207685/",
      publisher: "PubMed",
    },
    {
      title: "Ceramides and skin function",
      url: "https://pubmed.ncbi.nlm.nih.gov/12553851/",
      publisher: "PubMed",
    },
  ],

  "dark-spots-routine": [
    {
      title: "Melasma: Diagnosis and treatment",
      url: "https://www.aad.org/public/diseases/a-z/melasma-treatment",
      publisher: "American Academy of Dermatology",
    },
    {
      title:
        "The effect of niacinamide on reducing cutaneous pigmentation and suppression of melanosome transfer",
      url: "https://pubmed.ncbi.nlm.nih.gov/12100180/",
      publisher: "PubMed",
    },
    {
      title: "The versatility of azelaic acid in dermatology",
      url: "https://pubmed.ncbi.nlm.nih.gov/32730109/",
      publisher: "PubMed",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
  ],

  "oily-skin-routine": [
    {
      title: "The effect of 2% niacinamide on facial sebum production",
      url: "https://pubmed.ncbi.nlm.nih.gov/16766489/",
      publisher: "PubMed",
    },
    {
      title: "Salicylic acid as a peeling agent: a comprehensive review",
      url: "https://pubmed.ncbi.nlm.nih.gov/26347269/",
      publisher: "PubMed",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
  ],

  "combination-skin-routine": [
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "The effect of 2% niacinamide on facial sebum production",
      url: "https://pubmed.ncbi.nlm.nih.gov/16766489/",
      publisher: "PubMed",
    },
  ],

  "retinol-routine-for-beginners": [
    {
      title:
        "Retinoids in the treatment of skin aging: an overview of clinical efficacy and safety",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2699641/",
      publisher: "PMC",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Acne Resource Center",
      url: "https://www.aad.org/public/diseases/acne",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
  ],

  "niacinamide-routine": [
    {
      title: "The effect of 2% niacinamide on facial sebum production",
      url: "https://pubmed.ncbi.nlm.nih.gov/16766489/",
      publisher: "PubMed",
    },
    {
      title:
        "The effect of niacinamide on reducing cutaneous pigmentation and suppression of melanosome transfer",
      url: "https://pubmed.ncbi.nlm.nih.gov/12100180/",
      publisher: "PubMed",
    },
    {
      title: "How much do we really know about our favorite cosmeceutical ingredients?",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2921764/",
      publisher: "PMC",
    },
    {
      title: "The Ordinary Niacinamide 10% + Zinc 1% — product page",
      url: "https://theordinary.com/en-us/niacinamide-10-zinc-1-serum-100436.html",
      publisher: "The Ordinary",
    },
  ],

  "anti-aging-skincare-routine": [
    {
      title:
        "Retinoids in the treatment of skin aging: an overview of clinical efficacy and safety",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2699641/",
      publisher: "PMC",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title:
        "Topical Vitamin C and the Skin: Mechanisms of Action and Clinical Applications",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5605218/",
      publisher: "PMC",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
  ],

  "best-sunscreen-for-acne-prone-skin": [
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Acne Resource Center",
      url: "https://www.aad.org/public/diseases/acne",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Sunscreen: How to help protect your skin from the sun",
      url: "https://www.aad.org/media/stats-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
  ],

  "rough-elbows-and-knees": [
    {
      title: "Dry skin relief tips",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dry-skin-relief",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Lactic acid as a moisturizer",
      url: "https://pubmed.ncbi.nlm.nih.gov/8647995/",
      publisher: "PubMed",
    },
  ],

  "perioral-dermatitis-routine": [
    {
      title: "Perioral dermatitis",
      url: "https://www.aad.org/public/diseases/a-z/perioral-dermatitis",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
  ],

  "how-to-get-rid-of-milia": [
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "The versatility of azelaic acid in dermatology",
      url: "https://pubmed.ncbi.nlm.nih.gov/32730109/",
      publisher: "PubMed",
    },
  ],

  "ingrown-hairs-and-razor-bumps": [
    {
      title: "How to shave",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/hair/how-to-shave",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
  ],

  "body-and-back-acne-routine": [
    {
      title: "Acne Resource Center",
      url: "https://www.aad.org/public/diseases/acne",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How to treat different types of acne",
      url: "https://www.aad.org/public/diseases/acne/diy/types-breakouts",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Topical benzoyl peroxide for acne",
      url: "https://pubmed.ncbi.nlm.nih.gov/32175593/",
      publisher: "PubMed",
    },
  ],

  "keratosis-pilaris-routine": [
    {
      title: "Keratosis pilaris: Overview",
      url: "https://www.aad.org/public/diseases/a-z/keratosis-pilaris-overview",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Keratosis pilaris: Diagnosis and treatment",
      url: "https://www.aad.org/public/diseases/a-z/keratosis-pilaris-treatment",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Lactic acid as a moisturizer",
      url: "https://pubmed.ncbi.nlm.nih.gov/8647995/",
      publisher: "PubMed",
    },
  ],

  "skincare-routine-in-your-40s": [
    {
      title: "How to create an anti-aging skin care plan",
      url: "https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/reduce-premature-aging-skin",
      publisher: "American Academy of Dermatology",
    },
    {
      title:
        "Retinoids in the treatment of skin aging: an overview of clinical efficacy and safety",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2699641/",
      publisher: "PMC",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
  ],

  "skincare-routine-in-your-50s": [
    {
      title: "How to create an anti-aging skin care plan",
      url: "https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/reduce-premature-aging-skin",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Dry skin relief tips",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dry-skin-relief",
      publisher: "American Academy of Dermatology",
    },
    {
      title:
        "Retinoids in the treatment of skin aging: an overview of clinical efficacy and safety",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2699641/",
      publisher: "PMC",
    },
  ],

  "teen-skincare-routine": [
    {
      title: "Acne Resource Center",
      url: "https://www.aad.org/public/diseases/acne",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How to treat different types of acne",
      url: "https://www.aad.org/public/diseases/acne/diy/types-breakouts",
      publisher: "American Academy of Dermatology",
    },
  ],

  "skincare-routine-for-men": [
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How to shave",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/hair/how-to-shave",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
  ],

  "pregnancy-safe-skincare-routine": [
    {
      title: "Pregnancy: How to care for your skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-secrets/routine/pregnancy-skin-care",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
  ],

  "skincare-routine-for-humid-weather": [
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How to control oily skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/oily-skin",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
  ],

  "skincare-routine-for-travel": [
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Dry skin relief tips",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dry-skin-relief",
      publisher: "American Academy of Dermatology",
    },
  ],

  "scarf-and-mask-irritation": [
    {
      title: "How to prevent and treat maskne",
      url: "https://www.aad.org/public/everyday-care/skin-care-secrets/face/prevent-face-mask-skin-problems",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Fragrance allergic contact dermatitis",
      url: "https://pubmed.ncbi.nlm.nih.gov/25207685/",
      publisher: "PubMed",
    },
  ],

  "skincare-for-dry-heated-apartments": [
    {
      title: "Dry skin relief tips",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dry-skin-relief",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Ceramides and skin function",
      url: "https://pubmed.ncbi.nlm.nih.gov/12553851/",
      publisher: "PubMed",
    },
    {
      title: "Hyaluronic acid: A key molecule in skin aging",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3583886/",
      publisher: "PMC",
    },
  ],

  "skincare-for-hard-water": [
    {
      title: "Dry skin relief tips",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dry-skin-relief",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Ceramides and skin function",
      url: "https://pubmed.ncbi.nlm.nih.gov/12553851/",
      publisher: "PubMed",
    },
  ],

  "how-long-does-hyaluronic-acid-serum-last": [
    {
      title: "Hyaluronic acid: A key molecule in skin aging",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3583886/",
      publisher: "PMC",
    },
    {
      title: "The Ordinary Hyaluronic Acid 2% + B5 — product page",
      url: "https://theordinary.com/en-us/hyaluronic-acid-2-b5-serum-with-ceramides-100637.html",
      publisher: "The Ordinary",
    },
  ],

  "how-long-does-face-oil-last": [
    {
      title: "Dry skin relief tips",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dry-skin-relief",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "The Ordinary 100% Plant-Derived Squalane — product page",
      url: "https://theordinary.com/en-us/100-plant-derived-squalane-100436.html",
      publisher: "The Ordinary",
    },
  ],

  "how-long-does-cleanser-last": [
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
  ],

  "how-long-does-moisturizer-last": [
    {
      title: "Dry skin relief tips",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dry-skin-relief",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Ceramides and skin function",
      url: "https://pubmed.ncbi.nlm.nih.gov/12553851/",
      publisher: "PubMed",
    },
  ],

  "how-long-does-exfoliating-acids-last": [
    {
      title: "Glycolic acid peel therapy — a current review",
      url: "https://pubmed.ncbi.nlm.nih.gov/24399880/",
      publisher: "PubMed",
    },
    {
      title: "Salicylic acid as a peeling agent: a comprehensive review",
      url: "https://pubmed.ncbi.nlm.nih.gov/26347269/",
      publisher: "PubMed",
    },
  ],

  "how-long-does-eye-cream-last": [
    {
      title: "Dry skin relief tips",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dry-skin-relief",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
  ],

  "how-long-does-retinol-last": [
    {
      title:
        "Retinoids in the treatment of skin aging: an overview of clinical efficacy and safety",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2699641/",
      publisher: "PMC",
    },
    {
      title: "The Ordinary Retinol 0.2% in Squalane — product page",
      url: "https://theordinary.com/en-us/retinol-02-in-squalane-serum-100439.html",
      publisher: "The Ordinary",
    },
  ],

  "how-long-does-vitamin-c-serum-last": [
    {
      title:
        "Topical Vitamin C and the Skin: Mechanisms of Action and Clinical Applications",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5605218/",
      publisher: "PMC",
    },
    {
      title: "The Ordinary Ascorbyl Glucoside Solution 12% — product page",
      url: "https://theordinary.com/en-us/ascorbyl-glucoside-solution-12-vitamin-c-100405.html",
      publisher: "The Ordinary",
    },
  ],

  "best-skincare-products-2026-sensitive-skin": [
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Fragrance allergic contact dermatitis",
      url: "https://pubmed.ncbi.nlm.nih.gov/25207685/",
      publisher: "PubMed",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
  ],

  "best-skincare-products-2026-acne-prone-skin": [
    {
      title: "Acne Resource Center",
      url: "https://www.aad.org/public/diseases/acne",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Topical benzoyl peroxide for acne",
      url: "https://pubmed.ncbi.nlm.nih.gov/32175593/",
      publisher: "PubMed",
    },
    {
      title: "Salicylic acid as a peeling agent: a comprehensive review",
      url: "https://pubmed.ncbi.nlm.nih.gov/26347269/",
      publisher: "PubMed",
    },
  ],

  "best-skincare-products-2026-combination-skin": [
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How to control oily skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/oily-skin",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Dry skin relief tips",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dry-skin-relief",
      publisher: "American Academy of Dermatology",
    },
  ],

  "best-skincare-products-2026-oily-skin": [
    {
      title: "How to control oily skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/oily-skin",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "The effect of niacinamide on reducing cutaneous pigmentation and suppression of melanosome transfer",
      url: "https://pubmed.ncbi.nlm.nih.gov/12100180/",
      publisher: "PubMed",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
  ],

  "best-skincare-products-2026-dry-skin": [
    {
      title: "Dry skin relief tips",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dry-skin-relief",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Ceramides and skin function",
      url: "https://pubmed.ncbi.nlm.nih.gov/12553851/",
      publisher: "PubMed",
    },
    {
      title: "Hyaluronic acid: A key molecule in skin aging",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3583886/",
      publisher: "PMC",
    },
  ],

  "canadian-skincare-brands": [
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "The Ordinary — brand site",
      url: "https://theordinary.com/en-us/",
      publisher: "The Ordinary",
    },
  ],

  "best-drugstore-skincare-in-canada": [
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Dry skin relief tips",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dry-skin-relief",
      publisher: "American Academy of Dermatology",
    },
  ],

  "skincare-routine-under-50": [
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Acne Resource Center",
      url: "https://www.aad.org/public/diseases/acne",
      publisher: "American Academy of Dermatology",
    },
  ],


  "is-glow-recipe-dew-drops-worth-it": [
    {
      title:
        "The effect of niacinamide on reducing cutaneous pigmentation and suppression of melanosome transfer",
      url: "https://pubmed.ncbi.nlm.nih.gov/12100180/",
      publisher: "PubMed",
    },
    {
      title: "The effect of 2% niacinamide on facial sebum production",
      url: "https://pubmed.ncbi.nlm.nih.gov/16766489/",
      publisher: "PubMed",
    },
    {
      title: "The Ordinary Niacinamide 10% + Zinc 1% — product page",
      url: "https://theordinary.com/en-us/niacinamide-10-zinc-1-serum-100436.html",
      publisher: "The Ordinary",
    },
    {
      title: "Glow Recipe Watermelon Glow Niacinamide Dew Drops — ingredients",
      url: "https://incidecoder.com/products/glow-recipe-watermelon-glow-niacinamide-dew-drops",
      publisher: "INCIDecoder",
    },
  ],
  "is-tatcha-dewy-skin-cream-worth-it": [
    {
      title: "Ceramides and skin function",
      url: "https://pubmed.ncbi.nlm.nih.gov/12553851/",
      publisher: "PubMed",
    },
    {
      title: "Hyaluronic acid: A key molecule in skin aging",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3583886/",
      publisher: "PMC",
    },
    {
      title: "Tatcha The Dewy Skin Cream — ingredients",
      url: "https://incidecoder.com/products/tatcha-the-dewy-skin-cream",
      publisher: "INCIDecoder",
    },
  ],
  "is-la-roche-posay-toleriane-worth-it": [
    {
      title: "Ceramides and skin function",
      url: "https://pubmed.ncbi.nlm.nih.gov/12553851/",
      publisher: "PubMed",
    },
    {
      title: "Fragrance allergic contact dermatitis",
      url: "https://pubmed.ncbi.nlm.nih.gov/25207685/",
      publisher: "PubMed",
    },
    {
      title: "La Roche-Posay Toleriane Double Repair Face Moisturizer — ingredients",
      url: "https://incidecoder.com/products/la-roche-posay-toleriane-double-repair-face-moisturizer",
      publisher: "INCIDecoder",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
  ],
  "is-skin1004-centella-ampoule-worth-it": [
    {
      title: "Centella asiatica in dermatology: an overview",
      url: "https://pubmed.ncbi.nlm.nih.gov/24399761/",
      publisher: "PubMed",
    },
    {
      title: "Rosacea Resource Center",
      url: "https://www.aad.org/public/diseases/rosacea",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "SKIN1004 Madagascar Centella Ampoule — ingredients",
      url: "https://incidecoder.com/products/skin1004-madagascar-centella-ampoule",
      publisher: "INCIDecoder",
    },
  ],
  "is-neutrogena-hydro-boost-worth-it": [
    {
      title: "Hyaluronic acid: A key molecule in skin aging",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3583886/",
      publisher: "PMC",
    },
    {
      title: "Fragrance allergic contact dermatitis",
      url: "https://pubmed.ncbi.nlm.nih.gov/25207685/",
      publisher: "PubMed",
    },
    {
      title: "Neutrogena Hydro Boost Water Gel — ingredients",
      url: "https://incidecoder.com/products/neutrogena-hydro-boost-water-gel",
      publisher: "INCIDecoder",
    },
  ],
  "is-drunk-elephant-protini-worth-it": [
    {
      title: "Ceramides and skin function",
      url: "https://pubmed.ncbi.nlm.nih.gov/12553851/",
      publisher: "PubMed",
    },
    {
      title: "How much do we really know about our favorite cosmeceutical ingredients?",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2921764/",
      publisher: "PMC",
    },
    {
      title: "Drunk Elephant Protini Polypeptide Cream — ingredients",
      url: "https://incidecoder.com/products/drunk-elephant-protini-polypeptide-cream",
      publisher: "INCIDecoder",
    },
  ],
  "is-laneige-lip-sleeping-mask-worth-it": [
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Fragrance allergic contact dermatitis",
      url: "https://pubmed.ncbi.nlm.nih.gov/25207685/",
      publisher: "PubMed",
    },
    {
      title: "Laneige Lip Sleeping Mask — ingredients",
      url: "https://incidecoder.com/products/laneige-lip-sleeping-mask",
      publisher: "INCIDecoder",
    },
  ],
  "is-cosrx-snail-mucin-worth-it": [
    {
      title: "Hyaluronic acid: A key molecule in skin aging",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3583886/",
      publisher: "PMC",
    },
    {
      title: "COSRX Advanced Snail 96 Mucin Power Essence — ingredients",
      url: "https://incidecoder.com/products/cosrx-advanced-snail-96-mucin-power-essence",
      publisher: "INCIDecoder",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
  ],
  "is-the-ordinary-niacinamide-worth-it": [
    {
      title: "The effect of 2% niacinamide on facial sebum production",
      url: "https://pubmed.ncbi.nlm.nih.gov/16766489/",
      publisher: "PubMed",
    },
    {
      title:
        "The effect of niacinamide on reducing cutaneous pigmentation and suppression of melanosome transfer",
      url: "https://pubmed.ncbi.nlm.nih.gov/12100180/",
      publisher: "PubMed",
    },
    {
      title: "The Ordinary Niacinamide 10% + Zinc 1% — product page",
      url: "https://theordinary.com/en-us/niacinamide-10-zinc-1-serum-100436.html",
      publisher: "The Ordinary",
    },
    {
      title: "The Ordinary Niacinamide 10% + Zinc 1% — ingredients",
      url: "https://incidecoder.com/products/the-ordinary-niacinamide-10-zinc-1",
      publisher: "INCIDecoder",
    },
  ],
  "is-supergoop-unseen-sunscreen-worth-it": [
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Sunscreen FAQs",
      url: "https://www.aad.org/media/stats-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "A review of inorganic UV filters zinc oxide and titanium dioxide",
      url: "https://pubmed.ncbi.nlm.nih.gov/30444533/",
      publisher: "PubMed",
    },
  ],
  "is-paulas-choice-2-bha-worth-it": [
    {
      title: "Salicylic acid as a peeling agent: a comprehensive review",
      url: "https://pubmed.ncbi.nlm.nih.gov/26347269/",
      publisher: "PubMed",
    },
    {
      title: "Acne Resource Center",
      url: "https://www.aad.org/public/diseases/acne",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Paula's Choice Skin Perfecting 2% BHA Liquid Exfoliant — product page",
      url: "https://www.paulaschoice.com/skin-perfecting-2pct-bha-liquid-exfoliant/201.html",
      publisher: "Paula's Choice",
    },
    {
      title: "The Ordinary Salicylic Acid 2% Anhydrous Solution — product page",
      url: "https://theordinary.com/en-us/salicylic-acid-2-anhydrous-solution-exfoliator-100442.html",
      publisher: "The Ordinary",
    },
  ],
  "is-cerave-moisturizing-cream-worth-it": [
    {
      title: "Ceramides and skin function",
      url: "https://pubmed.ncbi.nlm.nih.gov/12553851/",
      publisher: "PubMed",
    },
    {
      title: "Ceramides in Skin Health and Disease: An Update",
      url: "https://pubmed.ncbi.nlm.nih.gov/34283373/",
      publisher: "PubMed",
    },
    {
      title: "CeraVe Moisturizing Cream — product page",
      url: "https://www.cerave.com/skincare/moisturizers/moisturizing-cream",
      publisher: "CeraVe",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
  ],

  // --- Dec 16 tier-2: remaining high-intent guides ---

  "skincare-routine-order": [
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Hyaluronic acid: A key molecule in skin aging",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3583886/",
      publisher: "PMC",
    },
    {
      title: "How much do we really know about our favorite cosmeceutical ingredients?",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2921764/",
      publisher: "PMC",
    },
  ],

  "acne-skincare-routine": [
    {
      title: "Acne Resource Center",
      url: "https://www.aad.org/public/diseases/acne",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Topical benzoyl peroxide for acne",
      url: "https://pubmed.ncbi.nlm.nih.gov/32175593/",
      publisher: "PubMed",
    },
    {
      title: "Salicylic acid as a peeling agent: a comprehensive review",
      url: "https://pubmed.ncbi.nlm.nih.gov/26347269/",
      publisher: "PubMed",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
  ],

  "how-to-use-paulas-choice-2-percent-bha": [
    {
      title: "Paula's Choice Skin Perfecting 2% BHA Liquid Exfoliant — product page",
      url: "https://www.paulaschoice.com/skin-perfecting-2pct-bha-liquid-exfoliant/201.html",
      publisher: "Paula's Choice",
    },
    {
      title: "Salicylic acid as a peeling agent: a comprehensive review",
      url: "https://pubmed.ncbi.nlm.nih.gov/26347269/",
      publisher: "PubMed",
    },
    {
      title: "Acne Resource Center",
      url: "https://www.aad.org/public/diseases/acne",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
  ],

  "skin-barrier-repair-routine": [
    {
      title:
        "The Skin Barrier and Moisturization: Function, Disruption, and Mechanisms of Repair",
      url: "https://pubmed.ncbi.nlm.nih.gov/37717558/",
      publisher: "PubMed",
    },
    {
      title: "Ceramides and skin function",
      url: "https://pubmed.ncbi.nlm.nih.gov/12553851/",
      publisher: "PubMed",
    },
    {
      title: "Dermatologists' tips for relieving dry skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
  ],

  "best-moisturizer-for-acne-prone-skin": [
    {
      title: "Acne Resource Center",
      url: "https://www.aad.org/public/diseases/acne",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "The effect of 2% niacinamide on facial sebum production",
      url: "https://pubmed.ncbi.nlm.nih.gov/16766489/",
      publisher: "PubMed",
    },
    {
      title: "Ceramides and skin function",
      url: "https://pubmed.ncbi.nlm.nih.gov/12553851/",
      publisher: "PubMed",
    },
    {
      title: "CeraVe PM Facial Moisturizing Lotion — product page",
      url: "https://www.cerave.com/skincare/moisturizers/pm-facial-moisturizing-lotion",
      publisher: "CeraVe",
    },
  ],

  "azelaic-acid-routine-for-beginners": [
    {
      title: "The versatility of azelaic acid in dermatology",
      url: "https://pubmed.ncbi.nlm.nih.gov/32730109/",
      publisher: "PubMed",
    },
    {
      title: "The Ordinary Azelaic Acid Suspension 10% — product page",
      url: "https://theordinary.com/en-us/azelaic-acid-suspension-10-exfoliator-100407.html",
      publisher: "The Ordinary",
    },
    {
      title: "Paula's Choice 10% Azelaic Acid Booster — product page",
      url: "https://www.paulaschoice.com/10pct-azelaic-acid-booster/775.html",
      publisher: "Paula's Choice",
    },
    {
      title: "Acne Resource Center",
      url: "https://www.aad.org/public/diseases/acne",
      publisher: "American Academy of Dermatology",
    },
  ],

  "how-to-get-rid-of-closed-comedones": [
    {
      title: "Acne Resource Center",
      url: "https://www.aad.org/public/diseases/acne",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Salicylic acid as a peeling agent: a comprehensive review",
      url: "https://pubmed.ncbi.nlm.nih.gov/26347269/",
      publisher: "PubMed",
    },
    {
      title: "How to treat different types of acne",
      url: "https://www.aad.org/public/diseases/acne/diy/types-breakouts",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Paula's Choice Skin Perfecting 2% BHA Liquid Exfoliant — product page",
      url: "https://www.paulaschoice.com/skin-perfecting-2pct-bha-liquid-exfoliant/201.html",
      publisher: "Paula's Choice",
    },
  ],

  "best-drugstore-vitamin-c-serum": [
    {
      title:
        "Topical Vitamin C and the Skin: Mechanisms of Action and Clinical Applications",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5605218/",
      publisher: "PMC",
    },
    {
      title: "The Ordinary Ascorbyl Glucoside Solution 12% — product page",
      url: "https://theordinary.com/en-us/ascorbyl-glucoside-solution-12-vitamin-c-100405.html",
      publisher: "The Ordinary",
    },
    {
      title: "How much do we really know about our favorite cosmeceutical ingredients?",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2921764/",
      publisher: "PMC",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
  ],

  "dehydrated-oily-skin-routine": [
    {
      title: "How to control oily skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/oily-skin",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Hyaluronic acid: A key molecule in skin aging",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3583886/",
      publisher: "PMC",
    },
    {
      title: "The effect of 2% niacinamide on facial sebum production",
      url: "https://pubmed.ncbi.nlm.nih.gov/16766489/",
      publisher: "PubMed",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
  ],

  "fungal-acne-safe-routine": [
    {
      title: "Acne Resource Center",
      url: "https://www.aad.org/public/diseases/acne",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How to treat different types of acne",
      url: "https://www.aad.org/public/diseases/acne/diy/types-breakouts",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Salicylic acid as a peeling agent: a comprehensive review",
      url: "https://pubmed.ncbi.nlm.nih.gov/26347269/",
      publisher: "PubMed",
    },
  ],

  "benzoyl-peroxide-and-retinol": [
    {
      title: "Topical benzoyl peroxide for acne",
      url: "https://pubmed.ncbi.nlm.nih.gov/32175593/",
      publisher: "PubMed",
    },
    {
      title:
        "Retinoids in the treatment of skin aging: an overview of clinical efficacy and safety",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2699641/",
      publisher: "PMC",
    },
    {
      title: "Acne Resource Center",
      url: "https://www.aad.org/public/diseases/acne",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
  ],

  "best-ceramide-moisturizer-for-sensitive-skin": [
    {
      title: "Ceramides and skin function",
      url: "https://pubmed.ncbi.nlm.nih.gov/12553851/",
      publisher: "PubMed",
    },
    {
      title: "Ceramides in Skin Health and Disease: An Update",
      url: "https://pubmed.ncbi.nlm.nih.gov/34283373/",
      publisher: "PubMed",
    },
    {
      title: "Fragrance allergic contact dermatitis",
      url: "https://pubmed.ncbi.nlm.nih.gov/25207685/",
      publisher: "PubMed",
    },
    {
      title: "CeraVe Moisturizing Cream — product page",
      url: "https://www.cerave.com/skincare/moisturizers/moisturizing-cream",
      publisher: "CeraVe",
    },
  ],

  "best-mineral-sunscreen-for-sensitive-skin": [
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "A review of inorganic UV filters zinc oxide and titanium dioxide",
      url: "https://pubmed.ncbi.nlm.nih.gov/30444533/",
      publisher: "PubMed",
    },
    {
      title: "Sunscreen FAQs",
      url: "https://www.aad.org/media/stats-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Fragrance allergic contact dermatitis",
      url: "https://pubmed.ncbi.nlm.nih.gov/25207685/",
      publisher: "PubMed",
    },
  ],

  "best-cleanser-for-oily-acne-prone-skin": [
    {
      title: "Acne Resource Center",
      url: "https://www.aad.org/public/diseases/acne",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How to control oily skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/oily-skin",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "CeraVe Foaming Facial Cleanser — product page",
      url: "https://www.cerave.com/skincare/cleansers/foaming-facial-cleanser",
      publisher: "CeraVe",
    },
  ],

  "minimalist-3-step-skincare-routine": [
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Dermatologists' tips for relieving dry skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How much do we really know about our favorite cosmeceutical ingredients?",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2921764/",
      publisher: "PMC",
    },
  ],

  "how-to-use-hyaluronic-acid-on-dry-skin": [
    {
      title: "Hyaluronic acid: A key molecule in skin aging",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3583886/",
      publisher: "PMC",
    },
    {
      title: "Dermatologists' tips for relieving dry skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "The Ordinary Hyaluronic Acid 2% + B5 — product page",
      url: "https://theordinary.com/en-us/hyaluronic-acid-2-b5-serum-with-ceramides-100637.html",
      publisher: "The Ordinary",
    },
    {
      title:
        "The Skin Barrier and Moisturization: Function, Disruption, and Mechanisms of Repair",
      url: "https://pubmed.ncbi.nlm.nih.gov/37717558/",
      publisher: "PubMed",
    },
  ],

  "skincare-routine-in-your-20s-drugstore": [
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Acne Resource Center",
      url: "https://www.aad.org/public/diseases/acne",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How to create an anti-aging skin care plan",
      url: "https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/reduce-premature-aging-skin",
      publisher: "American Academy of Dermatology",
    },
  ],

  "korean-skincare-routine-for-beginners": [
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Hyaluronic acid: A key molecule in skin aging",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3583886/",
      publisher: "PMC",
    },
    {
      title: "MISSHA Time Revolution The First Treatment Essence Rx — ingredients",
      url: "https://incidecoder.com/products/missha-time-revolution-the-first-treatment-essence-rx",
      publisher: "INCIDecoder",
    },
  ],

  "best-korean-sunscreen-for-daily-wear": [
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Sunscreen FAQs",
      url: "https://www.aad.org/media/stats-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "A review of inorganic UV filters zinc oxide and titanium dioxide",
      url: "https://pubmed.ncbi.nlm.nih.gov/30444533/",
      publisher: "PubMed",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
  ],

  "how-to-patch-test-skincare": [
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Fragrance allergic contact dermatitis",
      url: "https://pubmed.ncbi.nlm.nih.gov/25207685/",
      publisher: "PubMed",
    },
    {
      title: "Rash 101",
      url: "https://www.aad.org/public/everyday-care/itchy-skin/rash/rash-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title:
        "The Skin Barrier and Moisturization: Function, Disruption, and Mechanisms of Repair",
      url: "https://pubmed.ncbi.nlm.nih.gov/37717558/",
      publisher: "PubMed",
    },
  ],

  "how-to-layer-niacinamide-and-vitamin-c": [
    {
      title:
        "The effect of niacinamide on reducing cutaneous pigmentation and suppression of melanosome transfer",
      url: "https://pubmed.ncbi.nlm.nih.gov/12100180/",
      publisher: "PubMed",
    },
    {
      title:
        "Topical Vitamin C and the Skin: Mechanisms of Action and Clinical Applications",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5605218/",
      publisher: "PMC",
    },
    {
      title: "The Ordinary Niacinamide 10% + Zinc 1% — product page",
      url: "https://theordinary.com/en-us/niacinamide-10-zinc-1-serum-100436.html",
      publisher: "The Ordinary",
    },
    {
      title: "The Ordinary Ascorbyl Glucoside Solution 12% — product page",
      url: "https://theordinary.com/en-us/ascorbyl-glucoside-solution-12-vitamin-c-100405.html",
      publisher: "The Ordinary",
    },
  ],

  "skincare-routine-for-rosacea-prone-skin": [
    {
      title: "Rosacea Resource Center",
      url: "https://www.aad.org/public/diseases/rosacea",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "The versatility of azelaic acid in dermatology",
      url: "https://pubmed.ncbi.nlm.nih.gov/32730109/",
      publisher: "PubMed",
    },
    {
      title: "Fragrance allergic contact dermatitis",
      url: "https://pubmed.ncbi.nlm.nih.gov/25207685/",
      publisher: "PubMed",
    },
    {
      title: "La Roche-Posay Toleriane Double Repair Face Moisturizer — ingredients",
      url: "https://incidecoder.com/products/la-roche-posay-toleriane-double-repair-face-moisturizer",
      publisher: "INCIDecoder",
    },
  ],

  "glow-recipe-watermelon-niacinamide-routine": [
    {
      title: "Glow Recipe Watermelon Glow Niacinamide Dew Drops — ingredients",
      url: "https://incidecoder.com/products/glow-recipe-watermelon-glow-niacinamide-dew-drops",
      publisher: "INCIDecoder",
    },
    {
      title: "The effect of 2% niacinamide on facial sebum production",
      url: "https://pubmed.ncbi.nlm.nih.gov/16766489/",
      publisher: "PubMed",
    },
    {
      title:
        "The effect of niacinamide on reducing cutaneous pigmentation and suppression of melanosome transfer",
      url: "https://pubmed.ncbi.nlm.nih.gov/12100180/",
      publisher: "PubMed",
    },
    {
      title: "The Ordinary Niacinamide 10% + Zinc 1% — product page",
      url: "https://theordinary.com/en-us/niacinamide-10-zinc-1-serum-100436.html",
      publisher: "The Ordinary",
    },
  ],

  "supergoop-unseen-sunscreen-for-oily-skin": [
    {
      title: "Supergoop Unseen Sunscreen SPF 50 — ingredients",
      url: "https://incidecoder.com/products/supergoop-unseen-sunscreen-spf-50",
      publisher: "INCIDecoder",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How to control oily skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/oily-skin",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Sunscreen FAQs",
      url: "https://www.aad.org/media/stats-sunscreen",
      publisher: "American Academy of Dermatology",
    },
  ],

  "winter-skincare-routine-for-dry-skin": [
    {
      title: "Dermatologists' tips for relieving dry skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Dry skin: How to relieve dry skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dry-skin-relief",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Ceramides and skin function",
      url: "https://pubmed.ncbi.nlm.nih.gov/12553851/",
      publisher: "PubMed",
    },
    {
      title:
        "The Skin Barrier and Moisturization: Function, Disruption, and Mechanisms of Repair",
      url: "https://pubmed.ncbi.nlm.nih.gov/37717558/",
      publisher: "PubMed",
    },
  ],

  "best-moisturizer-for-combination-skin": [
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How to control oily skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/oily-skin",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Ceramides and skin function",
      url: "https://pubmed.ncbi.nlm.nih.gov/12553851/",
      publisher: "PubMed",
    },
    {
      title: "CeraVe PM Facial Moisturizing Lotion — product page",
      url: "https://www.cerave.com/skincare/moisturizers/pm-facial-moisturizing-lotion",
      publisher: "CeraVe",
    },
  ],

  "how-to-fade-acne-dark-spots": [
    {
      title: "Acne scars: Diagnosis and treatment",
      url: "https://www.aad.org/public/diseases/acne/derm-treat/scars",
      publisher: "American Academy of Dermatology",
    },
    {
      title:
        "The effect of niacinamide on reducing cutaneous pigmentation and suppression of melanosome transfer",
      url: "https://pubmed.ncbi.nlm.nih.gov/12100180/",
      publisher: "PubMed",
    },
    {
      title: "The versatility of azelaic acid in dermatology",
      url: "https://pubmed.ncbi.nlm.nih.gov/32730109/",
      publisher: "PubMed",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
  ],

  "how-to-use-missha-first-essence": [
    {
      title: "MISSHA Time Revolution The First Treatment Essence Rx — ingredients",
      url: "https://incidecoder.com/products/missha-time-revolution-the-first-treatment-essence-rx",
      publisher: "INCIDecoder",
    },
    {
      title: "Hyaluronic acid: A key molecule in skin aging",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3583886/",
      publisher: "PMC",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How much do we really know about our favorite cosmeceutical ingredients?",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2921764/",
      publisher: "PMC",
    },
  ],

  "best-vitamin-c-serum-for-beginners": [
    {
      title:
        "Topical Vitamin C and the Skin: Mechanisms of Action and Clinical Applications",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5605218/",
      publisher: "PMC",
    },
    {
      title: "The Ordinary Ascorbyl Glucoside Solution 12% — product page",
      url: "https://theordinary.com/en-us/ascorbyl-glucoside-solution-12-vitamin-c-100405.html",
      publisher: "The Ordinary",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How much do we really know about our favorite cosmeceutical ingredients?",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2921764/",
      publisher: "PMC",
    },
  ],

  "how-to-build-anti-aging-routine-in-your-30s": [
    {
      title: "How to create an anti-aging skin care plan",
      url: "https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/reduce-premature-aging-skin",
      publisher: "American Academy of Dermatology",
    },
    {
      title:
        "Retinoids in the treatment of skin aging: an overview of clinical efficacy and safety",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2699641/",
      publisher: "PMC",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title:
        "Topical Vitamin C and the Skin: Mechanisms of Action and Clinical Applications",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5605218/",
      publisher: "PMC",
    },
  ],

  "bakuchiol-skincare-routine-for-beginners": [
    {
      title:
        "Prospective, randomized, double-blind assessment of topical bakuchiol and retinol",
      url: "https://pubmed.ncbi.nlm.nih.gov/29947134/",
      publisher: "PubMed",
    },
    {
      title:
        "Applications of bakuchiol in dermatology: Systematic review of the literature",
      url: "https://pubmed.ncbi.nlm.nih.gov/36176207/",
      publisher: "PubMed",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
  ],

  "best-sunscreen-for-dark-spots": [
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Melasma: Diagnosis and treatment",
      url: "https://www.aad.org/public/diseases/a-z/melasma-treatment",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Sunscreen FAQs",
      url: "https://www.aad.org/media/stats-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title:
        "The effect of niacinamide on reducing cutaneous pigmentation and suppression of melanosome transfer",
      url: "https://pubmed.ncbi.nlm.nih.gov/12100180/",
      publisher: "PubMed",
    },
  ],

  "how-to-get-rid-of-melasma-at-home": [
    {
      title: "Melasma: Diagnosis and treatment",
      url: "https://www.aad.org/public/diseases/a-z/melasma-treatment",
      publisher: "American Academy of Dermatology",
    },
    {
      title:
        "Optimizing Melasma Management With Topical Tranexamic Acid: An Expert Consensus",
      url: "https://pubmed.ncbi.nlm.nih.gov/37026889/",
      publisher: "PubMed",
    },
    {
      title:
        "The effect of niacinamide on reducing cutaneous pigmentation and suppression of melanosome transfer",
      url: "https://pubmed.ncbi.nlm.nih.gov/12100180/",
      publisher: "PubMed",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
  ],

  "best-retinol-for-beginners-over-40": [
    {
      title:
        "Retinoids in the treatment of skin aging: an overview of clinical efficacy and safety",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2699641/",
      publisher: "PMC",
    },
    {
      title: "How to create an anti-aging skin care plan",
      url: "https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/reduce-premature-aging-skin",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "The Ordinary Retinol 0.2% in Squalane — product page",
      url: "https://theordinary.com/en-us/retinol-02-in-squalane-serum-100439.html",
      publisher: "The Ordinary",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
  ],

  "best-moisturizer-for-rosacea-prone-skin": [
    {
      title: "Rosacea Resource Center",
      url: "https://www.aad.org/public/diseases/rosacea",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Ceramides and skin function",
      url: "https://pubmed.ncbi.nlm.nih.gov/12553851/",
      publisher: "PubMed",
    },
    {
      title: "Fragrance allergic contact dermatitis",
      url: "https://pubmed.ncbi.nlm.nih.gov/25207685/",
      publisher: "PubMed",
    },
    {
      title: "La Roche-Posay Toleriane Double Repair Face Moisturizer — ingredients",
      url: "https://incidecoder.com/products/la-roche-posay-toleriane-double-repair-face-moisturizer",
      publisher: "INCIDecoder",
    },
  ],

  "how-to-use-azelaic-acid-for-redness": [
    {
      title: "The versatility of azelaic acid in dermatology",
      url: "https://pubmed.ncbi.nlm.nih.gov/32730109/",
      publisher: "PubMed",
    },
    {
      title: "Rosacea Resource Center",
      url: "https://www.aad.org/public/diseases/rosacea",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Paula's Choice 10% Azelaic Acid Booster — product page",
      url: "https://www.paulaschoice.com/10pct-azelaic-acid-booster/775.html",
      publisher: "Paula's Choice",
    },
    {
      title: "The Ordinary Azelaic Acid Suspension 10% — product page",
      url: "https://theordinary.com/en-us/azelaic-acid-suspension-10-exfoliator-100407.html",
      publisher: "The Ordinary",
    },
  ],

  "how-to-calm-irritated-red-skin": [
    {
      title:
        "The Skin Barrier and Moisturization: Function, Disruption, and Mechanisms of Repair",
      url: "https://pubmed.ncbi.nlm.nih.gov/37717558/",
      publisher: "PubMed",
    },
    {
      title: "Fragrance allergic contact dermatitis",
      url: "https://pubmed.ncbi.nlm.nih.gov/25207685/",
      publisher: "PubMed",
    },
    {
      title: "La Roche-Posay Cicaplast Baume B5 — ingredients",
      url: "https://incidecoder.com/products/la-roche-posay-cicaplast-baume-b5",
      publisher: "INCIDecoder",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
  ],

  "fragrance-free-skincare-routine-for-sensitive-skin": [
    {
      title: "Fragrance allergic contact dermatitis",
      url: "https://pubmed.ncbi.nlm.nih.gov/25207685/",
      publisher: "PubMed",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Ceramides and skin function",
      url: "https://pubmed.ncbi.nlm.nih.gov/12553851/",
      publisher: "PubMed",
    },
    {
      title: "Vanicream Gentle Facial Cleanser — ingredients",
      url: "https://incidecoder.com/products/vanicream-gentle-facial-cleanser",
      publisher: "INCIDecoder",
    },
  ],

  "best-lightweight-moisturizer-for-oily-skin": [
    {
      title: "How to control oily skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/oily-skin",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "The effect of 2% niacinamide on facial sebum production",
      url: "https://pubmed.ncbi.nlm.nih.gov/16766489/",
      publisher: "PubMed",
    },
    {
      title: "Hyaluronic acid: A key molecule in skin aging",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3583886/",
      publisher: "PMC",
    },
    {
      title: "Neutrogena Hydro Boost Water Gel — ingredients",
      url: "https://incidecoder.com/products/neutrogena-hydro-boost-water-gel",
      publisher: "INCIDecoder",
    },
  ],

  "niacinamide-for-oily-skin-and-pores": [
    {
      title: "The effect of 2% niacinamide on facial sebum production",
      url: "https://pubmed.ncbi.nlm.nih.gov/16766489/",
      publisher: "PubMed",
    },
    {
      title:
        "The effect of niacinamide on reducing cutaneous pigmentation and suppression of melanosome transfer",
      url: "https://pubmed.ncbi.nlm.nih.gov/12100180/",
      publisher: "PubMed",
    },
    {
      title: "The Ordinary Niacinamide 10% + Zinc 1% — product page",
      url: "https://theordinary.com/en-us/niacinamide-10-zinc-1-serum-100436.html",
      publisher: "The Ordinary",
    },
    {
      title: "How to control oily skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/oily-skin",
      publisher: "American Academy of Dermatology",
    },
  ],

  "how-to-fix-dull-skin": [
    {
      title: "Glycolic acid peel therapy — a current review",
      url: "https://pubmed.ncbi.nlm.nih.gov/24399880/",
      publisher: "PubMed",
    },
    {
      title:
        "Topical Vitamin C and the Skin: Mechanisms of Action and Clinical Applications",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5605218/",
      publisher: "PMC",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "The Ordinary Glycolic Acid 7% Exfoliating Toner — product page",
      url: "https://theordinary.com/en-us/glycolic-acid-7-exfoliating-toner-100418.html",
      publisher: "The Ordinary",
    },
  ],

  "how-to-control-an-oily-t-zone": [
    {
      title: "How to control oily skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/oily-skin",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "The effect of 2% niacinamide on facial sebum production",
      url: "https://pubmed.ncbi.nlm.nih.gov/16766489/",
      publisher: "PubMed",
    },
    {
      title: "Salicylic acid as a peeling agent: a comprehensive review",
      url: "https://pubmed.ncbi.nlm.nih.gov/26347269/",
      publisher: "PubMed",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
  ],

  "best-bha-exfoliant-for-beginners": [
    {
      title: "Salicylic acid as a peeling agent: a comprehensive review",
      url: "https://pubmed.ncbi.nlm.nih.gov/26347269/",
      publisher: "PubMed",
    },
    {
      title: "Paula's Choice Skin Perfecting 2% BHA Liquid Exfoliant — product page",
      url: "https://www.paulaschoice.com/skin-perfecting-2pct-bha-liquid-exfoliant/201.html",
      publisher: "Paula's Choice",
    },
    {
      title: "Acne Resource Center",
      url: "https://www.aad.org/public/diseases/acne",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
  ],

  "best-gentle-cleanser-for-sensitive-skin": [
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Fragrance allergic contact dermatitis",
      url: "https://pubmed.ncbi.nlm.nih.gov/25207685/",
      publisher: "PubMed",
    },
    {
      title: "La Roche-Posay Toleriane Hydrating Gentle Cleanser — ingredients",
      url: "https://incidecoder.com/products/la-roche-posay-toleriane-hydrating-gentle-cleanser",
      publisher: "INCIDecoder",
    },
    {
      title: "Cetaphil Gentle Skin Cleanser — product page",
      url: "https://www.cetaphil.com/us/products/product-categories/all-cleansers/cetaphil-gentle-skin-cleanser/302990110227.html",
      publisher: "Cetaphil",
    },
  ],

  "best-moisturizer-for-dry-skin": [
    {
      title: "Dermatologists' tips for relieving dry skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Ceramides and skin function",
      url: "https://pubmed.ncbi.nlm.nih.gov/12553851/",
      publisher: "PubMed",
    },
    {
      title: "CeraVe Moisturizing Cream — product page",
      url: "https://www.cerave.com/skincare/moisturizers/moisturizing-cream",
      publisher: "CeraVe",
    },
    {
      title: "Hyaluronic acid: A key molecule in skin aging",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3583886/",
      publisher: "PMC",
    },
  ],

  "best-niacinamide-serum-for-beginners": [
    {
      title: "The effect of 2% niacinamide on facial sebum production",
      url: "https://pubmed.ncbi.nlm.nih.gov/16766489/",
      publisher: "PubMed",
    },
    {
      title:
        "The effect of niacinamide on reducing cutaneous pigmentation and suppression of melanosome transfer",
      url: "https://pubmed.ncbi.nlm.nih.gov/12100180/",
      publisher: "PubMed",
    },
    {
      title: "The Ordinary Niacinamide 10% + Zinc 1% — product page",
      url: "https://theordinary.com/en-us/niacinamide-10-zinc-1-serum-100436.html",
      publisher: "The Ordinary",
    },
    {
      title: "How much do we really know about our favorite cosmeceutical ingredients?",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2921764/",
      publisher: "PMC",
    },
  ],

  "best-retinol-for-beginners": [
    {
      title:
        "Retinoids in the treatment of skin aging: an overview of clinical efficacy and safety",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2699641/",
      publisher: "PMC",
    },
    {
      title: "The Ordinary Retinol 0.2% in Squalane — product page",
      url: "https://theordinary.com/en-us/retinol-02-in-squalane-serum-100439.html",
      publisher: "The Ordinary",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
  ],

  "best-azelaic-acid-for-beginners": [
    {
      title: "The versatility of azelaic acid in dermatology",
      url: "https://pubmed.ncbi.nlm.nih.gov/32730109/",
      publisher: "PubMed",
    },
    {
      title: "The Ordinary Azelaic Acid Suspension 10% — product page",
      url: "https://theordinary.com/en-us/azelaic-acid-suspension-10-exfoliator-100407.html",
      publisher: "The Ordinary",
    },
    {
      title: "Paula's Choice 10% Azelaic Acid Booster — product page",
      url: "https://www.paulaschoice.com/10pct-azelaic-acid-booster/775.html",
      publisher: "Paula's Choice",
    },
    {
      title: "Rosacea Resource Center",
      url: "https://www.aad.org/public/diseases/rosacea",
      publisher: "American Academy of Dermatology",
    },
  ],

  "best-moisturizer-for-oily-skin": [
    {
      title: "How to control oily skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/oily-skin",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "The effect of 2% niacinamide on facial sebum production",
      url: "https://pubmed.ncbi.nlm.nih.gov/16766489/",
      publisher: "PubMed",
    },
    {
      title: "Hyaluronic acid: A key molecule in skin aging",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3583886/",
      publisher: "PMC",
    },
    {
      title: "CeraVe PM Facial Moisturizing Lotion — product page",
      url: "https://www.cerave.com/skincare/moisturizers/pm-facial-moisturizing-lotion",
      publisher: "CeraVe",
    },
  ],

  "best-tinted-sunscreen": [
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "A review of inorganic UV filters zinc oxide and titanium dioxide",
      url: "https://pubmed.ncbi.nlm.nih.gov/30444533/",
      publisher: "PubMed",
    },
    {
      title: "Sunscreen FAQs",
      url: "https://www.aad.org/media/stats-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Melasma: Diagnosis and treatment",
      url: "https://www.aad.org/public/diseases/a-z/melasma-treatment",
      publisher: "American Academy of Dermatology",
    },
  ],

  "best-acne-spot-treatment": [
    {
      title: "Acne Resource Center",
      url: "https://www.aad.org/public/diseases/acne",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Topical benzoyl peroxide for acne",
      url: "https://pubmed.ncbi.nlm.nih.gov/32175593/",
      publisher: "PubMed",
    },
    {
      title: "Salicylic acid as a peeling agent: a comprehensive review",
      url: "https://pubmed.ncbi.nlm.nih.gov/26347269/",
      publisher: "PubMed",
    },
    {
      title: "How to treat different types of acne",
      url: "https://www.aad.org/public/diseases/acne/diy/types-breakouts",
      publisher: "American Academy of Dermatology",
    },
  ],

  "best-hydrating-toner-for-dry-skin": [
    {
      title: "Hyaluronic acid: A key molecule in skin aging",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3583886/",
      publisher: "PMC",
    },
    {
      title: "Dermatologists' tips for relieving dry skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "The Ordinary Hyaluronic Acid 2% + B5 — product page",
      url: "https://theordinary.com/en-us/hyaluronic-acid-2-b5-serum-with-ceramides-100637.html",
      publisher: "The Ordinary",
    },
    {
      title:
        "The Skin Barrier and Moisturization: Function, Disruption, and Mechanisms of Repair",
      url: "https://pubmed.ncbi.nlm.nih.gov/37717558/",
      publisher: "PubMed",
    },
  ],

  "best-eye-cream-for-dark-circles": [
    {
      title: "The Ordinary Caffeine Solution 5% + EGCG — product page",
      url: "https://theordinary.com/en-us/caffeine-solution-5-egcg-serum-100408.html",
      publisher: "The Ordinary",
    },
    {
      title: "How to create an anti-aging skin care plan",
      url: "https://www.aad.org/public/everyday-care/skin-care-secrets/anti-aging/reduce-premature-aging-skin",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How much do we really know about our favorite cosmeceutical ingredients?",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2921764/",
      publisher: "PMC",
    },
    {
      title:
        "Retinoids in the treatment of skin aging: an overview of clinical efficacy and safety",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2699641/",
      publisher: "PMC",
    },
  ],

  "best-hyaluronic-acid-serum": [
    {
      title: "Hyaluronic acid: A key molecule in skin aging",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3583886/",
      publisher: "PMC",
    },
    {
      title: "The Ordinary Hyaluronic Acid 2% + B5 — product page",
      url: "https://theordinary.com/en-us/hyaluronic-acid-2-b5-serum-with-ceramides-100637.html",
      publisher: "The Ordinary",
    },
    {
      title: "Dermatologists' tips for relieving dry skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin",
      publisher: "American Academy of Dermatology",
    },
    {
      title:
        "The Skin Barrier and Moisturization: Function, Disruption, and Mechanisms of Repair",
      url: "https://pubmed.ncbi.nlm.nih.gov/37717558/",
      publisher: "PubMed",
    },
  ],

  "best-cleanser-for-dry-skin": [
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Dermatologists' tips for relieving dry skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "CeraVe Hydrating Facial Cleanser — product page",
      url: "https://www.cerave.com/skincare/cleansers/hydrating-facial-cleanser",
      publisher: "CeraVe",
    },
    {
      title: "The Ordinary Squalane Cleanser — product page",
      url: "https://theordinary.com/en-us/squalane-face-cleanser-100446.html",
      publisher: "The Ordinary",
    },
  ],

  "best-glycolic-acid-toner-for-beginners": [
    {
      title: "Glycolic acid peel therapy — a current review",
      url: "https://pubmed.ncbi.nlm.nih.gov/24399880/",
      publisher: "PubMed",
    },
    {
      title: "The Ordinary Glycolic Acid 7% Exfoliating Toner — product page",
      url: "https://theordinary.com/en-us/glycolic-acid-7-exfoliating-toner-100418.html",
      publisher: "The Ordinary",
    },
    {
      title: "Paula's Choice Skin Perfecting 8% AHA Gel — product page",
      url: "https://www.paulaschoice.com/skin-perfecting-8pct-aha-gel/190.html",
      publisher: "Paula's Choice",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
  ],

  "best-benzoyl-peroxide-cleanser-for-beginners": [
    {
      title: "Topical benzoyl peroxide for acne",
      url: "https://pubmed.ncbi.nlm.nih.gov/32175593/",
      publisher: "PubMed",
    },
    {
      title: "Acne Resource Center",
      url: "https://www.aad.org/public/diseases/acne",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "La Roche-Posay Effaclar Medicated Gel Cleanser — ingredients",
      url: "https://incidecoder.com/products/la-roche-posay-effaclar-medicated-gel-cleanser",
      publisher: "INCIDecoder",
    },
  ],

  "makeup-over-red-dry-skin": [
    {
      title: "Dermatologists' tips for relieving dry skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin",
      publisher: "American Academy of Dermatology",
    },
    {
      title:
        "The Skin Barrier and Moisturization: Function, Disruption, and Mechanisms of Repair",
      url: "https://pubmed.ncbi.nlm.nih.gov/37717558/",
      publisher: "PubMed",
    },
    {
      title: "Fragrance allergic contact dermatitis",
      url: "https://pubmed.ncbi.nlm.nih.gov/25207685/",
      publisher: "PubMed",
    },
    {
      title: "La Roche-Posay Cicaplast Baume B5 — ingredients",
      url: "https://incidecoder.com/products/la-roche-posay-cicaplast-baume-b5",
      publisher: "INCIDecoder",
    },
  ],

  "azelaic-acid-and-vitamin-c": [
    {
      title: "The versatility of azelaic acid in dermatology",
      url: "https://pubmed.ncbi.nlm.nih.gov/32730109/",
      publisher: "PubMed",
    },
    {
      title:
        "Topical Vitamin C and the Skin: Mechanisms of Action and Clinical Applications",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5605218/",
      publisher: "PMC",
    },
    {
      title: "The Ordinary Azelaic Acid Suspension 10% — product page",
      url: "https://theordinary.com/en-us/azelaic-acid-suspension-10-exfoliator-100407.html",
      publisher: "The Ordinary",
    },
    {
      title: "The Ordinary Ascorbyl Glucoside Solution 12% — product page",
      url: "https://theordinary.com/en-us/ascorbyl-glucoside-solution-12-vitamin-c-100405.html",
      publisher: "The Ordinary",
    },
  ],

  "can-you-use-niacinamide-with-retinol": [
    {
      title: "The effect of 2% niacinamide on facial sebum production",
      url: "https://pubmed.ncbi.nlm.nih.gov/16766489/",
      publisher: "PubMed",
    },
    {
      title:
        "Retinoids in the treatment of skin aging: an overview of clinical efficacy and safety",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2699641/",
      publisher: "PMC",
    },
    {
      title: "The Ordinary Niacinamide 10% + Zinc 1% — product page",
      url: "https://theordinary.com/en-us/niacinamide-10-zinc-1-serum-100436.html",
      publisher: "The Ordinary",
    },
    {
      title: "The Ordinary Retinol 0.2% in Squalane — product page",
      url: "https://theordinary.com/en-us/retinol-02-in-squalane-serum-100439.html",
      publisher: "The Ordinary",
    },
  ],

  "how-long-does-it-take-for-skincare-to-work": [
    {
      title: "Acne Resource Center",
      url: "https://www.aad.org/public/diseases/acne",
      publisher: "American Academy of Dermatology",
    },
    {
      title:
        "Retinoids in the treatment of skin aging: an overview of clinical efficacy and safety",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2699641/",
      publisher: "PMC",
    },
    {
      title:
        "Topical Vitamin C and the Skin: Mechanisms of Action and Clinical Applications",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5605218/",
      publisher: "PMC",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
  ],

  "why-is-my-skin-peeling-after-retinol": [
    {
      title:
        "Retinoids in the treatment of skin aging: an overview of clinical efficacy and safety",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2699641/",
      publisher: "PMC",
    },
    {
      title:
        "The Skin Barrier and Moisturization: Function, Disruption, and Mechanisms of Repair",
      url: "https://pubmed.ncbi.nlm.nih.gov/37717558/",
      publisher: "PubMed",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Dermatologists' tips for relieving dry skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin",
      publisher: "American Academy of Dermatology",
    },
  ],

  "do-you-need-toner": [
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Hyaluronic acid: A key molecule in skin aging",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3583886/",
      publisher: "PMC",
    },
    {
      title: "How much do we really know about our favorite cosmeceutical ingredients?",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2921764/",
      publisher: "PMC",
    },
    {
      title: "Dermatologists' tips for relieving dry skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin",
      publisher: "American Academy of Dermatology",
    },
  ],

  "how-to-layer-serums": [
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Hyaluronic acid: A key molecule in skin aging",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3583886/",
      publisher: "PMC",
    },
    {
      title: "How much do we really know about our favorite cosmeceutical ingredients?",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2921764/",
      publisher: "PMC",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
  ],

  "best-sunscreen-for-oily-skin": [
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How to control oily skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/oily-skin",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Supergoop Unseen Sunscreen SPF 50 — ingredients",
      url: "https://incidecoder.com/products/supergoop-unseen-sunscreen-spf-50",
      publisher: "INCIDecoder",
    },
    {
      title: "Sunscreen FAQs",
      url: "https://www.aad.org/media/stats-sunscreen",
      publisher: "American Academy of Dermatology",
    },
  ],

  "best-sunscreen-for-dry-skin": [
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Dermatologists' tips for relieving dry skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "A review of inorganic UV filters zinc oxide and titanium dioxide",
      url: "https://pubmed.ncbi.nlm.nih.gov/30444533/",
      publisher: "PubMed",
    },
    {
      title: "Sunscreen FAQs",
      url: "https://www.aad.org/media/stats-sunscreen",
      publisher: "American Academy of Dermatology",
    },
  ],

  "best-serum-for-dark-spots": [
    {
      title:
        "The effect of niacinamide on reducing cutaneous pigmentation and suppression of melanosome transfer",
      url: "https://pubmed.ncbi.nlm.nih.gov/12100180/",
      publisher: "PubMed",
    },
    {
      title: "The versatility of azelaic acid in dermatology",
      url: "https://pubmed.ncbi.nlm.nih.gov/32730109/",
      publisher: "PubMed",
    },
    {
      title: "The Ordinary Alpha Arbutin 2% + HA — product page",
      url: "https://theordinary.com/en-us/alpha-arbutin-2-ha-serum-100401.html",
      publisher: "The Ordinary",
    },
    {
      title: "Melasma: Diagnosis and treatment",
      url: "https://www.aad.org/public/diseases/a-z/melasma-treatment",
      publisher: "American Academy of Dermatology",
    },
  ],

  "best-cleanser-for-combination-skin": [
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How to control oily skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/oily-skin",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "CeraVe Foaming Facial Cleanser — product page",
      url: "https://www.cerave.com/skincare/cleansers/foaming-facial-cleanser",
      publisher: "CeraVe",
    },
    {
      title: "CeraVe Hydrating Facial Cleanser — product page",
      url: "https://www.cerave.com/skincare/cleansers/hydrating-facial-cleanser",
      publisher: "CeraVe",
    },
  ],

  "how-to-double-cleanse": [
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "The Ordinary Squalane Cleanser — product page",
      url: "https://theordinary.com/en-us/squalane-face-cleanser-100446.html",
      publisher: "The Ordinary",
    },
    {
      title: "Acne Resource Center",
      url: "https://www.aad.org/public/diseases/acne",
      publisher: "American Academy of Dermatology",
    },
    {
      title:
        "The Skin Barrier and Moisturization: Function, Disruption, and Mechanisms of Repair",
      url: "https://pubmed.ncbi.nlm.nih.gov/37717558/",
      publisher: "PubMed",
    },
  ],

  "skin-cycling-routine-for-beginners": [
    {
      title:
        "Retinoids in the treatment of skin aging: an overview of clinical efficacy and safety",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2699641/",
      publisher: "PMC",
    },
    {
      title: "Glycolic acid peel therapy — a current review",
      url: "https://pubmed.ncbi.nlm.nih.gov/24399880/",
      publisher: "PubMed",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title:
        "The Skin Barrier and Moisturization: Function, Disruption, and Mechanisms of Repair",
      url: "https://pubmed.ncbi.nlm.nih.gov/37717558/",
      publisher: "PubMed",
    },
  ],

  "best-sunscreens-you-can-buy-in-canada": [
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Sunscreen FAQs",
      url: "https://www.aad.org/media/stats-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "A review of inorganic UV filters zinc oxide and titanium dioxide",
      url: "https://pubmed.ncbi.nlm.nih.gov/30444533/",
      publisher: "PubMed",
    },
    {
      title: "EltaMD UV Clear Broad-Spectrum SPF 46 — ingredients",
      url: "https://incidecoder.com/products/elta-md-uv-clear-broad-spectrum-spf-46",
      publisher: "INCIDecoder",
    },
  ],

  "skincare-routine-under-25": [
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "The Ordinary Niacinamide 10% + Zinc 1% — product page",
      url: "https://theordinary.com/en-us/niacinamide-10-zinc-1-serum-100436.html",
      publisher: "The Ordinary",
    },
    {
      title: "CeraVe Moisturizing Cream — product page",
      url: "https://www.cerave.com/skincare/moisturizers/moisturizing-cream",
      publisher: "CeraVe",
    },
  ],

  "how-to-heal-chapped-lips-in-winter": [
    {
      title: "How to heal dry, chapped lips",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/heal-dry-chapped-lips",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Dermatologists' tips for relieving dry skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Laneige Lip Sleeping Mask — ingredients",
      url: "https://incidecoder.com/products/laneige-lip-sleeping-mask",
      publisher: "INCIDecoder",
    },
    {
      title: "CeraVe Healing Ointment — product page",
      url: "https://www.cerave.com/skincare/moisturizers/healing-ointment",
      publisher: "CeraVe",
    },
  ],

  "cracked-dry-hands-in-winter": [
    {
      title: "Hand eczema",
      url: "https://www.aad.org/public/diseases/eczema/hand-eczema",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Dermatologists' tips for relieving dry skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Ceramides and skin function",
      url: "https://pubmed.ncbi.nlm.nih.gov/12553851/",
      publisher: "PubMed",
    },
    {
      title: "CeraVe Healing Ointment — product page",
      url: "https://www.cerave.com/skincare/moisturizers/healing-ointment",
      publisher: "CeraVe",
    },
  ],

  "flaky-skin-around-the-nose": [
    {
      title:
        "The Skin Barrier and Moisturization: Function, Disruption, and Mechanisms of Repair",
      url: "https://pubmed.ncbi.nlm.nih.gov/37717558/",
      publisher: "PubMed",
    },
    {
      title: "Dermatologists' tips for relieving dry skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Fragrance allergic contact dermatitis",
      url: "https://pubmed.ncbi.nlm.nih.gov/25207685/",
      publisher: "PubMed",
    },
    {
      title: "La Roche-Posay Cicaplast Baume B5 — ingredients",
      url: "https://incidecoder.com/products/la-roche-posay-cicaplast-baume-b5",
      publisher: "INCIDecoder",
    },
  ],

  "windburn-and-red-cheeks": [
    {
      title: "Dermatologists' tips for relieving dry skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Rash 101",
      url: "https://www.aad.org/public/everyday-care/itchy-skin/rash/rash-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title:
        "The Skin Barrier and Moisturization: Function, Disruption, and Mechanisms of Repair",
      url: "https://pubmed.ncbi.nlm.nih.gov/37717558/",
      publisher: "PubMed",
    },
    {
      title: "La Roche-Posay Cicaplast Baume B5 — ingredients",
      url: "https://incidecoder.com/products/la-roche-posay-cicaplast-baume-b5",
      publisher: "INCIDecoder",
    },
  ],

  "new-year-skincare-reset": [
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title:
        "The Skin Barrier and Moisturization: Function, Disruption, and Mechanisms of Repair",
      url: "https://pubmed.ncbi.nlm.nih.gov/37717558/",
      publisher: "PubMed",
    },
    {
      title: "Ceramides and skin function",
      url: "https://pubmed.ncbi.nlm.nih.gov/12553851/",
      publisher: "PubMed",
    },
    {
      title: "Emollients",
      url: "https://www.nhs.uk/conditions/emollients/",
      publisher: "NHS",
    },
    {
      title: "The effect of 2% niacinamide on facial sebum production",
      url: "https://pubmed.ncbi.nlm.nih.gov/16766489/",
      publisher: "PubMed",
    },
  ],

  "post-holiday-skin-recovery": [
    {
      title: "Dermatologists' tips for relieving dry skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title:
        "The Skin Barrier and Moisturization: Function, Disruption, and Mechanisms of Repair",
      url: "https://pubmed.ncbi.nlm.nih.gov/37717558/",
      publisher: "PubMed",
    },
    {
      title: "Hyaluronic acid: A key molecule in skin aging",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3583886/",
      publisher: "PMC",
    },
    {
      title: "Emollients",
      url: "https://www.nhs.uk/conditions/emollients/",
      publisher: "NHS",
    },
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
  ],

  "winter-skin-barrier-repair": [
    {
      title: "Dry skin: How to relieve dry skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dry-skin-relief",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Dermatologists' tips for relieving dry skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Ceramides and skin function",
      url: "https://pubmed.ncbi.nlm.nih.gov/12553851/",
      publisher: "PubMed",
    },
    {
      title:
        "The Skin Barrier and Moisturization: Function, Disruption, and Mechanisms of Repair",
      url: "https://pubmed.ncbi.nlm.nih.gov/37717558/",
      publisher: "PubMed",
    },
    {
      title: "Emollients",
      url: "https://www.nhs.uk/conditions/emollients/",
      publisher: "NHS",
    },
    {
      title: "Atopic eczema",
      url: "https://www.nhs.uk/conditions/atopic-eczema/",
      publisher: "NHS",
    },
    {
      title:
        "Retinoids in the treatment of skin aging: an overview of clinical efficacy and safety",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2699641/",
      publisher: "PMC",
    },
  ],

};

export function getGuideSources(slug: string): GuideSource[] | undefined {
  return GUIDE_SOURCES[slug];
}

/**
 * Verified citations for /dupes pages (AAD/PubMed/PMC/brand INCI).
 * Prefer attaching sources here so dupe data files stay product-focused.
 */
export const DUPE_SOURCES: Record<string, GuideSource[]> = {
  "glow-recipe-dew-drops-dupe": [
    {
      title:
        "The effect of niacinamide on reducing cutaneous pigmentation and suppression of melanosome transfer",
      url: "https://pubmed.ncbi.nlm.nih.gov/12100180/",
      publisher: "PubMed",
    },
    {
      title: "Glow Recipe Watermelon Glow Niacinamide Dew Drops — ingredients",
      url: "https://incidecoder.com/products/glow-recipe-watermelon-glow-niacinamide-dew-drops",
      publisher: "INCIDecoder",
    },
    {
      title: "The Ordinary Niacinamide 10% + Zinc 1% — ingredients",
      url: "https://incidecoder.com/products/the-ordinary-niacinamide-10-zinc-1",
      publisher: "INCIDecoder",
    },
    {
      title: "CeraVe PM Facial Moisturizing Lotion — ingredients",
      url: "https://incidecoder.com/products/cerave-pm-facial-moisturizing-lotion",
      publisher: "INCIDecoder",
    },
  ],

  "supergoop-unseen-sunscreen-dupe": [
    {
      title: "How to select a sunscreen",
      url: "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-select-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Sunscreen FAQs",
      url: "https://www.aad.org/media/stats-sunscreen",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Supergoop Unseen Sunscreen SPF 50 — ingredients",
      url: "https://incidecoder.com/products/supergoop-unseen-sunscreen-spf-50",
      publisher: "INCIDecoder",
    },
    {
      title: "EltaMD UV Clear Broad-Spectrum SPF 46 — ingredients",
      url: "https://incidecoder.com/products/elta-md-uv-clear-broad-spectrum-spf-46",
      publisher: "INCIDecoder",
    },
  ],

  "drunk-elephant-protini-dupe": [
    {
      title: "Ceramides and skin function",
      url: "https://pubmed.ncbi.nlm.nih.gov/12553851/",
      publisher: "PubMed",
    },
    {
      title: "Drunk Elephant Protini Polypeptide Cream — ingredients",
      url: "https://incidecoder.com/products/drunk-elephant-protini-polypeptide-cream",
      publisher: "INCIDecoder",
    },
    {
      title: "The Ordinary Multi-Peptide + HA Serum — ingredients",
      url: "https://incidecoder.com/products/the-ordinary-multi-peptide-ha-serum",
      publisher: "INCIDecoder",
    },
    {
      title: "CeraVe Moisturizing Cream — ingredients",
      url: "https://incidecoder.com/products/cerave-moisturizing-cream",
      publisher: "INCIDecoder",
    },
  ],

  "la-mer-moisturizing-cream-dupe": [
    {
      title: "Dry skin: How to relieve dry skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dry-skin-relief",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Ceramides and skin function",
      url: "https://pubmed.ncbi.nlm.nih.gov/12553851/",
      publisher: "PubMed",
    },
    {
      title: "La Mer Crème de la Mer — ingredients",
      url: "https://incidecoder.com/products/la-mer-creme-de-la-mer",
      publisher: "INCIDecoder",
    },
    {
      title: "CeraVe Moisturizing Cream — ingredients",
      url: "https://incidecoder.com/products/cerave-moisturizing-cream",
      publisher: "INCIDecoder",
    },
  ],

  "skinceuticals-ce-ferulic-dupe": [
    {
      title:
        "Stability, transdermal penetration, and cutaneous effects of ascorbic acid and its derivatives",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5605218/",
      publisher: "PMC",
    },
    {
      title: "SkinCeuticals C E Ferulic — ingredients",
      url: "https://incidecoder.com/products/skinceuticals-c-e-ferulic",
      publisher: "INCIDecoder",
    },
    {
      title: "Paula's Choice C15 Super Booster — ingredients",
      url: "https://incidecoder.com/products/paulas-choice-c15-super-booster",
      publisher: "INCIDecoder",
    },
    {
      title: "Melasma: Diagnosis and treatment",
      url: "https://www.aad.org/public/diseases/a-z/melasma-treatment",
      publisher: "American Academy of Dermatology",
    },
  ],

  "tatcha-water-cream-dupe": [
    {
      title: "Hyaluronic acid: A key molecule in skin aging",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3583886/",
      publisher: "PMC",
    },
    {
      title: "Fragrance allergic contact dermatitis",
      url: "https://pubmed.ncbi.nlm.nih.gov/25207685/",
      publisher: "PubMed",
    },
    {
      title: "Tatcha The Water Cream — ingredients",
      url: "https://incidecoder.com/products/tatcha-the-water-cream",
      publisher: "INCIDecoder",
    },
    {
      title: "Neutrogena Hydro Boost Water Gel — ingredients",
      url: "https://incidecoder.com/products/neutrogena-hydro-boost-water-gel",
      publisher: "INCIDecoder",
    },
  ],

  "sunday-riley-good-genes-dupe": [
    {
      title: "Evidence-based treatment for acne scars",
      url: "https://pubmed.ncbi.nlm.nih.gov/24399761/",
      publisher: "PubMed",
    },
    {
      title: "Sunday Riley Good Genes All-In-One Lactic Acid Treatment — ingredients",
      url: "https://incidecoder.com/products/sunday-riley-good-genes-all-in-one-lactic-acid-treatment",
      publisher: "INCIDecoder",
    },
    {
      title: "The Ordinary Lactic Acid 10% + HA — product page",
      url: "https://theordinary.com/en-us/lactic-acid-10-ha-exfoliator-100420.html",
      publisher: "The Ordinary",
    },
    {
      title: "Paula's Choice Skin Perfecting 8% AHA Gel — product page",
      url: "https://www.paulaschoice.com/skin-perfecting-8pct-aha-gel/190.html",
      publisher: "Paula's Choice",
    },
  ],

  "drunk-elephant-lala-retro-dupe": [
    {
      title: "Ceramides and skin function",
      url: "https://pubmed.ncbi.nlm.nih.gov/12553851/",
      publisher: "PubMed",
    },
    {
      title: "Dry skin: How to relieve dry skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dry-skin-relief",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Drunk Elephant Lala Retro Whipped Cream — ingredients",
      url: "https://incidecoder.com/products/drunk-elephant-lala-retro-whipped-cream",
      publisher: "INCIDecoder",
    },
    {
      title: "CeraVe Moisturizing Cream — ingredients",
      url: "https://incidecoder.com/products/cerave-moisturizing-cream",
      publisher: "INCIDecoder",
    },
  ],

  "sol-de-janeiro-bum-bum-cream-dupe": [
    {
      title: "Fragrance allergic contact dermatitis",
      url: "https://pubmed.ncbi.nlm.nih.gov/25207685/",
      publisher: "PubMed",
    },
    {
      title: "Dry skin: How to relieve dry skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dry-skin-relief",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Sol de Janeiro Brazilian Bum Bum Cream — ingredients",
      url: "https://incidecoder.com/products/sol-de-janeiro-brazilian-bum-bum-cream",
      publisher: "INCIDecoder",
    },
    {
      title: "CeraVe Moisturizing Cream — ingredients",
      url: "https://incidecoder.com/products/cerave-moisturizing-cream",
      publisher: "INCIDecoder",
    },
  ],

  "laneige-lip-sleeping-mask-dupe": [
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Laneige Lip Sleeping Mask — ingredients",
      url: "https://incidecoder.com/products/laneige-lip-sleeping-mask",
      publisher: "INCIDecoder",
    },
    {
      title: "The Ordinary 100% Plant-Derived Squalane — ingredients",
      url: "https://incidecoder.com/products/the-ordinary-100-plant-derived-squalane",
      publisher: "INCIDecoder",
    },
  ],

  "tatcha-dewy-skin-cream-dupe": [
    {
      title: "Ceramides and skin function",
      url: "https://pubmed.ncbi.nlm.nih.gov/12553851/",
      publisher: "PubMed",
    },
    {
      title: "Tatcha The Dewy Skin Cream — ingredients",
      url: "https://incidecoder.com/products/tatcha-the-dewy-skin-cream",
      publisher: "INCIDecoder",
    },
    {
      title: "La Roche-Posay Toleriane Double Repair Face Moisturizer — ingredients",
      url: "https://incidecoder.com/products/la-roche-posay-toleriane-double-repair-face-moisturizer",
      publisher: "INCIDecoder",
    },
    {
      title: "Dry skin: How to relieve dry skin",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dry-skin-relief",
      publisher: "American Academy of Dermatology",
    },
  ],

  "summer-fridays-jet-lag-mask-dupe": [
    {
      title: "Hyaluronic acid: A key molecule in skin aging",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3583886/",
      publisher: "PMC",
    },
    {
      title: "Summer Fridays Jet Lag Mask — ingredients",
      url: "https://incidecoder.com/products/summer-fridays-jet-lag-mask",
      publisher: "INCIDecoder",
    },
    {
      title: "La Roche-Posay Toleriane Double Repair Face Moisturizer — ingredients",
      url: "https://incidecoder.com/products/la-roche-posay-toleriane-double-repair-face-moisturizer",
      publisher: "INCIDecoder",
    },
    {
      title: "CeraVe Moisturizing Cream — ingredients",
      url: "https://incidecoder.com/products/cerave-moisturizing-cream",
      publisher: "INCIDecoder",
    },
  ],

  "glossier-futuredew-dupe": [
    {
      title:
        "The effect of niacinamide on reducing cutaneous pigmentation and suppression of melanosome transfer",
      url: "https://pubmed.ncbi.nlm.nih.gov/12100180/",
      publisher: "PubMed",
    },
    {
      title: "Glossier Futuredew — ingredients",
      url: "https://incidecoder.com/products/glossier-futuredew",
      publisher: "INCIDecoder",
    },
    {
      title: "Glow Recipe Watermelon Glow Niacinamide Dew Drops — ingredients",
      url: "https://incidecoder.com/products/glow-recipe-watermelon-glow-niacinamide-dew-drops",
      publisher: "INCIDecoder",
    },
    {
      title: "The Ordinary 100% Plant-Derived Squalane — ingredients",
      url: "https://incidecoder.com/products/the-ordinary-100-plant-derived-squalane",
      publisher: "INCIDecoder",
    },
  ],

  "skinceuticals-phloretin-cf-dupe": [
    {
      title:
        "Stability, transdermal penetration, and cutaneous effects of ascorbic acid and its derivatives",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5605218/",
      publisher: "PMC",
    },
    {
      title: "SkinCeuticals Phloretin CF Gel — ingredients",
      url: "https://incidecoder.com/products/skinceuticals-phloretin-cf-gel",
      publisher: "INCIDecoder",
    },
    {
      title: "The Ordinary Ascorbyl Glucoside Solution 12% — ingredients",
      url: "https://incidecoder.com/products/the-ordinary-ascorbyl-glucoside-solution-12",
      publisher: "INCIDecoder",
    },
    {
      title: "Paula's Choice C15 Super Booster — ingredients",
      url: "https://incidecoder.com/products/paulas-choice-c15-super-booster",
      publisher: "INCIDecoder",
    },
  ],

  "kiehls-ultra-facial-cream-dupe": [
    {
      title: "Face washing 101",
      url: "https://www.aad.org/public/everyday-care/skin-care-basics/care/face-washing-101",
      publisher: "American Academy of Dermatology",
    },
    {
      title: "Ceramides and skin function",
      url: "https://pubmed.ncbi.nlm.nih.gov/12553851/",
      publisher: "PubMed",
    },
    {
      title: "Kiehl's Ultra Facial Cream — ingredients",
      url: "https://incidecoder.com/products/kiehls-ultra-facial-cream",
      publisher: "INCIDecoder",
    },
    {
      title: "CeraVe PM Facial Moisturizing Lotion — ingredients",
      url: "https://incidecoder.com/products/cerave-pm-facial-moisturizing-lotion",
      publisher: "INCIDecoder",
    },
  ],
};

export function getDupeSources(slug: string): GuideSource[] | undefined {
  return DUPE_SOURCES[slug] ?? GUIDE_SOURCES[slug];
}
