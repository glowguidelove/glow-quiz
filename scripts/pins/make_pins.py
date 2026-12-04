#!/usr/bin/env python3
"""GlowGuide pin generator v3 - a small brand system, not one template.

Every pin shares brand.py (6 color themes, Playfair Display + Poppins + Inter, glowguide.love wordmark + CTA pill footer,
36px card radius, subtle grain). Each pin gets its own layout (layouts.py, 9 ids) picked by chooser.py from what the page
actually is (dupe, comparison, question, best-list, routine, ingredient ...). The pick is deterministic per slug and is
recorded in pins-manifest.json / .csv so Pinterest analytics can be compared by layout and theme.

Commands (run from anywhere):
  python3 make_pins.py check-brand                    # contrast audit for all themes
  python3 make_pins.py manifest                       # (re)write pins-manifest.json/.csv without rendering
  python3 make_pins.py samples                        # 12 real sample pins -> samples-v2/ + contact-sheet.png
  python3 make_pins.py batch --out DIR                # all 116 site pins (98 guides, 7 dupes, dupes hub, 10 routines)
  python3 make_pins.py batch --out DIR --include-tools   # + 20 /tools/ingredient-conflicts pair pages (tool-<slug>.png)
  python3 make_pins.py batch --out DIR --only a,b     # specific slugs
  python3 make_pins.py one SLUG --layout versus --theme berry --out x.png   # try an override on one slug
  python3 make_pins.py contact DIR --out sheet.png    # contact sheet for any rendered folder
  python3 make_pins.py extract /path/to/glow-quiz     # refresh content.json from the repo's TypeScript data

Flags: --reassign (recompute layout/theme for everyone not pinned in pin-overrides.json), --no-qa, --jobs N.
Layout/theme overrides: add {"layout": "...", "theme": "..."} for a slug in pin-overrides.json.
"""
from __future__ import annotations

import argparse
import csv
import json
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT))

import brand  # noqa: E402
from brand import H, W, THEMES  # noqa: E402
from chooser import LAYOUTS, choose_all  # noqa: E402
from content import PinSpec, build_all  # noqa: E402
from layouts import RENDERERS  # noqa: E402

def resolve_chrome() -> str:
    """Prefer a real Chrome binary; skip /usr/local/bin wrappers that inject CDP."""
    import shutil
    candidates = [
        "/opt/google/chrome/chrome",
        "/usr/bin/google-chrome-stable",
        "google-chrome-stable",
        "chromium-browser",
        "chromium",
        "google-chrome",
    ]
    for c in candidates:
        path = Path(c) if c.startswith("/") else Path(shutil.which(c) or "")
        if not path.is_file():
            continue
        # Skip shell wrappers that force a shared CDP profile (hangs concurrent jobs).
        try:
            head = path.read_bytes()[:2]
        except OSError:
            continue
        if head == b"#!":
            continue
        return str(path)
    return "google-chrome"


CHROME = resolve_chrome()
MANIFEST_JSON = ROOT / "pins-manifest.json"
MANIFEST_CSV = ROOT / "pins-manifest.csv"
SITE = "https://www.glowguide.love"
BUILD = ROOT / ".build"

SAMPLE_SLUGS = [   # 12 real pages chosen to cover all 9 layouts, all 6 themes and every content kind
    "best-ceramide-moisturizer-for-sensitive-skin", "best-drugstore-vitamin-c-serum", "oily-skin-routine",
    "glow-recipe-dew-drops-dupe", "salicylic-acid-vs-benzoyl-peroxide-for-acne", "tranexamic-acid-vs-alpha-arbutin",
    "how-to-double-cleanse", "azelaic-acid-and-vitamin-c", "niacinamide-routine", "oily-acne-clinical-budget",
    "tool-retinol-and-vitamin-c", "dry-aging-clean-mid",
]


# ------------------------------------------------------------------------------------------------ rendering
def render_html(spec: PinSpec) -> str:
    return RENDERERS[spec.layout](spec)


def _chrome(args: list[str], timeout: int = 180) -> subprocess.CompletedProcess:
    # Unique profile dir avoids ProcessSingleton clashes when jobs overlap or a prior
    # headless Chrome left a lock on the default profile.
    import tempfile
    profile = tempfile.mkdtemp(prefix="gg-pin-chrome-")
    base = [
        CHROME,
        "--headless",
        "--no-sandbox",
        "--disable-gpu",
        "--hide-scrollbars",
        "--force-device-scale-factor=1",
        f"--window-size={W},{H}",
        "--virtual-time-budget=8000",
        f"--user-data-dir={profile}",
        "--no-first-run",
        "--no-default-browser-check",
        "--disable-dev-shm-usage",
    ]
    try:
        return subprocess.run(base + args, capture_output=True, text=True, timeout=timeout)
    finally:
        import shutil
        shutil.rmtree(profile, ignore_errors=True)


