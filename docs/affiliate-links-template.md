# Affiliate link handoff (GlowGuide catalog)

Use this file to paste **your** tracking URLs so they can be merged into `src/data/products.ts` in one pass.

## How to fill this in

1. For each **Product key** below, paste your full affiliate URL in the **Your affiliate URL** column (or use the paste-friendly block at the bottom).  
   - Use one link per key even if the same product appears in multiple quiz routines (the app reuses the same URL).
2. If you do not have an affiliate program for a merchant yet, leave the placeholder or write `SKIP` and keep the direct brand/Sephora URL in the app until you do.
3. Amazon: the **Canonical PDP** is the exact product page this quiz intends to send shoppers to—your Associates/SiteStripe link should land on the **same** item (check size/variant on the PDP).

---

## Replacements (April 2026) — stock / affiliate availability

These keys were updated because the prior Amazon listing was often **unavailable**, **third-party only**, or a **better in-stock alternative** exists:

| Product key | Change |
|-------------|--------|
| `tula-clear-it-up` | **Removed from quiz** (Amazon often OOS). Replaced in-app by **`ordinary-salicylic-2`** — The Ordinary Salicylic Acid 2% Anhydrous (`B09NGJ1PRP`). |
| `obagi-sun-shield-matte-spf50` | Matte SPF (`B08FBKKJMD`) frequently OOS on Amazon / Obagi. **Replaced with Sun Shield Mineral SPF 50** (`B017T7B08M`) — same line, all-mineral, usually easier to buy. |
| `paulas-choice-calm-moisturizer` | Old CALM Amazon SKU unstable. **Replaced with CLEAR Oil-Free Moisturizer** (`B07HZWXGJ7`) — still Paula's Choice, better stock; targets redness + oily/combo sensitive. |
| `ordinary-ha-b5` | Alternate Amazon listing: **HA 2% + B5 (with ceramides)** (`B01MYEZPC8`) — same role in the quiz, often better availability than `B07ZJY5G2Z`. |
| `image-prevention-spf30` | Aligned quiz + Amazon with **PREVENTION / Daily Prevention matte-type SPF** (`B09Q9LL6RL`) when `B091Q8M8XC` is flaky; IMAGE site uses **sheer matte** PDP (see table). |
| `ordinary-mineral-uv-spf15` | SPF 15 (`B07F46D4C2`) often OOS; CeraVe AM listings were also flaky. **Now Neutrogena Ultra Gentle Daily Facial Moisturizer SPF 30** — twin pack (`B0GHD8QSJM`). Key name kept for merges. |
| *(Breakout Fighter moisturizer)* | TULA Breakout Star had no Amazon affiliate slot. **The Breakout Fighter** routine now uses **`paulas-choice-calm-moisturizer`** (CLEAR Oil-Free Moisturizer, `B07HZWXGJ7`) — same key/link as Calm Restore. |

---

## Unique products (fill each key once)

