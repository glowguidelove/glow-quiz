"""The layout library. Each layout is  render(spec) -> full HTML  and uses ONLY brand.py tokens
(theme variables, fonts, footer, chip, radii, grain) so every layout reads as GlowGuide.
"""
from __future__ import annotations

from brand import chip_html, doc, esc, esc_plain, footer_html
from content import PinSpec

# ---------------------------------------------------------------------------------- line-art (drawn in code)
_S = 'fill="none" stroke="var(--mid)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"'


def _drop(cx: float, cy: float, s: float = 1.0) -> str:
    w, h = 34 * s, 50 * s
    x, y = cx - w / 2, cy - h / 2
    return (f'<path d="M{cx} {y} C{cx} {y},{x} {y + h * .48},{x} {y + h * .68} A{w / 2} {w / 2} 0 1 0 {x + w} {y + h * .68} '
            f'C{x + w} {y + h * .48},{cx} {y},{cx} {y}Z" {_S}/>')


def art_svg(kind: str, w: int = 300, h: int = 360) -> str:
    g = {
        "jar": '<rect x="70" y="150" width="160" height="40" rx="10"/><path d="M62 190h176a8 8 0 0 1 8 8v90a34 34 0 0 1-34 34H88a34 34 0 0 1-34-34v-90a8 8 0 0 1 8-8z"/><path d="M100 250h100"/>'
               + _drop(230, 84, 1.2) + _drop(72, 112, .8),
        "dropper": '<rect x="128" y="34" width="44" height="76" rx="22"/><rect x="108" y="110" width="84" height="26" rx="6"/><rect x="122" y="136" width="56" height="22" rx="4"/>'
                   '<rect x="92" y="158" width="116" height="176" rx="30"/><path d="M120 236h60M120 260h40"/>' + _drop(250, 150, 1.0) + _drop(52, 210, .75),
        "pump": '<path d="M112 52h82a6 6 0 0 1 0 12h-82z"/><rect x="146" y="64" width="16" height="56" rx="4"/><rect x="122" y="120" width="64" height="26" rx="6"/>'
                '<rect x="98" y="146" width="112" height="190" rx="32"/><path d="M126 232h56"/><circle cx="246" cy="118" r="20"/><circle cx="262" cy="172" r="11"/><circle cx="56" cy="130" r="13"/>',
        "tube": '<path d="M104 72h92l-8 206h-76z"/><path d="M104 72l-8-18h108l-8 18"/><rect x="116" y="278" width="68" height="52" rx="10"/><path d="M124 150h52M126 176h40"/>' + _drop(240, 120, 1.0) + _drop(60, 170, .7),
        "sun": '<circle cx="190" cy="104" r="44"/>' + ''.join(
            f'<path d="M{190 + 62 * c} {104 + 62 * s}L{190 + 82 * c} {104 + 82 * s}"/>' for c, s in
            ((1, 0), (.707, .707), (0, 1), (-.707, .707), (-1, 0), (-.707, -.707), (0, -1), (.707, -.707)))
               + '<path d="M70 190h92l-8 130h-76z"/><path d="M70 190l-6-14h104l-6 14"/><rect x="82" y="320" width="68" height="28" rx="8" transform="translate(0 -2)"/><path d="M84 244h60"/>',
        "toner": '<rect x="124" y="30" width="52" height="34" rx="8"/><rect x="132" y="64" width="36" height="52" rx="6"/><path d="M132 116c-30 8-42 26-42 52v128a38 38 0 0 0 38 38h44a38 38 0 0 0 38-38V168c0-26-12-44-42-52z"/>'
                 '<circle cx="150" cy="236" r="34"/>' + _drop(252, 96, .9) + _drop(54, 150, .7),
    }
    return (f'<svg class="art" viewBox="0 0 300 360" width="{w}" height="{h}" aria-hidden="true"><g {_S}>'
            f'{g.get(kind, g["dropper"])}</g></svg>')


def blob_css() -> str:
    return """
.blob{position:absolute;z-index:1;filter:blur(46px);pointer-events:none}
"""


def lis(items: list[str], cls: str = "") -> str:
    return "".join(f'<li class="{cls}"><span>{esc(i)}</span></li>' for i in items)


def title_el(spec: PinSpec, max_h: int, min_fs: int = 44, tag: str = "h1", extra: str = "", cls: str = "serif") -> str:
    return f'<{tag} class="{cls} ttl {extra}" data-fit data-min="{min_fs}" data-qa="title" style="max-height:{max_h}px">{esc(spec.title)}</{tag}>'


def sub_el(spec: PinSpec, max_h: int, cls: str = "sub", text: str | None = None) -> str:
    t = spec.subtitle if text is None else text
    return f'<p class="{cls}" data-fit data-min="20" data-qa="sub" style="max-height:{max_h}px">{esc(t)}</p>' if t else ""


def hl_title(spec: PinSpec) -> str:
    import re
    t, w = spec.title, spec.highlight
    if w:
        m = re.search(re.escape(w), t, re.I)
        if m:
            return esc(t[:m.start()]) + f'<span class="hl">{esc(t[m.start():m.end()])}</span>' + esc(t[m.end():])
    return esc(t)