def render_pin(spec: PinSpec, out_path: Path, qa: bool = True) -> list[str]:
    """Render one pin to out_path (1000x1500 PNG). Returns QA issues (empty = clean)."""
    out_path.parent.mkdir(parents=True, exist_ok=True)
    BUILD.mkdir(exist_ok=True)
    html_path = BUILD / f"{spec.slug}.html"
    html_path.write_text(render_html(spec), encoding="utf-8")
    uri = html_path.resolve().as_uri()
    if out_path.exists():
        out_path.unlink()
    issues: list[str] = []
    try:
        for attempt in range(2):
            p = _chrome([f"--screenshot={out_path}", uri])
            if out_path.exists():
                break
        else:
            raise RuntimeError(f"screenshot failed for {spec.slug}: {p.stderr[-300:]}")
        if qa:
            import re
            d = _chrome(["--dump-dom", uri]).stdout
            m = re.search(r'data-qa-issues="([^"]*)"', d)
            if not m:
                issues.append("qa:no-result")
            else:
                raw = m.group(1).replace("&quot;", '"')
                issues = json.loads(raw) if raw else []
    finally:
        html_path.unlink(missing_ok=True)
    im = Image.open(out_path)
    if im.size != (W, H) or im.mode != "RGB":
        im.convert("RGB").resize((W, H), Image.Resampling.LANCZOS).save(out_path, "PNG")
    return issues


# ------------------------------------------------------------------------------------------------ specs + manifest
def load_prior() -> dict[str, dict]:
    if MANIFEST_JSON.exists():
        try:
            return {p["slug"]: p for p in json.loads(MANIFEST_JSON.read_text())["pins"]}
        except Exception:
            return {}
    return {}


def get_specs(include_tools: bool = False, reassign: bool = False) -> list[PinSpec]:
    specs = build_all(include_tools=include_tools)
    prior = load_prior()
    if include_tools:   # keep non-tool assignments stable regardless of whether tools are included
        pass
    choose_all(specs, prior, reassign)
    return specs


