"""GlowGuide pin brand system: everything shared by every pin.

* THEMES      – a small set of brand color themes (all derived from the site's rose / gold / sage palette)
* FONTS       – one pairing: Playfair Display (editorial serif) + Poppins (display sans / labels) + Inter (body)
* wordmark + footer + CTA pill  – identical position and style on every pin
* RADII + grain texture          – identical on every pin
* helpers: contrast check, text escaping (no mid-word / mid-hyphen breaks), HTML shell + fit/QA script
"""
from __future__ import annotations

import html
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
FONTS_DIR = ROOT / "fonts"

W, H = 1000, 1500
PAD_X = 72            # left/right safe margin on every pin
TOP = 64              # top safe margin
FOOT_BOTTOM = 60      # footer sits 60px above the bottom edge
PILL_H = 68
STAGE_BOTTOM = 172    # content never runs below y = 1500 - 172 = 1328

FONTS = {
    "serif": "Playfair Display",   # headlines on soft / checklist / question / spotlight / versus names
    "sans": "Poppins",             # headlines on bold / stat, all labels, chips, CTA
    "body": "Inter",               # body copy
}
RADII = {"card": 36, "sm": 22, "chip": 999, "pill": 999}

# Each theme: bg (page cream), tint/tint2 (soft washes), deep (dark blocks / CTA), mid (accents on light),
# accent (gold highlight), ink (body text on light), muted (secondary text on light), on_deep (text on deep).
THEMES: dict[str, dict[str, str]] = {
    "rose":  dict(bg="#FFF6F2", tint="#F6D3DC", tint2="#FBE6DA", deep="#5E2A3B", mid="#A84C69", accent="#D2AE72", ink="#2A1F22", muted="#5C454A", on_deep="#FFF9F5"),
    "sage":  dict(bg="#F8F7EE", tint="#D2E4CE", tint2="#F3EAD0", deep="#2C4636", mid="#4E7B5C", accent="#D2AE72", ink="#1F2A22", muted="#46564B", on_deep="#FAFBF3"),
    "peach": dict(bg="#FFF5EC", tint="#F7D8C3", tint2="#FCE9CF", deep="#57301F", mid="#A8573B", accent="#E0AC6C", ink="#2B1E18", muted="#5E4639", on_deep="#FFF8F0"),
    "gold":  dict(bg="#FBF6EA", tint="#EEDDB8", tint2="#F8EED8", deep="#3A2C20", mid="#85622F", accent="#D4AE66", ink="#251C14", muted="#5A4A36", on_deep="#FFF9EC"),
    "mist":  dict(bg="#F3F8F8", tint="#D1E4EC", tint2="#E6F1EC", deep="#22425A", mid="#3F7396", accent="#E0BC7C", ink="#1A2630", muted="#40535F", on_deep="#F6FBFD"),
    "berry": dict(bg="#FCF4F7", tint="#E8D0E4", tint2="#F8E2E2", deep="#47213F", mid="#87467A", accent="#DDB57E", ink="#27192A", muted="#56405A", on_deep="#FFF8FB"),
}
THEME_ORDER = list(THEMES)


def _rgb(h: str) -> tuple[float, float, float]:
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))  # type: ignore[return-value]


def luminance(h: str) -> float:
    def f(c: float) -> float:
        return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
    r, g, b = (f(c) for c in _rgb(h))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def contrast(a: str, b: str) -> float:
    la, lb = luminance(a), luminance(b)
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)


def check_themes() -> list[str]:
    """WCAG contrast audit for every text/background pairing the layouts use. Returns problems."""
    bad = []
    for name, t in THEMES.items():
        pairs = [
            ("ink on bg", t["ink"], t["bg"], 7), ("ink on tint", t["ink"], t["tint"], 7),
            ("muted on bg", t["muted"], t["bg"], 4.5), ("muted on tint", t["muted"], t["tint"], 4.5),
            ("on_deep on deep", t["on_deep"], t["deep"], 7), ("accent on deep", t["accent"], t["deep"], 4.5),
            ("deep on accent", t["deep"], t["accent"], 4.5), ("mid on bg (large/label text)", t["mid"], t["bg"], 4.5),
            ("on_deep on mid", t["on_deep"], t["mid"], 4.5),
        ]
        for label, fg, bg, need in pairs:
            r = contrast(fg, bg)
            if r < need:
                bad.append(f"{name}: {label} {r:.2f} < {need}")
    return bad


# --------------------------------------------------------------------------------------------------
# text helpers

_HY = re.compile(r"(?<![\w])([\w’']+(?:[-‑–][\w’']+)+)(?![\w])")


