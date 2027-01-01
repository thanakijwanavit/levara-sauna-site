"""The technical library: drawings that zoom, documents as real tables, files with their size."""
import html, os, pathlib, re, struct
from markdown import ORDER, blocks, inline, plain
from thai import TH

ROOT = pathlib.Path(__file__).resolve().parent.parent
e = html.escape
IDS = re.compile(r"\*{0,2}(?:(?:R|EQ|W|G|H|I|V|D)-?\d+|[\d.]+m × [\d.]+m(?: × [\d.]+m)?|[\d.]+ m²)\*{0,2}")

DRAW = [  # file, title, what to know, wide on the page
    ("drawings/floor-plan-draft.svg", ("Floor plan, draft v1.0", "ผังพื้น แบบร่าง v1.0"), ("Shows the order of the rooms. Its proportions are not exact, so read the numbers.", "แสดงลำดับของห้อง สัดส่วนยังไม่ตรง ให้ยึดตัวเลขเป็นหลัก")),
    ("drawings/section-AA-draft.svg", ("Section A-A, draft v1.0", "รูปตัด A-A แบบร่าง v1.0"), ("Through the electric sauna, with the dropped ceiling.", "ตัดผ่านซาวน่าไฟฟ้า เห็นฝ้าลดระดับ")),
    ("drawings/interior-elevation-draft.svg", ("Interior elevations, draft v1.0", "รูปด้านภายใน แบบร่าง v1.0"), ("Benches, backrests, panels and heater on the walls.", "ม้านั่ง พนักพิง แผงอินฟราเรด และเตาบนผนัง")),
    ("drawings/isometric-concept.svg", ("Isometric, concept v1.0", "ภาพไอโซเมตริก แนวคิด v1.0"), ("The three rooms seen from above.", "เห็นสามห้องจากด้านบน")),
    ("floor-plans/sauna4.jpg", ("Room planner study v4", "แบบศึกษา Room Planner v4"), ("The later study with other room sizes.", "แบบศึกษารุ่นหลัง ขนาดห้องต่างออกไป")),
    ("floor-plans/sauna3.jpg", ("Room planner study v3", "แบบศึกษา Room Planner v3"), ("The step before v4.", "รุ่นก่อนหน้า v4")),
    ("floor-plans/sauna5.jpg", ("Study picture", "ภาพศึกษา"), ("From the later study.", "จากแบบศึกษารุ่นหลัง")),
    ("floor-plans/IMG_0267.jpg", ("Floor plan from Figma", "ผังพื้นจาก Figma"), ("Rendered plan with the glazing at floor level.", "ผังแบบเรนเดอร์ มีกระจกที่ระดับพื้น")),
    ("floor-plans/exhaust.png", ("Air in and out", "ทางลมเข้าและออก"), ("Where fresh air enters by the heater and leaves the room.", "ตำแหน่งที่อากาศเข้าใกล้เตาและออกจากห้อง")),
    ("floor-plans/steam-room-1.jpg", ("Steam room study", "แบบศึกษาห้องสตีม"), ("A separate study, not part of the suite.", "แบบศึกษาแยกต่างหาก ไม่ใช่ส่วนหนึ่งของห้องซาวน่านี้")),
]
VIEW = {"drawings/section-AA-draft.svg": "#svgView(viewBox(0,0,870,500))"}  # its notes on the wall stand outside the sheet; the file itself stays as it is
PDF = [
    ("drawings/sauna-v4.pdf", ("Room planner study v4: plans, areas and shopping list", "แบบศึกษา Room Planner v4: ผัง พื้นที่ และรายการซื้อ")),
    ("drawings/steam-room.pdf", ("Steam room study, full report", "แบบศึกษาห้องสตีม รายงานฉบับเต็ม")),
    ("specifications/sauna-materials-spec.pdf", ("Sauna materials, first version", "วัสดุห้องซาวน่า รุ่นแรก")),
    ("specifications/sauna-materials-spec-th-v2.pdf", ("Sauna materials with Thai suppliers, second version", "วัสดุห้องซาวน่าพร้อมร้านค้าไทย รุ่นที่สอง")),
]
NAMES = {
    "pool-view-dual-sauna-suite-design-specs.md": ("Design specification v1.0", "ข้อกำหนดการออกแบบ v1.0"), "acceptance-criteria.md": ("Acceptance criteria", "เกณฑ์การตรวจรับ"), "deliverables-checklist.md": ("Deliverables checklist", "รายการส่งมอบ"),
    "specifications/hinoki-wood-spec.md": ("Hinoki wood", "ไม้ฮิโนกิ"), "specifications/wall-assembly-spec.md": ("Wall assembly", "โครงสร้างผนัง"), "specifications/door-spec.md": ("Doors", "ประตู"), "specifications/floor-spec.md": ("Floors", "พื้น"),
    "specifications/window-spec.md": ("Window and glazing", "หน้าต่างและกระจก"), "specifications/ventilation-spec.md": ("Ventilation", "ระบายอากาศ"), "specifications/electrical-spec.md": ("Electrical", "ระบบไฟฟ้า"), "specifications/sauna-materials-spec.md": ("Sauna materials", "วัสดุห้องซาวน่า"),
    "schedules/room-schedule.md": ("Room schedule", "ตารางห้อง"), "schedules/finish-schedule.md": ("Finish schedule", "ตารางวัสดุตกแต่ง"), "schedules/material-schedule.md": ("Material schedule", "ตารางวัสดุ"), "schedules/equipment-schedule.md": ("Equipment schedule", "ตารางอุปกรณ์"), "schedules/door-schedule.md": ("Door schedule", "ตารางประตู"),
    "calculations/heater-sizing.md": ("Heater sizing", "การคำนวณขนาดเตา"), "calculations/glass-cost-comparison.md": ("Glass cost comparison", "เปรียบเทียบราคากระจก"),
    "specifications/sauna-materials-spec-th.md": ("Sauna materials in Thai, first version", "วัสดุห้องซาวน่า ภาษาไทย รุ่นแรก"), "specifications/sauna-materials-spec-th-v2.md": ("Sauna materials in Thai, second version", "วัสดุห้องซาวน่า ภาษาไทย รุ่นที่สอง"),
}
V4 = {"schedules/room-schedule.md", "schedules/finish-schedule.md", "schedules/material-schedule.md", "schedules/equipment-schedule.md"}
# The numbers of v1.0 at a glance: label, passage, infrared, hot room
CORE_HEAD = (("", "Passage", "Infrared room", "Hot room"), ("", "โถง", "ห้องอินฟราเรด", "ห้องร้อน"))
CORE = [
    (("Clear size", "1.05 × 4.62 m", "1.90 × 2.31 m", "1.90 × 2.31 m"), ("ขนาดภายใน", "1.05 × 4.62 ม.", "1.90 × 2.31 ม.", "1.90 × 2.31 ม.")),
    (("Height", "3.50 m", "2.2 to 2.3 m, dropped ceiling", "2.2 to 2.3 m, dropped ceiling"), ("ความสูง", "3.50 ม.", "2.2 ถึง 2.3 ม. ฝ้าลดระดับ", "2.2 ถึง 2.3 ม. ฝ้าลดระดับ")),
    (("Temperature", "Not heated", "45 to 60 °C, target 55 °C", "75 to 90 °C, target 85 °C"), ("อุณหภูมิ", "ไม่ทำความร้อน", "45 ถึง 60 °C เป้าหมาย 55 °C", "75 ถึง 90 °C เป้าหมาย 85 °C")),
    (("Heat", "None", "Infrared panels, 2.5 to 3.0 kW", "Electric heater with stones, 8 to 10 kW"), ("ความร้อน", "ไม่มี", "แผงอินฟราเรด 2.5 ถึง 3.0 กิโลวัตต์", "เตาไฟฟ้าพร้อมหิน 8 ถึง 10 กิโลวัตต์")),
    (("Bench", "One facing the window, optional", "L-shaped, seat at 450 mm", "L-shaped, seat at 450 mm, upper bench optional"), ("ม้านั่ง", "หนึ่งตัวหันหาหน้าต่าง (ทางเลือก)", "รูปตัวแอล ที่นั่งสูง 450 มม.", "รูปตัวแอล ที่นั่งสูง 450 มม. ชั้นบนเป็นทางเลือก")),
    (("People", "No fixed places", "4 to 5", "4 to 5"), ("จำนวนคน", "ไม่กำหนด", "4 ถึง 5", "4 ถึง 5")),
    (("Doors", "D1 to infrared, D2 to hot room, D4 entry", "D1, D3", "D2, D3"), ("ประตู", "D1 ไปห้องอินฟราเรด D2 ไปห้องร้อน D4 ทางเข้า", "D1, D3", "D2, D3")),
    (("Walls", "Wood cladding on the sauna side", "Hinoki boards, 12 to 15 mm", "Hinoki boards, 12 to 15 mm"), ("ผนัง", "กรุไม้ด้านที่ติดซาวน่า", "แผ่นไม้ฮิโนกิ 12 ถึง 15 มม.", "แผ่นไม้ฮิโนกิ 12 ถึง 15 มม.")),
    (("Floor", "Tile or microcement, linear drain", "Non-slip tile, removable slats", "Non-slip tile, removable slats"), ("พื้น", "กระเบื้องหรือไมโครซีเมนต์ รางระบายน้ำ", "กระเบื้องกันลื่น ระแนงไม้ยกออกได้", "กระเบื้องกันลื่น ระแนงไม้ยกออกได้")),
]
SHOPS = [("HomePro", "https://www.homepro.co.th", "Building materials", "วัสดุก่อสร้างครบวงจร"), ("Thai Watsadu", "https://www.thaiwatsadu.com", "Building materials at low prices", "วัสดุก่อสร้างราคาประหยัด"), ("Global House", "https://www.globalhouse.co.th", "Building materials across Thailand", "วัสดุก่อสร้างทั่วประเทศ"),
         ("SCG Building Materials", "https://www.scgbuildingmaterials.com", "Insulation and building materials", "ฉนวนและวัสดุก่อสร้าง"), ("Lazada", "https://www.lazada.co.th", "Imported sauna equipment", "อุปกรณ์ซาวน่านำเข้า"), ("Shopee", "https://www.shopee.co.th", "Imported sauna equipment", "อุปกรณ์ซาวน่านำเข้า")]
