"""Builds the Amazon KDP editions of the book from book.json, the front pages and the appendices.

    node src/build.js                   # refresh book.json first
    node kdp/shots.js kdp/build/shots   # still pictures of the simulations
    python kdp/build.py                 # everything, or name parts: black colour kindle

Results go to kdp/build/: the paperback interior (black ink and colour), the paperback covers, the Kindle EPUB and
the Kindle cover. The page count is measured, so spine width and prices always fit the current text.
"""
import html, io, json, pathlib, re, shutil, subprocess, sys, uuid, zipfile
import segno
from PIL import Image, ImageChops
from pygments import lex
from pygments.lexers import PythonLexer
from pygments.token import Comment, Keyword, String
import runner

HERE = pathlib.Path(__file__).resolve().parent
ROOT, OUT = HERE.parent, HERE / "build"
PICS, SHOTS = OUT / "pictures", OUT / "shots"
SITE = "https://bahadursk.github.io/molecule-lab/"
TITLE, SUBTITLE = "The Molecule Lab", "Learning Chemistry by Coding in Python"
AUTHOR, YEAR = "Dr. Bahadur Sk", "2026"
WRAP = 76                                  # characters of code that fit on a line of the 6 x 9 page
PARTS = {1: "Part I · Atoms, Formulas and Equations", 5: "Part II · Gases, Rates and Equilibrium",
         8: "Part III · Down to the Molecules", 10: "Part IV · Your Own Laboratory"}
LEVEL = {"1": "Beginner", "2": "Intermediate", "3": "Challenge"}
warnings = []
esc = lambda s: html.escape(s, quote=False)


# ---------- text ----------
def inline(s):
    code = []
    s = re.sub(r"\{(sub|sup)\}`([^`]*)`", lambda m: ("~" if m[1] == "sub" else "^") + m[2].replace(" ", "\u00a0") + ("~" if m[1] == "sub" else "^"), s)
    s = re.sub(r"`([^`]+)`", lambda m: code.append(m[1]) or f"\1{len(code) - 1}\2", s)
    s = re.sub(r"<(https?://[^>]+)>", lambda m: f"[{m[1]}]({m[1]})", s)
    s = re.sub(r'<a href="([^"]+)"[^>]*>(.*?)</a>', r"\2", s)
    s = esc(s)
    s = re.sub(r"\[([^\]]+)\]\((https?://[^)]+)\)", r'<a href="\2">\1</a>', s)
    s = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", s)          # links between web pages
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"\*(.+?)\*", r"<em>\1</em>", s)
    s = re.sub(r"~([^~\s]+)~", r"<sub>\1</sub>", s)
    s = re.sub(r"\^([^\^\s]+)\^", r"<sup>\1</sup>", s)
    return re.sub(r"\x01(\d+)\x02", lambda m: f"<code>{esc(code[int(m[1])])}</code>", s)


def wrap(line):
    if len(line) <= WRAP:
        return [line]
    pad = " " * (len(line) - len(line.lstrip()) + 4)
    cut = max(line.rfind(c, len(pad) + 8, WRAP - 1) for c in (" ", ","))
    cut = cut if cut > len(pad) + 8 else WRAP - 2
    return [line[:cut + 1].rstrip()] + ["\3" + l for l in wrap(pad + line[cut + 1:].lstrip())]


