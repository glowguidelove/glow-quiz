"""Turn the glow-quiz repo data (extracted to content.json) into PinSpec records, one per pin.

Sources (see tools/extract_content.mjs):  guides.ts  gift-guides.ts and newyear-guides.ts (merged into guides)  dupes.ts  dupes-batch2.ts (merged into dupes)  products.ts (routineProfiles)  ingredient-conflicts.ts
Copy is mined from the live page text (never invented). Curated additions live in pin-overrides.json.
Tool pages (pore-clogging-checker, routine-builder, expiry-checker, sunscreen-finder,
routine-cost-calculator) are first-class PinSpecs in build_all (not in the TS catalogs).
"""
from __future__ import annotations

import json
import re
from dataclasses import dataclass, field
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SITE = "https://www.glowguide.love"


@dataclass
class PinSpec:
    slug: str
    source: str                       # guide | dupe | routine | pair | tool
    kind: str                         # dupe | dupe-hub | comparison | pair | question | best-list | gift | ingredient | routine | routine-guide | howto | tool | other
    path: str                         # URL path on the site
    title: str
    subtitle: str = ""
    eyebrow: str = ""
    bullets: list = field(default_factory=list)       # 3-4 generic takeaways
    list_label: str = "What you'll learn"
    beats: list = field(default_factory=list)         # names for the numbered list on bold (picks / steps)
    badge: str = ""
    highlight: str = ""
    cta: str = ""
    groups: list = field(default_factory=list)        # [(label, [items])]  for checklist
    stat: dict | None = None                          # {value, unit, context}
    versus: dict | None = None                        # {mode, left{...}, right{...}, verdict...}
    myth: dict | None = None                          # {myth, fact}
    spotlight: dict | None = None                     # {name, category, does, fine[], care[]}
    timeline: list | None = None                      # [(label, text, tag)]
    question: dict | None = None                      # {answer, chip}
    art: str = "bottle"
    ingredient: str = ""
    layout: str = ""
    theme: str = ""
    override: bool = False
    quality: str = "basic"            # rich = built from page-specific structure, basic = generic takeaways

    def to_dict(self) -> dict:
        return {k: v for k, v in self.__dict__.items()}


# --------------------------------------------------------------------------------------------- text utils
_ABBR = ("vs.", "e.g.", "i.e.", "approx.", "Dr.", "U.S.", "no.", "St.")


def clean(t: str) -> str:
    t = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", t)
    t = re.sub(r"\s*\((?:shop|search|also|see)[^)]*\)", "", t, flags=re.I)
    t = re.sub(r"\s*\((?:Amazon|Ulta|Sephora|Target|Walmart|Costco)\b[^)]*\)", "", t)
    t = re.sub(r"\s+", " ", t).strip()
    return t


def sentences(t: str) -> list[str]:
    t = clean(t)
    for a in _ABBR:
        t = t.replace(a, a.replace(".", "\u2024"))
    parts = re.split(r"(?<=[.!?])\s+(?=[A-Z0-9“\"‘'])", t)
    return [p.replace("\u2024", ".").strip() for p in parts if p.strip()]


def first_sentence(t: str) -> str:
    s = sentences(t)
    return s[0] if s else ""


_STOP_END = {"and", "or", "the", "a", "an", "if", "with", "to", "for", "of", "in", "on", "that", "than", "but", "your", "you", "is", "are", "as", "at", "by"}