# ======================================================================================== SOFT  (A evolved)
SOFT_CSS = blob_css() + """
.bg{position:absolute;inset:0;background:radial-gradient(900px 640px at 12% -4%,var(--tint) 0%,transparent 62%),
  radial-gradient(760px 760px at 108% 18%,var(--tint2) 0%,transparent 58%),linear-gradient(180deg,var(--tint) 0%,var(--bg) 46%,var(--bg) 100%)}
.b1{width:560px;height:480px;left:-190px;top:300px;background:var(--tint);border-radius:62% 38% 48% 52%/44% 56% 44% 56%;opacity:.8}
.b2{width:420px;height:420px;right:-130px;bottom:420px;background:var(--tint2);border-radius:40% 60% 55% 45%/55% 40% 60% 45%;opacity:.9}
.ttl{margin-top:34px;font-weight:700;font-size:116px;line-height:1.03;letter-spacing:-.03em;color:var(--ink);max-width:700px;overflow:hidden;text-wrap:balance}
.sub{margin-top:22px;font-family:Inter,sans-serif;font-weight:500;font-size:32px;line-height:1.35;color:var(--muted);max-width:520px;overflow:hidden;text-wrap:pretty}
.win{position:absolute;right:0;top:500px;width:300px;height:360px;z-index:2;border-radius:150px 150px 30px 30px;
  background:linear-gradient(180deg,rgba(255,255,255,.75),rgba(255,255,255,.35));border:2px solid var(--tint);display:flex;align-items:center;justify-content:center}
.win .art{width:250px;height:300px}
.card{margin-top:auto;position:relative;z-index:3;background:rgba(255,252,249,.88);border:1.5px solid var(--tint);border-radius:36px;padding:30px 34px 28px}
.card .label{color:var(--mid);margin-bottom:16px}
.card ul{list-style:none;display:flex;flex-direction:column;gap:14px;font-size:30px;max-height:318px;overflow:hidden}
.card li{display:flex;gap:16px;align-items:flex-start;font-family:Inter,sans-serif;font-weight:500;line-height:1.28;color:var(--ink)}
.card li::before{content:"";flex:0 0 .9em;height:.9em;margin-top:.12em;border-radius:50%;background:var(--mid) url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'><path d='M4 8.5l2.6 2.6L12 5.6' fill='none' stroke='white' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/></svg>") center/80% no-repeat}
"""


def render_soft(s: PinSpec) -> str:
    items = (s.bullets or [])[:4]
    body = f"""<div class="bg"></div><div class="blob b1"></div><div class="blob b2"></div>
<div class="stage"><div class="toprow">{chip_html(s.eyebrow)}</div>
{title_el(s, 380, 52)}{sub_el(s, 150)}
<div class="win">{art_svg(s.art)}</div>
<div class="card"><div class="label" data-qa="cardlabel">{esc_plain(s.list_label)}</div>
<ul data-fit data-min="20" data-qa="list">{lis(items)}</ul></div></div>{footer_html(s.cta, False)}"""
    return doc(s.theme, SOFT_CSS, body)


# ======================================================================================== BOLD  (B evolved)
BOLD_CSS = """
.block{position:absolute;left:0;top:0;width:1000px;height:864px;z-index:1;border-radius:0 0 76px 76px;
  background:linear-gradient(160deg,var(--deep) 0%,var(--deep) 38%,var(--mid) 150%);overflow:hidden}
.block::after{content:"";position:absolute;width:560px;height:560px;right:-190px;top:300px;border-radius:46% 54% 50% 50%/52% 40% 60% 48%;background:rgba(255,255,255,.07)}
.chip.dk{color:var(--on-deep);background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.3)}
.hero{flex:0 0 718px;display:flex;flex-direction:column;min-height:0}
.ttl{margin-top:34px;font-weight:800;font-size:128px;line-height:1.1;letter-spacing:-.045em;color:var(--on-deep);max-width:780px;overflow:hidden;text-wrap:balance}
.hl{background:var(--accent);color:var(--deep);padding:.02em .14em .07em;border-radius:12px;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.sub{margin-top:24px;font-family:Inter,sans-serif;font-weight:500;font-size:32px;line-height:1.35;color:var(--on-deep);opacity:.94;max-width:640px;overflow:hidden;text-wrap:pretty}
.badge{position:absolute;right:0;top:646px;width:196px;height:196px;border-radius:50%;background:var(--accent);color:var(--deep);z-index:5;
  display:flex;flex-direction:column;align-items:center;justify-content:center;border:8px solid var(--bg);box-shadow:0 12px 30px rgba(0,0,0,.16)}
.badge .n{font-family:Poppins,sans-serif;font-weight:800;font-size:84px;line-height:.85;letter-spacing:-.05em}
.badge .u{font-family:Poppins,sans-serif;font-weight:700;font-size:21px;letter-spacing:.12em;text-transform:uppercase;margin-top:8px}
.beats{list-style:none;margin-top:24px;flex:1;min-height:0;max-width:720px;display:flex;flex-direction:column;justify-content:space-evenly;font-size:34px;overflow:hidden}
.beats li{flex:0 1 auto;padding:16px 0;display:flex;gap:18px;align-items:center;font-family:Inter,sans-serif;font-weight:500;line-height:1.26;color:var(--ink);border-bottom:2px dashed var(--tint)}
.beats li:last-child{border-bottom:none}
.beats li .n{flex:0 0 2.1em;font-family:Poppins,sans-serif;font-weight:700;font-size:.66em;letter-spacing:.06em;color:var(--mid)}
"""