def codebox(source, cls="code", fold=True):
    out = []
    for kind, text in lex(source, PythonLexer(stripnl=False)) if cls == "code" else [(None, source)]:
        tag = "b" if kind in Keyword else "i" if kind in Comment else "u" if kind in String else None
        out += [(tag, c) for c in text]
    if out and out[-1][1] == "\n":
        out.pop()
    plain, result, at = "".join(c for _, c in out), [], 0
    for line in plain.split("\n"):
        spans, pos = [], at
        for piece in wrap(line) if fold else [line]:
            arrow = piece.startswith("\3")
            piece = piece.lstrip("\3")
            body = piece.lstrip() if arrow else piece
            while body and out[pos][1] != body[0]:
                pos += 1
            h, last = "", None
            for c in body:
                tag = out[pos][0]
                if tag != last:
                    h += (f"</{last}>" if last else "") + (f"<{tag}>" if tag else ""); last = tag
                h += esc(c); pos += 1
            spans.append((piece[:len(piece) - len(body)][:-2] + '<span class="turn">↳</span> ' if arrow else "") + h + (f"</{last}>" if last else ""))
        result += spans
        at += len(line) + 1
    return f'<pre class="{cls}">' + "\n".join(result) + "</pre>"


def table(rows):
    cells = [[inline(c.strip()) for c in re.sub(r"^\||\|$", "", r).split("|")] for r in rows]
    return f'<table class="n{len(cells[0])}"><thead><tr>' + "".join(f"<th>{c}</th>" for c in cells[0]) + "</tr></thead><tbody>" + \
        "".join("<tr>" + "".join(f"<td>{c}</td>" for c in r) + "</tr>" for r in cells[2:]) + "</tbody></table>"


def markdown(md, number=None, shift=0):
    """The small Markdown of the chapters, plus what the front pages use."""
    fences = []
    md = re.sub(r"^```(\w*)\n(.*?)\n```$", lambda m: fences.append((m[1], m[2])) or f"\4{len(fences) - 1}\4", md.strip(), flags=re.S | re.M)
    out = []
    for b in re.split(r"\n\s*\n", re.sub(r"(\x04\d+\x04)", r"\n\n\1\n\n", md)):
        b = b.strip("\n")
        if not b.strip():
            continue
        if m := re.match(r"\x04(\d+)\x04", b):
            lang, body = fences[int(m[1])]
            out.append(codebox(body, "out" if lang == "text" else "code"))
        elif m := re.match(r"(#+) (.*)", b):
            level, text = len(m[1]) + shift, m[2]
            if number and len(m[1]) == 2:
                number[1] += 1; text = f"{number[0]}.{number[1]} {text}"
            out.append(f"<h{level}>{inline(text)}</h{level}>")
            if "\n" in b:
                out.append(markdown(b.split("\n", 1)[1], number, shift))
        elif b.startswith("- "):
            out.append("<ul>" + "".join(f"<li>{inline(l)}</li>" for l in re.split(r"\n?^- ", b, flags=re.M)[1:]) + "</ul>")
        elif re.match(r"\d+\. ", b):
            out.append("<ol>" + "".join(f"<li>{inline(l)}</li>" for l in re.split(r"\n?^\d+\. ", b, flags=re.M)[1:]) + "</ol>")
        elif b.startswith("|"):
            out.append(table(b.split("\n")))
        elif "\n: " in b:
            term, meaning = b.split("\n: ", 1)
            out.append(f"<p class='entry'><strong>{inline(term)}</strong> {inline(meaning)}</p>")
        elif m := re.match(r"!\[([^\]]*)\]\(([^)]+)\)", b):
            out.append(picture(ROOT / m[2], m[1], "drawn", inline(b.split("\n", 1)[1]) if "\n" in b else ""))
        else:
            out.append(f"<p>{inline(b.replace(chr(10), ' '))}</p>")
    return "\n".join(out)


# ---------- pictures ----------
used = {}