def shorten(t: str, n: int) -> str:
    """Trim to a complete phrase that fits n chars. Never leaves a trailing ellipsis."""
    t = clean(t).rstrip(".")
    if len(t) <= n:
        return t

    def tidy(out: str) -> str:
        out = out.rstrip(" ,;—:")
        if out.count("(") > out.count(")"):
            out = out[:out.rfind("(")].rstrip(" ,;—")
        hang = _STOP_END | {"where", "when", "while", "which", "who", "because", "although", "including",
                            "plus", "versus", "few", "many", "most", "some", "these", "those", "this", "that",
                            "their", "its", "into", "onto", "inside", "outside", "among", "between", "during",
                            "about", "via", "per", "like", "such", "even", "still", "also", "just", "than",
                            "from", "over", "under", "without", "within", "next", "each", "every", "other",
                            "why", "how", "what", "who", "whom"}
        while out.split() and (out.split()[-1].lower() in hang or out.split()[-1] in ("→", "+", "&", "-", "–")):
            out = " ".join(out.split()[:-1]).rstrip(" ,;—:")
        return out

    # Prefer whole sentences that already fit (don't cut into the next sentence).
    sents = re.split(r"(?<=[.!?])\s+", t)
    if len(sents) > 1:
        acc: list[str] = []
        for part in sents:
            cand = " ".join(acc + [part]).rstrip(".")
            if len(cand) <= n:
                acc.append(part)
            else:
                break
        if acc:
            return tidy(" ".join(acc).rstrip("."))

    # Whole leading clauses (comma / semicolon / dash).
    parts = re.split(r"(?<=[,;—])\s+", t)
    acc = ""
    for part in parts:
        nxt = (acc + " " + part).strip()
        if len(nxt.rstrip(",;—")) > n:
            break
        acc = nxt
    acc = tidy(acc)
    # If we stopped mid-list ("X, Y" + ", and Z"), pull in the next list item only.
    # Colon lists: if the rest of the list didn't fit, keep the complete intro and drop the partial items.
    if ":" in acc:
        left = acc.split(":", 1)[0].strip()
        if re.search(r"\b(are|is|include|includes)$", left, re.I) and len(t) > len(acc) + 5:
            acc = tidy(left)
    if acc and len(t) > len(acc):
        rest = t[len(acc):]
        m = re.match(r"[, ]*(or|and)\s+(.+)", rest, re.I)
        if not m:
            m2 = re.match(r",\s+([^,]+?)(?=\s+with\b|,|\s+[—–]|$)", rest)
            if m2 and len(acc + ", " + m2.group(1)) <= min(130, int(n * 1.45)):
                acc = tidy(acc + ", " + m2.group(1))

        if m:
            item = re.split(r"\s+[—–]\s+|\s+(?:should|can|will|would|could|may|might|must|because)\b", m.group(2), 1)[0]
            cand = tidy(f"{acc}, {m.group(1)} {item}".replace(",,", ","))
            if cand and len(cand) <= min(130, int(n * 1.45)):
                acc = cand
    # If we only kept the condition of an "If X, Y" sentence, pull in the main clause when it fits.
    if acc and re.match(r"If\b", acc) and "," not in acc and len(t) > len(acc):
        m = re.match(re.escape(acc) + r",\s+([^—]+)", t)
        if m:
            cand = tidy(acc + ", " + m.group(1))
            if len(cand) <= min(130, int(n * 1.45)):
                acc = cand
    if len(acc) >= min(28, n * 0.4) and acc.count("(") == acc.count(")"):
        return acc

    for sep in (" — ", "; ", ", ", ": ", " because ", " so ", " which ", " when ", " if ", " while ", " with a ", " with ", " and "):
        # Don't split on "AM: " / "PM: " style labels
        cut = t.rfind(sep, 0, n + 8)
        if cut > n * 0.4:
            # skip very short left-hand labels (AM, PM, Step 1)
            left = t[:cut].rstrip()
            if sep == ": " and len(left.split()[-1]) <= 3:
                continue
            out = tidy(t[:cut])
            if out:
                return out
    cut = t.rfind(" ", 0, n)
    return tidy(t[:cut] if cut > 0 else t[:n])


def best_sentence(p: str, n: int) -> str:
    """A complete sentence, or a complete leading clause, that fits near n chars. No ellipsis."""
    sents = sentences(p)
    if not sents:
        return ""
    first = clean(sents[0]).rstrip(".")
    cap = 130
    if len(first) <= cap:
        return first
    trimmed = shorten(first, n)
    if trimmed:
        return trimmed
    for alt in sents[1:4]:
        a = clean(alt).rstrip(".")
        if 20 <= len(a) <= cap and not re.match(r"(For|See|Related)\b", a):
            return a
        b = shorten(a, n)
        if len(b) >= 20 and not re.match(r"(For|See|Related)\b", b):
            return b
    return trimmed


def cap(t: str) -> str:
    return t[:1].upper() + t[1:] if t else t


NOISE = re.compile(r"affiliate|honest limits|related reading|frequently asked|faq|disclosure|what we are not claiming|when to see|free printable", re.I)


def real_sections(g: dict) -> list[dict]:
    return [s for s in g.get("sections", []) if not NOISE.search(s["heading"])]


def find_section(g: dict, pattern: str) -> dict | None:
    for s in g.get("sections", []):
        if re.search(pattern, s["heading"], re.I):
            return s
    return None


# ---------------------------------------------------------------------------------------------- parsing
def parse_picks(g: dict) -> list[tuple[str, str]]:
    out: list[tuple[str, str]] = []
    for s in g.get("sections", []):
        h = s["heading"]
        if re.search(r"who each pick|affiliate disclosure", h, re.I):
            continue
        if not re.search(r"\bpicks?\b|alternatives|options|(^|\b)gifts?\b", h, re.I):
            continue
        for p in s["paragraphs"]:
            p = clean(p)
            if " — " not in p[:90]:
                continue
            name, rest = p.split(" — ", 1)
            tag = re.split(r"\s\(|; | via | with | on Amazon|\. | and also", rest)[0].strip().rstrip(".")
            if 3 < len(name) <= 56:
                out.append((name.strip(), shorten(tag, 60)))
        if out:
            break
    return out


def pin_title_for(slug: str, title: str) -> str:
    return clean(title)


ING_KEYS = [("niacinamide", "niacinamide"), ("retinol", "retinol"), ("azelaic", "azelaic-acid"), ("bakuchiol", "bakuchiol"),
            ("hyaluronic", "hyaluronic-acid"), ("vitamin-c", "vitamin-c"), ("bha", "salicylic-acid"), ("salicylic", "salicylic-acid"),
            ("glycolic", "aha"), ("benzoyl", "benzoyl-peroxide"), ("tranexamic", "tranexamic-acid"), ("centella", "centella"),
            ("ceramide", "ceramides"), ("peptide", "peptides")]
CATEGORY_LABEL = {"retinoid": "Retinoid", "antioxidant": "Antioxidant", "exfoliant": "Exfoliating acid", "soothing": "Soothing",
                  "hydrating": "Hydrator", "brightening": "Brightener", "acne": "Acne active", "barrier": "Barrier support",
                  "sunscreen": "Sun protection", "peptide": "Peptide"}

