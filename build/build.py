#!/usr/bin/env python3
"""Writes index.html, index-th.html, docs.html and docs-th.html into the repository root.

python3 -B build/build.py            write the pages
python3 -B build/build.py OUT_DIR    also copy everything that is published into OUT_DIR
"""
import base64, functools, hashlib, html, json, pathlib, re, shutil, subprocess, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from words import W, ROOMS, STEPS, SCENES
from drawings import plan_svg, mini_svg, section_svg, lines_svg

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = "https://levara-sauna.tenxor.sh"
FORWARD = '<script>if (location.hostname.endsWith("github.io")) location.replace("https://levara-sauna.tenxor.sh" + (location.pathname.replace(/^\\/levara-sauna-site(?=\\/|$)/, "") || "/") + location.search + location.hash)</script>'


UNITS = r"°C|kW|W/m²K|kN/m²|mm|cm|m[²³]?|sqm|kg|KB|MB|metres|minutes|degrees|people|weeks|มม\.|ซม\.|ตร\.ม\.|ลบ\.ม\.|ม\.|เมตร|นาที|องศา|กิโลวัตต์|คน|ปี|บาน|แผ่น|ชั้น|ตัวเลือก|อย่าง|สัปดาห์|บาท"


def nb(s):
    """A number stays on one line with its unit and with the other end of its range."""
    s = re.sub(r"(\d) (to|by|×|ถึง) (?=\d)", "\\1\u00a0\\2\u00a0", s)
    s = re.sub(r"(×|over) (?=[LWH]? ?\d)", "\\1\u00a0", s)
    s = re.sub(r"(?<![\d.,])(\d{1,3}(?:\.\d+)?|R)([-–])(?=\d{1,3}(?:\.\d+)?(?![\d,]))", "\\1\\2\u2060", s)
    s = re.sub(r"(?<=\w) (\d)(?=<?$)", "\u00a0\\1", s)  # "Bathroom 1"
    return re.sub(rf"(\d) (?=(?:{UNITS})(?![A-Za-z]))", "\\1\u00a0", s)


def e(s):
    return html.escape(nb(s))


def dated(m):
    """Browsers keep a picture for a day: a changed picture, or a changed depth map of it, gets a new address."""
    f = ROOT / m[0]
    d = ROOT / "assets/depth" / re.sub(r"-\d+(?=\.webp)", "", f.name)
    return m[0] + "?v=" + hashlib.sha1(f.read_bytes() + (d.read_bytes() if d.exists() else b"")).hexdigest()[:6]


@functools.cache
def tone(f):
    """A stamp of 90 to 400 bytes: enlarged by the browser it is a soft view of the same picture. The first screen gets a finer one."""
    width = (16 if "-tall-" in f else 24) * (1.5 if "/pool-" in f else 1)
    raw = subprocess.run(["cwebp", "-quiet", "-q", "50", "-m", "6", "-resize", str(int(width)), "0", ROOT / f, "-o", "-"], capture_output=True, check=True).stdout
    return f"url(data:image/webp;base64,{base64.b64encode(raw).decode()})"


def toned(m):
    """Until a picture has come, its stamp stands there. Not where it lies over another picture: that one stays visible."""
    if re.search("facade|inside|steam|pool-day|pool-night", m[4]):
        return m[0]
    tall = f";--tall:{tone(m[2])}" if m[2] else ""
    return f'{m[1] or ""}{m[3]} style="--tone:{tone(m[4])}{tall}"'


def pic(name, alt, sizes="100vw", eager=False, cls="", tall=True):
    """A wide picture, with its own tall version for a phone."""
    load = 'fetchpriority="high"' if eager else 'loading="lazy" decoding="async"'
    c = f' class="{cls}"' if cls else ""
    t = f'<source media="(max-aspect-ratio: 86/100)" type="image/webp" srcset="assets/img/{name}-tall-780.webp 780w, assets/img/{name}-tall-1024.webp 1024w" sizes="165vw" width="1024" height="1536">' if tall else ""
    return (f'<picture>{t}<img{c} src="assets/img/{name}-wide-1672.webp" srcset="assets/img/{name}-wide-1100.webp 1100w, assets/img/{name}-wide-1672.webp 1672w" '
            f'sizes="{sizes}" width="1672" height="941" alt="{e(alt)}" {load}></picture>')