def esc(text: str) -> str:
    """HTML-escape and keep hyphenated words / numbers+units together (never break mid-hyphen)."""
    t = html.escape(text, quote=True)
    t = _HY.sub(lambda m: f'<span class="nb">{m.group(1)}</span>', t)
    return t


def esc_plain(text: str) -> str:
    return html.escape(text, quote=True)


def font_url(name: str) -> str:
    return (FONTS_DIR / name).resolve().as_uri()


def font_faces() -> str:
    faces = []

    def face(family: str, file: str, weight: str, style: str = "normal") -> None:
        faces.append(
            f'@font-face{{font-family:"{family}";src:url("{font_url(file)}") format("truetype");'
            f"font-weight:{weight};font-style:{style};font-display:block}}"
        )
    face("Playfair Display", "PlayfairDisplay-VariableFont_wght.ttf", "400 900")
    face("Playfair Display", "PlayfairDisplay-Italic-VariableFont_wght.ttf", "400 900", "italic")
    for w, n in ((400, "Regular"), (500, "Medium"), (600, "SemiBold"), (700, "Bold"), (800, "ExtraBold"), (900, "Black")):
        face("Poppins", f"Poppins-{n}.ttf", str(w))
    face("Inter", "Inter-VariableFont_opsz,wght.ttf", "100 900")
    face("Inter", "Inter-Italic-VariableFont_opsz,wght.ttf", "100 900", "italic")
    return "\n".join(faces)


def theme_vars(theme: str) -> str:
    t = THEMES[theme]
    return ";".join(f"--{k.replace('_', '-')}:{v}" for k, v in t.items())


_GRAIN = (
    "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'>"
    "<filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/>"
    "<feColorMatrix values='0 0 0 0 0.25  0 0 0 0 0.18  0 0 0 0 0.16  0 0 0 0.55 0'/></filter>"
    "<rect width='100%' height='100%' filter='url(%23n)'/></svg>"
)

BASE_CSS = f"""
{font_faces()}
*{{box-sizing:border-box;margin:0;padding:0}}
html,body{{width:{W}px;height:{H}px;overflow:hidden;background:var(--bg)}}
.pin{{position:relative;width:{W}px;height:{H}px;overflow:hidden;background:var(--bg);color:var(--ink);
  font-family:"{FONTS['body']}",sans-serif;hyphens:none;-webkit-hyphens:none;overflow-wrap:normal;word-break:normal}}
.nb{{white-space:nowrap}}
.ttl{{padding-bottom:.1em}}
.grain{{position:absolute;inset:0;z-index:50;pointer-events:none;opacity:.07;mix-blend-mode:multiply;
  background-image:url("{_GRAIN}");background-size:240px 240px}}
.stage{{position:absolute;left:{PAD_X}px;right:{PAD_X}px;top:{TOP}px;bottom:{STAGE_BOTTOM}px;z-index:10;
  display:flex;flex-direction:column;min-height:0}}
.toprow{{display:flex;justify-content:space-between;align-items:center;height:46px;flex:0 0 46px}}
.chip{{font-family:"{FONTS['sans']}",sans-serif;font-weight:600;font-size:19px;letter-spacing:.16em;text-transform:uppercase;
  padding:10px 20px;border-radius:{RADII['chip']}px;color:var(--deep);background:rgba(255,255,255,.72);border:1.5px solid var(--tint);line-height:1}}
.dark .chip{{color:var(--on-deep);background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.28)}}
.serif{{font-family:"{FONTS['serif']}",serif}}
.sans{{font-family:"{FONTS['sans']}",sans-serif}}
.label{{font-family:"{FONTS['sans']}",sans-serif;font-weight:600;font-size:18px;letter-spacing:.16em;text-transform:uppercase}}
/* footer: wordmark + CTA pill, same place on every pin */
.footer{{position:absolute;left:{PAD_X}px;right:{PAD_X}px;bottom:{FOOT_BOTTOM}px;height:{PILL_H}px;z-index:20;
  display:flex;align-items:center;justify-content:space-between}}
.brand{{display:flex;align-items:center;gap:12px;font-family:"{FONTS['sans']}",sans-serif;font-weight:500;font-size:29px;
  letter-spacing:.005em;color:var(--deep);line-height:1}}
.brand svg{{display:block;flex:0 0 auto}}
.cta{{display:inline-flex;align-items:center;font-family:"{FONTS['sans']}",sans-serif;font-weight:600;font-size:27px;line-height:1;
  height:{PILL_H}px;padding:0 34px;border-radius:{RADII['pill']}px;background:var(--deep);color:var(--on-deep);white-space:nowrap}}
.dark .brand{{color:var(--on-deep)}}
.dark .cta{{background:var(--accent);color:var(--deep)}}
"""