| Product key | Brand | Product (quiz name) | Canonical PDP / merchant | Your affiliate URL |
|-------------|-------|---------------------|--------------------------|--------------------|
| `paulas-choice-bha` | Paula's Choice | BHA Liquid Exfoliant | `https://www.paulaschoice.com/skin-perfecting-2pct-bha-liquid-exfoliant/201.html` | CJ 7% |
| `ordinary-niacinamide` | The Ordinary | Niacinamide 10% + Zinc 1% | `https://www.amazon.com/dp/B01MDTVZTZ` | |
| `tula-247-moisturizer` | TULA | Probiotics & Green Tea Moisturizer | `https://www.amazon.com/dp/B07XCYBCCN` | |
| `eltamd-uv-clear` | EltaMD | UV Clear Broad-Spectrum SPF 46 | `https://www.amazon.com/dp/B002MSN3QQ` | |
| `tula-cult-classic-cleanser` | TULA | Purifying Face Cleanser (Cult Classic) | `https://www.amazon.com/dp/B01BQQUFQU` | |
| `ordinary-salicylic-2` | The Ordinary | Salicylic Acid 2% Anhydrous Solution *(replaces TULA Clear Up in Gentle Clarifier)* | `https://www.amazon.com/dp/B09NGJ1PRP` · The Ordinary: `https://theordinary.com/en-us/salicylic-acid-2-anhydrous-solution-exfoliator-100442.html` | |
| `glow-recipe-pink-juice` | Glow Recipe | Watermelon Glow Pink Juice Moisturizer | `https://www.glowrecipe.com/products/watermelon-glow-pink-juice-oil-free-refillable-moisturizer` | Awin 7% |
| `tula-protect-glow-spf30` | TULA | Protect + Glow SPF 30 | `https://www.amazon.com/dp/B086RGJT4F` | |
| `obagi-gentle-cleanser` | Obagi | Gentle Cleanser | `https://www.amazon.com/dp/B00F6XZNLM` | |
| `obagi-professional-c-15` | Obagi | Professional-C Serum 15% | `https://www.amazon.com/dp/B00F6XZVHS` | |
| `obagi-professional-c-20` | Obagi | Professional-C Serum 20% | `https://www.amazon.com/dp/B00F6XZZMY` | |
| `obagi-retinol-1` | Obagi | Retinol 1.0 | `https://www.amazon.com/dp/B00IBDCYWK` | |
| `obagi-hydrate-luxe` | Obagi | Hydrate Luxe Moisture-Rich Cream | `https://www.amazon.com/dp/B00GR835AG` | |
| `obagi-sun-shield-matte-spf50` | Obagi | Sun Shield **Mineral** Broad Spectrum SPF 50 *(replaces Matte when unavailable)* | `https://www.amazon.com/dp/B017T7B08M` · Obagi: `https://www.obagi.com/products/mineral-broad-spectrum-spf-50` | |
| `obagi-elastiderm-eye` | Obagi | Elastiderm Eye Cream | `https://www.amazon.com/dp/B00303GLXY` | |
| `fresh-soy-cleanser` | Fresh | Soy Makeup Removing Face Wash | `https://www.amazon.com/dp/B00AU9EBTC` (~150 ml; confirm size on PDP) | |
| `herbivore-bakuchiol` | Herbivore | Bakuchiol Retinol Alternative Serum | `https://www.amazon.com/dp/B09XN69W4M` | |
| `drunk-elephant-protini` | Drunk Elephant | Protini Polypeptide Cream | `https://www.amazon.com/dp/B07934S6WK` (full size; alt `B07DVYKN1K`) | |
| `supergoop-unseen-spf40` | Supergoop! | Unseen Sunscreen SPF 50 *(SPF 40 page is gone)* | `https://supergoop.com/products/unseen-sunscreen-spf-50` | Rakuten 10% |
| `paulas-choice-clear-cleanser` | Paula's Choice | CLEAR Pore Normalizing Cleanser | `https://www.paulaschoice.com/clear-pore-normalizing-cleanser/600.html` | CJ 7% |
| `paulas-choice-aha-peel` | Paula's Choice | 25% AHA + 2% BHA Exfoliant Peel | `https://www.paulaschoice.com/skin-perfecting-25pct-aha-and-2pct-bha-exfoliant-peel/9560.html` | CJ 7% |
| `paulas-choice-c15-booster` | Paula's Choice | C15 Super Booster | `https://www.paulaschoice.com/c15-brightening-super-booster/808.html` | CJ 7% |
| `ptr-water-drench` | Peter Thomas Roth | Water Drench Cloud Cream | `https://www.amazon.com/dp/B00YP4XGOO` | |
| `ordinary-azelaic-10` | The Ordinary | Azelaic Acid Suspension 10% | `https://www.amazon.com/dp/B06WD5J8KY` | |
| `paulas-choice-calm-moisturizer` | Paula's Choice | CLEAR Oil-Free Moisturizer | `https://www.paulaschoice.com/clear-oil-free-moisturizer/380.html` | CJ 7% |
| `eltamd-uv-physical-41` | EltaMD | UV Physical Broad-Spectrum SPF 41 | `https://www.amazon.com/dp/B00C8FVZZY` | |
| `ordinary-ha-b5` | The Ordinary | Hyaluronic Acid 2% + B5 (with Ceramides) | `https://www.amazon.com/dp/B01MYEZPC8` | |
| `ordinary-alpha-arbutin` | The Ordinary | Alpha Arbutin 2% + HA | `https://www.amazon.com/dp/B06XCZFCFZ` | |
| `image-iluma-brightening` | IMAGE Skincare | ILUMA Intense Brightening Crème | `https://www.amazon.com/dp/B00KFXILRG` | |
| `image-prevention-spf30` | IMAGE Skincare | DAILY PREVENTION sheer matte moisturizer SPF 30 *(replaces older Prevention+ hydrating Amazon SKU)* | `https://www.amazon.com/dp/B09Q9LL6RL` · IMAGE: `https://imageskincare.com/products/daily-prevention-sheer-matte-moisturizer-spf-30` | |
| `ordinary-squalane-cleanser` | The Ordinary | Squalane Cleanser | `https://www.amazon.com/dp/B07PSKR85S` | |
| `ordinary-squalane-oil` | The Ordinary | 100% Plant-Derived Squalane | `https://www.amazon.com/dp/B0719WNNK4` | |
| `ordinary-ascorbyl-glucoside` | The Ordinary | Ascorbyl Glucoside Solution 12% *(replaces discontinued Ascorbic Acid 8% + Alpha Arbutin 2%, `B09SGTWSSD`)* | `https://www.amazon.com/dp/B074NNVLCM` | |
| `ordinary-nmf-ha` | The Ordinary | Natural Moisturizing Factors + HA | `https://www.amazon.com/dp/B07N74F8NP` | |
| `ordinary-mineral-uv-spf15` | Neutrogena | Ultra Gentle Daily Facial Moisturizer SPF 30 *(replaces Ordinary mineral SPF / prior CeraVe pick; key name kept for merges; Amazon listing is 3.4 fl oz × 2)* | `https://www.amazon.com/dp/B0GHD8QSJM` | |