# The wall behind the window, sharp enough to walk up to. walk.js puts it where it hangs in the pool picture.
NEAR = "".join('<picture><source media="(max-aspect-ratio: 86/100)" type="image/webp" srcset="assets/img/%(n)s-tall-1200.webp 1200w, assets/img/%(n)s-tall-2000.webp 2000w" sizes="330vw" width="2000" height="2040">'
        '<img src="assets/img/%(n)s-wide-2458.webp" srcset="assets/img/%(n)s-wide-1440.webp 1440w, assets/img/%(n)s-wide-2458.webp 2458w" sizes="147vw" width="2458" height="1649" alt="" loading="lazy" decoding="async"></picture>' % {"n": n} for n in ("evening", "inside"))  # one wall in two lights


def one(name, alt, small, big, w, h, sizes, cls=""):
    c = f' class="{cls}"' if cls else ""
    return f'<img{c} src="assets/img/{name}-{big}.webp" srcset="assets/img/{name}-{small}.webp {small}w, assets/img/{name}-{big}.webp {big}w" sizes="{sizes}" width="{w}" height="{h}" alt="{e(alt)}" loading="lazy" decoding="async">'


def head(L, page, title, desc, extra=""):
    th = L == "th"
    here = {"index": "" if not th else "index-th.html", "docs": "docs-th.html" if th else "docs.html"}[page]
    other = {"index": ("", "index-th.html"), "docs": ("docs.html", "docs-th.html")}[page]
    lib = "docs-th.html" if th else "docs.html" # links to the sections of the page that stood here until 23 Dec 2026
    old = "" if page == "docs" else f'''<script>{{ const to = {{ rooms: "#plan", specs: "{lib}#core", materials: "{lib}#sauna-materials-spec", "steam-room": "{lib}#files" }}[location.hash.slice(1)]; if (to) location.replace(to) }}</script>
'''
    return f'''<!DOCTYPE html>
<html lang="{L}">
<head>
{FORWARD}
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="{SITE}/{here}">
<link rel="alternate" hreflang="en" href="{SITE}/{other[0]}">
<link rel="alternate" hreflang="th" href="{SITE}/{other[1]}">
<meta property="og:type" content="website">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{SITE}/{here}">
<meta property="og:image" content="{SITE}/assets/share.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="{"#f3f6f4" if page == "docs" else "#120c09"}">
<link rel="icon" href="assets/icon.png" type="image/png" sizes="180x180">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml" sizes="any">
<link rel="apple-touch-icon" href="assets/icon.png">
<link rel="preload" href="assets/fonts/anuphan-{"thai" if th else "latin"}.woff2" as="font" type="font/woff2" crossorigin>
{extra}<link rel="stylesheet" href="assets/site.css">
<script>document.documentElement.classList.add("js")</script>
{old}</head>
'''


# Last of all scripts, so that the walk does not wait for it.
EDITOR = '<script defer src="assets/appearance/config.js"></script>\n<script defer src="assets/appearance/launcher.js"></script>'


