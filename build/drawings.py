"""Plan, small plan and section, drawn from the numbers of specification v1.0. Units: centimetres."""
P = {"infrared": ("Infrared room", "ห้องอินฟราเรด"), "hot": ("Hot room", "ห้องร้อน"), "passage": ("Passage", "โถง"), "pool": ("Pool", "สระว่ายน้ำ"), "window": ("Window", "หน้าต่าง"),
     "entry": ("Entry", "ทางเข้า"), "title": ("Floor plan of the suite", "ผังห้องซาวน่า"), "sect": ("Section through passage and hot room", "รูปตัดผ่านโถงและห้องร้อน"), "void": ("Space for|wiring and air", "ช่องสำหรับ|สายไฟและท่อลม"), "m": ("m", "ม."), "cm": ("cm", "ซม.")}
WALLS = "M0 0H462V203M462 283V295H399M63 295H0V0M0 190H72M152 190H310M390 190H462M231 0V55M231 135V190"


def slats(x, y, w, h, step=11, vertical=False):
    d = "".join(f"M{x + i} {y}v{h}" if vertical else f"M{x} {y + i}h{w}" for i in range(step, (w if vertical else h) - 3, step))
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#e9d0a6"/><path d="{d}" stroke="#b18a55" stroke-width=".9" fill="none"/>'


def mini_svg(cls, cone):
    fills = "" if cone else '<path d="M0 0H231V190H0Z" fill="#ecc88f"/><path d="M231 0H462V190H231Z" fill="#ea8f4b"/><path d="M0 190H462V295H0Z" fill="#a5cfd4"/>'
    if cone:
        me = '<g class="me" transform="translate(231 390) rotate(-90)"><path class="v" d="M0 0L88 -46V46Z"/><circle class="p" r="17"/></g>'
        return f'<svg class="{cls}" viewBox="-6 -6 474 424" aria-hidden="true"><path class="w" d="{WALLS}"/><path class="l" d="M63 295H399M0 345H462"/>{me}</svg>'
    return f'<svg class="{cls}" viewBox="3.5 -6 468 308" style="max-width:380px;width:100%;margin-bottom:22px" aria-hidden="true">{fills}<path d="{WALLS}" fill="none" stroke="#0d1213" stroke-width="7"/><path d="M63 295H399M462 203V283" stroke="#e8f3f3" stroke-width="4"/><circle class="me" r="15" fill="#0d1213" stroke="#fff" stroke-width="5" style="transition:transform .9s cubic-bezier(.4,0,.2,1)"/></svg>'


def lines_svg():
    """The plan as quiet line art for the foot of the page, with the round trip in it."""
    return f'<svg class="lines" viewBox="-4 -4 470 306" aria-hidden="true"><path d="{WALLS}M72 190V270A80 80 0 0 0 152 190M390 190V270A80 80 0 0 1 310 190M231 135H151A80 80 0 0 1 231 55M63 295V301H399V295"/><path class="way" d="M112 250V112Q112 92 132 92H330Q350 92 350 112V226Q350 246 330 246H132"/></svg>'