def _badge_parts(badge: str) -> tuple[str, str]:
    import re
    m = re.match(r"\s*(\d+)\s*(.*)$", badge or "")
    return (m.group(1), m.group(2)) if m else ((badge or "").split(" ")[0], " ".join((badge or "").split(" ")[1:]))


def render_bold(s: PinSpec) -> str:
    n, u = _badge_parts(s.badge)
    beats = (s.beats or s.bullets)[:4]
    lst = "".join(f'<li><span class="n">{i + 1:02d}</span><span>{esc(b)}</span></li>' for i, b in enumerate(beats))
    body = f"""<div class="block"></div>
<div class="stage"><div class="toprow"><div class="chip dk" data-qa="chip">{esc_plain(s.eyebrow)}</div></div>
<div class="hero"><h1 class="sans ttl" data-fit data-min="56" data-qa="title" style="max-height:470px">{hl_title(s)}</h1>{sub_el(s, 150)}</div>
<div class="badge"><div class="n">{esc_plain(n)}</div><div class="u">{esc_plain(u)}</div></div>
<ul class="beats" data-fit data-min="20" data-qa="list">{lst}</ul></div>{footer_html(s.cta, False)}"""
    return doc(s.theme, BOLD_CSS, body)


# ======================================================================================== CHECKLIST  (C evolved)
CHECK_CSS = """
.band{position:absolute;left:0;top:0;right:0;height:18px;background:linear-gradient(90deg,var(--deep),var(--mid),var(--accent));z-index:3}
.wash{position:absolute;inset:0;background:radial-gradient(800px 500px at 100% 0%,var(--tint2) 0%,transparent 60%),radial-gradient(700px 600px at 0% 100%,var(--tint) 0%,transparent 60%)}
.save{font-family:Poppins,sans-serif;font-weight:600;font-size:18px;letter-spacing:.14em;text-transform:uppercase;color:var(--mid);display:flex;align-items:center;gap:10px}
.save svg{width:20px;height:26px}
.ttl{margin-top:28px;font-weight:700;font-size:84px;line-height:1.05;letter-spacing:-.025em;color:var(--ink);overflow:hidden;text-wrap:balance;max-width:820px}
.sub{margin-top:14px;font-family:Inter,sans-serif;font-weight:500;font-size:28px;line-height:1.32;color:var(--muted);max-width:780px;overflow:hidden}
.sheet{margin-top:26px;flex:1;min-height:0;background:#fff;border:1.5px solid var(--tint);border-radius:36px;padding:28px 34px 22px;display:flex;flex-direction:column;
  box-shadow:0 14px 34px rgba(60,30,30,.06)}
.sheet .label{color:var(--mid);margin-bottom:6px}
.rows{flex:1;min-height:0;display:flex;flex-direction:column;overflow:hidden;font-size:40px}
.glabel{font-family:Poppins,sans-serif;font-weight:700;font-size:.56em;letter-spacing:.1em;text-transform:uppercase;color:var(--deep);margin:.5em 0 .1em}
.row{flex:1 1 auto;max-height:6em;display:grid;grid-template-columns:1.5em .95em 1fr;gap:.34em;align-items:center;border-bottom:2px dashed var(--tint)}
.row:last-child{border-bottom:none}
.row .n{font-family:Poppins,sans-serif;font-weight:800;font-size:1.05em;color:var(--mid);letter-spacing:-.04em}
.row .bx{width:.78em;height:.78em;border:3px solid var(--mid);border-radius:.18em}
.row .t{font-family:Inter,sans-serif;font-weight:500;line-height:1.24;color:var(--ink);text-wrap:pretty}
"""

_BOOKMARK = '<svg viewBox="0 0 20 26" aria-hidden="true"><path d="M2 1h16v24l-8-6-8 6z" fill="none" stroke="var(--mid)" stroke-width="2.4" stroke-linejoin="round"/></svg>'


def render_checklist(s: PinSpec) -> str:
    groups = s.groups or [("", s.bullets)]
    rows, n = [], 1
    for label, items in groups:
        if label and len(groups) > 1:
            rows.append(f'<div class="glabel">{esc_plain(label)}</div>')
        for it in items:
            rows.append(f'<div class="row"><span class="n">{n}</span><span class="bx"></span><span class="t">{esc(it)}</span></div>')
            n += 1
    sheet_label = groups[0][0] if len(groups) == 1 and groups[0][0] else "Save this"
    body = f"""<div class="wash"></div><div class="band"></div>
<div class="stage"><div class="toprow">{chip_html(s.eyebrow)}<div class="save">{_BOOKMARK}Save this</div></div>
{title_el(s, 214, 48, extra="")}{sub_el(s, 84)}
<div class="sheet"><div class="label" data-qa="sheetlabel">{esc_plain(sheet_label if sheet_label != "Save this" else s.list_label)}</div>
<div class="rows" data-fit data-min="22" data-qa="rows">{''.join(rows)}</div></div></div>{footer_html(s.cta, False)}"""
    return doc(s.theme, CHECK_CSS, body)