ART_KEYS = [(r"sunscreen|spf|sun", "sun"), (r"cleans|wash|double", "pump"), (r"gift", "jar"), (r"moisturizer|cream|barrier|dupe.*(mer|tatcha)|water-cream|balm", "jar"),
            (r"toner|essence|mist", "toner"), (r"serum|vitamin|niacinamide|retinol|acid|bha|aha|azelaic|bakuchiol|peptide|drops|protini|ferulic|genes", "dropper"),
            (r"eye", "tube"), (r"mask|spot|patch", "tube")]


def art_for(slug: str, title: str) -> str:
    s = f"{slug} {title}".lower()
    for pat, art in ART_KEYS:
        if re.search(pat, s):
            return art
    return "dropper"


_STOPWORDS = {"the", "and", "for", "your", "with", "how", "best", "what", "why", "can", "you", "use", "skin", "skincare", "routine", "guide", "vs", "to", "a", "an", "of", "in", "on", "do", "does", "is", "are", "my", "after", "need", "ideas"}
HILITE_PRI = ["under $15", "under $25", "under $50", "oily", "dry", "sensitive", "acne-prone", "combination", "rosacea-prone", "dark spots", "redness", "beginners", "double", "dupe", "toner", "retinol", "niacinamide", "azelaic acid", "vitamin C", "sunscreen", "moisturizer", "cleanser", "serum", "purging", "layer", "patch test", "winter", "korean", "barrier", "gifts", "gift"]


def pick_highlight(title: str, kind: str) -> str:
    low = title.lower()
    if kind in ("dupe", "dupe-hub"):
        return "dupe" if "dupe" in low else "dupes"
    for w in HILITE_PRI:
        if re.search(r"(?<![\w-])" + re.escape(w.lower()) + r"(?![\w])", low):
            m = re.search(re.escape(w), title, re.I)
            return m.group(0) if m else w
    words = [w for w in re.findall(r"[\w'’-]+", title) if w.lower() not in _STOPWORDS and len(w) > 3]
    return max(words, key=len) if words else ""


# --------------------------------------------------------------------------------------------- derive
def classify(g: dict) -> str:
    slug, title = g["slug"], g["title"]
    low = title.lower()
    if "-vs-" in slug or " vs " in low or " vs. " in low:
        return "comparison"
    if re.match(r"^(can|do|does|why|is|are|how long|what|should)\b", low) or low.endswith("?"):
        return "question"
    if re.search(r"\bgifts?\b", slug) or re.search(r"\bgifts?\b", low) or (g.get("eyebrow") or "").lower() == "gift guide":
        return "gift"
    if slug.startswith("best-"):
        return "best-list"
    stem = re.sub(r"^(how-to-use-|how-to-)", "", slug)
    if any(stem.startswith(k) for k, _ in ING_KEYS) and not slug.startswith("how-to-get-rid"):
        return "ingredient"
    if slug.startswith("how-to-use-"):
        return "ingredient"
    if "routine" in slug:
        return "routine-guide"
    if slug.startswith("how-to-") or "step" in slug:
        return "howto"
    return "other"


def ingredient_for(g_slug: str, kind: str) -> str:
    if kind in ("comparison", "question", "pair"):
        return ""
    stem = re.sub(r"^(how-to-use-|how-to-|best-)", "", g_slug)
    for key, ing in ING_KEYS:
        if stem.startswith(key) or (kind == "best-list" and key in g_slug):
            return ing
    return ""


def split_vs(title: str) -> tuple[str, str, str]:
    """'CeraVe vs La Roche-Posay moisturizer' -> ('CeraVe', 'La Roche-Posay', 'moisturizer')"""
    t = clean(title)
    ctx = ""
    if ":" in t:
        t, ctx = [x.strip() for x in t.split(":", 1)]
    parts = re.split(r"\s+vs\.?\s+", t, maxsplit=1, flags=re.I)
    a, b = parts[0].strip(), (parts[1].strip() if len(parts) > 1 else "")
    m = re.search(r"\s+(for\s+.+)$", b)
    if m:
        ctx = (m.group(1) + (" · " + ctx if ctx else "")).strip()
        b = b[: m.start()].strip()
    nouns = ("moisturizer", "cleanser", "sunscreen", "serum")
    for n in nouns:
        if b.lower().endswith(" " + n) and not a.lower().endswith(n):
            ctx = (n + (" · " + ctx if ctx else "")).strip()
            b = b[: -len(n) - 1].strip()
            break
    return cap(a), cap(b), ctx


def side_points(g: dict, name: str, other: str, limit: int = 2) -> list[str]:
    toks = [w for w in re.findall(r"[\w'’%-]+", name.lower()) if len(w) > 3]
    otoks = {w for w in re.findall(r"[\w'’%-]+", other.lower()) if len(w) > 3}
    toks = [w for w in toks if w not in otoks] or toks
    pts: list[str] = []
    for s in g["sections"]:
        if NOISE.search(s["heading"]) or re.search(r"who each|related", s["heading"], re.I):
            continue
        for p in s["paragraphs"]:
            c = clean(p)
            m = re.match(r"(?:Pick|Choose|Start with|Use|Go with)\s+(.*?)\s+if\s+(.*)", c)
            if m and any(t in m.group(1).lower() for t in toks):
                clause = first_sentence(m.group(2))
                pts.append("If " + shorten(clause, 100))
            elif len(pts) < limit and any(c.lower().startswith(t) for t in toks):
                pts.append(best_sentence(c, 80))
        if pts:
            break
    return pts[:limit]