---

## Paste-friendly block (copy and replace `PASTE_HERE`)

Paste your URL between the quotes. Keys match the table above.

```text
paulas-choice-bha: "https://www.anrdoezrs.net/click-101724771-15259361?sid=glowguide&url=https%3A%2F%2Fwww.paulaschoice.com%2Fskin-perfecting-2pct-bha-liquid-exfoliant%2F201.html"
ordinary-niacinamide: "https://www.amazon.com/dp/B01MDTVZTZ?tag=glowguidelove-20"
tula-247-moisturizer: "https://www.amazon.com/dp/B07XCYBCCN?tag=glowguidelove-20"
eltamd-uv-clear: "https://www.amazon.com/dp/B002MSN3QQ?tag=glowguidelove-20"
tula-cult-classic-cleanser: "https://www.amazon.com/dp/B01BQQUFQU?tag=glowguidelove-20"
ordinary-salicylic-2: "https://www.amazon.com/dp/B09NGJ1PRP?tag=glowguidelove-20"
glow-recipe-pink-juice: "https://www.awin1.com/cread.php?awinmid=64616&awinaffid=2849591&ued=https%3A%2F%2Fwww.glowrecipe.com%2Fproducts%2Fwatermelon-glow-pink-juice-oil-free-refillable-moisturizer"
tula-protect-glow-spf30: "https://www.amazon.com/dp/B086RGJT4F?tag=glowguidelove-20"
obagi-gentle-cleanser: "https://www.amazon.com/dp/B00F6XZNLM?tag=glowguidelove-20"
obagi-professional-c-15: "https://www.amazon.com/dp/B00F6XZVHS?tag=glowguidelove-20"
obagi-professional-c-20: "https://www.amazon.com/dp/B00F6XZZMY?tag=glowguidelove-20"
obagi-retinol-1: "https://www.amazon.com/dp/B00IBDCYWK?tag=glowguidelove-20"
obagi-hydrate-luxe: "https://www.amazon.com/dp/B00GR835AG?tag=glowguidelove-20"
obagi-sun-shield-matte-spf50: "https://www.amazon.com/dp/B017T7B08M?tag=glowguidelove-20"
obagi-elastiderm-eye: "https://www.amazon.com/dp/B00303GLXY?tag=glowguidelove-20"
fresh-soy-cleanser: "https://www.amazon.com/dp/B00AU9EBTC?tag=glowguidelove-20"
herbivore-bakuchiol: "https://www.amazon.com/dp/B09XN69W4M?tag=glowguidelove-20"
drunk-elephant-protini: "https://www.amazon.com/dp/B07934S6WK?tag=glowguidelove-20"
supergoop-unseen-spf40: "https://click.linksynergy.com/deeplink?id=YEI5p3yFVoE&mid=45197&murl=https%3A%2F%2Fsupergoop.com%2Fproducts%2Funseen-sunscreen-spf-50%3Fvariant%3D41610274275426"
paulas-choice-clear-cleanser: "https://www.anrdoezrs.net/click-101724771-15259361?sid=glowguide&url=https%3A%2F%2Fwww.paulaschoice.com%2Fclear-pore-normalizing-cleanser%2F600.html"
paulas-choice-aha-peel: "https://www.anrdoezrs.net/click-101724771-15259361?sid=glowguide&url=https%3A%2F%2Fwww.paulaschoice.com%2Fskin-perfecting-25pct-aha-and-2pct-bha-exfoliant-peel%2F9560.html"
paulas-choice-c15-booster: "https://www.anrdoezrs.net/click-101724771-15259361?sid=glowguide&url=https%3A%2F%2Fwww.paulaschoice.com%2Fc15-brightening-super-booster%2F808.html"
ptr-water-drench: "https://www.amazon.com/dp/B00YP4XGOO?tag=glowguidelove-20"
ordinary-azelaic-10: "https://www.amazon.com/dp/B06WD5J8KY?tag=glowguidelove-20"
paulas-choice-calm-moisturizer: "https://www.anrdoezrs.net/click-101724771-15259361?sid=glowguide&url=https%3A%2F%2Fwww.paulaschoice.com%2Fclear-oil-free-moisturizer%2F380.html"
eltamd-uv-physical-41: "https://www.amazon.com/dp/B00C8FVZZY?tag=glowguidelove-20"
ordinary-ha-b5: "https://www.amazon.com/dp/B01MYEZPC8?tag=glowguidelove-20"
ordinary-alpha-arbutin: "https://www.amazon.com/dp/B06XCZFCFZ?tag=glowguidelove-20"
image-iluma-brightening: "https://www.amazon.com/dp/B00KFXILRG?tag=glowguidelove-20"
image-prevention-spf30: "https://www.amazon.com/dp/B09Q9LL6RL?tag=glowguidelove-20"
ordinary-squalane-cleanser: "https://www.amazon.com/dp/B07PSKR85S?tag=glowguidelove-20"
ordinary-nmf-ha: "https://www.amazon.com/dp/B07N74F8NP?tag=glowguidelove-20"
ordinary-mineral-uv-spf15: "https://www.amazon.com/dp/B0GHD8QSJM?tag=glowguidelove-20"
```

