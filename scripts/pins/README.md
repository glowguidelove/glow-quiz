# GlowGuide Pinterest pin generator (v2)

Renders 1000×1500 brand pins with Playwright-free Chrome headless screenshots.
Layout/theme assignments are stable via `pins-manifest.json` / `.csv`.

## Requirements

- Python 3 + Pillow (`pip install pillow`)
- `google-chrome` (or Chromium as `google-chrome`) on `PATH`
- Optional, for refreshing page copy: Node 20+ in `tools/` (`npm ci` there)

`content.json` is derived (not committed). Generate it before a batch:

```bash
cd scripts/pins/tools && npm ci
cd .. && python3 make_pins.py extract /path/to/glow-quiz
```

## Commands

Run from `scripts/pins/`:

```bash
python3 make_pins.py check-brand
python3 make_pins.py manifest
python3 make_pins.py batch --out /path/to/out-dir
python3 make_pins.py batch --out /path/to/out-dir --include-tools
python3 make_pins.py batch --out /path/to/out-dir --only slug-a,slug-b
python3 make_pins.py one SLUG --layout versus --theme berry --out x.png
```

`--include-tools` also writes `tool-<pair-slug>.png` for ingredient-checker pair pages.
Assignments stay fixed unless you pass `--reassign` or set a slug in `pin-overrides.json`.

Ship finished PNGs into `public/pins/{slug}.png` so existing `/pins/{slug}.png` URLs keep working.