def home(L):
    t = lambda k: e(W[k][0 if L == "en" else 1])
    i = 0 if L == "en" else 1
    docs = "docs.html" if L == "en" else "docs-th.html"
    out = [head(L, "index", W["title"][i], W["desc"][i],
        '<link rel="preload" as="image" type="image/webp" media="(max-aspect-ratio: 86/100)" imagesrcset="assets/img/pool-tall-780.webp 780w, assets/img/pool-tall-1024.webp 1024w" imagesizes="165vw" fetchpriority="high">\n'
        '<link rel="preload" as="image" type="image/webp" media="(min-aspect-ratio: 86/100)" imagesrcset="assets/img/pool-wide-1100.webp 1100w, assets/img/pool-wide-1672.webp 1672w" imagesizes="100vw" fetchpriority="high">\n')]
    out.append(f'<body>\n<a class="skip" href="#plan">{t("skip")}</a>\n<main>\n<section class="walk" aria-label="{t("walk")}">\n<div class="stage">')
    out.append(f'<div class="head"><a class="mark" href="#top" aria-label="{t("mark")}">{t("mark")}</a><nav aria-label="{t("nav")}"><a href="{docs}">{t("library")}</a><a href="{"index-th.html" if L == "en" else "index.html"}" lang="{"th" if L == "en" else "en"}" hreflang="{"th" if L == "en" else "en"}">{"ไทย" if L == "en" else "English"}</a></nav></div>')
    for n, s in enumerate(SCENES):
        tag = "h1" if n == 0 else "h2"
        heading = e(s["title"][i])
        if n == 0 and L == "th":
            doors, temperature = heading.split(" ", 1)
            heading = f'{doors} <span class="temperature">{temperature}</span>'
        over = f'<div class="inner later" aria-hidden="true">{NEAR}</div>' if n == 0 else ""
        out.append(f'<article class="scene{" later" if n else ""}" data-scene="{s["id"]}"><div class="clip"><div class="cam">{pic(s["pic"], s["alt"][i], eager=n == 0)}{over}</div></div>'
                   f'<div class="say" data-scene="{s["id"]}" data-next="{e(s["next"][i])}"><{tag}>{heading}</{tag}><p>{e(s["text"][i])}</p></div></article>')
        if n == 0:
            out.append(f'<div class="facade later" aria-hidden="true">{pic("facade", "")}</div>')
        if n in (1, 3, 5):
            out.append(f'<div class="leafcam later" data-i="{n}" aria-hidden="true"><div class="leaf">{pic(s["pic"], "")}</div></div>')
    out.append(f'<div class="veil heat"></div><div class="glow"></div><div class="scrim"></div>'
               f'<div class="gauge"><output aria-live="off" aria-label="{t("temp")}">26°</output>{mini_svg("mini", True)}</div>'
               f'<div class="next-row"><button type="button" class="btn wood next">{e(SCENES[0]["next"][i])}</button><a class="quiet to-plan" href="#plan" hidden>{t("toplan")}</a></div><div class="veil cut"></div>')
    out.append('</div>\n</section>')

    fig = lambda c, img, cap: f'<figure class="{c}"><div class="im">{img}</div><figcaption>{cap}</figcaption></figure>'
    out.append(f'''<section class="touch"><h2>{t("touch")}</h2>
{fig("f-handle", one("close-handle", W["a-handle"][i], 780, 1024, 1024, 1536, "(max-width:760px) 125vw, 38vw"), t("c-handle"))}
{fig("f-boards", one("close-boards", W["a-boards"][i], 1100, 1672, 1672, 941, "(max-width:760px) 104vw, 53vw"), t("c-boards"))}
{fig("f-floor", one("close-floor", W["a-floor"][i], 1100, 1672, 1672, 941, "(max-width:760px) 142vw, 53vw"), t("c-floor"))}
{fig("f-towel", one("close-towel", W["a-towel"][i], 780, 1024, 1024, 1536, "(max-width:760px) 96vw, 34vw"), t("c-towel"))}
</section>''')
    out.append(f'''<section class="stones">{one("stones-dry", W["a-stones"][i], 1100, 1672, 1672, 941, "(max-width:760px) 410vw, 100vw")}{one("stones-steam", "", 1100, 1672, 1672, 941, "(max-width:760px) 410vw, 100vw", "steam")}
<div class="over"><div><h2>{t("stones")}</h2><p aria-live="polite">{t("dry")}</p></div><button type="button" class="btn wood pour">{t("pour")}</button></div></section>''')

    shots = "".join(one(f'{r["pic"]}-wide', r["alt"][i], 1100, 1672, 1672, 941, "(max-width:760px) 215vw, 50vw").replace("<img", f'<img data-room="{k}"') for k, r in ROOMS.items())
    facts = "".join(f'<div data-room="{k}" hidden><h3>{e(r["name"][i])}<b>{e(r["temp"][i])}</b></h3><dl class="facts">' + "".join(f"<dt>{e(a[i])}</dt><dd>{e(b[i])}</dd>" for a, b in r["facts"]) + "</dl></div>" for k, r in ROOMS.items())
    out.append(f'''<section class="plan" id="plan"><header><h2>{t("ring")}</h2><p>{t("ring-p")}</p></header>
<div class="sheet">{plan_svg(L)}<p class="note">{t("plan-note")}</p></div>
<div class="view" aria-live="polite"><div class="shot">{shots}</div>{facts}</div></section>''')

    out.append(f'''<section class="stand"><div class="top"><h2>{t("stand")}</h2>
<div class="ctl"><label for="height"><span>{t("height")}</span><output id="height-out" for="height">170 {W["cm"][i]}</output></label><input type="range" id="height" min="120" max="205" value="170">
<label class="check"><input type="checkbox" id="upper"><span>{t("upper")}</span></label></div>
<div class="reads"><p><b id="r-air"></b>{t("r-air")}</p><p><b id="r-door"></b>{t("r-door")}</p></div></div>
<div class="scroll">{section_svg(L)}</div><p class="note">{t("stand-note")}</p></section>''')

    bars = "".join(f'<button type="button" style="--c:{s["c"]}"><b></b><span>{e(s["name"][i])}</span> <small></small></button>' for s in STEPS)
    strip = "".join(f'<i style="--c:{s["c"]}"></i>' for s in STEPS)
    out.append(f'''<section class="evening"><div class="sky">{one("pool-wide", W["a-sky"][i], 1100, 1672, 1672, 941, "(max-width:760px) 290vw, 100vw")}{one("pool-day-wide", "", 1100, 1672, 1672, 941, "(max-width:760px) 290vw, 100vw", "day")}{one("pool-night-wide", "", 1100, 1672, 1672, 941, "(max-width:760px) 290vw, 100vw", "night")}
<div class="over"><h2>{t("evening")}</h2><div class="ctl"><label for="at"><span>{t("at")}</span><output id="at-out" for="at"></output></label><input type="range" id="at" min="960" max="1290" step="15" value="1065"></div></div></div>
<div class="round"><div class="bar" role="group" aria-label="{t("steps")}">{bars}<svg class="ties" aria-hidden="true">{"<path/>" * 5}</svg><div class="strip" aria-hidden="true">{strip}</div></div>
<div class="step"><div aria-live="polite"><h3 id="s-title"></h3><p id="s-text"></p><p class="src" id="s-src"></p></div><div>{mini_svg("where", False)}<p class="src" id="ends"></p></div></div>
<div class="opts"><button type="button" class="btn wood play">{t("play")}</button><label class="check"><input type="checkbox" id="first"><span>{t("first")}</span></label><div class="stepper"><span>{t("cool")}</span><button type="button" class="less" aria-label="{t("less")}">−</button><output id="cool"></output><button type="button" class="more" aria-label="{t("more")}">+</button></div></div>
<p class="src care">{nb(W["care"][i])}</p></div></section>''')
    out.append(f'''</main>
<footer class="foot">{lines_svg()}<h2>{t("foot")}</h2><div class="go"><a class="btn" href="{docs}">{t("open-lib")}</a><a href="{docs}#files">{t("files")}</a><a href="{"index-th.html" if L == "en" else "index.html"}" lang="{"th" if L == "en" else "en"}">{"อ่านภาษาไทย" if L == "en" else "Read in English"}</a></div>
<p class="small">{t("true")}</p><p class="small">{t("basis")}</p></footer>''')
    words = {k: nb(W[k][i]) for k in ("dry", "steam", "again", "cm", "min", "duck", "ends", "play", "stop")}
    words["steps"] = [{k: nb(s[k][i]) for k in ("title", "text", "src", "first", "src1") if k in s} for s in STEPS]
    out.append(f'<script type="application/json" id="words">{json.dumps(words, ensure_ascii=False).replace("</", "<\\/")}</script>\n<script defer src="assets/sauna.js"></script>\n<script defer src="assets/walk.js"></script>\n<script defer src="assets/people.js"></script>\n<script defer src="assets/suite.js"></script>\n<script defer src="assets/air.js"></script>\n{EDITOR}\n</body>\n</html>\n')
    page = re.sub(r'(<source[^>]*? srcset="(assets/img/[\w-]+\.webp)[^>]*>)?(<img[^>]*? src="(assets/img/[\w-]+\.webp)")', toned, "\n".join(out))
    return re.sub(r"assets/img/[\w-]+\.webp", dated, page)