def tier_from_text(t: str) -> int:
    t = t.lower()
    if "luxury" in t:
        return 4
    if re.search(r"prestige|premium|high", t):
        return 3
    return 2


def derive_dupe(d: dict) -> PinSpec:
    slug = d["slug"]
    orig = d["originalName"]
    sec_orig = find_section(d, r"what the original")
    sec_alt = find_section(d, r"cheaper.{0,40}alternatives|\balternatives\b")
    alts = []
    for p in (sec_alt or {"paragraphs": []})["paragraphs"]:
        c = clean(p)
        if " — " in c[:80]:
            n, rest = c.split(" — ", 1)
            tag = re.split(r"\s\(|; |\. Similar", rest)[0].strip().rstrip(".")
            alts.append((n.strip(), shorten(re.sub(r"^best\s+", "", tag), 62)))
    orig_text = " ".join(sec_orig["paragraphs"]) if sec_orig else ""
    left_pts: list[str] = []
    m = re.search(r"Key ideas:\s*([^.]*)\.", clean(orig_text))
    if m:
        left_pts = [cap(x.strip()) for x in m.group(1).split(",") if x.strip()][:3]
    if not left_pts and sec_orig:
        left_pts = [shorten(first_sentence(sec_orig["paragraphs"][0]), 70)]
    cheap_txt = " ".join(sec_alt["paragraphs"]) if sec_alt else ""
    right_tier = 1 if re.search(r"drugstore|budget", cheap_txt, re.I) else 2
    left_tier = max(tier_from_text(orig_text), right_tier + 1)
    short_orig = re.sub(r"\s+(Moisturizing Cream|Niacinamide Dew Drops|Sunscreen SPF 50)$", "", orig) if False else orig
    spec = PinSpec(slug=slug, source="dupe", kind="dupe", path=f"/dupes/{slug}", title=clean(d["title"]),
                   subtitle=shorten(d["description"], 90), eyebrow="Dupe", art=art_for(slug, d["title"]))
    spec.versus = dict(mode="dupe", left=dict(label="The original", name=orig, tier=left_tier, points=left_pts),
                       right=dict(label=f"{len(alts)} cheaper swaps", name="", tier=right_tier,
                                  items=[dict(name=n, tag=t) for n, t in alts[:3]]))
    spec.bullets = [f"{n} — {t}" if t else n for n, t in alts[:3]]
    spec.list_label = "The cheaper swaps"
    spec.beats = [n for n, _ in alts[:3]]
    spec.badge = f"{len(alts[:3])} swaps"
    spec.highlight = "dupe"
    spec.quality = "rich" if alts else "basic"
    return spec


def derive_routine(r: dict) -> PinSpec:
    prods = r["products"]
    total = 0
    for p in prods:
        m = re.search(r"\$(\d+)", p.get("price", ""))
        total += int(m.group(1)) if m else 0
    steps = [(p["step"], f"{p['name']}", p.get("price", "")) for p in prods]
    spec = PinSpec(slug=r["id"], source="routine", kind="routine", path=f"/routines/{r['id']}", title=clean(r["title"]),
                   subtitle=shorten(r["subtitle"], 90), eyebrow="Routine", art=art_for(r["id"], r["title"]))
    spec.timeline = steps
    spec.bullets = [f"{s}: {n}" for s, n, _ in steps][:4]
    spec.list_label = "What's in it"
    spec.beats = [f"{n}" for _, n, _ in steps]
    spec.badge = f"{len(steps)} steps"
    spec.groups = [("", [f"{s} — {n}" for s, n, _ in steps])]
    spec.stat = dict(value=f"${total}", unit="total routine cost", context=f"{len(steps)} products · about ${round(total / 2.5)} a month")
    # monthly figure comes from the page ("Products last 2–3 months on average"): total / 2.5 months
    spec.highlight = pick_highlight(spec.title, "routine")
    spec.quality = "rich"
    return spec


def derive_pair(p: dict, ing: dict, rules: list, verdict_labels: dict) -> PinSpec:
    a, b = ing[p["a"]], ing[p["b"]]
    rule = next((r for r in rules if {r["a"], r["b"]} == {p["a"], p["b"]}), None)
    title = f"Can you use {a['shortName'].lower() if a['shortName'][1:].islower() else a['shortName']} and {b['shortName'].lower() if b['shortName'][1:].islower() else b['shortName']} together?"
    title = title[:1].upper() + title[1:]
    spec = PinSpec(slug=p["slug"], source="pair", kind="pair", path=f"/tools/ingredient-checker/{p['slug']}", title=title,
                   subtitle="Skincare ingredient conflict check", eyebrow="Ingredient check", art="dropper")
    if rule:
        verdict = rule["verdict"]
        vchip = {"fine": "Fine together", "caution": "Use with care", "avoid": "Avoid layering"}[verdict]
        spec.versus = dict(mode="pair", verdict=verdict, verdict_label=vchip,
                           left=dict(label="Ingredient", name=a["shortName"], tier=0, points=[CATEGORY_LABEL.get(a["category"], "")]),
                           right=dict(label="Ingredient", name=b["shortName"], tier=0, points=[CATEGORY_LABEL.get(b["category"], "")]),
                           reason=shorten(rule["reason"], 180), tip=shorten(rule.get("routineTip", ""), 140))
        spec.question = dict(answer=shorten(rule["reason"], 170), chip=vchip)
        spec.bullets = [shorten(rule["reason"], 110), shorten(rule.get("routineTip", ""), 110)]
        spec.quality = "rich"
    spec.badge = "2 actives"
    spec.highlight = "together"
    return spec