W = {
    "title": ("Drawings and documents of the Levara sauna suite", "แบบก่อสร้างและเอกสารของห้องซาวน่าเลวารา"), "desc": ("Plans, sections, schedules, specifications and PDF files of the Levara sauna suite, with drawings you can enlarge.", "ผัง รูปตัด ตาราง ข้อกำหนด และไฟล์ PDF ของห้องซาวน่าเลวารา ขยายดูแบบได้"),
    "h1": ("Drawings and\u00a0documents", "แบบก่อสร้างและเอกสาร"), "mark": ("Levara sauna suite", "ห้องซาวน่าเลวารา"), "back": ("The walk", "เดินชม"),
    "intro": ("Two versions live here. The front page shows <strong>v1.0</strong>: 2.95 by 4.62 metres, lined with hinoki. A later room planner study, <strong>v4</strong>, has other sizes: 5.70 by 4.00 metres with a birch floor. Each table says which one it belongs to.", "ที่นี่มีแบบสองรุ่น หน้าแรกแสดง <strong>v1.0</strong> ขนาด 2.95 × 4.62 เมตร กรุไม้ฮิโนกิ ส่วนแบบศึกษารุ่นหลัง <strong>v4</strong> จาก Room Planner มีขนาด 5.70 × 4.00 เมตร พื้นไม้เบิร์ช แต่ละตารางบอกไว้ว่าเป็นของรุ่นใด"),
    "drawings": ("Drawings", "แบบ"), "drawings-p": ("Tap a drawing to enlarge it.", "แตะแบบเพื่อขยาย"), "core": ("Version 1.0 in numbers", "ตัวเลขของรุ่น 1.0"), "docs": ("Documents", "เอกสาร"), "files": ("PDF files", "ไฟล์ PDF"), "orig": ("Original files", "ไฟล์ต้นฉบับ"),
    "docs-p": ("Open a document to read it here, tables included.", "เปิดอ่านตารางได้ที่หน้านี้"), "orig-p": ("The same documents as Markdown, and the drawings as SVG or picture.", "เอกสารในรูปแบบ Markdown และแบบในรูปแบบ SVG หรือภาพ ข้อกำหนดเหล่านี้เป็นภาษาอังกฤษ เว้นแต่ระบุว่าเป็นภาษาไทย"),
    "shops": ("Where to buy in Thailand", "ร้านค้าวัสดุในไทย"), "file": ("File", "ไฟล์"), "size": ("Size", "ขนาด"), "shop": ("Shop", "ร้าน"), "sells": ("Sells", "ขาย"), "get": ("Download the original", "ดาวน์โหลดต้นฉบับ"),
    "close": ("Close", "ปิด"), "in": ("Larger", "ขยาย"), "out": ("Smaller", "ย่อ"), "fit": ("Whole drawing", "ทั้งแผ่น"), "open": ("Open the file", "เปิดไฟล์"), "viewer": ("Drawing viewer", "หน้าต่างดูแบบ"), "scroll": ("Table, scrolls sideways", "ตาราง เลื่อนด้านข้างได้"),
    "true": ("The pictures on the front page are visualisations of the design, made with AI over a scale model.", "ภาพในหน้าแรกเป็นภาพจำลองของแบบ สร้างด้วย AI บนโมเดลตามมาตราส่วน"), "skip": ("Skip to the drawings", "ข้ามไปที่แบบ"), "nav": ("On this page", "ในหน้านี้"), "v1": ("Version 1.0", "รุ่น 1.0"), "v4": ("Study v4", "แบบศึกษา v4"),
}