def tidy(f, name):
    """Cuts the frame off a simulation picture and closes large empty gaps."""
    im = Image.open(f).convert("RGB")
    im = im.crop((12, 12, im.width - 12, im.height - 12))
    im.paste("white", (0, im.height - 40, 40, im.height)); im.paste("white", (im.width - 40, im.height - 40, im.width, im.height))
    im = im.crop(ImageChops.difference(im, Image.new("RGB", im.size, "white")).getbbox())
    ink = [im.crop((0, y, im.width, y + 1)).convert("L").getextrema()[0] < 250 for y in range(im.height)]
    rows, gap = [], 0
    for y, full in enumerate(ink):
        gap = 0 if full else gap + 1
        if gap <= 90:
            rows.append(y)
    new, start = Image.new("RGB", (im.width, len(rows)), "white"), 0
    for i in range(1, len(rows) + 1):
        if i == len(rows) or rows[i] != rows[i - 1] + 1:
            new.paste(im.crop((0, rows[start], im.width, rows[i - 1] + 1)), (0, start)); start = i
    PICS.mkdir(parents=True, exist_ok=True)
    new.save(PICS / name, dpi=(500, 500))
    return PICS / name


def picture(f, alt, cls="", caption=""):
    f = pathlib.Path(f); used[f.name] = f
    return f'<figure class="{cls}"><img src="images/{f.name}" alt="{html.escape(alt)}"/>' + (f"<figcaption>{caption}</figcaption>" if caption else "") + "</figure>"


def qr(url, name):
    f = PICS / name
    PICS.mkdir(parents=True, exist_ok=True)
    segno.make(url, error="m", micro=False).save(str(f), scale=16, border=2)
    used[name] = f
    return f'<img class="qr" src="images/{name}" alt="Square code that opens {esc(url)}"/>'


# ---------- chapters ----------
def box(cls, title, body):
    return f'<div class="box {cls}"><p class="boxtitle">{title}</p>{body}</div>'


def result(run):
    text, files = run
    shown = codebox(text, "out") if text else ""
    return shown + "".join(picture(f, "Result of the program above", {880: "mol", 1360: "bigmol"}.get(Image.open(f).width, "plot")) for f in files)


def reword(n, md):
    for old, new in WORDS.get(str(n), []):
        if old in md:
            md = md.replace(old, new); seen.add((n, old))
    return md