def plan_svg(L):
    t = lambda k: P[k][0 if L == "en" else 1]
    m = t("m")
    seats = lambda pts: "".join(f'<circle cx="{x}" cy="{y}" r="8.5" fill="none" stroke="#14201f" stroke-width="1.5"/>' for x, y in pts)
    stones = "".join(f'<circle cx="{252 + 11 * (i % 4) + (3 if i // 4 % 2 else 0)}" cy="{142 + 9 * (i // 4)}" r="4.6" fill="#55524f"/>' for i in range(16))
    room = lambda k, body: f'<g class="room" role="button" tabindex="0" data-room="{k}" aria-pressed="false" aria-label="{t(k)}">{body}</g>'
    num = lambda s: f"{s} {m}"
    dim = lambda x1, y1, x2, y2: f'<path d="M{x1} {y1}L{x2} {y2}" stroke="#465754" stroke-width="1"/><path d="M{x1 - 4} {y1 + 4}l8 -8M{x2 - 4} {y2 + 4}l8 -8" stroke="#14201f" stroke-width="1.6"/>'
    waves = "".join(f'<path d="M{x} {y}q9 -5 18 0t18 0" fill="none" stroke="#e4f0f0" stroke-width="1.4" opacity=".8"/>' for x, y in ((92, 336), (210, 352), (318, 333), (402, 354), (150, 366)))
    return f'''<svg class="drawing" viewBox="-16 -94 558 512" preserveAspectRatio="xMinYMid" role="group" aria-label="{t("title")}">
<rect x="-16" y="318" width="494" height="56" fill="#2f6f7a"/>{waves}<text class="on" x="-4" y="364">{t("pool")}</text>
<rect x="-16" y="-16" width="494" height="327" fill="#14201f"/>
{room("passage", '<rect class="fill" x="0" y="190" width="462" height="105" fill="#c4dcdd"/><rect x="166" y="195" width="130" height="37" fill="#e9d0a6"/><path d="M166 204h130M166 213.500h130M166 223h130" stroke="#b18a55" stroke-width=".9"/><rect class="ring" x="2" y="192" width="458" height="101"/>' + f'<text class="nm" x="160" y="282">{t("passage")} <tspan class="tp" dx="4">26°</tspan></text>')}
{room("infrared", '<rect class="fill" x="0" y="0" width="231" height="190" fill="#ecc88f"/>' + slats(0, 0, 55, 190, vertical=True) + slats(55, 0, 176, 55) + '<path d="M0 17h5.500v46H0zM0 71h5.500v46H0zM0 125h5.500v46H0z" fill="#14201f"/>' + seats([(33, 152), (33, 96), (33, 33), (104, 31), (174, 31)]) + '<rect class="ring" x="2" y="2" width="227" height="186"/>')}
{room("hot", '<rect class="fill" x="231" y="0" width="231" height="190" fill="#ea8f4b"/>' + slats(407, 0, 55, 190, vertical=True) + slats(231, 0, 176, 55) + f'<rect x="244" y="135" width="50" height="40" fill="#14201f"/>{stones}' + seats([(429, 152), (429, 96), (429, 33), (358, 31), (288, 31)]) + '<rect class="ring" x="233" y="2" width="227" height="186"/>')}
<path d="M0 186.500H72V193.500H0zM152 186.500H310V193.500H152zM390 186.500H462V193.500H390zM227.500 0H234.500V55H227.500zM227.500 135H234.500V190H227.500z" fill="#14201f" pointer-events="none"/>
<g fill="none" stroke="#14201f" stroke-width="1.2" pointer-events="none"><path d="M152 190A80 80 0 0 1 72 270M310 190A80 80 0 0 0 390 270M231 55A80 80 0 0 0 151 135" stroke-dasharray="3 3"/><path d="M72 190V270M390 190V270M231 135H151" stroke-width="3.4"/></g>
<rect x="63" y="295" width="336" height="16" fill="#e8f3f3"/><path d="M63 300.500H399M63 305.500H399M175 295V311M287 295V311" stroke="#14201f" stroke-width="1.3"/>
<rect x="462" y="203" width="16" height="80" fill="#e8f3f3"/>
<path class="route" d="M112 262V112Q112 92 132 92H330Q350 92 350 112V226Q350 246 330 246H132Q112 246 112 226" pointer-events="none"/>
<g fill="#14201f" pointer-events="none"><path d="M105 160l7 -13 7 13zM204 85l13 7 -13 7zM343 140l7 13 7 -13zM140 239l-13 7 13 7z"/></g>
{dim(0, -30, 231, -30)}{dim(231, -30, 462, -30)}{dim(500, 0, 500, 190)}{dim(500, 190, 500, 295)}{dim(0, 392, 462, 392)}
<text class="nm" x="0" y="-64">{t("infrared")} <tspan class="tp" dx="4">55°</tspan></text><text class="nm" x="462" y="-64" text-anchor="end">{t("hot")} <tspan class="tp" dx="4">85°</tspan></text>
<g class="dm"><text x="115" y="-36" text-anchor="middle">2.31</text><text x="347" y="-36" text-anchor="middle">2.31</text><text x="508" y="100">1.90</text><text x="508" y="248">1.05</text><text x="231" y="413" text-anchor="middle">{num("4.62")}</text></g>
</svg>'''


