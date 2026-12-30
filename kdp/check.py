"""Checks the finished files against the printers' rules. python kdp/check.py"""
import pathlib, sys
import pymupdf
OUT = pathlib.Path(__file__).resolve().parent / "build"
# name, inside, outside, top, bottom: the least distance from the page edge to anything printed (inches)
RULES = [("colour", .375, .25, .25, .25), ("black", .74, .49, .49, .49)]
bad = 0
for ink, inside, outside, top, bottom in RULES:
    d = pymupdf.open(OUT / f"molecule-lab-paperback-{ink}.pdf")
    before = OUT / "print-black/before.pdf"
    letters = pymupdf.open(before) if ink == "black" else d
    worst, small, lowres, fonts = {}, set(), set(), set()
    for n, p in enumerate(d, 1):
        W, H = p.rect.width / 72, p.rect.height / 72
        assert (round(W, 3), round(H, 3)) == (6, 9), (n, W, H)
        boxes = [b["bbox"] for b in p.get_text("dict")["blocks"]] + [x["rect"] for x in p.get_drawings()] + [i["bbox"] for i in p.get_image_info()]
        for x0, y0, x1, y1 in boxes:
            if x1 - x0 < .5 or y1 <= y0: continue
            left, right = (inside, outside) if n % 2 else (outside, inside)
            for side, gap, need in (("left", x0 / 72, left), ("right", W - x1 / 72, right), ("top", y0 / 72, top), ("bottom", H - y1 / 72, bottom)):
                if gap < need - .005: worst.setdefault(side, []).append((n, round(gap, 3)))
        for b in letters[n - 1].get_text("dict")["blocks"]:
            for l in b.get("lines", []):
                small |= {(n, round(s["size"], 2), s["text"][:20]) for s in l["spans"] if s["size"] < 6.95 and s["text"].strip()}
        for i in p.get_image_info():
            dpi = i["width"] / ((i["bbox"][2] - i["bbox"][0]) / 72)
            if dpi < 299: lowres.add((n, round(dpi)))
        fonts |= {f[3] for f in p.get_fonts() if f[1] == "n/a"}
        blank = not boxes and n > 1
        if blank: worst.setdefault("blank", []).append(n)
    print(ink, len(d), "pages | outside the margins:", {k: v[:5] for k, v in worst.items()}, "| under 7 pt:", sorted(small)[:5], "| under 300 dpi:", sorted(lowres)[:8], "| fonts not embedded:", fonts)
    bad += bool(worst or small or lowres or fonts)
    c = pymupdf.open(OUT / f"molecule-lab-paperback-{ink}-cover.pdf")[0]
    per, bleed = {"colour": (.002252, .125), "black": (.001968, .2)}[ink]
    want = (12 + per * len(d) + 2 * bleed, 9 + 2 * bleed); have = (c.rect.width / 72, c.rect.height / 72)
    ok = all(abs(a - b) < .01 for a, b in zip(want, have)); bad += not ok
    print(f"  cover {have[0]:.3f} x {have[1]:.3f} in, expected {want[0]:.3f} x {want[1]:.3f}:", "ok" if ok else "WRONG")
sys.exit(bool(bad))