def chapter(c):
    n = c["n"]; run = runner.Chapter(n, PICS); number = [n, 0]; body, answers, count = [], [], 0
    md = lambda s, **k: markdown(reword(n, s), **k)
    line = lambda s: inline(reword(n, s))

    def later(label, content, tag="p"):                  # answers are printed at the back of the book
        nonlocal count
        count += 1
        a, q = f"a{n}-{count}", f"q{n}-{count}"
        answers.append(f'<div class="answer" id="{a}"><p class="boxtitle"><a href="{link("answers", q, n)}">{label}</a></p>{content}</div>')
        return f'<{tag} class="see" id="{q}"><a class="page" href="{link(n, a)}">Answer</a></{tag}>'
    link = lambda here, target, n=n: f"answers.xhtml#{target}" if here != "answers" else f"chapter-{n:02d}.xhtml#{target}"
    tries = figures = 0
    for b in c["blocks"]:
        t = b["t"]
        if t == "text":
            body.append(md(b["md"], number=number))
        elif t == "note":
            body.append(box(b["kind"], line(b["title"]), md(b["md"])))
        elif t == "sim":
            url = f"{SITE}interactive/index.html#chapter-{n}"
            shot = SHOTS / f"sim-{n}.png"
            image = picture(tidy(shot, shot.name), "Still picture of the simulation. " + b["md"], "sim") if shot.exists() else ""
            if not image:
                warnings.append(f"chapter {n}: no picture of the simulation {b['id']}")
            body.append(box("simbox", "Try the simulation", f'{image}<div class="scan"><a href="{url}">{qr(url, f"qr-{n}.png")}</a>{md(b["md"])}<p class="open"><a href="{url}">Open the simulation</a></p></div>'))
        elif t in ("run", "colab"):
            source = b["code"]
            body.append(codebox(source) + result(run.run(source)))
        elif t == "try":
            tries += 1
            solved = result(run.run(b["solution"]))
            body.append(box("try", f"Your turn {n}.{tries}", md(b["md"]) + codebox(b["starter"]) + later(f"Your turn {n}.{tries}", codebox(b["solution"]) + solved)))
        elif t == "quiz":
            options = "".join(f"<li>{line(o['text'])}</li>" for o in b["options"])
            letter = "ABCD"[[o["ok"] for o in b["options"]].index(True)]
            body.append(box("quiz", "Quick check", f'<p>{line(b["q"])}</p><ol class="abc">{options}</ol>' + later("Quick check", f"<p><strong>{letter}.</strong> {line(b['why'])}</p>")))
        elif t == "number":
            unit = "" if b["unit"] == "times" else ("" if b["unit"] == "°" else " ") + inline(b["unit"])
            body.append(box("quiz", "Quick check", f'<p>{line(b["q"])} ' + later("Quick check", f"<p><strong>{b['answer']}{unit}.</strong> {line(b['why'])}</p>", "span") + "</p>"))
        elif t == "notebook":
            tail = ""
            if b.get("answer"):
                tail = later("Lab notebook", codebox(b["answer"]) + result(run.run(b["answer"])))
            body.append(box("lab", "Lab notebook", md(b["md"]) + tail))
        elif t == "figure":
            figures += 1
            body.append(picture(ROOT / "src/figures" / f"{b['id']}.svg", b["alt"], "drawn", f"<strong>Figure {b['no']}</strong> {line(b['caption'])}"))
        else:
            raise SystemExit(f"Chapter {n} has a block that the KDP edition does not know: {t}")
    x = c["extra"]
    body.append(box("summary", "Summary", md(x["summary"])) + box("ai", "AI corner", md(x["ml"])))
    items = "".join(f'<div class="ex"><p><strong>{"★" * (i + 1)} {n}.{chr(65 + i)}</strong> {line(e["q"])} ' +
                    later(f"Exercise {n}.{chr(65 + i)} {'★' * (i + 1)}", markdown(e["solution"]), "span") + "</p></div>" for i, e in enumerate(x["exercises"]))
    body.append(f"<h2>Exercises</h2>{items}")
    head = (f'<p class="part">{PARTS[n]}</p>' if n in PARTS else "") + f'<h1 id="top-{n}"><span class="num">Chapter {n}</span> {inline(c["title"])}</h1>' \
        f'<p class="question">{inline(c["question"])}</p><table class="card"><tbody>' + "".join(
            f"<tr><th>{k}</th><td>{inline(v)}</td></tr>" for k, v in [("Level", f"{LEVEL[x['level']]} · {c['time']}"), ("Chemistry", c["chem"]), ("Python", c["python"]), ("CBSE", c["cbse"])]) + "</tbody></table>"
    return {"file": f"chapter-{n:02d}.xhtml", "title": f"{n}. {c['title']}", "cls": "chapter", "html": head + "\n".join(body)}, \
        f"<h2>Chapter {n}: {inline(c['title'])}</h2>" + "".join(answers)


def web_page(f, drop=()):
    """An appendix or front page of the website, without the parts that only work on a screen."""
    md = (ROOT / "jupyter-book" / f).read_text()
    md = md.replace("Solutions are in the drop-downs, so students can see them.", "Solutions are at the back of the book, so students can see them.")
    md = re.sub(r"The steps are in \[Your First Jupyter Notebook\]\([^)]*\)", "The steps are on the book's website", md)
    md = md.replace(" This is a draft edition for review.", "")
    md = md.replace("[Getting Python Running](installation.md)", "The next section")
    return markdown(md)