# Thai is written without spaces, so a browser looks words up to end a line; "|" marks where it cuts one of these in the middle.
# LOAN: words it does not know at all, a line may end before and after them. OWN: words it takes for two.
LOAN = "ซาว|น่า ฮิ|โน|กิ เล|วา|รา เซ|รา|มิก ไอ|โซ|เมตริก เรน|เด|อร์ อลู|มิ|เนียม วา|เปอร์|บาร์|เรียร์ เรด|ซี|ดาร์ แอ|ส|เพน ส|ปรูซ เท|อร์|โม|วูด ส|เตน|เลส เทม|เปอร์ ซิ|ลิ|โคน ลา|มิ|เนต ส|ตัด ไมโคร|ซีเมนต์ ไฟเบอร์|ซีเมนต์"
OWN = """กิโล|วัตต์ ที่|นั่ง ม้า|นั่ง เสื้อ|คลุม ตั้ง|เป้า ลด|ระดับ ข้อ|กำหนด ทาง|เลือก ตัว|เลือก สั่ง|ทำ ที่|สอง ที่|สาม นำ|เข้า ทาง|เข้า ภาษา|ไทย ภาษา|อังกฤษ
ระบาย|น้ำ งบ|ประมาณ เขต|ร้อน ห้อง|ร้อน อบ|ร้อน ไฟ|ฟ้า ครบ|วงจร ใย|แก้ว เพิ่ม|เติม เปรียบ|เทียบ ตก|แต่ง แม่|เหล็ก กัน|ไอ ด้าน|ใน ด้าน|นอก ด้าน|บน ด้าน|ล่าง ด้าน|หลัง
เสริม|แรง สาม|เฟส แบบ|ร่าง แบบ|ศึกษา อย่าง|น้อย ต่อ|จ๊อย ริม|สระ ขอบ|สระ น้ำพุ|ร้อน|วิทยา ร้าน|ค้า ดูด|อากาศ พื้น|เดิน
สถาน|ที่ ขอ|แขวน ฉบับ|เต็ม ขัด|ด้าน เพียง|พอ สี|บรอนซ์ กุญแจ|ล็อก ผล|ต่าง ไม้|โครง ไม้|แปรรูป ไม้|ระแนง ไม้|เบิร์ช เดิน|ชม ราง|ระบาย|น้ำ ชั้น|บน รุ่น|ที่|สอง รุ่น|แรก รุ่น|หลัง
เป้า|หมาย ข้าง|หลัง แผ่น|ละ ต่าง|หาก อีก|รอบ ดี|ขึ้น รูป|แบบ ไม้|พื้น ยก|ออก|ได้ ยก|ออก ปรับ|ได้ ช่อง|เปิด หน้า|กว้าง ทั่ว|ประเทศ แทบ|ไม่มี ยา|ประจำ อยู่|ที่"""
WHOLE = {w.replace("|", ""): (w.replace("|", "\u2060"), w in LOAN.split()) for w in (LOAN + " " + OWN).split()}
WHOLE |= {"หาสระ": ("หา\u200bส\u2060ระ", False), "ข้อกำหนดการออกแบบ": ("ข้อ\u2060กำหนด\u200bการ\u2060ออกแบบ", False)}
WORDS = re.compile("|".join(sorted(WHOLE, key=len, reverse=True)))