# ======================================================================================== VERSUS (dupe / compare / pair)
VS_CSS = """
.wash{position:absolute;inset:0;background:radial-gradient(800px 520px at 0% 0%,var(--tint) 0%,transparent 62%),radial-gradient(700px 500px at 100% 100%,var(--tint2) 0%,transparent 60%)}
.ttl{margin-top:26px;font-weight:700;font-size:86px;line-height:1.04;letter-spacing:-.028em;color:var(--ink);overflow:hidden;text-wrap:balance;max-width:850px}
.mid{margin-top:26px;flex:1;min-height:0;display:flex;flex-direction:column}
.panels{position:relative;margin:auto 0;flex:0 0 auto;min-height:760px;display:flex}
.mid .verdict:first-of-type{margin-top:22px}
.pnl{flex:1 1 0;min-width:0;padding:36px 30px 34px;display:flex;flex-direction:column;overflow:hidden;justify-content:flex-start}
.pnl.l{padding-right:62px}.pnl.r{padding-left:62px}
.pnl.l{background:var(--deep);color:var(--on-deep);border-radius:36px 0 0 36px}
.pnl.r{background:var(--tint);color:var(--ink);border-radius:0 36px 36px 0;border:2px solid var(--tint);border-left:none}
.pnl .label{opacity:.82;margin-bottom:14px;font-size:17px}
.pnl.l .label{color:var(--accent);opacity:1}.pnl.r .label{color:var(--mid);opacity:1}
.nm{font-family:"Playfair Display",serif;font-weight:700;font-size:60px;line-height:1.04;letter-spacing:-.02em;overflow:hidden;text-wrap:balance;max-height:200px}
.tier{margin-top:22px;font-family:Poppins,sans-serif;font-weight:800;font-size:60px;letter-spacing:.02em;line-height:1}
.tier .off{opacity:.24}.pnl.l .tier{color:var(--accent)}.pnl.r .tier{color:var(--mid)}
.tcap{font-family:Poppins,sans-serif;font-weight:600;font-size:15px;letter-spacing:.16em;text-transform:uppercase;opacity:.8;margin-top:6px}
.pts{list-style:none;margin-top:auto;padding-top:26px;display:flex;flex-direction:column;gap:14px;font-size:30px;overflow:hidden;max-height:300px}
.pts li{font-family:Inter,sans-serif;font-weight:500;line-height:1.28;padding-left:.95em;position:relative;text-wrap:pretty}
.pts li::before{content:"";position:absolute;left:0;top:.5em;width:.46em;height:.46em;border-radius:50%;background:currentColor;opacity:.7}
.swaps{list-style:none;margin-top:22px;display:flex;flex-direction:column;gap:14px;overflow:hidden;font-size:28px;max-height:470px}
.swaps li{background:rgba(255,255,255,.72);border-radius:22px;padding:14px 18px}
.swaps b{display:block;font-family:Poppins,sans-serif;font-weight:600;font-size:1em;line-height:1.2;color:var(--deep)}
.swaps i{display:block;font-style:normal;font-family:Inter,sans-serif;font-weight:500;font-size:.8em;line-height:1.25;color:var(--muted);margin-top:4px}
.vs{position:absolute;left:50%;top:50%;margin-top:-52px;transform:translateX(-50%);width:104px;height:104px;border-radius:50%;background:var(--accent);color:var(--deep);
  border:8px solid var(--bg);display:flex;align-items:center;justify-content:center;font-family:Poppins,sans-serif;font-weight:800;font-size:34px;z-index:5;box-shadow:0 10px 24px rgba(0,0,0,.14)}
.verdict{margin-top:22px;background:var(--accent);color:var(--deep);border-radius:36px;padding:22px 30px;display:flex;align-items:center;gap:18px}
.verdict .vt{font-family:Poppins,sans-serif;font-weight:800;font-size:34px;line-height:1.1}
.verdict .vi{flex:0 0 52px;height:52px;border-radius:50%;background:var(--deep);color:var(--accent);display:flex;align-items:center;justify-content:center;font-family:Poppins,sans-serif;font-weight:800;font-size:30px}
.reason{margin-top:26px;font-family:Inter,sans-serif;font-weight:500;font-size:32px;line-height:1.34;color:var(--ink);overflow:hidden;text-wrap:pretty}
.tip{margin-top:18px;font-family:Inter,sans-serif;font-weight:500;font-size:28px;line-height:1.32;color:var(--muted);overflow:hidden}
.tip b{font-family:Poppins,sans-serif;font-weight:700;letter-spacing:.1em;font-size:.72em;text-transform:uppercase;color:var(--mid);margin-right:8px}
.mid.pair{justify-content:flex-start;gap:0}
.mid.pair .panels{flex:1 1 auto;min-height:0;margin:0}
.pnl.pair-side{justify-content:center;gap:22px;padding:44px 36px 40px}
.pnl.l.pair-side{padding-right:78px}.pnl.r.pair-side{padding-left:78px}
.pnl.pair-side .nm{font-size:72px;max-height:160px;line-height:1.02;white-space:nowrap;overflow:hidden}
.cat-lg{align-self:flex-start;font-family:Poppins,sans-serif;font-weight:700;font-size:26px;letter-spacing:.08em;text-transform:uppercase;padding:12px 22px;border-radius:999px;line-height:1}
.pnl.l .cat-lg{background:var(--accent);color:var(--deep)}
.pnl.r .cat-lg{background:var(--deep);color:var(--on-deep)}
.mid.pair .verdict{margin-top:22px;padding:24px 30px}
.mid.pair .verdict .vt{font-size:38px}
.mid.pair .reason{margin-top:22px;font-size:34px}
.mid.pair .tip{margin-top:16px;font-size:29px}
"""