def pages():
    book = json.loads((ROOT / "book.json").read_text())
    done, answers = [], []
    for c in book:
        page, a = chapter(c); done.append(page); answers.append(a)
    how = markdown((HERE / "front/how_to_use.md").read_text()).replace("<p>{{qr}}</p>", f'<div class="scan"><a href="{SITE}">{qr(SITE + "intro.html", "qr-site.png")}</a><p>Scan this to open the book\'s website.</p></div>')
    P = lambda f, title, body, cls="front": {"file": f + ".xhtml", "title": title, "html": body, "cls": cls}
    legal = markdown((HERE / "front/copyright.md").read_text())
    apps = [("A1_cheatsheets", "A. Python Cheat Sheets"), ("A2_glossary", "B. Glossary"), ("A3_data", "C. Data and Constants"),
            ("A4_teachers", "D. For Teachers"), ("A5_references", "E. References and Further Reading")]
    logo = picture(HERE / "front/logo.png", "", "logo")
    title = f'{logo}<p class="t1">{TITLE}</p><p class="t2">{SUBTITLE}</p><p class="t3">Ten chapters for Classes 11 and 12</p><p class="t4">{AUTHOR}</p>'
    for n, rules in WORDS.items():
        if n != "comment":
            warnings.extend(f"chapter {n}: wording.json sentence not found: {old[:60]}" for old, _ in rules if (int(n), old) not in seen)
    return [P("title", TITLE, title, "titlepage"), P("copyright", "Copyright", legal, "legal")], \
        [P("preface", "Preface", web_page("front/preface.md")), P("how-to-use", "How to Use This Book", how)] + done + \
        [P("answers", "Answers", "<h1>Answers</h1>" + "".join(answers), "answers")] + \
        [P("appendix-" + "abcde"[i], t, web_page(f"appendices/{f}.md"), "appendix " + f) for i, (f, t) in enumerate(apps)]


# ---------- paperback ----------
def interior(front, main, ink):
    import weasyprint
    folder = OUT / f"print-{ink}"
    shutil.rmtree(folder, ignore_errors=True); (folder / "images").mkdir(parents=True)
    for name, f in used.items():
        if f.suffix == ".svg":               # drawings stay as sharp vector art; black ink gets grey versions of the colours
            svg = f.read_text()
            (folder / "images" / name).write_text(grey(svg) if ink == "black" else svg)
        elif ink == "black":
            flat(f).convert("L").save(folder / "images" / name, dpi=(400, 400))
        else:
            flat(f).save(folder / "images" / name, dpi=(400, 400))
    contents = "<h1>Contents</h1><div class='toc'>"
    for p in main:
        if (m := re.match(r"chapter-(\d+)", p["file"])) and int(m[1]) in PARTS:
            contents += f"<p class='tocpart'>{PARTS[int(m[1])]}</p>"
        if p["file"] == "answers.xhtml":
            contents += "<p class='tocpart'>At the back</p>"
        contents += f'<p><a href="#{p["file"]}">{inline(p["title"])}</a></p>'
    contents += "</div>"
    fix = lambda h: re.sub(r'href="[\w-]+\.xhtml#', 'href="#', h)
    parts = front + [{"file": "contents", "cls": "contents", "html": contents}] + main
    doc = f'<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"/><title>{TITLE}: {SUBTITLE}</title><meta name="author" content="{AUTHOR}"/></head><body class="{ink}">' + \
        "".join(f'<section class="{p["cls"]}" id="{p["file"]}"><span class="run">{inline(p.get("title", "Contents"))}</span>{fix(p["html"])}</section>' for p in parts) + "</body></html>"
    (folder / "book.html").write_text(doc)
    target = OUT / f"molecule-lab-paperback-{ink}.pdf"
    d = weasyprint.HTML(string=doc, base_url=str(folder) + "/").render(stylesheets=[str(HERE / "print.css")] + ([str(HERE / "print-india.css")] if ink == "black" else []))
    d.write_pdf(target)
    if ink == "black":
        shutil.copy(target, folder / "before.pdf")   # check.py reads the letter sizes here, because Ghostscript rescales the fonts
        convert(target, "Gray")                # the Indian printer asks for greyscale or CMYK files
    return len(d.pages)


