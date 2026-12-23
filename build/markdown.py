"""A small Markdown reader: just what the project documents use. Returns blocks, and each text can be translated."""
import html, re

ORDER = ["pool-view-dual-sauna-suite-design-specs.md", "acceptance-criteria.md", "deliverables-checklist.md",
         "specifications/hinoki-wood-spec.md", "specifications/wall-assembly-spec.md", "specifications/door-spec.md", "specifications/floor-spec.md", "specifications/window-spec.md",
         "specifications/ventilation-spec.md", "specifications/electrical-spec.md", "specifications/sauna-materials-spec.md",
         "schedules/room-schedule.md", "schedules/finish-schedule.md", "schedules/material-schedule.md", "schedules/equipment-schedule.md", "schedules/door-schedule.md",
         "calculations/heater-sizing.md", "calculations/glass-cost-comparison.md"]


def blocks(text):
    lines, out, i = text.replace("\r", "").split("\n"), [], 0
    while i < len(lines):
        l = lines[i].rstrip()
        if not l.strip() or re.fullmatch(r"\s*-{3,}\s*", l): i += 1; continue
        if l.startswith("```"):
            j = i + 1
            while j < len(lines) and not lines[j].startswith("```"): j += 1
            out.append(("pre", "\n".join(lines[i + 1:j]))); i = j + 1; continue
        m = re.match(r"(#{1,5})\s+(.*)", l)
        if m: out.append(("h", len(m[1]), m[2].strip())); i += 1; continue
        if l.lstrip().startswith("|"):
            rows = []
            while i < len(lines) and lines[i].lstrip().startswith("|"):
                rows.append([c.strip() for c in lines[i].strip().strip("|").split("|")]); i += 1
            rows = [r for r in rows if not all(re.fullmatch(r":?-{2,}:?", c or "--") for c in r)]
            out.append(("table", rows)); continue
        if re.match(r"\s*([-*]|\d+[.)])\s+", l):
            items = []
            while i < len(lines) and (m := re.match(r"(\s*)([-*]|\d+[.)])\s+(.*)", lines[i])):
                items.append((len(m[1]) // 2, m[3].strip(), m[2][0].isdigit())); i += 1
            out.append(("list", items)); continue
        if l.startswith(">"):
            q = []
            while i < len(lines) and lines[i].startswith(">"): q.append(lines[i].lstrip("> ").strip()); i += 1
            out.append(("quote", " ".join(q))); continue
        p = [l.strip()]; i += 1
        while i < len(lines) and lines[i].strip() and not re.match(r"\s*([-*]|\d+[.)])\s+|#|\||>|```|-{3,}", lines[i]): p.append(lines[i].strip()); i += 1
        out.append(("p", " ".join(p)))
    return out


def strings(bl):
    for b in bl:
        if b[0] == "h": yield b[2]
        elif b[0] == "table":
            for r in b[1]: yield from r
        elif b[0] == "list":
            for _, t, _ in b[1]: yield t
        elif b[0] != "pre": yield b[1]


NUM = re.compile(r"[\d\s.,×x%~≤≥<>+±/:()\-–°฿³²*]*(?:mm|cm|m|kW|A|V|K|C|W|kg|sqm|pax)?[\d\s.,×x%~≤≥+±/:()\-–°²³]*")
def plain(s): return not s or bool(NUM.fullmatch(s))


def inline(s):
    s = html.escape(s, quote=False)
    s = re.sub(r"\[([^\]]+)\]\((https?://[^)]+|#[a-z-]+)\)", r'<a href="\2">\1</a>', s)
    s = re.sub(r"0\d-(?:schedules|calculations)/([a-z-]+)\.md", r'<a href="#\1">\g<0></a>', s)  # another document of this page
    s = s.replace("(sauna v4.pdf)", '(<a href="drawings/sauna-v4.pdf">sauna v4.pdf</a>)')
    s = re.sub(r'<a href="https?://www\.thaweephanwood\.com[^"]*">(.*?)</a>', r"\1", s)  # address is gone (23 Dec 2026)
    s = re.sub(r"\*{4,}\\?_\*{4,}|_{4,}", '<span class="fill"></span>', s)  # a line to sign on
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s); s = re.sub(r"(?<!\w)\*([^*]+)\*(?!\w)", r"<em>\1</em>", s)
    return re.sub(r"`([^`]+)`", r"\1", s)