def size(f):
    n = (ROOT / f).stat().st_size
    return f"{n / 1e6:.1f} MB" if n >= 1e6 else f"{max(1, round(n / 1e3))} KB"


def dims(f):
    p = ROOT / f; b = p.read_bytes()
    if f.endswith(".svg"):
        m = re.search(rb'viewBox="[\d.-]+ [\d.-]+ ([\d.]+) ([\d.]+)"', b); return int(float(m[1])), int(float(m[2]))
    if f.endswith(".png"): return struct.unpack(">II", b[16:24])
    i = 2
    while i < len(b):
        if b[i] == 0xFF and b[i + 1] in (0xC0, 0xC1, 0xC2): h, w = struct.unpack(">HH", b[i + 5:i + 9]); return w, h
        i += 2 + struct.unpack(">H", b[i + 2:i + 4])[0]


def render(f, L, P):
    def tr(s):
        if L == "en": return inline(s)
        if plain(s) or IDS.fullmatch(s): return inline(s.replace("sqm", "ตร.ม.").replace("pax", "คน"))
        if s not in TH: raise SystemExit(f"no Thai for: {s!r} in {f}")
        return inline(TH[s])
    out, bl = [], blocks((ROOT / f).read_text())
    if bl and bl[0][0] == "h": bl = bl[1:]
    for b in bl:
        if b[0] == "h": out.append(f'<h{min(5, b[1] + 2)}>{tr(b[2])}</h{min(5, b[1] + 2)}>')
        elif b[0] in ("p", "quote"): out.append(f"<p>{tr(b[1])}</p>")
        elif b[0] == "pre": out.append(f"<pre>{e(b[1])}</pre>")
        elif b[0] == "list":
            kind = "ol" if b[1][0][2] else "ul"  # wall layers and test steps keep their numbers
            out.append(f"<{kind}>" + "".join(f'<li{" class=sub" if d else ""}>{tr(re.sub(r"^\[[ xX]\] ", "", t))}</li>' for d, t, _ in b[1]) + f"</{kind}>")
        elif b[0] == "table":
            h, *rows = b[1]
            out.append(table([tr(c) for c in h], [[tr(c) for c in r] for r in rows], P))
    return "\n".join(out)