def _tier_html(t: int) -> str:
    return "".join(f'<span class="{"on" if i < t else "off"}">$</span>' for i in range(4))


def render_versus(s: PinSpec) -> str:
    v = s.versus
    mode = v["mode"]
    L, R = v["left"], v["right"]
    vs_text = "+" if mode == "pair" else "VS"
    if mode == "dupe":
        left = f"""<div class="pnl l"><div class="label" data-qa="l-label">{esc_plain(L['label'])}</div>
<div class="nm" data-fit data-min="30" data-qa="l-name">{esc(L['name'])}</div>
<div class="tier" data-qa="l-tier">{_tier_html(L['tier'])}</div><div class="tcap">price tier</div>
<ul class="pts" data-fit data-min="18" data-qa="l-pts">{lis(L['points'][:3])}</ul></div>"""
        items = "".join(f"<li><b>{esc(i['name'])}</b>{('<i>' + esc(i['tag']) + '</i>') if i.get('tag') else ''}</li>" for i in R["items"][:3])
        right = f"""<div class="pnl r"><div class="label" data-qa="r-label">{esc_plain(R['label'])}</div>
<div class="tier" data-qa="r-tier" style="margin-top:0">{_tier_html(R['tier'])}</div><div class="tcap">price tier</div>
<ul class="swaps" data-fit data-min="16" data-qa="r-swaps">{items}</ul></div>"""
        panels_style = ""
    else:
        def side(side_cls: str, d: dict, lab: str) -> str:
            pts = [p for p in d["points"] if p][:3]
            plabel = "When to pick it" if pts and all(p.lower().startswith("if ") for p in pts) else "At a glance"
            lst = f'<ul class="pts" data-fit data-min="18" data-qa="{side_cls}-pts" style="margin-top:{'6px' if mode == 'compare' else 'auto'};padding-top:{'12px' if mode == 'compare' else '26px'}">{lis(pts)}</ul>' if pts else ""
            return f"""<div class="pnl {side_cls}"><div class="label" data-qa="{side_cls}-label">{esc_plain(lab)}</div>
<div class="nm" data-fit data-min="30" data-qa="{side_cls}-name">{esc(d['name'])}</div>
{('<div class="tcap" style="margin-top:auto;padding-top:22px;font-size:16px">' + plabel + '</div>') if (pts and mode == 'compare') else ''}{lst}</div>"""
        if mode == "pair":
            def pair_side(side_cls: str, d: dict) -> str:
                cat = next((x for x in d.get("points") or [] if x), "")
                chip = f'<div class="cat-lg" data-qa="{side_cls}-cat">{esc_plain(cat)}</div>' if cat else ""
                return (f'<div class="pnl {side_cls} pair-side"><div class="label" data-qa="{side_cls}-label">Ingredient</div>'
                        f'<div class="nm" data-fit data-min="36" data-qa="{side_cls}-name">{esc(d["name"])}</div>{chip}</div>')
            left, right = pair_side("l", L), pair_side("r", R)
            panels_style = ""
        else:
            left = side("l", L, "Option A")
            right = side("r", R, "Option B")
            panels_style = ""
    extra = ""
    if mode == "pair":
        icon = {"fine": "✓", "caution": "!", "avoid": "✕"}[v["verdict"]]
        extra = f"""<div class="verdict" data-qa="verdict"><div class="vi">{icon}</div><div class="vt">{esc_plain(v['verdict_label'])}</div></div>
<p class="reason" data-fit data-min="20" data-qa="reason" style="max-height:200px">{esc(v['reason'])}</p>
{('<p class="tip" data-fit data-min="18" data-qa="tip" style="max-height:112px"><b>Tip</b>' + esc(v['tip']) + '</p>') if v.get('tip') else ''}"""
    sub = ""
    body = f"""<div class="wash"></div>
<div class="stage"><div class="toprow">{chip_html(s.eyebrow)}</div>
{title_el(s, 236 if mode != 'pair' else 190, 44)}{sub}
<div class="mid{" pair" if mode == "pair" else ""}"><div class="panels"{panels_style}>{left}{right}<div class="vs">{vs_text}</div></div>{extra}</div></div>{footer_html(s.cta, False)}"""
    return doc(s.theme, VS_CSS, body)