def convert(f, space):
    """Rewrites a PDF in greyscale or CMYK, keeping its fonts and picture quality."""
    new = f.with_suffix(".new.pdf")
    subprocess.run(["gs", "-q", "-dNOPAUSE", "-dBATCH", "-sDEVICE=pdfwrite", "-dCompatibilityLevel=1.6", f"-sColorConversionStrategy={space}",
                    f"-sProcessColorModel=Device{space}", "-dEmbedAllFonts=true", "-dAutoFilterColorImages=false", "-dAutoFilterGrayImages=false",
                    "-dColorImageFilter=/FlateEncode", "-dGrayImageFilter=/FlateEncode", "-dDownsampleColorImages=false", "-dDownsampleGrayImages=false",
                    f"-sOutputFile={new}", str(f)], check=True)
    new.replace(f)


def grey(svg):
    def tone(m):
        h = m[1] if len(m[1]) == 6 else "".join(c * 2 for c in m[1])
        v = round(sum(int(h[i:i + 2], 16) * k for i, k in ((0, .299), (2, .587), (4, .114))))
        return f"#{v:02x}{v:02x}{v:02x}"
    return re.sub(r"#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b", tone, svg)


def flat(f):
    if f.suffix == ".svg":
        import pymupdf as fitz
        pix = fitz.open(f)[0]
        pix = pix.get_pixmap(matrix=fitz.Matrix(2000 / pix.rect.width, 2000 / pix.rect.width), alpha=False)
        return Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
    im = Image.open(f)
    if im.mode in ("RGBA", "LA", "P"):
        im = im.convert("RGBA"); back = Image.new("RGBA", im.size, "white"); back.alpha_composite(im); im = back
    return im.convert("RGB")