def droplet_svg(fill: str, size: int = 34) -> str:
    return (
        f'<svg width="{int(size*0.72)}" height="{size}" viewBox="0 0 24 33" aria-hidden="true">'
        f'<path d="M12 1.5C12 1.5 3 14 3 21a9 9 0 0 0 18 0C21 14 12 1.5 12 1.5z" fill="{fill}"/>'
        f'<path d="M9 21c0-2.4 2.1-3.9 3.6-4.5" fill="none" stroke="#FFF9F5" stroke-width="1.8" stroke-linecap="round"/></svg>'
    )


def footer_html(cta: str, dark: bool) -> str:
    icon_fill = "var(--accent)" if dark else "var(--mid)"
    return (
        f'<div class="footer"><div class="brand" data-qa="wordmark">{droplet_svg(icon_fill)}<span>glowguide.love</span></div>'
        f'<div class="cta" data-qa="cta">{esc_plain(cta)}</div></div>'
    )


def chip_html(text: str) -> str:
    return f'<div class="chip" data-qa="chip">{esc_plain(text)}</div>'


FIT_QA_SCRIPT = f"""
<script>
(function(){{
  function textBox(el){{var r=document.createRange();r.selectNodeContents(el);return r.getBoundingClientRect();}}
  function over(el){{
    var cs=getComputedStyle(el),fs=parseFloat(cs.fontSize),mh=parseFloat(cs.maxHeight);
    var pr=parseFloat(cs.paddingRight)||0,pl=parseFloat(cs.paddingLeft)||0;
    var nowrap=cs.whiteSpace==='nowrap'||cs.whiteSpace==='pre';
    var h=el.scrollHeight>el.clientHeight+1;
    if(h&&!isNaN(mh)&&el.clientHeight<mh-1&&el.scrollHeight<=el.clientHeight+fs*0.35)h=false;
    var w;
    if(nowrap){{
      var tb=textBox(el),box=el.getBoundingClientRect(),avail=el.clientWidth-pl-pr;
      w=tb.width>avail-8||tb.right>box.right-pr-4;
    }}else{{
      w=el.scrollWidth>el.clientWidth+1;
    }}
    return h||w;}}
  function fit(el){{
    var size=parseFloat(getComputedStyle(el).fontSize),min=parseFloat(el.getAttribute('data-min')||'20'),g=0;
    while(g++<200&&size>min&&over(el)){{size-=2;el.style.fontSize=size+'px';}}
    if(over(el)&&size>min){{size=Math.max(min,size-1);el.style.fontSize=size+'px';}}
    el.setAttribute('data-fs',Math.round(parseFloat(getComputedStyle(el).fontSize)));
  }}
  function run(){{
    document.querySelectorAll('[data-fit]').forEach(fit);
    var issues=[],items=Array.prototype.slice.call(document.querySelectorAll('[data-qa]'));
    var rects=items.map(function(el){{var r=document.createRange();r.selectNodeContents(el);var b=r.getBoundingClientRect();
      return {{n:el.getAttribute('data-qa'),el:el,l:b.left,t:b.top,r:b.right,b:b.bottom}};}});
    rects.forEach(function(a){{
      if(a.r-a.l<1)return;
      if(a.l<{PAD_X-6}||a.r>{W-PAD_X+6}||a.t<{TOP-6}||a.b>{H-FOOT_BOTTOM+6})issues.push('bounds:'+a.n);
      if(over(a.el)&&a.el.hasAttribute('data-fit'))issues.push('overflow:'+a.n);
    }});
    for(var i=0;i<rects.length;i++)for(var j=i+1;j<rects.length;j++){{
      var a=rects[i],b=rects[j];
      if(a.el.contains(b.el)||b.el.contains(a.el)||a.el.hasAttribute('data-noov')||b.el.hasAttribute('data-noov'))continue;
      var ox=Math.min(a.r,b.r)-Math.max(a.l,b.l),oy=Math.min(a.b,b.b)-Math.max(a.t,b.t);
      if(ox>3&&oy>3)issues.push('overlap:'+a.n+'|'+b.n);
    }}
    document.documentElement.setAttribute('data-qa-issues',JSON.stringify(issues));
    document.documentElement.setAttribute('data-ready','1');
  }}
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(run);else run();
}})();
</script>
"""


def doc(theme: str, css: str, body: str, dark: bool = False) -> str:
    return (
        f'<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><style>{BASE_CSS}{css}</style></head>'
        f'<body><div class="pin{" dark" if dark else ""}" style="{theme_vars(theme)}">{body}<div class="grain"></div></div>'
        f"{FIT_QA_SCRIPT}</body></html>"
    )


if __name__ == "__main__":
    problems = check_themes()
    print("brand check:", "OK" if not problems else "\n  ".join(problems))