# ======================================================================================== MYTH vs FACT
MF_CSS = """
.wash{position:absolute;inset:0;background:radial-gradient(800px 520px at 100% 0%,var(--tint2) 0%,transparent 62%),radial-gradient(700px 600px at 0% 100%,var(--tint) 0%,transparent 60%)}
.ttl{margin-top:24px;font-weight:700;font-size:64px;line-height:1.06;letter-spacing:-.02em;color:var(--ink);overflow:hidden;text-wrap:balance;max-width:850px}
.stack{margin-top:26px;flex:1;min-height:0;display:flex;flex-direction:column;position:relative}
.p{padding:32px 38px;display:flex;flex-direction:column;justify-content:center;min-height:0;overflow:hidden;position:relative}
.p.m{flex:1 1 0;background:var(--tint);border-radius:36px 36px 0 0;border:2px solid var(--tint);border-bottom:none}
.p.f{flex:1.2 1 0;background:var(--deep);color:var(--on-deep);border-radius:0 0 36px 36px}
.tag{align-self:flex-start;font-family:Poppins,sans-serif;font-weight:800;font-size:22px;letter-spacing:.2em;padding:10px 20px;border-radius:999px;margin-bottom:18px;display:flex;gap:10px;align-items:center}
.m .tag{background:var(--deep);color:var(--on-deep)}.f .tag{background:var(--accent);color:var(--deep)}
.mt{font-family:"Playfair Display",serif;font-style:italic;font-weight:600;font-size:88px;line-height:1.1;letter-spacing:-.02em;color:var(--ink);overflow:hidden;
  text-decoration:line-through;text-decoration-color:var(--mid);text-decoration-thickness:5px;text-wrap:balance}
.ft{font-family:"Playfair Display",serif;font-weight:600;font-size:66px;line-height:1.16;letter-spacing:-.012em;color:var(--on-deep);overflow:hidden;text-wrap:pretty}
.arrow{position:absolute;left:50%;top:var(--ay,44%);transform:translate(-50%,-50%);width:84px;height:84px;border-radius:50%;background:var(--accent);color:var(--deep);border:8px solid var(--bg);
  display:flex;align-items:center;justify-content:center;font-family:Poppins,sans-serif;font-weight:800;font-size:34px;z-index:5}
"""


def render_mythfact(s: PinSpec) -> str:
    m = s.myth
    body = f"""<div class="wash"></div>
<div class="stack-wrap"></div>
<div class="stage"><div class="toprow">{chip_html(s.eyebrow)}</div>
{title_el(s, 160, 40)}
<div class="stack"><div class="p m"><div class="tag" data-qa="mtag">✕&nbsp;MYTH</div><div class="mt" data-fit data-min="30" data-qa="myth" style="max-height:300px">{esc(m['myth'] + ('' if m['myth'].endswith(('.', '?')) else ''))}</div></div>
<div class="arrow">↓</div>
<div class="p f"><div class="tag" data-qa="ftag">✓&nbsp;FACT</div><div class="ft" data-fit data-min="26" data-qa="fact" style="max-height:340px">{esc(m['fact'])}</div></div></div></div>{footer_html(s.cta, False)}"""
    return doc(s.theme, MF_CSS, body)


# ======================================================================================== STAT (big number)
STAT_CSS = """
.pin{background:var(--deep)}
.bgs{position:absolute;inset:0;background:radial-gradient(900px 700px at 100% 0%,var(--mid) 0%,transparent 62%),radial-gradient(700px 600px at 0% 100%,rgba(255,255,255,.09) 0%,transparent 60%),var(--deep)}
.ring{position:absolute;right:-220px;top:250px;width:760px;height:760px;border-radius:50%;border:3px solid rgba(255,255,255,.12);z-index:1}
.ring.r2{right:-110px;top:360px;width:540px;height:540px;border-color:rgba(255,255,255,.08)}
.mid{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;padding-bottom:20px}
.kick{color:var(--accent);margin-bottom:8px}
.val{font-family:Poppins,sans-serif;font-weight:800;font-size:380px;line-height:1;letter-spacing:-.06em;color:var(--accent);white-space:nowrap;overflow:visible;width:100%;max-width:856px;max-height:420px;margin-top:6px}
.unit{font-family:"Playfair Display",serif;font-style:italic;font-weight:500;font-size:72px;line-height:1.1;color:var(--on-deep);overflow:hidden;max-width:820px;text-wrap:balance}
.rule{width:96px;height:6px;border-radius:3px;background:var(--accent);margin:34px 0 30px}
.ttl{font-weight:700;font-size:62px;line-height:1.08;letter-spacing:-.02em;color:var(--on-deep);overflow:hidden;max-width:820px;text-wrap:balance}
.ctx{margin-top:36px;border-left:6px solid var(--accent);padding-left:26px;font-family:Inter,sans-serif;font-weight:500;font-size:31px;line-height:1.36;color:var(--on-deep);opacity:.92;overflow:hidden;max-width:780px;text-wrap:pretty}
"""


def render_stat(s: PinSpec) -> str:
    st = s.stat
    vlen = len(st["value"])
    vfs = 380 if vlen <= 4 else 300 if vlen <= 7 else 240
    body = f"""<div class="bgs"></div><div class="ring"></div><div class="ring r2"></div>
<div class="stage"><div class="toprow">{chip_html(s.eyebrow)}</div>
<div class="mid"><div class="label kick" data-qa="kick">By the numbers</div>
<div class="val" data-fit data-min="96" data-qa="value" data-noov style="font-size:{vfs}px">{esc_plain(st['value'])}</div>
<div class="unit" data-fit data-min="30" data-qa="unit" style="max-height:140px">{esc(st['unit'])}</div>
<div class="rule"></div>
{title_el(s, 200, 40)}
{('<p class="ctx" data-fit data-min="20" data-qa="ctx" style="max-height:128px">' + esc(st['context'][:1].upper() + st['context'][1:]) + '</p>') if st.get('context') else ''}</div></div>{footer_html(s.cta, True)}"""
    return doc(s.theme, STAT_CSS, body, dark=True)


