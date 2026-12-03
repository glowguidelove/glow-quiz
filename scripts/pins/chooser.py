"""Content-aware, deterministic layout + theme chooser.

Rules
  1. If the spec already carries layout/theme (pin-overrides.json or CLI), those win.
  2. If slug already exists in pins-manifest.json, keep its assignment (so Pinterest analytics stay comparable
     across re-renders). Use --reassign to recompute.
  3. Otherwise: candidate layouts come from the content kind (dupe, comparison, question, best-list, gift, tool, routine ...),
     filtered to layouts the content can actually fill (e.g. 'stat' needs a real number), then a weighted pick
     seeded by sha256(slug) – same slug, same answer, on any machine.
  4. Neighbour variety: while walking the pins in order, recently used layouts/themes are down-weighted so
     adjacent pins don't look alike.
"""
from __future__ import annotations

import hashlib

from brand import THEME_ORDER
from content import PinSpec

LAYOUTS = {
    "soft": "Soft aesthetic: blush gradient, serif headline, product line-art window, 'what you'll learn' card",
    "bold": "Bold editorial: color block, huge sans headline with highlighted keyword, numbered badge, numbered beats",
    "checklist": "Saveable checklist: numbered check-box rows, Morning/Night or grouped steps",
    "versus": "This-vs-that split: two panels (dupe: price tier vs price tier; comparison: option A vs B; pair: A + B with verdict)",
    "mythfact": "Myth vs fact: struck-through myth panel over a deep 'fact' panel",
    "stat": "Big single number on a deep field (routine cost, timeframe, strength, step count)",
    "spotlight": "Ingredient spotlight: specimen card with category, what it does, pairs-well-with / go-slow-with chips",
    "timeline": "Timeline: vertical step/milestone list (routine products with prices, how-to steps, 'days to months')",
    "question": "Question hook: giant question headline on a deep field with a 'short answer' card",
}

# kind -> [(layout, weight)]
KIND_WEIGHTS = {
    "dupe": [("versus", 6), ("bold", 1.2), ("soft", 1.2)],
    "dupe-hub": [("bold", 3), ("stat", 3), ("soft", 1)],
    "comparison": [("versus", 5), ("bold", 1.2), ("checklist", 1.2), ("soft", 0.8)],
    "pair": [("versus", 4), ("question", 3), ("soft", 0.6)],
    "question": [("question", 5), ("soft", 1.2), ("checklist", 1.2), ("timeline", 2)],
    "best-list": [("bold", 3), ("soft", 2.4), ("checklist", 2.4), ("spotlight", 1)],
    "gift": [("stat", 3.2), ("bold", 2.8), ("soft", 2.2), ("checklist", 1.6), ("timeline", 1)],
    "tool": [("checklist", 3), ("bold", 2.4), ("soft", 2.2)],
    "ingredient": [("spotlight", 4), ("soft", 1.6), ("checklist", 1.6), ("bold", 1.2), ("timeline", 1)],
    "routine": [("timeline", 4), ("stat", 2.5), ("checklist", 1.5), ("bold", 1)],
    "routine-guide": [("checklist", 3), ("timeline", 2.4), ("soft", 2.4), ("bold", 1.6)],
    "howto": [("checklist", 3), ("timeline", 3), ("soft", 2), ("bold", 1.4)],
    "other": [("soft", 2), ("bold", 2), ("checklist", 1.5), ("timeline", 1)],
}
EXTRA_WEIGHTS = {"mythfact": 9, "stat": 2.2}   # added when the page has myth/fact or a real number

THEME_PREF = {
    "dupe": ["rose", "berry", "gold"], "dupe-hub": ["rose", "gold"], "comparison": ["mist", "gold", "berry"], "pair": ["mist", "sage", "berry"],
    "question": ["berry", "mist", "rose"], "best-list": ["rose", "peach", "sage", "gold"],
    "gift": ["gold", "rose", "peach", "berry"], "tool": ["mist", "sage", "berry"],
    "ingredient": ["sage", "mist", "berry"],
    "routine": ["peach", "gold", "sage"], "routine-guide": ["sage", "rose", "peach", "mist"], "howto": ["mist", "sage", "peach", "gold"],
    "other": THEME_ORDER,
}


def h01(*parts: str) -> float:
    d = hashlib.sha256("|".join(parts).encode()).digest()
    return int.from_bytes(d[:8], "big") / 2 ** 64


def feasible(layout: str, s: PinSpec) -> bool:
    if layout == "versus":
        v = s.versus
        if not v:
            return False
        if v["mode"] == "dupe":
            return bool(v["right"].get("items"))
        if v["mode"] == "compare":
            return bool(v["left"]["points"] and v["right"]["points"])
        return v["mode"] == "pair"
    if layout == "mythfact":
        return bool(s.myth)
    if layout == "stat":
        return bool(s.stat)
    if layout == "spotlight":
        return bool(s.spotlight and (s.spotlight["fine"] or s.spotlight["care"]))
    if layout == "timeline":
        return bool(s.timeline and len(s.timeline) >= 2)
    if layout == "question":
        return bool(s.question)
    if layout == "checklist":
        return bool(s.groups and sum(len(g[1]) for g in s.groups) >= 3)
    if layout == "bold":
        return len(s.beats or s.bullets) >= 2
    return len(s.bullets) >= 2   # soft


def weighted(slug: str, salt: str, items: list[tuple[str, float]]) -> str:
    total = sum(w for _, w in items)
    x = h01(slug, salt) * total
    for name, w in items:
        x -= w
        if x <= 0:
            return name
    return items[-1][0]


def choose_one(s: PinSpec, recent_layouts: list[str], recent_themes: list[str]) -> tuple[str, str]:
    cand = dict(KIND_WEIGHTS.get(s.kind, KIND_WEIGHTS["other"]))
    for k, w in EXTRA_WEIGHTS.items():
        if k == "mythfact" and s.myth:
            cand[k] = cand.get(k, 0) + w
        if k == "stat" and s.stat:
            cand[k] = cand.get(k, 0) + w
    items = [(l, w) for l, w in cand.items() if feasible(l, s)] or [("soft", 1)]
    pen = (0.08, 0.3, 0.6)
    adj = []
    for l, w in items:
        for i, r in enumerate(reversed(recent_layouts[-3:])):
            if r == l:
                w *= pen[i]
        adj.append((l, w))
    layout = weighted(s.slug, "layout", adj)
    pref = THEME_PREF.get(s.kind, THEME_ORDER)
    titems = []
    for t in THEME_ORDER:
        w = 3.0 if t in pref else 1.0
        for i, r in enumerate(reversed(recent_themes[-3:])):
            if r == t:
                w *= pen[i]
        titems.append((t, w))
    return layout, weighted(s.slug, "theme", titems)


def choose_all(specs: list[PinSpec], prior: dict[str, dict] | None = None, reassign: bool = False) -> None:
    prior = prior or {}
    rl: list[str] = []
    rt: list[str] = []
    for s in specs:
        pinned_layout, pinned_theme = s.layout, s.theme
        p = prior.get(s.slug)
        if not pinned_layout and p and not reassign and feasible(p["layout"], s):
            pinned_layout = p["layout"]
        if not pinned_theme and p and not reassign:
            pinned_theme = p["theme"]
        if not (pinned_layout and pinned_theme):
            l, t = choose_one(s, rl, rt)
            pinned_layout = pinned_layout or l
            pinned_theme = pinned_theme or t
        s.layout, s.theme = pinned_layout, pinned_theme
        rl.append(s.layout)
        rt.append(s.theme)
