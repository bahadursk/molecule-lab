"""A small cartoon drawing kit for the figures of The Molecule Lab.

Every drawing is original and made from simple shapes. A figure is 1000 units
wide. Text becomes outlines (Baloo 2, SIL Open Font License), so the figures
look the same on the website, in notebooks and in print.
"""
import math
import re
from pathlib import Path
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.ttLib import TTFont

HERE = Path(__file__).resolve().parent
INK, SOFT = '#22303c', '#5b6875'
TEAL, VIOLET, AMBER, ROSE, BLUE = '#0f9d8a', '#6c4ad6', '#f2a93b', '#e5487a', '#3f8fd6'
PALE = {'teal': '#e0f4f1', 'violet': '#ece6fb', 'amber': '#fdf0d8', 'rose': '#fde4ec', 'blue': '#e1eefa', 'grey': '#eef1f4'}
# fill and text colour of each element
ELEMENT = {'H': ('#ffffff', INK), 'C': ('#4b5563', '#fff'), 'N': ('#5a86e8', '#fff'), 'O': ('#e4484d', '#fff'),
           'Na': ('#9a6fe0', '#fff'), 'Cl': ('#3fa65a', '#fff'), 'S': ('#f3cf3b', INK), 'Fe': ('#c8743a', '#fff'),
           'Al': ('#b8c2cc', INK), 'F': ('#7fd6c2', INK), 'B': ('#f2b8a0', INK), 'Li': ('#c9a6f2', INK),
           'K': ('#7d4fc9', '#fff'), 'Cu': ('#3f8fd6', '#fff'), 'Mn': ('#a05bbd', '#fff'), 'Mg': ('#8fc9a0', INK), 'P': ('#f0964a', INK), 'Si': ('#d9c39a', INK)}

FONTS = {w: [TTFont(HERE / 'fonts' / f'baloo-2-latin-{w}-normal.woff2')] for w in (500, 700)}
_extra = Path('/usr/share/fonts/opentype/inter/Inter-SemiBold.otf')       # Greek letters and a few signs
if _extra.exists():
    for f in FONTS.values():
        f.append(TTFont(_extra))
_cache = {}


def glyph(ch, weight):
    if (ch, weight) not in _cache:
        for font in FONTS[weight]:
            name = font.getBestCmap().get(ord(ch))
            if name:
                gs, pen = font.getGlyphSet(), None
                pen = SVGPathPen(gs, ntos=lambda v: f'{v:.0f}')
                gs[name].draw(pen)
                _cache[ch, weight] = pen.getCommands(), gs[name].width / font['head'].unitsPerEm, 1 / font['head'].unitsPerEm
                break
        else:
            raise ValueError(f'no glyph for {ch!r}')
    return _cache[ch, weight]