def whole(text):
    """Thai words stay on one line: the words above, what follows not, -ness and -er (ไม่ ความ ผู้), what stands before this, that and other (นี้ นั้น อื่น)."""
    def one(m):
        t, a, b, (word, loan), thai = m.string, m.start(), m.end(), WHOLE[m[0]], lambda c: "\u0e00" <= c <= "\u0e7f"
        return ("\u200b" if loan and a and thai(t[a - 1]) else "") + word + ("\u200b" if loan and b < len(t) and thai(t[b]) else "")
    text = WORDS.sub(one, text).replace(" ๆ", "\u00a0ๆ")
    text = re.sub("((?<!หรือ)ไม่|(?<!ตี)(?<!ข้อ)ความ|ผู้)(?=[ก-ฮเ-ไ])", "\\1\u2060", text)
    return re.sub("(?<=[\u0e00-\u0e7f])\u200b?(?=นี้|นั้น|อื่น)", "\u2060", text)


def texts(page, *changes):
    """Change the text between the tags of the body and nothing else."""
    def one(m):
        s = m[0]
        for change in changes:
            s = change(s)
        return s
    head, body = page.split("<body", 1)
    return head + "<body" + re.sub(r">[^<]+<", one, body)


if __name__ == "__main__":
    (ROOT / "index.html").write_text(texts(home("en"), nb)); (ROOT / "index-th.html").write_text(texts(home("th"), nb, whole))
    try:
        from library import page
        (ROOT / "docs.html").write_text(texts(page("en", head, EDITOR), nb)); (ROOT / "docs-th.html").write_text(texts(page("th", head, EDITOR), nb, whole))
    except ModuleNotFoundError as err:
        print("library not written:", err)
    if len(sys.argv) > 1:
        out = pathlib.Path(sys.argv[1]); shutil.rmtree(out, ignore_errors=True)
        # names with a space cannot be published; both files also exist under a name without one
        shutil.copytree(ROOT, out, ignore=shutil.ignore_patterns(".git", "build", "docs", "CLAUDE.md", "__pycache__", ".DS_Store", "* *"))
    print("pages written")