Send this block back (filled) in chat or commit the file—either way is easy to merge into `products.ts`.

---

## Notes

- **Radiance Booster exfoliant**: **The Ordinary** red peel was replaced with **Paula's Choice 25% AHA + 2% BHA Exfoliant Peel** (`B07C5SS6YD`) for Amazon availability. Add image asset `public/products/paulas-choice-aha-peel.jpg` (or point `imageUrl` at an existing placeholder).
- **Obagi Sun Shield**: Quiz + template now default to **Mineral SPF 50** when **Matte** is unavailable; shoppers who specifically want the matte hybrid formula can use `B08FBKKJMD` when in stock.
- **Glow Recipe**: Pink Juice is the canonical moisturizer for `glow-recipe-pink-juice`.
- **EltaMD UV Physical**: Common retail listing is **lightly tinted**—confirm the PDP matches what you want to recommend.
- **Non-Amazon programs**: If you only have Sephora/Rakuten/etc. for some brands, paste that URL under the same key—the merge step does not require Amazon.
- **`ordinary-salicylic-2`**: Replaces the old **`tula-clear-it-up`** slot in the Gentle Clarifier routine; add image asset `public/products/ordinary-salicylic.jpg` if you use local images.
- **`ordinary-mineral-uv-spf15`**: Now **Neutrogena** Ultra Gentle SPF 30 (`B0GHD8QSJM`). Add `public/products/neutrogena-ultra-gentle-spf.jpg` if you use local images.