def table(head, rows, L, cls=""):
    n = len(head)
    body = "".join("<tr>" + "".join((f'<th scope="row">{c}</th>' if i == 0 and c else f'<td{f" data-h={chr(34)}{head[i]}{chr(34)}" if cls == "big" else ""}>{c}</td>') for i, c in enumerate((r + [""] * n)[:n])) + "</tr>" for r in rows)
    return f'<div class="wide {cls}" role="region" tabindex="0" aria-label="{W["scroll"][L == "th"]}"><table><thead><tr>{"".join(f"<th scope=col>{c}</th>" for c in head)}</tr></thead><tbody>{body}</tbody></table></div>'


def page(L, head, editor):
    i = int(L == "th"); t = lambda k: e(W[k][i]); home = "index-th.html" if i else "index.html"; other = "docs.html" if i else "docs-th.html"
    extra = '<link rel="stylesheet" href="assets/library.css">\n'
    o = [head(L, "docs", W["title"][i], W["desc"][i]).replace("</head>", extra + "</head>")]
    o.append(f'<body class="lib">\n<a class="skip" href="#drawings">{t("skip")}</a>\n<header class="bar-top"><a class="mark" href="{home}">{t("mark")}</a><nav aria-label="{t("nav")}"><a href="{home}">{t("back")}</a><a href="{other}" lang="{"en" if i else "th"}" hreflang="{"en" if i else "th"}">{"English" if i else "ไทย"}</a></nav></header>\n<main>')
    o.append(f'<div class="lead"><h1>{t("h1")}</h1><div><p>{W["intro"][i]}</p><ul class="jump"><li><a href="#drawings">{t("drawings")}</a></li><li><a href="#core">{t("core")}</a></li><li><a href="#docs">{t("docs")}</a></li><li><a href="#files">{t("files")}</a></li></ul></div></div>')
    figs = []
    for f, name, note in DRAW:
        w, h = dims(f)
        figs.append(f'<figure><button type="button" class="open" data-src="{f}{VIEW.get(f, "")}" data-w="{w}" data-h="{h}" data-name="{e(name[i])}"><img src="{f}{VIEW.get(f, "")}" width="{w}" height="{h}" alt="{e(name[i])}" loading="lazy" decoding="async"></button><figcaption><strong>{e(name[i])}</strong> {e(note[i])}</figcaption></figure>')
    o.append(f'<section id="drawings" class="wall"><h2>{t("drawings")}</h2><p class="hint">{t("drawings-p")}</p>{"".join(figs)}</section>')
    o.append(f'<section id="core" class="core"><h2>{t("core")}</h2>{table([e(c) for c in CORE_HEAD[i]], [[e(c) for c in r[i]] for r in CORE], L, "big")}</section>')
    docs = [f for f in ORDER if not i or f.startswith(("schedules", "calculations"))]
    if i: docs = ["specifications/sauna-materials-spec-th-v2.md"] + docs
    det = []
    for f in docs:
        body = render(f, "en" if f.endswith("-th-v2.md") else L, L)
        det.append(f'<details id="{re.sub("[^a-z0-9]+", "-", re.sub("-th(-v[0-9])?$", "", pathlib.Path(f).stem.lower()))}"><summary><h3>{e(NAMES[f][i])}</h3><em>{t("v4") if f in V4 else t("v1")}</em></summary><div class="doc">{body}<p><a href="{f}">{t("get")}</a> ({size(f)})</p></div></details>')
    o.append(f'<section id="docs" class="docs"><div class="side"><h2>{t("docs")}</h2><p class="hint">{t("docs-p")}</p></div><div>{"".join(det)}</div></section>')
    row = lambda f, name: [f'<a href="{f}">{e(name)}</a>', size(f)]
    o.append(f'<section id="files" class="files"><h2>{t("files")}</h2>{table([t("file"), t("size")], [row(f, n[i]) for f, n in PDF], L, "pdf")}')
    rest = [(f, NAMES[f][i]) for f in NAMES] + [(f, n[i]) for f, n, _ in DRAW]
    o.append(f'<details class="orig"><summary><span>{t("orig")}</span></summary><p>{t("orig-p")}</p>{table([t("file"), t("size")], [row(f, f"{n}, {f.rsplit(chr(46), 1)[1].upper()}") for f, n in rest], L)}</details>')
    o.append(f'<h2 class="next-h">{t("shops")}</h2>{table([t("shop"), t("sells")], [[f"<a href={chr(34)}{u}{chr(34)}>{n}</a>", e((en, th)[i])] for n, u, en, th in SHOPS], L)}<p class="hint end">{t("true")}</p></section>\n</main>')
    o.append(f'''<dialog class="viewer" aria-label="{t("viewer")}"><div class="v-bar"><strong></strong><span><button type="button" data-do="out" aria-label="{t("out")}">−</button><button type="button" data-do="in" aria-label="{t("in")}">+</button><button type="button" data-do="fit">{t("fit")}</button><a target="_blank" rel="noopener">{t("open")}</a><button type="button" data-do="close">{t("close")}</button></span></div><div class="v-pane" tabindex="0"><img alt=""></div></dialog>
<script defer src="assets/sauna.js"></script>\n<script defer src="assets/library.js"></script>\n{editor}\n</body>\n</html>\n''')
    return "\n".join(o)