# ======================================================================================== SPOTLIGHT (ingredient)
SPOT_CSS = """
.wash{position:absolute;inset:0;background:radial-gradient(900px 640px at 0% 0%,var(--tint) 0%,transparent 62%),radial-gradient(700px 700px at 100% 100%,var(--tint2) 0%,transparent 60%)}
.spec{margin-top:26px;flex:1 1 auto;min-height:0;display:flex;flex-direction:column;justify-content:center;background:linear-gradient(155deg,var(--deep) 0%,var(--mid) 190%);color:var(--on-deep);border-radius:36px;padding:38px 42px 40px;position:relative;overflow:hidden}
.spec::after{content:"";position:absolute;right:-90px;top:-90px;width:300px;height:300px;border-radius:50%;background:rgba(255,255,255,.07)}
.cat{align-self:flex-start;display:inline-block;background:var(--accent);color:var(--deep);font-family:Poppins,sans-serif;font-weight:700;font-size:20px;letter-spacing:.14em;text-transform:uppercase;padding:10px 20px;border-radius:999px}
.ing{margin-top:22px;font-family:"Playfair Display",serif;font-style:italic;font-weight:700;font-size:168px;line-height:1;letter-spacing:-.03em;overflow:hidden;max-height:220px;white-space:nowrap;max-width:100%;padding-right:200px;position:relative;z-index:2}
.does{margin-top:26px;font-family:Inter,sans-serif;font-weight:500;font-size:32px;line-height:1.34;overflow:hidden;max-height:150px;opacity:.95;max-width:520px;text-wrap:pretty;position:relative;z-index:2}
.spec .art{position:absolute;right:18px;bottom:18px;width:200px;height:240px;opacity:.55;z-index:1;pointer-events:none}.spec .art g{stroke:var(--accent)}
.ttl{margin-top:30px;font-weight:700;font-size:58px;line-height:1.08;letter-spacing:-.02em;color:var(--ink);overflow:hidden;text-wrap:balance}
.cols{margin-top:28px;display:flex;gap:20px}
.col{flex:1 1 0;min-width:0;border-radius:30px;padding:24px 26px 26px}
.col.ok{background:var(--tint2);border:2px solid var(--tint)}.col.go{background:#fff;border:2px dashed var(--mid)}
.col .label{color:var(--mid);margin-bottom:16px;font-size:16px}
.chips{display:flex;flex-wrap:wrap;gap:10px;font-size:27px;max-height:236px;overflow:hidden}
.chips span{font-family:Poppins,sans-serif;font-weight:600;line-height:1;padding:.5em .85em;border-radius:999px;background:var(--deep);color:var(--on-deep)}
.col.go .chips span{background:transparent;color:var(--deep);border:2px solid var(--deep)}
"""


def render_spotlight(s: PinSpec) -> str:
    sp = s.spotlight
    cols = []
    if sp["fine"]:
        cols.append(f'<div class="col ok"><div class="label" data-qa="oklabel">Pairs well with</div><div class="chips" data-fit data-min="16" data-qa="okchips">{"".join("<span>" + esc_plain(x) + "</span>" for x in sp["fine"][:4])}</div></div>')
    if sp["care"]:
        cols.append(f'<div class="col go"><div class="label" data-qa="golabel">Go slow with</div><div class="chips" data-fit data-min="16" data-qa="gochips">{"".join("<span>" + esc_plain(x) + "</span>" for x in sp["care"][:4])}</div></div>')
    body = f"""<div class="wash"></div>
<div class="stage"><div class="toprow">{chip_html(s.eyebrow)}<div class="label" style="color:var(--mid)" data-qa="spot">Ingredient spotlight</div></div>
<div class="spec"><span class="cat" data-qa="cat">{esc_plain(sp['category'])}</span>
<div class="ing" data-fit data-min="56" data-qa="ing">{esc(sp['name'])}</div>
<p class="does" data-fit data-min="20" data-qa="does">{esc(sp['does'])}</p>{art_svg(s.art).replace('class="art"', 'class="art" data-qa="art"')}</div>
{title_el(s, 150, 36)}
<div class="cols">{''.join(cols)}</div></div>{footer_html(s.cta, False)}"""
    return doc(s.theme, SPOT_CSS, body)