def derive_glossary(entry: dict, ing: dict, rules: list) -> PinSpec:
    """Pin for /ingredients/{slug} glossary pages."""
    slug = entry["slug"]
    name = clean(entry["name"])
    benefits = [shorten(b, 90) for b in (entry.get("benefits") or []) if clean(b)][:3]
    how = entry.get("howToUse") or {}
    timing = shorten(how.get("timing", ""), 100)
    strength = shorten(how.get("strength", ""), 90)
    title = f"What is {name.lower()} in skincare?"
    title = title[:1].upper() + title[1:]
    spec = PinSpec(
        slug=slug,
        source="glossary",
        kind="ingredient",
        path=f"/ingredients/{slug}",
        title=title,
        subtitle=shorten(entry.get("summary", ""), 96),
        eyebrow="Ingredient glossary",
        art="dropper",
        cta="Learn how to use it →",
    )
    spec.highlight = name
    spec.badge = "Glossary"
    spec.list_label = "What to know"
    spec.bullets = benefits or [shorten(entry.get("summary", ""), 90)]
    if timing:
        spec.bullets = (spec.bullets + [timing])[:3]
    spec.beats = benefits[:4] or spec.bullets
    groups = []
    if benefits:
        groups.append(("Benefits", benefits[:4]))
    use_bits = [x for x in [timing, strength] if x]
    if use_bits:
        groups.append(("How to use", use_bits))
    if groups:
        spec.groups = groups
        spec.quality = "rich"
    checker_ids = entry.get("checkerIds") or []
    if checker_ids:
        spec.ingredient = checker_ids[0]
        fake_guide = {"description": entry.get("summary", ""), "sections": [], "intro": entry.get("summary", "")}
        spot = derive_spotlight(checker_ids[0], ing, rules, fake_guide)
        if spot:
            spot["does"] = shorten(entry.get("summary", ""), 96)
            if not spot.get("fine") and not spot.get("care"):
                # Still useful as a spotlight card for supportive ingredients.
                pass
            spec.spotlight = spot
    return spec


def derive_pore_tool() -> PinSpec:
    """Pin for /tools/pore-clogging-checker. Copy is quoted or closely paraphrased from the page."""
    spec = PinSpec(
        slug="pore-clogging-checker",
        source="tool",
        kind="tool",
        path="/tools/pore-clogging-checker",
        title="Pore-Clogging Ingredient Checker",
        subtitle="Paste a product's full ingredient list. We flag names that often show up on comedogenicity charts, plus fragrance and a few common irritants.",
        eyebrow="Free tool",
        art="dropper",
        cta="Check a label →",
    )
    spec.list_label = "What it flags"
    spec.highlight = "Pore-Clogging"
    spec.badge = "Free tool"
    spec.bullets = [
        "Names that often show up on comedogenicity charts",
        "Fragrance (parfum, aroma, or allergens like linalool)",
        "Drying alcohols like alcohol denat. — not fatty alcohols such as cetyl alcohol",
    ]
    spec.beats = [
        "Commonly cited pore-clogging ingredients",
        "Fragrance and a few common irritants",
        "A yellow flag, not a ban for everyone",
        "Runs in your browser — nothing is stored",
    ]
    spec.groups = [("What it flags", [
        "Names that often show up on comedogenicity charts",
        "Fragrance (parfum, aroma, or allergens like linalool)",
        "Drying alcohols like alcohol denat. — not fatty alcohols such as cetyl alcohol",
    ])]
    spec.quality = "rich"
    return spec


def derive_routine_builder() -> PinSpec:
    """Pin for /tools/routine-builder. Sample AM/PM order paraphrased from the tool's slot reasons."""
    spec = PinSpec(
        slug="routine-builder",
        source="tool",
        kind="tool",
        path="/tools/routine-builder",
        title="Skincare routine builder",
        subtitle="Pick the product types on your shelf and get a calm morning and night order with conflict flags.",
        eyebrow="Free tool",
        art="pump",
        cta="Build your order →",
    )
    spec.list_label = "Sample AM / PM order"
    spec.highlight = "routine"
    spec.badge = "Free tool"
    spec.bullets = [
        "Morning: cleanse, thin serums, moisturizer, SPF last",
        "Night: cleanse, treatment, moisturizer — oil last if you use one",
        "Conflict flags reuse the ingredient checker rules",
        "Alternate acid and retinoid nights when your barrier is new",
    ]
    spec.beats = [
        "Cleanse → serums → moisturizer → SPF",
        "Night treatments before cream",
        "Flag conflicts automatically",
        "Copy or print your order",
    ]
    spec.groups = [
        ("Morning", [
            "Cleanser or rinse, then thin serums",
            "Moisturizer, then sunscreen last",
        ]),
        ("Night", [
            "Cleanse, then one treatment lane",
            "Moisturizer last — face oil after cream if needed",
        ]),
    ]
    spec.quality = "rich"
    return spec