def section_svg(L):
    t = lambda k: P[k][0 if L == "en" else 1]
    void = t("void").split("|")
    boards = "".join(f"M109 {y}H295" for y in range(135, 350, 10))
    vert = "".join(f"M{x} 0V350" for x in range(12, 100, 10))
    water = "".join(f'<path d="M{x} {y}h{w}" stroke="#7fb4b8" stroke-width="1" opacity=".55"/>' for x, y, w in ((-540, 372, 80), (-430, 378, 120), (-280, 373, 90), (-190, 384, 70), (-390, 389, 60), (-520, 392, 100), (-250, 394, 60)))
    return f'''<svg viewBox="-560 -34 871 436" role="img" aria-label="{t("sect")}">
<rect x="-2600" y="365" width="2520" height="40" fill="#2f6f7a"/>{water}
<path d="M-80 350H-16V405H-80z" fill="#9fb0ac"/><path d="M-16 350H2600V405H-16z" fill="#0c1f23"/>
<path d="M-16 -16H311V0H-16zM-16 0H0V50H-16zM-16 300H0V350H-16zM295 0H311V350H295z" fill="#eef5f3"/>
<rect x="0" y="0" width="101" height="350" fill="#24525a"/><path d="{vert}" stroke="#eef5f3" stroke-width=".5" opacity=".16"/>
<rect x="109" y="125" width="186" height="225" fill="#d98a4a"/><path d="{boards}" stroke="#8a4d1e" stroke-width=".7" opacity=".55"/>
<path d="M101 0H109V150H101z" fill="#eef5f3"/><path d="M103.500 150h3v200h-3z" fill="#cfe6e8" opacity=".9"/>
<path d="M109 111H295V125H109z" fill="#eef5f3"/><path d="M109 118H295" stroke="#17363c" stroke-width="1" stroke-dasharray="3 3"/>
<path d="M-10.500 50h5v250h-5z" fill="#cfe6e8" opacity=".85"/><path d="M-16 50H0M-16 300H0" stroke="#eef5f3" stroke-width="3"/>
<g opacity=".55"><rect x="122" y="275" width="40" height="75" fill="#2a1408"/><path d="M124 275q5 -9 10 0q5 -11 11 0q5 -8 8 0q4 -7 7 0z" fill="#2a1408"/></g>
<path d="M240 305H295V309H240zM243 309v41M250 309v41" fill="#f0d6a8" stroke="#f0d6a8" stroke-width="2.500"/>
<path id="low-back" d="M286 300L294 246" stroke="#f0d6a8" stroke-width="4.500" style="transition:opacity .3s"/>
<g id="upper-bench" style="transition:opacity .3s;opacity:0"><path d="M255 265H295V269H255zM259 269v36" fill="#f0d6a8" stroke="#f0d6a8" stroke-width="2.500"/><path d="M287 260L294 208" stroke="#f0d6a8" stroke-width="4.500"/></g>
<path id="sight" d="" fill="none" stroke="#f3dcb4" stroke-width="1.100" stroke-dasharray="1.500 5" stroke-linecap="round"/>
<g class="body" fill="#fff" stroke="#fff" stroke-linecap="round" stroke-linejoin="round"><g id="standing" class="fig"></g><g id="sitting" class="fig"></g></g>
<path id="air" d="" stroke="#fff" stroke-width="1.200"/><g class="dm"><text id="air-n" class="on" x="270" y="150" text-anchor="end">0</text>
<path d="M-40 0V350M-44 0h8M-44 350h8" stroke="#cfe0df" stroke-width="1"/><text x="-48" y="150" text-anchor="end">3.50 {t("m")}</text>
<text x="202" y="55" text-anchor="middle">{void[0]}<tspan x="202" dy="1.3em">{void[1]}</tspan></text><text x="50" y="26" text-anchor="middle">{t("passage")}</text><text class="on" x="118" y="145">{t("hot")}</text></g>
</svg>'''