## Guide batch 7 additions (dark spots / aging / comparisons)

| Product key | Brand | Product | Canonical PDP / merchant | Network |
|-------------|-------|---------|--------------------------|---------|
| `supergoop-unseen-spf40` | Supergoop! | Unseen Sunscreen SPF 50 | `https://supergoop.com/products/unseen-sunscreen-spf-50` | Rakuten (existing) |
| `missha-glow-weightless-spf50` | MISSHA | Glow Weightless Priming Sunscreen SPF50+ | `https://www.misshaus.com/products/missha-official-glow-weightless-priming-sunscreen-spf50-50ml-otc-blurring-primer-sunscreen-pore-smoothing-lightweight-for-oily-skin` | Awin (existing in products.ts) |
| `anthelios-uv-hydra-spf50` | La Roche-Posay | Anthelios UV Hydra Sunscreen SPF 50 | `https://www.amazon.com/dp/B0CM4JVK6H` | Amazon |
| `good-molecules-discoloration` | Good Molecules | Discoloration Correcting Serum | `https://www.amazon.com/dp/B08RJ4ZHXJ` | Amazon |
| `ordinary-alpha-arbutin` | The Ordinary | Alpha Arbutin 2% + HA | `https://www.amazon.com/dp/B06XCZFCFZ` | Amazon (existing) |
| `glow-recipe-guava-txa` | Glow Recipe | Guava Vitamin C Dark Spot Serum | `https://www.glowrecipe.com/products/guava-vitamin-c-dark-spot-serum` | Awin |
| `ordinary-azelaic-10` | The Ordinary | Azelaic Acid Suspension 10% | `https://www.amazon.com/dp/B06WD5J8KY` | Amazon (existing) |
| `paulas-choice-azelaic-10` | Paula's Choice | 10% Azelaic Acid Booster | `https://www.paulaschoice.com/10pct-azelaic-acid-booster/775.html` | CJ |
| `cerave-resurfacing-retinol` | CeraVe | Resurfacing Retinol Serum | `https://www.amazon.com/dp/B09NM9TFF2` | Amazon |
| `ordinary-retinol-02` | The Ordinary | Retinol 0.2% in Squalane | `https://www.amazon.com/dp/B077DWJ4H5` | Amazon |
| `paulas-choice-clinical-1-retinol` | Paula's Choice | CLINICAL 1% Retinol Treatment | `https://www.paulaschoice.com/clinical-1pct-retinol-treatment/801.html` | CJ |