def derive_expiry_checker() -> PinSpec:
    """Pin for /tools/expiry-checker."""
    spec = PinSpec(
        slug="expiry-checker",
        source="tool",
        kind="tool",
        path="/tools/expiry-checker",
        title="Skincare expiry checker",
        subtitle="Pick a product type, add the opened date, and get a toss-by window with signs it has gone off.",
        eyebrow="Free tool",
        art="jar",
        cta="Check a bottle →",
    )
    spec.list_label = "What you get"
    spec.highlight = "expiry"
    spec.badge = "Free tool"
    spec.bullets = [
        "Toss-by date from PAO or printed expiry",
        "Days left and a clear replace-soon cue",
        "Smell, color, and separation warning signs",
        "Sunscreen guidance prefers the printed date",
    ]
    spec.beats = [
        "Choose product type and opened date",
        "Optional PAO 6M / 12M / 24M",
        "See toss-by date and days left",
        "Read signs the formula has gone off",
    ]
    spec.groups = [("What you get", [
        "Toss-by date from PAO or printed expiry",
        "Days left and a clear replace-soon cue",
        "Smell, color, and separation warning signs",
    ])]
    spec.quality = "rich"
    return spec


def derive_sunscreen_finder() -> PinSpec:
    """Pin for /tools/sunscreen-finder."""
    spec = PinSpec(
        slug="sunscreen-finder",
        source="tool",
        kind="tool",
        path="/tools/sunscreen-finder",
        title="Sunscreen finder",
        subtitle="Filter GlowGuide SPF picks by skin type, finish, white cast, mineral or chemical, tint, and US or Canada shopping.",
        eyebrow="Free tool",
        art="sun",
        cta="Find your SPF →",
    )
    spec.list_label = "Filter by"
    spec.highlight = "SPF"
    spec.badge = "Free tool"
    spec.bullets = [
        "Skin type and finish (matte, dewy, natural)",
        "White cast risk and mineral or chemical filters",
        "Tinted or not, plus US or Canada buy links",
        "Cards link to guides and affiliate checkouts",
    ]
    spec.beats = [
        "Skin type and finish",
        "White cast and filter type",
        "Tinted or clear",
        "US or Canada shopping links",
    ]
    spec.groups = [("Filter by", [
        "Skin type and finish",
        "White cast risk and filter type",
        "Tinted or not — US or Canada links",
    ])]
    spec.quality = "rich"
    return spec


def derive_routine_cost_calculator() -> PinSpec:
    """Pin for /tools/routine-cost-calculator."""
    spec = PinSpec(
        slug="routine-cost-calculator",
        source="tool",
        kind="tool",
        path="/tools/routine-cost-calculator",
        title="Routine cost calculator",
        subtitle="Add the prices you paid, sizes, and how often you use each step to see cost per day, month, and year.",
        eyebrow="Free tool",
        art="bottle",
        cta="Calculate cost →",
    )
    spec.list_label = "What it shows"
    spec.highlight = "cost"
    spec.badge = "Free tool"
    spec.bullets = [
        "Cost per day, month, and year from your prices",
        "Which step costs the most",
        "Editable amount-per-use defaults",
        "Links to dupes and under-$25 / under-$50 guides",
    ]
    spec.beats = [
        "Enter price, size, and use frequency",
        "Edit amount per use defaults",
        "See cost per day, month, and year",
        "Find cheaper swaps via dupes and budget guides",
    ]
    spec.groups = [("What it shows", [
        "Cost per day, month, and year from your prices",
        "Which step costs the most",
        "Links to dupes and budget routine guides",
    ])]
    spec.quality = "rich"
    return spec


def derive_spotlight(ing_id: str, ing: dict, rules: list, g: dict) -> dict | None:
    if ing_id not in ing:
        return None
    me = ing[ing_id]
    fine, care = [], []
    for r in rules:
        if ing_id not in (r["a"], r["b"]):
            continue
        other = r["b"] if r["a"] == ing_id else r["a"]
        if other not in ing or other in ("spf",):
            continue
        nm = ing[other]["shortName"]
        (fine if r["verdict"] == "fine" else care).append(nm)
    fine = [x for x in fine if x.lower() not in {"zinc", "sulfur"}][:4]
    does = shorten(g["description"], 96)
    return dict(name=me["shortName"] if len(me["shortName"]) <= 22 else me["name"], category=CATEGORY_LABEL.get(me["category"], "Ingredient"),
                does=does, fine=fine, care=care[:4])