def write_manifest(specs: list[PinSpec]) -> None:
    prior = load_prior()
    merged = {s.slug: s for s in specs}
    rows = []
    for slug, p in prior.items():       # never drop entries (e.g. tool pages) just because this run skipped them
        if slug not in merged:
            rows.append(p)
    for s in specs:
        rows.append({"slug": s.slug, "image": f"{s.slug}.png", "url": SITE + s.path, "source": s.source, "kind": s.kind,
                     "layout": s.layout, "theme": s.theme, "override": bool(s.override), "content_quality": s.quality,
                     "title": s.title, "cta": s.cta})
    rows.sort(key=lambda r: (r["slug"].startswith("tool-"), [x.slug for x in specs].index(r["slug"]) if r["slug"] in [x.slug for x in specs] else 10 ** 6))
    MANIFEST_JSON.write_text(json.dumps({"schema": 1, "site": SITE, "layouts": LAYOUTS, "themes": list(THEMES), "pins": rows}, indent=2, ensure_ascii=False) + "\n")
    with MANIFEST_CSV.open("w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
        w.writeheader()
        w.writerows(rows)


# ------------------------------------------------------------------------------------------------ contact sheet
def _font(size: int, weight: str = "Medium") -> ImageFont.FreeTypeFont:
    for n in (f"Poppins-{weight}.ttf", "Poppins-Regular.ttf"):
        if (brand.FONTS_DIR / n).exists():
            return ImageFont.truetype(str(brand.FONTS_DIR / n), size)
    return ImageFont.load_default()


def make_contact_sheet(items: list[tuple[PinSpec, Path]], out_path: Path, title: str = "GlowGuide pins  ·  one brand, nine layouts", cols: int = 4) -> Path:
    tw, th = 300, 450
    padx, top, gx, gy, lab = 48, 150, 24, 28, 78
    rows = -(-len(items) // cols)
    width = padx * 2 + cols * tw + (cols - 1) * gx
    height = top + rows * (th + lab + gy) + 28
    img = Image.new("RGB", (width, height), "#F4EEE8")
    d = ImageDraw.Draw(img)
    d.text((padx, 36), title, font=_font(34, "SemiBold"), fill="#2A1F22")
    d.text((padx, 84), "Each label: layout · color theme (what the chooser picked for that page). Pins are 1000×1500, shown at 30%.",
           font=_font(18, "Regular"), fill="#5C454A")
    for i, (s, p) in enumerate(items):
        r, c = divmod(i, cols)
        x = padx + c * (tw + gx)
        y = top + r * (th + lab + gy)
        pin = Image.open(p).convert("RGB").resize((tw, th), Image.Resampling.LANCZOS)
        d.rounded_rectangle((x - 3, y - 3, x + tw + 3, y + th + 3), radius=14, outline="#E5D7CF", width=2)
        img.paste(pin, (x, y))
        sw = THEMES[s.theme]["deep"]
        d.ellipse((x, y + th + 18, x + 20, y + th + 38), fill=sw)
        d.text((x + 30, y + th + 12), f"{s.layout} · {s.theme}", font=_font(19, "SemiBold"), fill="#2A1F22")
        d.text((x, y + th + 46), s.slug if len(s.slug) <= 34 else s.slug[:33] + "…", font=_font(14, "Regular"), fill="#6B5459")
    out_path.parent.mkdir(parents=True, exist_ok=True)
    img.save(out_path, "PNG")
    return out_path


# ------------------------------------------------------------------------------------------------ commands
def render_many(specs: list[PinSpec], out_dir: Path, qa: bool, jobs: int) -> dict[str, list[str]]:
    out_dir.mkdir(parents=True, exist_ok=True)
    report: dict[str, list[str]] = {}

    def work(s: PinSpec):
        try:
            return s.slug, render_pin(s, out_dir / f"{s.slug}.png", qa)
        except Exception as e:   # keep the batch going; report at the end
            return s.slug, [f"error:{e}"]

    with ThreadPoolExecutor(max_workers=jobs) as ex:
        for n, (slug, issues) in enumerate(ex.map(work, specs), 1):
            report[slug] = issues
            flag = "  !! " + ", ".join(issues) if issues else ""
            print(f"[{n}/{len(specs)}] {slug}{flag}", flush=True)
    bad = {k: v for k, v in report.items() if v}
    print(f"\nrendered {len(specs)} pins to {out_dir}  |  QA: {len(specs) - len(bad)} clean, {len(bad)} flagged")
    for k, v in bad.items():
        print("  FLAG", k, v)
    return report


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description="GlowGuide pin brand system")
    ap.add_argument("cmd", choices=["check-brand", "manifest", "samples", "batch", "one", "contact", "extract"])
    ap.add_argument("arg", nargs="?")
    ap.add_argument("--out")
    ap.add_argument("--only")
    ap.add_argument("--layout")
    ap.add_argument("--theme")
    ap.add_argument("--include-tools", action="store_true")
    ap.add_argument("--reassign", action="store_true")
    ap.add_argument("--no-qa", action="store_true")
    ap.add_argument("--jobs", type=int, default=3)
    a = ap.parse_args(argv)

    if a.cmd == "check-brand":
        probs = brand.check_themes()
        print("brand check:", "OK - every theme passes WCAG AA for body text and AA-large for accents" if not probs else "\n  ".join(probs))
        return 1 if probs else 0
    if a.cmd == "extract":
        repo = a.arg or "/workspace/glow-quiz"
        subprocess.check_call(["node", str(ROOT / "tools" / "extract_content.mjs"), repo, str(ROOT / "content.json")])
        return 0
    if a.cmd == "contact":
        d = Path(a.arg)
        by = {s.slug: s for s in get_specs(True)}
        items = [(by[p.stem], p) for p in sorted(d.glob("*.png")) if p.stem in by and p.stem != "contact-sheet"]
        out = make_contact_sheet(items, Path(a.out or d / "contact-sheet.png"))
        print(out)
        return 0

    specs = get_specs(a.include_tools or a.cmd in ("samples",) and False, a.reassign)
    if a.cmd == "manifest":
        # manifest always covers tools too so analytics can map tool pins as well
        specs = get_specs(True, a.reassign)
        write_manifest(specs)
        print(f"wrote {MANIFEST_JSON.name} + {MANIFEST_CSV.name} ({len(specs)} pins)")
        return 0
    by = {s.slug: s for s in specs}

    if a.cmd == "one":
        s = by.get(a.arg) or {x.slug: x for x in get_specs(True)}[a.arg]
        if a.layout:
            s.layout = a.layout
        if a.theme:
            s.theme = a.theme
        issues = render_pin(s, Path(a.out or f"{s.slug}.png"), not a.no_qa)
        print(f"{s.slug}: {s.layout}/{s.theme}", "QA clean" if not issues else f"QA {issues}")
        return 0

    if a.cmd == "samples":
        specs = get_specs(True, a.reassign)
        write_manifest(specs)
        by = {s.slug: s for s in specs}
        picked = [by[x] for x in SAMPLE_SLUGS if x in by]
        out = ROOT / "samples-v2"
        render_many(picked, out, not a.no_qa, a.jobs)
        make_contact_sheet([(s, out / f"{s.slug}.png") for s in picked], out / "contact-sheet.png")
        print(out / "contact-sheet.png")
        return 0

    if a.cmd == "batch":
        if not a.out:
            ap.error("batch needs --out DIR")
        write_manifest(get_specs(True, a.reassign))     # keeps all tool entries in the manifest too
        if a.only:
            want = a.only.split(",")
            picked = [by[w] for w in want]
        else:
            picked = specs
        render_many(picked, Path(a.out), not a.no_qa, a.jobs)
        if not a.only:
            make_contact_sheet([(s, Path(a.out) / f"{s.slug}.png") for s in picked[:24]], Path(a.out) / "contact-sheet.png")
        return 0
    return 0


if __name__ == "__main__":
    sys.exit(main())
