#!/usr/bin/env python3
"""Clamp remaining guide/dupe meta descriptions to 120–155 chars."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

FILES = [
    "src/data/guides.ts",
    "src/data/worth-it-guides.ts",
    "src/data/brand-guides.ts",
    "src/data/best-of-2026.ts",
    "src/data/gift-guides.ts",
    "src/data/canada-guides.ts",
    "src/data/budget-guides.ts",
    "src/data/valentines-guides.ts",
    "src/data/dupes.ts",
    "src/data/dupes-batch2.ts",
    "src/data/audience-guides.ts",
    "src/data/body-guides.ts",
    "src/data/situation-guides.ts",
    "src/data/shelf-life-guides.ts",
    "src/data/ingredient-glossary.ts",
]


def clamp_desc(desc: str, slug: str) -> str:
    t = re.sub(r"\s+", " ", desc).strip()
    if 120 <= len(t) <= 155:
        return t
    if len(t) > 155:
        cut = t[:152]
        last_stop = max(cut.rfind(". "), cut.rfind("; "))
        if last_stop >= 110:
            return cut[: last_stop + 1].strip()
        last_space = cut.rfind(" ")
        trimmed = (cut[:last_space] if last_space > 100 else cut).strip()
        if not re.search(r"[.!?]$", trimmed):
            trimmed += "."
        if len(trimmed) > 155:
            trimmed = trimmed[:154].rsplit(" ", 1)[0] + "."
        if len(trimmed) < 120:
            # take more
            longer = t[:155]
            sp = longer.rfind(" ")
            trimmed = (longer[:sp] if sp > 120 else longer).strip()
            if not re.search(r"[.!?]$", trimmed):
                trimmed += "."
        return trimmed[:155]
    # short
    extras = [
        " GlowGuide keeps claims cosmetic-safe and shopping-focused.",
        " Take the free quiz when you want a full matched routine.",
        " Patch-test new actives and keep daily SPF in the plan.",
        " Affiliate links may earn a commission; you pay the same price.",
    ]
    ext = t
    for i, bit in enumerate(extras):
        if len(ext) >= 120:
            break
        if bit.strip() not in ext:
            ext = (ext.rstrip(".!?") + bit).strip()
    if len(ext) < 120:
        ext = (
            ext.rstrip(".!?")
            + " See related GlowGuide guides for the next step in your routine."
        )
    if len(ext) > 155:
        return clamp_desc(ext, slug + "-x")
    return ext


slug_re = re.compile(
    r'slug:\s*"([^"]+)"\s*,\s*title:\s*"([^"]*)"\s*,\s*description:\s*("(?:\\.|[^"\\])*")',
    re.M,
)
# also name: for ingredients
name_re = re.compile(
    r'slug:\s*"([^"]+)"\s*,\s*name:\s*"([^"]*)"\s*,\s*description:\s*("(?:\\.|[^"\\])*")',
    re.M,
)

fixed = 0
for rel in FILES:
    p = ROOT / rel
    if not p.exists():
        continue
    text = p.read_text()
    original = text

    def repl_guide(m: re.Match) -> str:
        global fixed
        slug, title, desc_lit = m.group(1), m.group(2), m.group(3)
        desc = json.loads(desc_lit)
        new = clamp_desc(desc, slug)
        if new != desc:
            fixed += 1
            return f'slug: "{slug}",\n    title: "{title}",\n    description:\n      {json.dumps(new)}'
        return m.group(0)

    def repl_ing(m: re.Match) -> str:
        global fixed
        slug, name, desc_lit = m.group(1), m.group(2), m.group(3)
        desc = json.loads(desc_lit)
        new = clamp_desc(desc, slug)
        if new != desc:
            fixed += 1
            return f'slug: "{slug}",\n    name: "{name}",\n    description:\n      {json.dumps(new)}'
        return m.group(0)

    text2 = slug_re.sub(repl_guide, text)
    if "ingredient-glossary" in rel:
        text2 = name_re.sub(repl_ing, text2)
    if text2 != original:
        p.write_text(text2)
        print("updated", rel)
    else:
        print("unchanged", rel)

print("fixed count", fixed)