def derive_guide(g: dict, ing: dict, rules: list) -> PinSpec:
    slug = g["slug"]
    kind = classify(g)
    spec = PinSpec(slug=slug, source="guide", kind=kind, path=f"/guides/{slug}", title=clean(g["title"]),
                   subtitle=shorten(g["description"], 88), eyebrow=g.get("eyebrow", "Guide"), art=art_for(slug, g["title"]))
    spec.ingredient = ingredient_for(slug, kind)
    secs = real_sections(g)
    picks = parse_picks(g)
    choose_sec = find_section(g, r"how to choose|what to look|choosing|how to pick|what matters")
    choose = [best_sentence(p, 80) for p in choose_sec["paragraphs"]][:4] if choose_sec else []
    short = find_section(g, r"short answer|quick verdict|bottom line|the answer")
    spec.highlight = pick_highlight(spec.title, kind)

    # generic takeaways: first sentence of first paragraphs of the first real sections
    generic: list[str] = []
    for s in secs[:3]:
        for p in s["paragraphs"][:3]:
            fs = first_sentence(p)
            if 20 < len(fs) < 220 and not re.match(r"(For|See|Related)\b", fs):
                generic.append(best_sentence(p, 84))
    generic = generic[:4]

    # steps / groups
    groups: list[tuple[str, list[str]]] = []
    for s in g["sections"]:
        h = s["heading"].lower()
        label = None
        if re.search(r"\bmorning\b", h) and not re.search(r"night|evening", h):
            label = "Morning"
        elif re.search(r"night|evening|\bpm\b", h) and not re.search(r"morning", h):
            label = "Night"
        if label:
            items = [best_sentence(p, 84) for p in s["paragraphs"] if len(first_sentence(p)) > 15][:3]
            if items:
                groups.append((label, items))
    steps_sec = find_section(g, r"step by step|how to .* step|^the routine|^your routine|step-by-step|how to do it|how to use")
    flat_steps: list[str] = []
    if steps_sec:
        flat_steps = [best_sentence(p, 84) for p in steps_sec["paragraphs"] if len(first_sentence(p)) > 15 and not re.match(r"(For|See|If|Do not|Keep)\b", clean(p))][:4]

    spec.bullets = generic[:3]
    spec.quality = "basic"
    if kind in ("best-list", "gift"):
        spec.list_label = "What to look for" if kind == "best-list" else ("How to pick" if choose else "Gift picks")
        if kind == "gift":
            spec.eyebrow = g.get("eyebrow") or "Gift guide"
        if choose:
            spec.bullets = choose[:3]
            spec.groups = [("How to pick" if kind == "gift" else "How to choose", choose[:4])]
            spec.quality = "rich"
        if picks:
            spec.beats = [n for n, _ in picks][:4]
            spec.badge = f"{len(picks)} picks" if kind == "gift" and len(picks) > 1 else (f"{len(picks[:4])} picks" if len(picks) > 1 else "top pick")
            if kind == "gift":
                # Saveable pick list + short price tags taken from the page ("usually around $6–10").
                spec.groups = [("Gift picks", [f"{n} — {t}" if t else n for n, t in picks[:4]])]
                spec.timeline = [(n, t, "") for n, t in picks[:4]]
                if not choose:
                    spec.bullets = [f"{n} — {t}" if t else n for n, t in picks[:4]]
            else:
                spec.timeline = None
        else:
            spec.beats = spec.bullets
            spec.badge = f"{len(spec.bullets)} tips"
    elif kind in ("howto", "routine-guide", "ingredient", "other"):
        if groups and len(groups) >= 2:
            spec.groups = groups[:2]
            spec.bullets = [f"{lbl}: {items[0]}" for lbl, items in groups[:2]] + generic[:1]
            spec.quality = "rich"
            spec.badge = f"{sum(len(i) for _, i in groups[:2])} steps"
        elif flat_steps:
            spec.groups = [("Steps", flat_steps)]
            spec.bullets = flat_steps[:3]
            spec.quality = "rich"
            spec.badge = f"{len(flat_steps)} steps"
        else:
            spec.groups = [("Key points", generic)]
            spec.badge = f"{len(generic)} tips"
        spec.beats = spec.bullets
        steps = flat_steps or [it for _, items in groups[:2] for it in items]
        if len(steps) >= 2:
            spec.timeline = [(f"Step {i + 1}", t, "") for i, t in enumerate(steps[:4])]
    elif kind == "question":
        ans = short["paragraphs"] if short else [g["intro"]]
        sents = [best_sentence(p, 96) for p in ans if len(first_sentence(p)) > 15]
        spec.bullets = sents[:3]
        spec.question = dict(answer=best_sentence(ans[0], 160), chip="The short answer")
        spec.quality = "rich" if short else "basic"
        spec.groups = [("The short answer", sents[:4])]
        spec.beats = spec.bullets
        spec.badge = "FAQ"
    elif kind == "comparison":
        a, b, ctx = split_vs(g["title"])
        pa, pb = side_points(g, a, b), side_points(g, b, a)
        spec.versus = dict(mode="compare", left=dict(label="Option A", name=a, tier=0, points=pa),
                           right=dict(label="Option B", name=b, tier=0, points=pb), context=ctx)
        spec.quality = "rich" if (pa and pb) else "basic"
        spec.bullets = (pa[:1] + pb[:1]) or generic
        spec.beats = spec.bullets
        spec.badge = "2 options"
        spec.groups = [("Quick verdict", (pa + pb) or generic)]
        if ctx.startswith("for "):
            spec.subtitle = cap(ctx.split(" · ")[0])
    # myth / fact
    msec = find_section(g, r"^myths?$")
    if msec:
        for p in msec["paragraphs"]:
            m = re.match(r"Myth:\s*(.*?[.?!])\s+(\S.*)$", clean(p))
            if m:
                spec.myth = dict(myth=cap(m.group(1).rstrip(".")), fact=cap(m.group(2).rstrip(".")) + ".")
                break
    # stat from title numbers
    t = spec.title
    m = (re.search(r"(\d+)\s*(?:%|percent)\s*(\w[\w\s]*)?", t) or None)
    if m and not spec.stat:
        spec.stat = dict(value=f"{m.group(1)}%", unit=(m.group(2) or "strength").strip() if m.group(2) else "strength", context=spec.subtitle)
    m = re.search(r"(\d+)[\s-]step", t, re.I)
    if m and not spec.stat:
        spec.stat = dict(value=m.group(1), unit="steps, that's it", context=spec.subtitle)
    m = re.search(r"under \$(\d+)", t, re.I)
    if m and not spec.stat:
        if kind == "gift":
            spec.stat = dict(value=f"Under ${m.group(1)}", unit="skincare gifts", context=spec.subtitle)
        else:
            spec.stat = dict(value=f"${m.group(1)}", unit="for the whole routine", context=spec.subtitle)
    # spotlight
    if spec.ingredient and kind in ("ingredient", "best-list", "howto", "routine-guide", "other"):
        spec.spotlight = derive_spotlight(spec.ingredient, ing, rules, g)
    return spec


