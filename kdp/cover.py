"""The covers: one wrap-around PDF for the paperback, sized from the measured page count, and a JPEG for Kindle."""
import math
import pymupdf as fitz
import weasyprint

PRINTER = {"colour": (.002252, .125, True),       # Amazon KDP, standard colour: inches of spine per page, bleed, room for KDP's barcode
           "black": (.001968, .2, False)}         # Pothi.com, softcover. It adds no barcode, so one goes here once there is an ISBN
ELEMENTS = [("Mm", "Molar mass", 2), ("Eq", "Balanced equations", 3), ("Gl", "Gas laws", 5), ("Kn", "Reaction rates", 6), ("pH", "Acids and bases", 7), ("Vs", "Molecular shapes", 9)]
CSS = """@page { size: %fin %fin; margin: 0 } body { margin: 0; font-family: Inter; color: white; } .bg { position: absolute; background: #2a1c78; }
.a { position: absolute; } .t { font-weight: 800; line-height: 1; } """


def molecule(size):
    """The flask inside a benzene-like ring, drawn as shapes."""
    pts = [(math.cos(math.radians(60 * i - 90)), math.sin(math.radians(60 * i - 90))) for i in range(6)]
    P = [(200 + 150 * x, 200 + 150 * y) for x, y in pts]; Q = [(200 + 122 * x, 200 + 122 * y) for x, y in pts]
    line = lambda a, b, w: f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="#5fd6c1" stroke-width="{w}" stroke-linecap="round"/>'
    ring = "".join(line(P[i], P[(i + 1) % 6], 11) + (line(Q[i], Q[(i + 1) % 6], 6) if i % 2 else "") for i in range(6))
    colour = ["#f1a93b", "#e5487c", "#5fd6c1", "#f1a93b", "#e5487c", "#5fd6c1"]
    balls = "".join(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="25" fill="{c}" stroke="#2a1c78" stroke-width="5"/>' for (x, y), c in zip(P, colour))
    flask = '''<path d="M182 122 V172 L133 254 Q124 272 144 274 H256 Q276 272 267 254 L218 172 V122" fill="#fff"/><path d="M160 214 H240 L264 256 Q270 268 255 269 H145 Q130 268 136 256 Z" fill="#f1a93b"/>
<path d="M182 122 V172 L133 254 Q124 272 144 274 H256 Q276 272 267 254 L218 172 V122" fill="none" stroke="#14152a" stroke-width="8" stroke-linejoin="round"/><path d="M172 120 H228" stroke="#14152a" stroke-width="11" stroke-linecap="round"/>
<circle cx="190" cy="196" r="6" fill="#e5487c"/><circle cx="208" cy="182" r="5" fill="#0b7a6a"/><circle cx="196" cy="240" r="7" fill="#fff"/><circle cx="220" cy="250" r="5" fill="#fff"/>'''
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="{size}in" height="{size}in">{ring}{balls}{flask}</svg>'


def face(x, y, w, h):
    """The front cover, placed with its trimmed corner at x, y (inches)."""
    k = w / 6
    tiles = "".join(f'<div class="a" style="left:{x + (.5 + (i % 6) * .85) * k:.3f}in;top:{y + h - 2.12 * k:.3f}in;width:{.75 * k:.3f}in;height:{.75 * k:.3f}in;background:{c};border-radius:{.06 * k:.3f}in">'
                    f'<div style="font-size:{7.5 * k}pt;padding:{3.5 * k}pt 0 0 {4.5 * k}pt">{n}</div><div class="t" style="font-size:{17 * k}pt;text-align:center;margin-top:{2 * k}pt">{s}</div></div>'
                    for i, ((s, _, n), c) in enumerate(zip(ELEMENTS, ["#7a63e0", "#7a63e0", "#0f8f7d", "#0f8f7d", "#d13c6e", "#d13c6e"])))
    return f'''<div class="a t" style="left:{x + .5 * k}in;top:{y + .6 * k}in;width:{5 * k}in;font-size:{53 * k}pt;letter-spacing:-.02em">The Molecule Lab</div>
<div class="a" style="left:{x + .5 * k}in;top:{y + 2.2 * k}in;width:{5 * k}in;font-size:{17.5 * k}pt;font-weight:600;line-height:1.25;color:#8ff0de">Learning Chemistry<br/>by Coding in Python</div>
<div class="a" style="left:{x + 1.2 * k}in;top:{y + (2.95 + (h / k - 9) * .5) * k}in">{molecule(3.6 * k)}</div>{tiles}
<div class="a" style="left:{x + .5 * k}in;top:{y + h - 1.02 * k}in;width:{5 * k}in;font-size:{16 * k}pt;font-weight:700">Dr. Bahadur Sk</div>
<div class="a" style="left:{x + .5 * k}in;top:{y + h - .7 * k}in;width:{5 * k}in;font-size:{10 * k}pt;color:#d9d3ff">Ten chapters for Classes 11 and 12</div>'''


def paperback(pages, ink, target, w=6, h=9):
    each, bleed, barcode = PRINTER[ink]
    spine = pages * each
    lettering = max(7, min(11, (spine * 72 - 9) / .73))   # capital letters stay 1/16 inch from the folds
    W, H = 2 * w + spine + 2 * bleed, h + 2 * bleed
    text = "".join(f"<p style='margin:0 0 9pt'>{p}</p>" for p in [
        "<b style='font-size:15pt;line-height:1.3;color:#8ff0de'>Why does a packet of chips swell up on the road to Leh?</b>",
        "Each chapter of <i>The Molecule Lab</i> opens with a question like this one. Then you write a short Python program that answers it.",
        "You will predict an element the way Mendeleev did, teach a computer to balance equations, simulate a titration drop by drop and measure the angle inside a water molecule. No coding experience is needed. Your first program describes a sodium atom, and your last is a virtual laboratory that you designed.",
        "<b>Inside</b><br/>Ten chapters matched to the CBSE Chemistry (043) syllabus for 2026-27<br/>Programs with their printed results and graphs<br/>Thirty graded exercises, with full solutions at the back<br/>Free notebooks and simulations to scan and run"])
    label = f'<div class="a" style="left:{bleed + w}in;top:{bleed}in;width:{spine}in;height:{h}in"><svg xmlns="http://www.w3.org/2000/svg" width="{spine}in" height="{h}in" viewBox="0 0 {spine * 72} {h * 72}"><text transform="translate({spine * 36} 45) rotate(90)" dominant-baseline="central" font-family="Inter" font-weight="800" font-size="{lettering:.1f}" fill="#fff">The Molecule Lab</text><text transform="translate({spine * 36} {h * 72 - 40}) rotate(90)" dominant-baseline="central" text-anchor="end" font-family="Inter" font-weight="600" font-size="{min(9, lettering):.1f}" fill="#fff">Bahadur Sk</text></svg></div>' if pages > 79 else ""
    white = f'''<div class="a" style="left:{bleed + w - 2.4}in;top:{bleed + h - 1.6}in;width:2.1in;height:1.3in;background:#fff"></div>''' if barcode else ""
    page = f'''<style>{CSS % (W, H)}</style><div class="bg" style="left:0;top:0;width:{W}in;height:{H}in"></div>
<div class="a" style="left:{bleed + .55}in;top:{bleed + .7}in;width:{w - 1.1}in;font:11.3pt/1.45 Inter">{text}</div>
{white}
<div class="a" style="left:{bleed + .55}in;top:{bleed + h - .75}in;width:2.8in;font:9pt/1.4 Inter;color:#d9d3ff">bahadursk.github.io/molecule-lab</div>{label}{face(bleed + w + spine, bleed, w, h)}'''
    weasyprint.HTML(string=page).write_pdf(target)
    print(f"cover {ink}: {pages} pages, spine {spine:.3f} in, sheet {W:.3f} x {H:.3f} in")


def kindle(target):
    page = f'<style>{CSS % (6, 9.6)}</style><div class="bg" style="left:0;top:0;width:6in;height:9.6in"></div>{face(0, 0, 6, 9.6)}'
    doc = fitz.open("pdf", weasyprint.HTML(string=page).write_pdf())
    pix = doc[0].get_pixmap(matrix=fitz.Matrix(1600 / 432, 1600 / 432), alpha=False)
    pix.set_dpi(300, 300)
    pix.pil_save(target, quality=92, dpi=(300, 300))
    print("kindle cover", pix.width, "x", pix.height)
    return target