```text
anthelios-uv-hydra-spf50: "https://www.amazon.com/dp/B0CM4JVK6H?tag=glowguidelove-20"
good-molecules-discoloration: "https://www.amazon.com/dp/B08RJ4ZHXJ?tag=glowguidelove-20"
glow-recipe-guava-txa: "https://www.awin1.com/cread.php?awinmid=64616&awinaffid=2849591&ued=https%3A%2F%2Fwww.glowrecipe.com%2Fproducts%2Fguava-vitamin-c-dark-spot-serum"
paulas-choice-azelaic-10: "https://www.anrdoezrs.net/click-101724771-15259361?sid=glowguide&url=https%3A%2F%2Fwww.paulaschoice.com%2F10pct-azelaic-acid-booster%2F775.html"
cerave-resurfacing-retinol: "https://www.amazon.com/dp/B09NM9TFF2?tag=glowguidelove-20"
ordinary-retinol-02: "https://www.amazon.com/dp/B077DWJ4H5?tag=glowguidelove-20"
paulas-choice-clinical-1-retinol: "https://www.anrdoezrs.net/click-101724771-15259361?sid=glowguide&url=https%3A%2F%2Fwww.paulaschoice.com%2Fclinical-1pct-retinol-treatment%2F801.html"
```


## Guide batch 8 additions (redness / sensitive)

| Product key | Brand | Product | Canonical PDP | Network |
|-------------|-------|---------|---------------|---------|
| `cerave-moisturizing-cream` | CeraVe | Moisturizing Cream | `https://www.amazon.com/dp/B087GNBPXT` | Amazon |
| `lrp-toleriane-double-repair` | La Roche-Posay | Toleriane Double Repair | `https://www.amazon.com/dp/B01N9SPQHQ` | Amazon |
| `eltamd-uv-physical-41` | EltaMD | UV Physical SPF 41 | `https://www.amazon.com/dp/B00C8FVZZY` | Amazon (existing) |
| `ordinary-azelaic-10` | The Ordinary | Azelaic 10% | `https://www.amazon.com/dp/B06WD5J8KY` | Amazon (existing) |
| `paulas-choice-azelaic-10` | Paula's Choice | 10% Azelaic Booster | `775.html` | CJ (existing) |
| `ordinary-niacinamide` | The Ordinary | Niacinamide 10% + Zinc 1% | `https://www.amazon.com/dp/B01MDTVZTZ` | Amazon (existing) |
| `skin1004-centella-ampoule` | SKIN1004 | Madagascar Centella Ampoule | `https://www.amazon.com/dp/B09B7DZVHS` | Amazon |
| `cetaphil-gentle-cleanser` | Cetaphil | Gentle Skin Cleanser | `https://www.amazon.com/dp/B0014CQ90I` | Amazon |


## Batch 9 — oily skin & dullness (guides only)

| Key | Brand | Product | Canonical URL | Notes |
|---|---|---|---|---|
| `paulas-choice-clear-moisturizer` | Paula's Choice | CLEAR Oil-Free Moisturizer | `https://www.paulaschoice.com/clear-oil-free-moisturizer/380.html` | CJ (existing) |
| `glow-recipe-pink-juice` | Glow Recipe | Pink Juice Moisturizer | `https://www.glowrecipe.com/products/watermelon-glow-pink-juice-oil-free-refillable-moisturizer` | Awin (existing) |
| `ordinary-niacinamide` | The Ordinary | Niacinamide 10% + Zinc 1% | `https://www.amazon.com/dp/B01MDTVZTZ` | Amazon (existing) |
| `glow-recipe-dew-drops` | Glow Recipe | Niacinamide Dew Drops | Glow Recipe official Dew Drops PDP | Awin |
| `ordinary-glycolic-7` | The Ordinary | Glycolic Acid 7% Exfoliating Toner | `https://www.amazon.com/dp/B071914GGL` | Amazon |
| `ordinary-salicylic-2` | The Ordinary | Salicylic Acid 2% Anhydrous | `https://www.amazon.com/dp/B09NGJ1PRP` | Amazon (existing) |
| `paulas-choice-bha` | Paula's Choice | 2% BHA Liquid | `https://www.paulaschoice.com/skin-perfecting-2pct-bha-liquid-exfoliant/201.html` | CJ (existing) |