class Fig:
    def __init__(self, height, width=1000):
        self.w, self.h, self.out, self.used = width, height, [], {}

    def add(self, s):
        self.out.append(s)
        return self

    # ---- basic shapes
    def rect(self, x, y, w, h, fill='#fff', r=14, line=INK, lw=4, dash=''):
        return self.add(f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="{r}" fill="{fill}" stroke="{line}" stroke-width="{lw if line != "none" else 0}"{f""" stroke-dasharray="{dash}" """ if dash else ""}/>')

    def circle(self, x, y, r, fill='#fff', line=INK, lw=4, dash=''):
        return self.add(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="{fill}" stroke="{line}" stroke-width="{lw if line != "none" else 0}"{f""" stroke-dasharray="{dash}" """ if dash else ""}/>')

    def ellipse(self, x, y, rx, ry, fill='#fff', line=INK, lw=4, turn=0):
        return self.add(f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="{rx:.1f}" ry="{ry:.1f}" fill="{fill}" stroke="{line}" stroke-width="{lw if line != "none" else 0}" transform="rotate({turn} {x:.1f} {y:.1f})"/>')

    def path(self, d, fill='none', line=INK, lw=4, dash=''):
        return self.add(f'<path d="{d}" fill="{fill}" stroke="{line}" stroke-width="{lw if line != "none" else 0}" stroke-linejoin="round" stroke-linecap="round"{f""" stroke-dasharray="{dash}" """ if dash else ""}/>')

    def line(self, x1, y1, x2, y2, col=INK, lw=4, dash=''):
        return self.path(f'M{x1:.1f} {y1:.1f}L{x2:.1f} {y2:.1f}', 'none', col, lw, dash)

    def arrow(self, x1, y1, x2, y2, col=INK, lw=6, head=20, bend=0, both=False, dash=''):
        """An arrow. bend pushes its middle sideways."""
        dx, dy = x2 - x1, y2 - y1
        L = math.hypot(dx, dy)
        cx, cy = (x1 + x2) / 2 - dy / L * bend, (y1 + y2) / 2 + dx / L * bend

        def tip(px, py, tx, ty):
            a = math.atan2(ty - py, tx - px)
            pts = [(tx - head * math.cos(a + s), ty - head * math.sin(a + s)) for s in (0.45, -0.45)]
            self.add(f'<path d="M{tx:.1f} {ty:.1f}L{pts[0][0]:.1f} {pts[0][1]:.1f}L{pts[1][0]:.1f} {pts[1][1]:.1f}Z" fill="{col}" stroke="{col}" stroke-width="2" stroke-linejoin="round"/>')
            return tx - 0.75 * head * math.cos(a), ty - 0.75 * head * math.sin(a)
        ex, ey = tip(cx, cy, x2, y2)
        sx, sy = tip(cx, cy, x1, y1) if both else (x1, y1)
        return self.path(f'M{sx:.1f} {sy:.1f}Q{cx:.1f} {cy:.1f} {ex:.1f} {ey:.1f}', 'none', col, lw, dash)

    # ---- text: ~sub~ and ^sup^, new lines with \n
    def width(self, s, size, weight=700):
        x = 0
        for part in re.split(r'(~[^~]+~|\^[^^]+\^)', s):
            k = 0.68 if len(part) > 2 and part[0] in '~^' and part[-1] == part[0] else 1
            x += sum(glyph(c, weight)[1] for c in (part[1:-1] if k < 1 else part)) * size * k
        return x

    def text(self, x, y, s, size=28, col=INK, weight=700, anchor='middle', gap=1.12):
        """y is the baseline of the first line."""
        assert size >= 24, f'text too small for print: {s}'
        for i, row in enumerate(s.split('\n')):
            w = self.width(row, size, weight)
            px, py = x - {'start': 0, 'middle': w / 2, 'end': w}[anchor], y + i * size * gap
            if px < 2 or px + w > self.w - 2 or py > self.h - 2:
                print(f'   text outside the figure: {row!r} {px:.0f}-{px + w:.0f} y {py:.0f}/{self.h}')
            for part in re.split(r'(~[^~]+~|\^[^^]+\^)', row):
                small = len(part) > 2 and part[0] in '~^' and part[-1] == part[0]
                k = 0.68 if small else 1
                up = {'~': 0.16, '^': -0.36}[part[0]] * size if small else 0
                for c in part[1:-1] if small else part:
                    d, adv, unit = glyph(c, weight)
                    if d:
                        gid = self.used.setdefault((c, weight), (f'g{len(self.used)}', d))[0]
                        s_ = size * k * unit
                        self.add(f'<use href="#{gid}" transform="translate({px:.1f} {py + up:.1f}) scale({s_:.4f} {-s_:.4f})" fill="{col}"/>')
                    px += adv * size * k
        return self

    def tag(self, x, y, s, fill=INK, col='#fff', size=26, pad=16):
        """A rounded label centred on x, y."""
        w = self.width(s, size) + 2 * pad
        self.rect(x - w / 2, y - size * 0.72, w, size * 1.44, fill, size * 0.72, 'none')
        return self.text(x, y + size * 0.33, s, size, col)

    def bubble(self, x, y, w, h, s, tail=(0, 0), size=27, fill='#fff', line=INK, gap=1.12):
        """A speech bubble whose tail points to the tail position."""
        tx, ty = tail
        cx, cy = x + w / 2, y + h / 2
        if y < ty < y + h:                       # tail leaves the left or right side
            bx = x if tx < cx else x + w
            by = min(max(ty, y + 34), y + h - 34)
            t, cover = f'M{bx} {by - 14}L{tx} {ty}L{bx} {by + 14}', f'M{bx} {by - 13}L{bx} {by + 13}'
        else:
            by = y if ty < cy else y + h
            bx = min(max(tx, x + 40), x + w - 40)
            t, cover = f'M{bx - 14} {by}L{tx} {ty}L{bx + 14} {by}', f'M{bx - 13} {by}L{bx + 13} {by}'
        self.rect(x, y, w, h, fill, 24, line, 4)
        self.path(t, fill, line, 4)
        self.path(cover, 'none', fill, 7)
        n = s.count('\n') + 1
        for row in s.split('\n'):
            if self.width(row, size, 500) > w - 16:
                print(f'   bubble text too wide: {row!r}')
        return self.text(cx, cy + size * 0.33 - (n - 1) * size * gap / 2, s, size, weight=500, gap=gap)

    # ---- atoms and molecules
    def face(self, x, y, r, mood='happy', col=INK):
        e, k = r * 0.30, max(2.2, r * 0.09)
        if mood == 'sleepy':
            for s in (-1, 1):
                self.path(f'M{x + s * e - k * 1.3:.1f} {y:.1f}q{k * 1.3:.1f} {k * 1.3:.1f} {k * 2.6:.1f} 0', 'none', col, max(2.5, r * 0.06))
        else:
            for s in (-1, 1):
                self.ellipse(x + s * e, y, k, k * 1.35, col, 'none')
        m = r * 0.24
        d = {'happy': f'q{m:.1f} {m * 0.9:.1f} {2 * m:.1f} 0', 'sleepy': f'q{m:.1f} {m * 0.5:.1f} {2 * m:.1f} 0', 'sad': f'm0 {m * 0.6:.1f}q{m:.1f} {-m * 0.9:.1f} {2 * m:.1f} 0', 'flat': f'h{2 * m:.1f}'}
        if mood == 'wow':
            return self.ellipse(x, y + r * 0.34, m * 0.5, m * 0.7, col, 'none')
        return self.path(f'M{x - m:.1f} {y + r * 0.26:.1f}{d.get(mood, d["happy"])}', 'none', col, max(2.5, r * 0.07))

    def atom(self, x, y, r, sym, mood=None, label=True, fill=None):
        f, c = ELEMENT.get(sym, ('#fff', INK))
        self.circle(x, y, r, fill or f, INK, max(3, min(4.5, r * 0.1)))
        self.path(f'M{x - r * 0.62:.1f} {y - r * 0.3:.1f}A{r * 0.7:.1f} {r * 0.7:.1f} 0 0 1 {x - r * 0.2:.1f} {y - r * 0.66:.1f}', 'none', '#fff' if sym != 'H' else '#d5dbe1', r * 0.12)
        if mood:
            self.face(x, y + (r * 0.22 if label else -r * 0.05), r * 0.92, mood, c)
            if label:
                self.text(x, y - r * 0.12, sym, max(24, r * 0.62), c)
        elif label:
            s = max(24, r * 1.0 if len(sym) == 1 else r * 0.82)
            self.text(x, y + s * 0.33, sym, s, c)
        return self

    def bond(self, x1, y1, x2, y2, n=1, lw=7, gap=11):
        L = math.hypot(x2 - x1, y2 - y1)
        ux, uy = -(y2 - y1) / L, (x2 - x1) / L
        for i in range(n):
            o = (i - (n - 1) / 2) * gap
            self.line(x1 + ux * o, y1 + uy * o, x2 + ux * o, y2 + uy * o, INK, lw)
        return self

    def mol(self, atoms, bonds, x, y, scale=1.0, r=None, faces=(), label=True):
        """atoms: [(symbol, x, y)], bonds: [(i, j, order)]. Placed with its origin at x, y."""
        r = r or {}
        P = [(s, x + ax * scale, y + ay * scale) for s, ax, ay in atoms]
        for i, j, n in bonds:
            self.bond(P[i][1], P[i][2], P[j][1], P[j][2], n, 6)
        for i, (s, ax, ay) in enumerate(P):
            R = r.get(s, r.get('*', 24 if s == 'H' else 32))
            self.atom(ax, ay, R, s, 'happy' if i in faces else None, label)
        return self

    def water(self, x, y, r=34, turn=0, face=True, mood='happy'):
        """O at x, y with hydrogens below, 104.5 degrees apart."""
        for s in (-1, 1):
            a = math.radians(90 + turn + s * 52.25)
            hx, hy = x + 1.32 * r * math.cos(a), y + 1.32 * r * math.sin(a)
            self.bond(x, y, hx, hy, 1, 7)
            if 0.62 * r >= 15:
                self.atom(hx, hy, 0.62 * r, 'H')
            else:
                self.circle(hx, hy, 0.62 * r, '#fff', INK, 3)
        return self.atom(x, y, r, 'O', mood if face else None, r >= 20)

    def pair(self, x, y, sym, r=26, n=1, gap=1.75, face=False):
        """A two-atom molecule such as H2 or O2."""
        d = r * gap / 2
        self.bond(x - d, y, x + d, y, n, 6, 10)
        self.atom(x - d, y, r, sym, 'happy' if face else None)
        return self.atom(x + d, y, r, sym, 'happy' if face else None)

    def co2(self, x, y, r=26, face=False):
        d = r * 2.1
        self.bond(x - d, y, x + d, y, 2, 6, 12)
        self.atom(x - d, y, r, 'O')
        self.atom(x + d, y, r, 'O')
        return self.atom(x, y, r * 0.95, 'C', 'happy' if face else None)

    # ---- the two characters of the book
    def moli(self, x, y, s=1.0, mood='happy', arms='wave', look=1):
        """Moli: a hexagon molecule on two legs, with atoms for hands. x, y is the middle of the body."""
        R = 78 * s
        for k in (-1, 1):                                       # legs and shoes
            self.line(x + k * 26 * s, y + 60 * s, x + k * 28 * s, y + 104 * s, INK, 8 * s)
            self.ellipse(x + k * 34 * s, y + 108 * s, 20 * s, 11 * s, VIOLET, INK, 4 * s)
        hands = {'wave': [(-112, 26), (108, -62)], 'point': [(-104, 40), (126, -10)], 'up': [(-106, -62), (106, -62)], 'down': [(-104, 44), (104, 44)], 'pointleft': [(-126, -10), (104, 40)]}[arms]
        for (hx, hy), col in zip(hands, (AMBER, ROSE)):
            k = 1 if hx > 0 else -1
            self.path(f'M{x + k * 62 * s:.1f} {y + 8 * s:.1f}Q{x + hx * 0.86 * s:.1f} {y + 20 * s:.1f} {x + hx * s:.1f} {y + hy * s:.1f}', 'none', INK, 8 * s)
            self.circle(x + hx * s, y + hy * s, 17 * s, col, INK, 4 * s)
        self.line(x, y - 66 * s, x, y - 98 * s, INK, 7 * s)      # one atom on top
        self.circle(x, y - 106 * s, 14 * s, AMBER, INK, 4 * s)
        pts = ' '.join(f'{x + R * math.cos(math.radians(a)):.1f},{y + R * math.sin(math.radians(a)):.1f}' for a in range(0, 360, 60))
        self.add(f'<polygon points="{pts}" fill="{TEAL}" stroke="{INK}" stroke-width="{5 * s}" stroke-linejoin="round"/>')
        self.path(f'M{x - 52 * s:.1f} {y - 14 * s:.1f}L{x - 32 * s:.1f} {y - 48 * s:.1f}', 'none', '#fff', 7 * s)
        for k in (-1, 1):                                       # big eyes
            ex = x + k * 23 * s
            self.ellipse(ex, y - 10 * s, 17 * s, 20 * s, '#fff', INK, 3.5 * s)
            self.circle(ex + look * 5 * s, y - 8 * s, 8 * s, INK, 'none')
            self.circle(ex + look * 5 * s + 3 * s, y - 11 * s, 2.6 * s, '#fff', 'none')
        if mood == 'wow':
            return self.ellipse(x, y + 32 * s, 9 * s, 12 * s, '#fff', INK, 3.5 * s)
        if mood == 'think':
            return self.path(f'M{x - 12 * s:.1f} {y + 33 * s:.1f}q{12 * s:.1f} {-7 * s:.1f} {24 * s:.1f} 0', 'none', '#fff', 6 * s)
        return self.path(f'M{x - 22 * s:.1f} {y + 23 * s:.1f}q{22 * s:.1f} {26 * s:.1f} {44 * s:.1f} 0z', '#fff', INK, 3.5 * s)

    def tara(self, x, y, s=1.0, mood='happy', arms='down', look=1):
        """Tara: a student with one long plait and round glasses. x, y is the middle of her head."""
        SKIN, HAIR, COAT = '#c98a5e', '#2b2230', '#fff'
        k = -1                                                  # the plait hangs on her left
        for i in range(4):
            self.ellipse(x + k * (58 + i * 3) * s, y + (38 + i * 25) * s, (17 - i * 1.6) * s, 15 * s, HAIR, INK, 3 * s)
        self.path(f'M{x + k * 78 * s:.1f} {y + 132 * s:.1f}l{10 * s:.1f} {-12 * s:.1f}l{10 * s:.1f} {12 * s:.1f}z', ROSE, INK, 3 * s)
        self.path(f'M{x - 58 * s:.1f} {y + 186 * s:.1f}Q{x - 62 * s:.1f} {y + 74 * s:.1f} {x:.1f} {y + 68 * s:.1f}Q{x + 62 * s:.1f} {y + 74 * s:.1f} {x + 58 * s:.1f} {y + 186 * s:.1f}Z', COAT, INK, 4.5 * s)
        self.path(f'M{x - 20 * s:.1f} {y + 72 * s:.1f}L{x:.1f} {y + 108 * s:.1f}L{x + 20 * s:.1f} {y + 72 * s:.1f}Z', AMBER, INK, 3.5 * s)
        self.line(x, y + 108 * s, x, y + 184 * s, INK, 3 * s)
        hands = {'down': [(-60, 160), (60, 160)], 'point': [(-60, 160), (112, 84)], 'pointleft': [(-112, 84), (60, 160)], 'up': [(-96, 50), (96, 50)], 'think': [(-60, 160), (34, 58)]}[arms]
        for hx, hy in hands:
            j = 1 if hx > 0 else -1
            d = f'M{x + j * 47 * s:.1f} {y + 98 * s:.1f}Q{x + j * 74 * s:.1f} {y + 134 * s:.1f} {x + hx * s:.1f} {y + hy * s:.1f}'
            self.path(d, 'none', INK, 25 * s)
            self.path(d, 'none', COAT, 17 * s)
            self.circle(x + hx * s, y + hy * s, 12 * s, SKIN, INK, 3.5 * s)
        self.circle(x, y - 6 * s, 59 * s, HAIR, INK, 4.5 * s)
        self.ellipse(x, y + 11 * s, 51 * s, 49 * s, SKIN, INK, 3.5 * s)
        for j in (-1, 1):                                       # hair swept to both sides from a parting
            self.path(f'M{x + 6 * s:.1f} {y - 42 * s:.1f}Q{x + (6 + j * 40) * s:.1f} {y - 42 * s:.1f} {x + j * 53 * s:.1f} {y + 12 * s:.1f}Q{x + j * 30 * s:.1f} {y - 14 * s:.1f} {x + 6 * s:.1f} {y - 27 * s:.1f}Z', HAIR, 'none')
        self.line(x + 6 * s, y - 62 * s, x + 6 * s, y - 28 * s, '#7a6a86', 3 * s)
        self.path(f'M{x - 34 * s:.1f} {y - 40 * s:.1f}q{12 * s:.1f} {-12 * s:.1f} {26 * s:.1f} {-13 * s:.1f}', 'none', '#6b5b78', 4 * s)
        for j in (-1, 1):
            ex = x + j * 20 * s
            self.circle(ex, y + 10 * s, 16 * s, '#fff', INK, 3.5 * s)
            self.circle(ex + look * 4 * s, y + 11 * s, 6 * s, INK, 'none')
        self.line(x - 4 * s, y + 10 * s, x + 4 * s, y + 10 * s, INK, 3.5 * s)
        if mood == 'wow':
            return self.ellipse(x, y + 40 * s, 7 * s, 8 * s, '#7a2c33', INK, 3 * s)
        if mood == 'think':
            return self.path(f'M{x - 10 * s:.1f} {y + 41 * s:.1f}q{10 * s:.1f} {-5 * s:.1f} {20 * s:.1f} 0', 'none', INK, 4 * s)
        return self.path(f'M{x - 15 * s:.1f} {y + 34 * s:.1f}q{15 * s:.1f} {18 * s:.1f} {30 * s:.1f} 0z', '#fff', INK, 3 * s)

    # ---- laboratory things
    def flask(self, x, y, s=1.0, fill='#f7c9dd', level=0.45, face=None):
        """A conical flask. x is its middle, y its base."""
        w, h, n = 74 * s, 150 * s, 20 * s
        yl = y - (h - 48 * s) * level
        half = n + (w - n) * (yl - (y - h + 48 * s)) / (h - 48 * s)
        self.path(f'M{x - half:.1f} {yl:.1f}L{x - w:.1f} {y - 12 * s:.1f}Q{x - w:.1f} {y:.1f} {x - w + 14 * s:.1f} {y:.1f}H{x + w - 14 * s:.1f}Q{x + w:.1f} {y:.1f} {x + w:.1f} {y - 12 * s:.1f}L{x + half:.1f} {yl:.1f}Z', fill, 'none')
        self.path(f'M{x - n:.1f} {y - h:.1f}V{y - h + 48 * s:.1f}L{x - w:.1f} {y - 12 * s:.1f}Q{x - w:.1f} {y:.1f} {x - w + 14 * s:.1f} {y:.1f}H{x + w - 14 * s:.1f}Q{x + w:.1f} {y:.1f} {x + w:.1f} {y - 12 * s:.1f}L{x + n:.1f} {y - h + 48 * s:.1f}V{y - h:.1f}', 'none', INK, 5 * s)
        self.path(f'M{x - n - 8 * s:.1f} {y - h:.1f}H{x + n + 8 * s:.1f}', 'none', INK, 7 * s)
        if face:
            self.face(x, y - 34 * s, 46 * s, face)
        return self

    def beaker(self, x, y, w=120, h=130, fill='#cfe6fa', level=0.6):
        """A beaker. x is its middle, y its base."""
        self.path(f'M{x - w / 2} {y - h * level}V{y - 12}Q{x - w / 2} {y} {x - w / 2 + 12} {y}H{x + w / 2 - 12}Q{x + w / 2} {y} {x + w / 2} {y - 12}V{y - h * level}Z', fill, 'none')
        return self.path(f'M{x - w / 2 - 10} {y - h}H{x - w / 2}V{y - 12}Q{x - w / 2} {y} {x - w / 2 + 12} {y}H{x + w / 2 - 12}Q{x + w / 2} {y} {x + w / 2} {y - 12}V{y - h}', 'none', INK, 5)

    def flame(self, x, y, s=1.0, outer='#f6a623', inner='#ffe08a'):
        self.path(f'M{x} {y}C{x - 42 * s} {y} {x - 40 * s} {y - 50 * s} {x - 12 * s} {y - 78 * s}Q{x - 6 * s} {y - 96 * s} {x} {y - 120 * s}Q{x + 8 * s} {y - 92 * s} {x + 20 * s} {y - 72 * s}C{x + 44 * s} {y - 44 * s} {x + 40 * s} {y} {x} {y}Z', outer, INK, 4)
        return self.path(f'M{x} {y - 6 * s}C{x - 20 * s} {y - 6 * s} {x - 20 * s} {y - 34 * s} {x} {y - 62 * s}C{x + 20 * s} {y - 34 * s} {x + 20 * s} {y - 6 * s} {x} {y - 6 * s}Z', inner, 'none')

    def thermometer(self, x, y, h, level, fill=ROSE):
        """x is the middle, y the top. level is 0 to 1."""
        self.rect(x - 13, y, 26, h, '#fff', 13, INK, 4)
        self.circle(x, y + h + 8, 24, fill, INK, 4)
        t = y + h - (h - 24) * level
        return self.rect(x - 6, t, 12, y + h - t + 4, fill, 6, 'none')

    def cube(self, x, y, w, h, d, fill='#f4f6f8'):
        self.path(f'M{x} {y}L{x + d} {y - d * .6}H{x + w + d}V{y + h - d * .6}L{x + w} {y + h}H{x}Z', fill)
        return self.path(f'M{x} {y}H{x + w}V{y + h}M{x + w} {y}L{x + w + d} {y - d * .6}', 'none')

    def svg(self):
        defs = ''.join(f'<path id="{i}" d="{d}"/>' for i, d in self.used.values())
        return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {self.w} {self.h}" width="{self.w}" height="{self.h}">'
                f'<rect width="{self.w}" height="{self.h}" fill="#fff"/><defs>{defs}</defs>' + ''.join(self.out) + '</svg>\n')