# ---------- Kindle ----------
def kindle(front, main, cover):
    target = OUT / "molecule-lab-kindle.epub"
    X = lambda title, body, cls="": f'<?xml version="1.0" encoding="utf-8"?>\n<!DOCTYPE html>\n<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" lang="en" xml:lang="en"><head><title>{esc(title)}</title><link rel="stylesheet" type="text/css" href="kindle.css"/></head><body class="{cls}">{body}</body></html>'
    nav = "<nav epub:type='toc' id='toc'><h1>Contents</h1><ol>" + "".join(f'<li><a href="{p["file"]}">{inline(p["title"])}</a></li>' for p in main) + "</ol></nav>"
    def screen(h):                            # Kindle wraps long lines itself, and links replace page numbers and square codes
        h = re.sub(r'\n *<span class="turn">↳</span> ', " ", h)
        for old, new in KINDLE_WORDS:
            if any(old in p["html"] for p in main):
                h = h.replace(old, new)
            else:
                warnings.append(f"Kindle wording not found: {old[:60]}")
        return h
    main = [{**p, "html": screen(p["html"])} for p in main]
    docs = front + main
    marks = '<nav epub:type="landmarks" id="landmarks" hidden=""><ol><li><a epub:type="toc" href="nav.xhtml">Contents</a></li><li><a epub:type="bodymatter" href="preface.xhtml">Start</a></li></ol></nav>'
    images = {n: f for n, f in used.items() if any(f"images/{n}" in p["html"] for p in docs)}
    uid = uuid.uuid5(uuid.NAMESPACE_URL, SITE + "kindle")
    item = lambda i, href, kind, extra="": f'<item id="{i}" href="{href}" media-type="{kind}"{extra}/>'
    opf = f'''<?xml version="1.0" encoding="utf-8"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="id" xml:lang="en"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
<dc:identifier id="id">urn:uuid:{uid}</dc:identifier><dc:title>{TITLE}: {SUBTITLE}</dc:title><dc:creator>{AUTHOR}</dc:creator><dc:language>en</dc:language><dc:date>{YEAR}</dc:date>
<meta property="dcterms:modified">{YEAR}-12-29T00:00:00Z</meta><meta name="cover" content="cover-image"/></metadata><manifest>
{item("nav", "nav.xhtml", "application/xhtml+xml", ' properties="nav"')}{item("ncx", "toc.ncx", "application/x-dtbncx+xml")}{item("css", "kindle.css", "text/css")}{item("cover-image", "images/cover.jpg", "image/jpeg", ' properties="cover-image"')}
{"".join(item("d" + str(i), p["file"], "application/xhtml+xml") for i, p in enumerate(docs))}
{"".join(item("i" + str(i), "images/" + n.replace(".svg", ".png"), "image/png") for i, n in enumerate(images))}</manifest><spine toc="ncx">
{"".join(f'<itemref idref="d{i}"/>' for i in range(len(front)))}<itemref idref="nav"/>{"".join(f'<itemref idref="d{i}"/>' for i in range(len(front), len(docs)))}</spine></package>'''
    ncx = f'<?xml version="1.0" encoding="utf-8"?><ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1"><head><meta name="dtb:uid" content="urn:uuid:{uid}"/></head><docTitle><text>{TITLE}</text></docTitle><navMap>' + \
        "".join(f'<navPoint id="n{i}" playOrder="{i + 1}"><navLabel><text>{esc(p["title"])}</text></navLabel><content src="{p["file"]}"/></navPoint>' for i, p in enumerate(main)) + "</navMap></ncx>"
    with zipfile.ZipFile(target, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("mimetype", "application/epub+zip", zipfile.ZIP_STORED)
        z.writestr("META-INF/container.xml", '<?xml version="1.0"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/book.opf" media-type="application/oebps-package+xml"/></rootfiles></container>')
        z.writestr("OEBPS/book.opf", opf); z.writestr("OEBPS/toc.ncx", ncx); z.writestr("OEBPS/nav.xhtml", X("Contents", nav + marks))
        z.write(HERE / "kindle.css", "OEBPS/kindle.css"); z.write(cover, "OEBPS/images/cover.jpg")
        for p in docs:
            z.writestr("OEBPS/" + p["file"], X(p["title"], re.sub(r'(src="images/[^"]+)\.svg"', r'\1.png"', p["html"]), p["cls"]))
        for n, f in images.items():
            im = flat(f); im.thumbnail((1800, 1800)); buf = io.BytesIO(); im.quantize(200, dither=0).save(buf, "PNG", optimize=True)
            z.writestr("OEBPS/images/" + n.replace(".svg", ".png"), buf.getvalue())
    return target


KINDLE_WORDS = [
    (" When a line of code is too long for the page, it continues on the next line after a small arrow, ↳. Do not type the arrow. Type the two parts as one line.", " A long line of code may wrap to fit your screen. Type it as one line."),
    ("Scan the square code beside it to play with the real thing.", "Open the interactive edition from the book's website to play with the real thing."),
    ("Scan this to open the book's website.", f'<a href="{SITE}intro.html">Open the book\'s website</a>')]
WORDS = json.loads((HERE / "wording.json").read_text()); seen = set()
if __name__ == "__main__":
    want = set(sys.argv[1:]) or {"black", "colour", "kindle"}   # black: Indian printer. colour, kindle: Amazon KDP
    runner.helpers()
    front, main = pages()
    import cover
    report = {}
    for ink in ("black", "colour"):
        if ink in want:
            report[ink] = interior(front, main, ink)
            wrap_cover = OUT / f"molecule-lab-paperback-{ink}-cover.pdf"
            cover.paperback(report[ink], ink, wrap_cover)
            convert(wrap_cover, "CMYK")
    if "kindle" in want:
        kindle(front, main, cover.kindle(OUT / "molecule-lab-kindle-cover.jpg"))
    left = [(p["file"], m) for p in main if p["file"].startswith("chapter") for m in re.findall(r"[^.>]*(?:Press <strong>|this page|Drag a|Click)[^.<]*", p["html"])]
    warnings.extend(f"{f}: may only make sense on a screen: {m.strip()[:90]}" for f, m in left)
    print("pages", report); print("\n".join("CHECK " + w for w in warnings))