# ======================================================================================== TIMELINE
TL_CSS = """
.wash{position:absolute;inset:0;background:radial-gradient(800px 560px at 100% 0%,var(--tint2) 0%,transparent 62%),radial-gradient(760px 600px at 0% 100%,var(--tint) 0%,transparent 62%)}
.ttl{margin-top:26px;font-weight:700;font-size:86px;line-height:1.04;letter-spacing:-.028em;color:var(--ink);overflow:hidden;text-wrap:balance;max-width:850px}
.sub{margin-top:14px;font-family:Inter,sans-serif;font-weight:500;font-size:28px;line-height:1.32;color:var(--muted);max-width:780px;overflow:hidden}
.tl{margin-top:26px;flex:1;min-height:0;position:relative;display:flex;flex-direction:column;overflow:hidden;font-size:40px;padding-left:0}
.tl::before{content:"";position:absolute;left:35px;top:44px;bottom:44px;width:5px;border-radius:3px;background:linear-gradient(180deg,var(--deep),var(--tint))}
.it{flex:1 1 auto;max-height:4.8em;display:flex;align-items:center;gap:30px;position:relative}
.node{flex:0 0 76px;height:76px;border-radius:50%;background:var(--deep);color:var(--on-deep);border:7px solid var(--bg);box-shadow:0 0 0 3px var(--tint);display:flex;align-items:center;justify-content:center;
  font-family:Poppins,sans-serif;font-weight:800;font-size:30px;position:relative;z-index:2}
.it:last-child .node{background:var(--accent);color:var(--deep)}
.cnt{flex:1;min-width:0;background:rgba(255,255,255,.82);border:1.5px solid var(--tint);border-radius:26px;padding:.4em .7em;display:flex;align-items:center;justify-content:space-between;gap:20px}
.cnt .tx{min-width:0}
.cnt .lb{font-family:Poppins,sans-serif;font-weight:600;font-size:.46em;letter-spacing:.14em;text-transform:uppercase;color:var(--mid)}
.cnt .nm{font-family:"Playfair Display",serif;font-weight:700;font-size:.9em;line-height:1.1;color:var(--ink);margin-top:.12em;text-wrap:balance}
.cnt .pr{flex:0 0 auto;font-family:Poppins,sans-serif;font-weight:700;font-size:.6em;color:var(--deep);background:var(--tint);border-radius:999px;padding:.35em .8em}
.total{margin-top:16px;flex:0 0 auto;display:flex;justify-content:space-between;align-items:center;background:var(--deep);color:var(--on-deep);border-radius:30px;padding:20px 30px}
.total b{font-family:Poppins,sans-serif;font-weight:800;font-size:44px;color:var(--accent)}
.total span{font-family:Inter,sans-serif;font-weight:500;font-size:26px}
"""


def render_timeline(s: PinSpec) -> str:
    steps = s.timeline
    its = []
    for i, (lab, txt, tag) in enumerate(steps[:5]):
        node = str(i + 1) if lab.lower().startswith(("step",)) or s.kind == "routine" else ("●" if False else str(i + 1))
        its.append(f"""<div class="it"><div class="node">{node}</div><div class="cnt"><div class="tx"><div class="lb">{esc_plain(lab)}</div><div class="nm">{esc(txt)}</div></div>
{('<div class="pr">' + esc_plain(tag) + '</div>') if tag else ''}</div></div>""")
    total = ""
    if s.kind == "routine" and s.stat:
        total = f'<div class="total" data-qa="total"><div><b>{esc_plain(s.stat["value"])}</b></div><span>{esc_plain(s.stat["context"])}</span></div>'
    body = f"""<div class="wash"></div>
<div class="stage"><div class="toprow">{chip_html(s.eyebrow)}</div>{title_el(s, 200, 44)}{sub_el(s, 84)}
<div class="tl" data-fit data-min="20" data-qa="tl">{''.join(its)}</div>{total}</div>{footer_html(s.cta, False)}"""
    return doc(s.theme, TL_CSS, body)


# ======================================================================================== QUESTION hook
Q_CSS = """
.pin{background:var(--deep)}
.bgq{position:absolute;inset:0;background:radial-gradient(900px 700px at 0% 0%,var(--mid) 0%,transparent 60%),radial-gradient(800px 700px at 100% 100%,rgba(255,255,255,.08) 0%,transparent 60%),var(--deep)}
.qm{position:absolute;right:-40px;top:20px;font-family:"Playfair Display",serif;font-weight:900;font-size:1250px;line-height:1;color:var(--on-deep);opacity:.085;z-index:1;pointer-events:none}
.ttl{margin-top:44px;font-weight:700;font-size:124px;line-height:1.04;letter-spacing:-.035em;color:var(--on-deep);overflow:hidden;text-wrap:balance;max-width:820px}
.ans{margin-top:auto;background:var(--bg);color:var(--ink);border-radius:36px;padding:34px 38px 38px;position:relative}
.vchip{display:inline-block;background:var(--accent);color:var(--deep);font-family:Poppins,sans-serif;font-weight:700;font-size:20px;letter-spacing:.14em;text-transform:uppercase;padding:10px 20px;border-radius:999px;margin-bottom:18px}
.at{font-family:Inter,sans-serif;font-weight:600;font-size:38px;line-height:1.28;color:var(--ink);overflow:hidden;max-height:320px;text-wrap:pretty}
"""


def render_question(s: PinSpec) -> str:
    q = s.question
    body = f"""<div class="bgq"></div><div class="qm">?</div>
<div class="stage"><div class="toprow">{chip_html(s.eyebrow)}</div>
{title_el(s, 560, 50)}
<div class="ans"><div class="vchip" data-qa="vchip">{esc_plain(q['chip'])}</div><div class="at" data-fit data-min="22" data-qa="answer">{esc(q['answer'])}</div></div></div>{footer_html(s.cta, True)}"""
    return doc(s.theme, Q_CSS, body, dark=True)


RENDERERS = {"soft": render_soft, "bold": render_bold, "checklist": render_checklist, "versus": render_versus, "mythfact": render_mythfact,
             "stat": render_stat, "spotlight": render_spotlight, "timeline": render_timeline, "question": render_question}
