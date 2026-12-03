# Pinterest pin overhaul — short research notes (Dec 3, 2026)

Sources: Pennock “Pinterest Ads for Beauty Brands in 2026”; GenSumo Pin Design Report 2026 (148k pins); Socialkit pin-design best practices; Tailwind CTR tips; Pinterest holiday playbook 2025.

- Stick to 2:3 (1000×1500). Taller than 2:3 gets cropped in the feed.
- Design for a phone thumbnail first. Bold or semi-bold type, high contrast, one clear headline. Thin scripts disappear when shrunk.
- Best overlay length is about 5–8 words (GenSumo: 2.1× more outbound clicks than image-only; 15+ words lowered close-up rate). One headline, at most two supporting lines at thumbnail scale; extra bullets are for the close-up/save.
- Search-style, outcome-led headlines beat brand slogans (“5-step glass skin routine” > “Discover our new serum”).
- Keep a consistent palette and a small brand mark so pins are recognizable in a board. Place the mark and CTA away from the top-right Save button and the bottom-edge source attribution.
- Warm, light palettes and generous negative space perform better than dark, dense, or edge-to-edge layouts.
- Numbered lists, checklists, and “saveable” tips get saved as reference — especially in beauty/how-to.
- Lifestyle photos help in this niche, but we cannot use stock or AI images of real brand products. Drawn shapes, gradients, and line-art stand in, so typography and hierarchy have to do more of the work.
- Current production pins (pink band, cream body, big title, lots of empty space) follow the 2:3 and contrast rules but waste vertical space and have no saveable content or visual texture. That is the CTR gap this overhaul targets.

## Brand system (pins v2)

Every pin shares the same brand constants in `brand.py`: six color themes (rose, sage, peach, gold, mist, berry) that pass a WCAG contrast audit, the Playfair Display + Poppins + Inter pairing, the glowguide.love wordmark and CTA pill in a fixed footer, 36px card corners, and a light grain texture. Layouts in `layouts.py` only use those tokens, so a soft pin and a stat pin still read as one brand.

Nine layouts, picked to fit the page rather than forced onto it:

| Layout | When it is used |
|---|---|
| `soft` | Best-lists, ingredient pages, routine guides — blush gradient, line-art, “what you’ll learn” card |
| `bold` | Best-lists, routine guides, how-tos, the dupes hub — color block, highlighted keyword, numbered beats |
| `checklist` | Routine guides and how-tos with at least three saveable steps |
| `versus` | Dupes (price tier vs price tier), comparisons (A vs B), and ingredient pair pages (A + B with a verdict) |
| `mythfact` | Only when the page text actually has a myth/fact pair |
| `stat` | Only when the page has a real number (routine cost, “30–60s”, “3–4 wks”) |
| `spotlight` | Ingredient pages with pairing data |
| `timeline` | Routines (products, prices, monthly total) and step/milestone guides |
| `question` | Question pages and some pair pages — giant question, short-answer card |

The chooser (`chooser.py`) is deterministic per slug (sha256) and down-weights layouts and themes used on the previous few pins so neighbors don’t look alike. An entry in `pin-overrides.json` always wins. After a slug is recorded in the manifest, its layout and theme stay put on later re-renders so Pinterest analytics stay comparable. Use `--reassign` only when you intend to start a new experiment.

Gift guides (kind `gift`, from `gift-guides.ts`, URL `/guides/{slug}`) use the same nine layouts. The chooser prefers soft, bold, and stat (a price number like “Under $25” when the title has one), plus checklist or timeline when the page lists picks. The pore-clogging checker is a first-class tool pin at `pore-clogging-checker.png` (URL `/tools/pore-clogging-checker`), not a `tool-` pair-page prefix.

Dupe pages do not contain exact prices, so versus dupes show a price tier ($–$$$$) rather than a dollar amount. Pin copy is mined from the live page text; nothing is invented.

## How to read the manifest

Two files are written together and should stay in sync:

- `pins-v2/pins-manifest.json` — full record, including a `layouts` dictionary (id → description) and a `themes` list
- `pins-v2/pins-manifest.csv` — the same pin rows, one per line, for spreadsheets

Each row is one pin:

| Field | Meaning |
|---|---|
| `slug` | Filename stem (`{slug}.png`). Tool / pair pages are prefixed `tool-` |
| `image` | `{slug}.png` |
| `url` | Canonical GlowGuide URL the pin should point at (`https://www.glowguide.love` + path) |
| `source` | `guide`, `dupe`, `routine`, `pair`, or `tool` |
| `kind` | Finer type used by the chooser (`best-list`, `gift`, `tool`, `comparison`, `question`, `routine`, …) |
| `layout` | One of the nine layout ids above |
| `theme` | One of rose, sage, peach, gold, mist, berry |
| `override` | `true` when `pin-overrides.json` set a field for this slug (including a forced layout/theme) |
| `content_quality` | `rich` if the pin was built from page-specific structure, `basic` if it uses generic takeaways |
| `title`, `cta` | The headline and footer pill on the pin |

### Comparing Pinterest analytics by layout or theme

1. Export Pin / Pin ad performance from Pinterest (impressions, outbound clicks, CTR, saves, close-ups).
2. Join the export to the manifest. The most reliable keys are:
   - destination URL ↔ `url`
   - image filename ↔ `image` / `slug`
3. Group by `layout` (and, separately, by `theme`) and compare CTR, save rate, and outbound click rate. A layout with few pins (spotlight, mythfact, timeline) needs a larger sample before you pick a winner.
4. Keep a slug’s layout and theme stable for the life of an experiment. Re-rendering a pin with `python3 make_pins.py batch --out DIR` (no `--reassign`) reuses the manifest assignment. `--reassign` recomputes everyone who isn’t pinned in `pin-overrides.json` and will break period-over-period comparisons.
5. To force one pin into a layout or theme for a test, add `{"layout": "stat", "theme": "sage"}` (any PinSpec field is allowed) for that slug in `pin-overrides.json`, then re-render just that slug: `python3 make_pins.py one SLUG --out that.png`.

### Regenerating pins and the manifest

```bash
# 116 site pins (98 guides, 7 dupes, the dupes hub, 10 routines)
python3 make_pins.py batch --out DIR

# same, plus 20 /tools/ingredient-checker pair pages as tool-<slug>.png
python3 make_pins.py batch --out DIR --include-tools

# rewrite the manifest only, including tool pages
python3 make_pins.py manifest
```

`--only a,b` limits a batch to named slugs. `--jobs N` controls Chrome parallelism. `--no-qa` skips the automatic overflow / overlap / bounds check.

Fonts are SIL Open Font License 1.1 (Playfair Display, Poppins, Inter) with license files in `fonts/`. DM Serif Display is still in that folder but is unused.
