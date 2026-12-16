#!/usr/bin/env python3
"""Finish B4 comparison tables + remaining title/desc fixes."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
path = ROOT / "src/data/guides.ts"
text = path.read_text()

COMPARISON_TABLES = {
    "supergoop-unseen-vs-la-roche-posay-anthelios": {
        "caption": "Supergoop Unseen SPF 50 vs La Roche-Posay Anthelios UV Hydra SPF 50.",
        "headers": ["Factor", "Supergoop Unseen", "LRP Anthelios UV Hydra"],
        "rows": [
            ["Finish", "Primer-like, invisible grip", "Hydrating lotion"],
            ["Price tier", "Prestige / specialty", "Easier drugstore entry"],
            ["Best when", "Makeup underlayer priority", "Comfort lotion SPF on a budget"],
            ["Skip when", "Silicone feel bothers you", "You specifically want Unseen grip"],
        ],
    },
    "retinol-vs-bakuchiol": {
        "caption": "Retinol vs bakuchiol for texture-focused night routines.",
        "headers": ["Factor", "Retinol", "Bakuchiol"],
        "rows": [
            ["Reputation", "Most discussed night active", "Plant-derived alternative"],
            ["Irritation risk", "Higher if rushed", "Often gentler reputation"],
            ["Best when", "You can go slow with SPF", "Retinol repeatedly fails comfort"],
            ["Shared rule", "Moisturizer + morning SPF", "Moisturizer + morning SPF"],
        ],
    },
    "tranexamic-acid-vs-alpha-arbutin": {
        "caption": "Tranexamic acid vs alpha arbutin for uneven tone shopping.",
        "headers": ["Factor", "Tranexamic path", "Alpha arbutin path"],
        "rows": [
            ["Common pick", "Good Molecules discoloration serum", "The Ordinary Alpha Arbutin 2% + HA"],
            ["Feel", "Varies by brand base", "Simple watery serum"],
            ["Best when", "Discoloration / post-mark focus", "Simple dark-spot serum trial"],
            ["Shared rule", "Daily SPF required", "Daily SPF required"],
        ],
    },
    "paulas-choice-azelaic-acid-vs-the-ordinary-azelaic-acid": {
        "caption": "Paula's Choice 10% Azelaic Booster vs The Ordinary Azelaic 10% Suspension.",
        "headers": ["Factor", "Paula's Choice 10% Azelaic", "The Ordinary Azelaic 10%"],
        "rows": [
            ["Format", "Booster / treatment texture", "Thick suspension"],
            ["Price tier", "Mid-range brand path", "Budget Amazon pick"],
            ["Best when", "You want PC routine fit", "Budget 10% azelaic trial"],
            ["Skip when", "Budget is tight", "You dislike thick suspensions"],
        ],
    },
    "cerave-resurfacing-retinol-vs-paulas-choice-1-retinol": {
        "caption": "CeraVe Resurfacing Retinol vs Paula's Choice CLINICAL 1% Retinol.",
        "headers": ["Factor", "CeraVe Resurfacing Retinol", "Paula's Choice 1% Retinol"],
        "rows": [
            ["Strength story", "Drugstore encapsulated beginner", "Clinical 1% treatment"],
            ["Support extras", "Niacinamide + ceramides", "Treatment-focused formula"],
            ["Best when", "First retinol bottle", "Ready for stronger PC path"],
            ["Skip when", "You already tolerate 1%", "You are still barrier-fragile"],
        ],
    },
    "centella-vs-niacinamide-for-redness": {
        "caption": "Centella vs niacinamide when calming is the shopping goal.",
        "headers": ["Factor", "Centella", "Niacinamide"],
        "rows": [
            ["Typical role", "Soothing hydration story", "Oil / pore / barrier support"],
            ["Best when", "Reactive, dryness-prone calm", "Shine and pore look share the goal"],
            ["Skip when", "You need oil-control first", "Higher % niacinamide itches"],
        ],
    },
    "vitamin-c-vs-niacinamide-for-dull-skin": {
        "caption": "Vitamin C vs niacinamide for dull-looking skin.",
        "headers": ["Factor", "Vitamin C", "Niacinamide"],
        "rows": [
            ["Typical role", "Brightness / tone support", "Oil look, pores, barrier support"],
            ["Timing", "Often morning under SPF", "Morning or night flexibility"],
            ["Best when", "Dullness is the main complaint", "Oil and pores share the stage"],
            ["Skip when", "Unstable C stings you", "High % itches on night one"],
        ],
    },
    "aha-vs-bha-for-dull-skin": {
        "caption": "AHA vs BHA when dullness is the shopping question.",
        "headers": ["Factor", "AHA (glycolic-style)", "BHA (salicylic)"],
        "rows": [
            ["Primary job", "Surface exfoliation / glow", "Oil-friendly congestion help"],
            ["Best when", "Rough dull surface, less clog-prone", "Dullness with blackheads / clogs"],
            ["Shared rule", "Slow schedule + SPF", "Slow schedule + SPF"],
        ],
    },
}

TITLE_FIXES = {
    "paulas-choice-azelaic-acid-vs-the-ordinary-azelaic-acid": "Paula's Choice vs Ordinary azelaic",
    "cerave-resurfacing-retinol-vs-paulas-choice-1-retinol": "CeraVe vs Paula's Choice retinol",
    "azelaic-acid-and-vitamin-c": "Azelaic acid with vitamin C?",
    "is-la-roche-posay-toleriane-worth-it": "Is LRP Toleriane worth it?",
    "fragrance-free-skincare-routine-for-sensitive-skin": "Fragrance-free sensitive routine",
    "benzoyl-peroxide-and-retinol": "Benzoyl peroxide with retinol?",
    "best-skincare-products-2026-combination-skin": "Best combo-skin products (2026)",
    "best-skincare-products-2026-acne-prone-skin": "Best acne-prone products (2026)",
    "best-skincare-products-2026-sensitive-skin": "Best sensitive-skin products (2026)",
    "best-skincare-products-2026-oily-skin": "Best oily-skin products (2026)",
    "best-skincare-products-2026-dry-skin": "Best dry-skin products (2026)",
}

DESC_FIXES = {
    "vitamin-c-vs-niacinamide-for-dull-skin": (
        "Vitamin C vs niacinamide for dull-looking skin: quick verdict, textures, "
        "who should pick which first, and a calm FAQ without medical claims."
    ),
}


def format_table(table: dict) -> str:
    rows_fmt = ",\n".join("            " + json.dumps(row) for row in table["rows"])
    return (
        "\n        table: {\n"
        f'          caption: {json.dumps(table["caption"])},\n'
        f'          headers: {json.dumps(table["headers"])},\n'
        f"          rows: [\n{rows_fmt}\n"
        "          ],\n"
        "        },"
    )


def find_guide_span(src: str, slug: str) -> tuple[int, int] | None:
    token = f'    slug: "{slug}",'
    # Prefer object that starts a guide entry (preceded by "  {\n")
    idx = 0
    while True:
        i = src.find(token, idx)
        if i < 0:
            return None
        # look back for `{`
        prelude = src[max(0, i - 20) : i]
        if "{\n" in prelude or prelude.strip().endswith("{"):
            # find next guide-level slug
            nxt = src.find('\n  {\n    slug: "', i + len(token))
            end = nxt if nxt > 0 else len(src)
            return i, end
        idx = i + 1


def inject_table(src: str, slug: str, table: dict) -> str:
    span = find_guide_span(src, slug)
    if not span:
        print("no guide", slug)
        return src
    start, end = span
    block = src[start:end]
    if "table: {" in block:
        print("already", slug)
        return src
    marker = 'heading: "Side-by-side comparison"'
    mi = block.find(marker)
    if mi < 0:
        print("no side-by-side", slug)
        return src
    p = block.find("paragraphs: [", mi)
    if p < 0:
        print("no paragraphs", slug)
        return src
    i = p + len("paragraphs: [")
    depth = 1
    in_str = False
    quote = ""
    escape = False
    while i < len(block) and depth > 0:
        c = block[i]
        if in_str:
            if escape:
                escape = False
            elif c == "\\":
                escape = True
            elif c == quote:
                in_str = False
            i += 1
            continue
        if c in "\"'`":
            in_str = True
            quote = c
            i += 1
            continue
        if c == "[":
            depth += 1
        elif c == "]":
            depth -= 1
        i += 1
    abs_pos = start + i
    if abs_pos < len(src) and src[abs_pos] == ",":
        abs_pos += 1
    lit = format_table(table)
    print("injected", slug)
    return src[:abs_pos] + lit + src[abs_pos:]


for slug, table in COMPARISON_TABLES.items():
    text = inject_table(text, slug, table)

for slug, title in TITLE_FIXES.items():
    pattern = rf'(slug: "{re.escape(slug)}",\s*\n\s*title:\s*)"[^"]*"'
    text2, n = re.subn(pattern, rf"\1{json.dumps(title)}", text, count=1)
    print("title", slug, n, "len", len(title) + len(" — GlowGuide"))
    text = text2

for slug, desc in DESC_FIXES.items():
    pattern = (
        rf'(slug: "{re.escape(slug)}",\s*\n\s*title:\s*"[^"]*",\s*\n\s*description:\s*)'
        r'"(?:\\.|[^"\\])*"'
    )
    text2, n = re.subn(pattern, rf"\1{json.dumps(desc)}", text, count=1)
    print("desc", slug, n, len(desc))
    text = text2

# Also fix titles/descriptions in worth-it and best-of modules if present
for rel in [
    "src/data/worth-it-guides.ts",
    "src/data/best-of-2026.ts",
    "src/data/brand-guides.ts",
]:
    p = ROOT / rel
    if not p.exists():
        continue
    t = p.read_text()
    changed = False
    for slug, title in TITLE_FIXES.items():
        pattern = rf'(slug: "{re.escape(slug)}",\s*\n\s*title:\s*)"[^"]*"'
        t2, n = re.subn(pattern, rf"\1{json.dumps(title)}", t, count=1)
        if n:
            print("title in", rel, slug)
            t = t2
            changed = True
    if changed:
        p.write_text(t)

path.write_text(text)
print("guides.ts written")