def build_all(content_path: Path | None = None, overrides_path: Path | None = None, include_tools: bool = False) -> list[PinSpec]:
    c = json.loads((content_path or ROOT / "content.json").read_text())
    ing = {i["id"]: i for i in c["ingredients"]}
    specs: list[PinSpec] = []
    for g in c["guides"]:
        specs.append(derive_guide(g, ing, c["conflictRules"]))
    hub = PinSpec(slug="dupes", source="dupe", kind="dupe-hub", path="/dupes", title="Prestige products, honest cheaper comparisons",
                  subtitle="Honest prestige-to-drugstore dupe comparisons", eyebrow="Dupes", art="jar", cta="Browse all dupes →")
    for d in c["dupes"]:
        specs.append(derive_dupe(d))
    names = []
    for d in c["dupes"]:
        nm = re.sub(r"\s+dupe$", "", d["title"], flags=re.I)
        names.append(nm)
    hub.bullets = names[:4]
    hub.beats = names[:4]
    hub.list_label = "Dupes inside"
    hub.badge = f"{len(c['dupes'])} dupes"
    hub.highlight = "honest"
    hub.groups = [("Dupe pages", names[:6])]
    hub.quality = "rich"
    hub.stat = dict(value=str(len(c["dupes"])), unit="prestige products, honestly compared", context="ingredients, textures, and where each swap falls short")
    specs.append(hub)
    brand_names = [
        clean(g["title"])
        for g in c["guides"]
        if (g.get("eyebrow") or "") == "Brand guide"
    ]
    brands_hub = PinSpec(
        slug="brands",
        source="guide",
        kind="other",
        path="/brands",
        title="Brand guides without the hype stack",
        subtitle="Best-of lists by brand and concern, plus comparisons and honest worth-it pages",
        eyebrow="Brands",
        art="jar",
        cta="Browse brand guides →",
        list_label="Inside Brands",
        bullets=brand_names[:4] or [
            "The Ordinary shortlists",
            "CeraVe dry and oily picks",
            "La Roche-Posay sensitive",
            "Worth-it and brand-vs pages",
        ],
        beats=brand_names[:4] or [
            "Ordinary",
            "CeraVe",
            "La Roche-Posay",
            "Worth it?",
        ],
        badge=f"{len(brand_names)} brand guides" if brand_names else "Brand guides",
        highlight="brands",
        groups=[("Brand best-of", (brand_names[:6] or ["The Ordinary", "CeraVe", "La Roche-Posay"]))],
        quality="rich",
        stat=dict(
            value=str(len(brand_names) or 10),
            unit="brand best-product guides",
            context="plus brand-vs-brand and is-it-worth-it pages",
        ),
    )
    specs.append(brands_hub)
    for r in c["routines"]:
        specs.append(derive_routine(r))
    for entry in c.get("ingredientGlossary") or []:
        specs.append(derive_glossary(entry, ing, c["conflictRules"]))
    specs.append(derive_pore_tool())
    specs.append(derive_routine_builder())
    specs.append(derive_expiry_checker())
    specs.append(derive_sunscreen_finder())
    specs.append(derive_routine_cost_calculator())
    if include_tools:
        for p in c["seoPairPages"]:
            s = derive_pair(p, ing, c["conflictRules"], c["verdictLabels"])
            s.slug = f"tool-{p['slug']}"
            specs.append(s)
    CTAS = {"dupe": "See the swaps →", "dupe-hub": "Browse all dupes →", "comparison": "See who wins →", "pair": "Check your mix →",
            "question": "Get the full answer →", "best-list": "See our picks →", "gift": "See the gifts →", "ingredient": "Learn how to use it →",
            "routine": "Get this routine →", "routine-guide": "Read the guide →", "howto": "Read the guide →",
            "tool": "Try the tool →", "other": "Read the guide →"}
    for s in specs:
        # Keep per-tool CTAs already set on derive_* helpers.
        s.cta = s.cta or CTAS.get(s.kind, "Find your routine →")
    apply_overrides(specs, overrides_path or ROOT / "pin-overrides.json")
    return specs


def apply_overrides(specs: list[PinSpec], path: Path) -> None:
    if not path.exists():
        return
    data = json.loads(path.read_text())
    by = {s.slug: s for s in specs}
    for slug, ov in data.items():
        if slug.startswith("_") or slug not in by:
            continue
        s = by[slug]
        for k, v in ov.items():
            if k == "versus_left" and s.versus:
                s.versus["left"].update(v)
            elif k == "versus_right" and s.versus:
                s.versus["right"].update(v)
            elif k == "groups":
                s.groups = [(g["label"], g["items"]) for g in v]
            elif k == "timeline":
                s.timeline = [tuple(x) for x in v]
            else:
                setattr(s, k, v)
        s.override = True
        s.quality = "curated" if s.quality != "rich" else "rich"
