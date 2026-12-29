"""Draws every figure of the book into src/figures.
Usage: python src/tools/make_figures.py [name ...]   (needs fonttools, brotli, rdkit, numpy)

Rules: 1000 units wide, labels at least 24 units high, white background, and
nothing that can only be understood in colour. Molecule layouts come from RDKit
or from measured angles, so the structures are chemically correct."""
import math
import sys
from pathlib import Path
import numpy as np
from draw import *

OUT = HERE.parent / 'figures'
FIGS = {}


def figure(f):
    FIGS[f.__name__.replace('_', '-')] = f
    return f


def rd(smiles, scale=62, turn=0, hydrogens=True):
    """Flat layout of a molecule: ([(symbol, x, y)], [(i, j, order)]), centred on zero."""
    from rdkit import Chem
    from rdkit.Chem import AllChem
    m = Chem.MolFromSmiles(smiles)
    if hydrogens:
        m = Chem.AddHs(m)
    Chem.Kekulize(m, clearAromaticFlags=True)
    AllChem.Compute2DCoords(m)
    p = np.array(m.GetConformer().GetPositions())[:, :2] * [scale, -scale]
    a = math.radians(turn)
    p = p @ np.array([[math.cos(a), math.sin(a)], [-math.sin(a), math.cos(a)]])
    p -= (p.max(0) + p.min(0)) / 2
    return ([(at.GetSymbol(), *p[i]) for i, at in enumerate(m.GetAtoms())],
            [(b.GetBeginAtomIdx(), b.GetEndAtomIdx(), int(b.GetBondTypeAsDouble())) for b in m.GetBonds()])


def shells(f, x, y, counts, sym, charge='', r0=34, step=24, mark=True, mood=None):
    """Nucleus and electron shells. Electrons of the outer shell are drawn larger."""
    for k, n in reversed(list(enumerate(counts))):
        R = r0 + step * (k + 1)
        f.circle(x, y, R, 'none', SOFT, 3)
        last = k == len(counts) - 1 and mark
        for i in range(n):
            a = -math.pi / 2 + 2 * math.pi * i / n
            f.circle(x + R * math.cos(a), y + R * math.sin(a), 10 if last else 6, AMBER if last else INK, INK, 3 if last else 1)
    f.atom(x, y, r0, sym, mood, mood is None)
    return f


# ------------------------------------------------------------------ front
@figure
def meet_tara_and_moli():
    f = Fig(270)
    f.tara(130, 90, 0.92, 'happy', 'point')
    f.bubble(240, 28, 300, 100, "I'm Tara. I ask the\nquestions you'd ask.", (196, 92))
    f.moli(868, 142, 1.0, 'happy', 'wave', -1)
    f.bubble(396, 150, 324, 100, "I'm Moli, a molecule.\nI show how it works.", (784, 160))
    return f


# ------------------------------------------------------------------ chapter 1
@figure
def ch01_cards():
    f = Fig(360)
    def card(x, y, sym, name, mass, q=False):
        f.rect(x, y, 138, 104, PALE['amber'] if q else '#fff', 12, INK, 5 if q else 3.5, '10 8' if q else '')
        f.text(x + 69, y + 42, sym, 42, ROSE if q else INK)
        f.text(x + 69, y + 68, name, 24, SOFT, 500)
        f.text(x + 69, y + 94, mass, 25)
    card(410, 12, 'Si', 'silicon', '28.1')
    card(262, 124, 'Ga', 'gallium', '69.7')
    card(410, 124, '?', 'missing', 'about 72', True)
    card(558, 124, 'As', 'arsenic', '74.9')
    card(410, 236, 'Sn', 'tin', '118.7')
    f.tara(120, 128, 0.95, 'think', 'think')
    f.bubble(20, 8, 224, 50, 'Who lives here?', (120, 72))
    f.moli(850, 226, 1.0, 'happy', 'pointleft', -1)
    f.bubble(712, 8, 280, 84, 'The neighbours\ngive it away!', (850, 114))
    return f


@figure
def ch01_variables():
    f = Fig(236)
    for i, (n, v) in enumerate([('name', '"Sodium"'), ('protons', '11'), ('neutrons', '12'), ('electrons', '11')]):
        x = 24 + i * 176
        f.path(f'M{x + 8} 84H{x + 148}V200Q{x + 148} 216 {x + 132} 216H{x + 24}Q{x + 8} 216 {x + 8} 200Z', PALE['blue'])
        f.rect(x, 66, 156, 26, '#d8c3a5', 8)
        f.text(x + 78, 136, v, 34 if len(v) < 4 else 29)
        f.rect(x + 18, 158, 120, 40, '#fff', 8, INK, 3)
        f.text(x + 78, 187, n, 26)
    f.moli(866, 126, 0.84, 'happy', 'pointleft', -1)
    f.text(372, 42, 'A variable is a labelled jar: name outside, value inside', 28, SOFT, 500)
    return f


@figure
def ch01_shells():
    f = Fig(330)
    for x, c, s, t in [(110, [2, 1], 'Li', 'lithium 2, 1'), (320, [2, 8, 1], 'Na', 'sodium 2, 8, 1'), ]:
        shells(f, x, 146, c, s, r0=26, step=27)
        f.text(x, 290, t, 27)
    f.arrow(446, 146, 552, 146, INK, 7)
    f.text(500, 122, 'loses 1', 25, SOFT, 500)
    shells(f, 650, 146, [2, 8], 'Na', r0=26, step=27, mark=False)
    f.text(735, 74, '+', 48)
    f.text(650, 290, 'Na^+^ ion 2, 8', 27)
    f.circle(790, 100, 19, AMBER, INK, 4)
    f.face(790, 97, 22, 'happy')
    f.text(796, 152, 'electron', 25, SOFT, 500)
    f.moli(908, 214, 0.7, 'wow', 'down', -1)
    f.text(330, 322, 'One large dot = the single outer electron', 25, SOFT, 500)
    return f


@figure
def ch01_radius():
    f = Fig(290)
    r = {'Na': 186, 'Mg': 160, 'Al': 143, 'Si': 117, 'P': 110, 'S': 104, 'Cl': 99}
    x = 20
    for s, pm in r.items():
        R = pm * 0.42
        f.atom(x + R, 150, R, s, 'happy' if s in ('Na', 'Cl') else None)
        f.text(x + R, 258, str(pm), 27)
        x += 2 * R + 20
    f.text(912, 43, '(radius in pm)', 25, SOFT, 500)
    f.arrow(40, 34, 820, 34, INK, 6)
    f.rect(230, 14, 400, 42, '#fff', 8, 'none')
    f.text(430, 44, 'more protons pull harder', 28)
    return f


@figure
def ch01_salt():
    f = Fig(290)
    shells(f, 130, 140, [2, 8, 1], 'Na', r0=24, step=26, mark=False)
    shells(f, 420, 140, [2, 8, 7], 'Cl', r0=24, step=26, mark=False)
    f.circle(130, 38, 12, AMBER, INK, 4)
    f.arrow(146, 30, 392, 32, ROSE, 6, bend=-14)
    f.text(130, 276, 'sodium: 1 to give', 26)
    f.text(420, 276, 'chlorine: 1 short of 8', 26)
    f.arrow(540, 140, 610, 140, INK, 8, 24)
    f.atom(705, 150, 52, 'Na', 'happy')
    f.text(752, 92, '+', 44)
    f.atom(836, 150, 72, 'Cl', 'happy')
    f.text(912, 84, '−', 48)
    f.text(778, 276, 'opposite charges attract', 26)
    return f


# ------------------------------------------------------------------ chapter 2
@figure
def ch02_paracetamol():
    f = Fig(400)
    f.path('M30 230a62 62 0 0 1 124 0v50a62 62 0 0 1 -124 0z', '#fff', INK, 5)
    f.line(32, 254, 152, 254, INK, 4)
    f.text(92, 234, '500', 30)
    f.text(92, 296, 'mg', 28)
    f.moli(92, 97, 0.6, 'happy', 'wave')
    f.arrow(172, 254, 232, 254, INK, 7)
    f.text(202, 226, 'zoom', 25, SOFT, 500)
    a, b = rd('CC(=O)Nc1ccc(O)cc1', 47)
    P = [(s, 505 + x, 205 + y) for s, x, y in a]
    for i, j, n in b:
        f.bond(P[i][1], P[i][2], P[j][1], P[j][2], n, 5, 9)
    for s, x, y in P:
        if s == 'H':
            f.circle(x, y, 13, '#fff', INK, 3)
        else:
            f.atom(x, y, 22, s)
    for i, (s, n) in enumerate([('C', 8), ('H', 9), ('N', 1), ('O', 2)]):
        y = 60 + i * 64
        f.atom(836, y, 25, s)
        f.text(880, y + 11, f'× {n}', 32, anchor='start')
    f.text(878, 320, 'C~8~H~9~NO~2~', 34)
    f.text(505, 388, 'one paracetamol molecule (small white balls are hydrogen)', 26, SOFT, 500)
    return f


@figure
def ch02_bridge():
    f = Fig(280)
    for x, t, s, c in [(20, 'grams', 'what you weigh', 'amber'), (385, 'moles', 'what equations use', 'teal'), (750, 'particles', 'what is really there', 'violet')]:
        f.rect(x, 104, 230, 100, PALE[c], 18, INK, 5)
        f.text(x + 115, 150, t, 38)
        f.text(x + 115, 184, s, 24, SOFT, 500)
    for x, a, b in [(250, '÷ molar mass', '× molar mass'), (615, '× 6.022 × 10^23^', '÷ 6.022 × 10^23^')]:
        f.arrow(x + 8, 138, x + 128, 138, INK, 7)
        f.arrow(x + 128, 172, x + 8, 172, INK, 7)
        f.text(x + 67, 82, a, 27)
        f.text(x + 67, 246, b, 27)
    f.text(500, 36, 'Every mole problem is a walk along this road', 28, SOFT, 500)
    return f


@figure
def ch02_string():
    f = Fig(300)
    for i, (c, k) in enumerate(zip('H2SO4', ['starts H', '2 of them', 'starts S', 'starts O', '4 of them'])):
        x = 20 + i * 118
        f.rect(x, 62, 106, 96, PALE['teal'] if c.isalpha() else PALE['amber'], 12, INK, 5)
        f.text(x + 53, 130, c, 60)
        f.text(x + 53, 48, str(i), 28, SOFT)
        f.text(x + 53, 188, k, 24, SOFT, 500)
    f.text(315, 238, 'positions count from 0', 26)
    f.text(315, 276, 'capital = new element, digit = how many', 26, SOFT, 500)
    f.line(636, 20, 636, 280, '#c5ccd3', 4)
    f.atom(730, 100, 46, 'Co', fill='#7f8fa3')
    f.text(730, 186, '"Co"', 32)
    f.text(730, 220, 'cobalt', 26, SOFT, 500)
    f.text(730, 250, '1 element', 26, SOFT, 500)
    f.bond(866, 100, 928, 100, 3, 6, 11)
    f.atom(862, 100, 34, 'C')
    f.atom(936, 100, 34, 'O')
    f.text(899, 186, '"CO"', 32)
    f.text(899, 220, 'carbon', 26, SOFT, 500)
    f.text(899, 250, 'monoxide', 26, SOFT, 500)
    return f


@figure
def ch02_stack():
    f = Fig(290)
    steps = [('Ca', [('Ca 1', 0)], 'read Ca'), ('(', [('Ca 1', 0), ('empty', 1)], 'new tray'), ('OH', [('Ca 1', 0), ('O 1  H 1', 1)], 'fill the top tray'), (')2', [('Ca 1  O 2  H 2', 0)], 'double it, pour it down')]
    for i, (ch, trays, t) in enumerate(steps):
        x = 14 + i * 248
        f.tag(x + 114, 34, ch, VIOLET, '#fff', 32, 20)
        for s, lv in trays:
            y = 190 - lv * 62
            f.path(f'M{x + 6} {y - 26}V{y + 22}H{x + 222}V{y - 26}', PALE['teal'] if lv == 0 else PALE['amber'], INK, 5)
            f.text(x + 114, y + 8, s, 28)
        f.text(x + 114, 256, t, 25 if i < 3 else 24, SOFT, 500)
        if i < 3:
            f.arrow(x + 224, 84, x + 254, 84, INK, 5, 14)
    return f


@figure
def ch02_fertiliser():
    f = Fig(330)
    a, b = rd('NC(=O)N', 48)
    f.mol(a, b, 175, 122, 1, {'H': 18, '*': 26})
    f.text(175, 270, 'urea', 30)
    f.text(175, 306, '2 N in 60 g', 27, SOFT, 500)
    s = 62
    cx, cy = 470, 125
    for dx, dy in [(0, -1), (0, 1), (-1, 0), (1, 0)]:
        f.bond(cx, cy, cx + dx * s, cy + dy * s)
        f.atom(cx + dx * s, cy + dy * s, 20, 'H')
    f.atom(cx, cy, 30, 'N')
    f.text(552, 72, '+', 40)
    cx = 690
    for k, a_ in enumerate((-90, 30, 150)):
        x, y = cx + 68 * math.cos(math.radians(a_)), cy + 10 + 68 * math.sin(math.radians(a_))
        f.bond(cx, cy + 10, x, y, 2 if k == 0 else 1)
        f.atom(x, y, 30, 'O')
    f.atom(cx, cy + 10, 30, 'N')
    f.text(776, 72, '−', 44)
    f.text(580, 270, 'ammonium nitrate', 30)
    f.text(580, 306, '2 N in 80 g', 27, SOFT, 500)
    for i, (n, v) in enumerate([('urea', 46.6), ('nitrate', 35.0)]):
        x = 846 + i * 78
        f.rect(x - 28, 240 - v * 3.6, 56, v * 3.6, [TEAL, '#cfd6dd'][i], 6, INK, 4)
        f.text(x, 230 - v * 3.6, f'{v:.0f}%', 27)
        f.text(x, 270, n, 25, SOFT, 500)
    f.text(884, 306, 'nitrogen by mass', 25, SOFT, 500)
    return f


# ------------------------------------------------------------------ chapter 3
@figure
def ch03_flames():
    f = Fig(330)
    for x, t, hot in [(210, 'plenty of air', True), (560, 'too little air', False)]:
        for dx in (-70, 0, 70):
            f.flame(x + dx, 196, 0.72 if hot else 1.12 - abs(dx) / 400, '#6db3f2' if hot else '#f6a623', '#d7ecff' if hot else '#ffe9a8')
        if not hot:
            for dx, dy in [(-46, 34), (24, 22), (84, 44)]:
                f.circle(x + dx, dy, 7, INK, 'none')
        f.rect(x - 120, 196, 240, 34, '#8b98a5', 10)
        f.text(x, 266, t, 28)
    f.text(210, 304, 'blue, makes CO~2~ + H~2~O', 27, SOFT, 500)
    f.text(560, 304, 'yellow, makes soot + toxic CO', 27, SOFT, 500)
    f.tara(872, 130, 0.92, 'wow', 'pointleft', -1)
    f.bubble(706, 8, 284, 50, 'Open the window!', (872, 74))
    return f


@figure
def ch03_balance():
    f = Fig(360)
    f.path('M500 340L455 340L500 262L545 340Z', '#cfd6dd', INK, 5)
    f.line(70, 258, 930, 258, INK, 10)
    f.rect(60, 232, 390, 22, PALE['teal'], 8)
    f.rect(550, 232, 390, 22, PALE['violet'], 8)
    s = 48
    for dx, dy in [(0, -1), (0, 1), (-1, 0), (1, 0)]:
        f.bond(140, 138, 140 + dx * s, 138 + dy * s, 1, 6)
        f.atom(140 + dx * s, 138 + dy * s, 20, 'H')
    f.atom(140, 138, 28, 'C')
    f.text(238, 150, '+', 40)
    f.pair(330, 90, 'O', 28, 2)
    f.pair(330, 180, 'O', 28, 2)
    f.co2(645, 138, 28)
    f.text(758, 150, '+', 40)
    f.water(856, 70, 28, face=False)
    f.water(856, 168, 28, face=False)
    f.text(255, 296, 'CH~4~ + 2 O~2~', 32)
    f.text(745, 296, 'CO~2~ + 2 H~2~O', 32)
    f.text(255, 332, '1 C,  4 H,  4 O', 28, SOFT, 500)
    f.text(745, 332, '1 C,  4 H,  4 O', 28, SOFT, 500)
    return f


@figure
def ch03_lpg():
    f = Fig(250)
    for x, n, t in [(190, 3, 'propane, C~3~H~8~'), (560, 4, 'butane, C~4~H~10~')]:
        d = 66
        X = [x + (i - (n - 1) / 2) * d for i in range(n)]
        for i in range(n - 1):
            f.bond(X[i], 110, X[i + 1], 110)
        for i, cx in enumerate(X):
            H = [(cx, 110 - 58), (cx, 110 + 58)] + ([(cx - 56, 110)] if i == 0 else []) + ([(cx + 56, 110)] if i == n - 1 else [])
            for hx, hy in H:
                f.bond(cx, 110, hx, hy)
                f.atom(hx, hy, 19, 'H')
            f.atom(cx, 110, 27, 'C')
        f.text(x, 222, t, 30)
    f.path('M800 100Q800 62 838 62H922Q960 62 960 100V206Q960 222 944 222H816Q800 222 800 206Z', '#e9785c', INK, 5)
    f.rect(850, 26, 60, 36, '#cfd6dd', 8)
    f.text(880, 158, 'LPG', 44, '#fff')
    return f


@figure
def ch03_matrix():
    f = Fig(400)
    X, Y = [270, 430, 590, 750], [196, 266, 336]
    f.rect(196, 156, 628, 220, PALE['grey'], 16, INK, 4)
    for x, t in zip(X, ['C~3~H~8~', 'O~2~', 'CO~2~', 'H~2~O']):
        f.text(x, 138, t, 32)
    f.text(350, 52, 'used up: plus', 28, SOFT, 500)
    f.text(670, 52, 'made: minus', 28, SOFT, 500)
    f.path('M210 70v12H490v-12M530 70v12H810v-12', 'none', SOFT, 4)
    f.line(510, 160, 510, 372, INK, 3, '8 8')
    for y, s, row in zip(Y, 'CHO', [[3, 0, -1, 0], [8, 0, 0, -2], [0, 2, -2, -1]]):
        f.atom(140, y, 28, s)
        for x, v in zip(X, row):
            f.text(x, y + 13, str(v).replace('-', '−'), 38, INK if v else '#a5afb8')
    f.text(900, 206, '= 0', 34)
    f.text(900, 276, '= 0', 34)
    f.text(900, 346, '= 0', 34)
    f.text(140, 138, 'element', 25, SOFT, 500)
    return f


@figure
def ch03_charge():
    f = Fig(300)
    def ions(x, items, total, t):
        f.rect(x, 20, 440, 190, PALE['teal'] if x < 100 else PALE['violet'], 18, INK, 4)
        for i, (n, s, q) in enumerate(items):
            y = 64 + i * 52
            f.text(x + 34, y + 10, f'{n}  {s}', 32, anchor='start')
            f.text(x + 400, y + 10, q, 32, anchor='end')
        f.text(x + 220, 252, f'total charge {total}', 32)
        f.text(x + 220, 286, t, 25, SOFT, 500)
    ions(20, [('1', 'MnO~4~^−^', '−1'), ('5', 'Fe^2+^', '+10'), ('8', 'H^+^', '+8')], '+17', 'before')
    ions(540, [('1', 'Mn^2+^', '+2'), ('5', 'Fe^3+^', '+15'), ('4', 'H~2~O', '0')], '+17', 'after')
    f.text(500, 128, '=', 54)
    return f


# ------------------------------------------------------------------ chapter 4
@figure
def ch04_rail():
    f = Fig(360)
    f.path('M330 70L346 200Q350 222 372 222H468Q490 222 494 200L510 70Z', '#b56a4a', INK, 5)
    f.path('M340 116L346 200Q350 222 372 222H468Q490 222 494 200L500 116Z', '#ffd166', 'none')
    f.path('M330 70L346 200Q350 222 372 222H468Q490 222 494 200L510 70', 'none', INK, 5)
    for x, y in [(372, 44), (420, 22), (468, 46)]:
        f.path(f'M{x - 9} {y}h18M{x} {y - 9}v18', 'none', AMBER, 6)
    f.text(420, 178, 'white hot', 28)
    f.path('M412 222h16v56h-16z', '#ffd166', INK, 4)
    f.path('M20 278H404V304H20ZM436 278H820V304H436Z', '#8b98a5', INK, 4)
    f.path('M404 278H436V304H404Z', '#ffd166', INK, 4)
    for x in range(60, 820, 110):
        f.rect(x - 28, 304, 56, 22, '#a97c50', 4, INK, 3)
    f.text(130, 150, 'Fe~2~O~3~ + 2 Al', 32)
    f.text(130, 188, 'powder', 26, SOFT, 500)
    f.arrow(228, 142, 322, 142, INK, 6)
    f.arrow(520, 170, 452, 246, INK, 5, 16, 18)
    f.text(620, 172, 'liquid iron', 30)
    f.text(620, 204, 'fills the gap', 26, SOFT, 500)
    f.moli(890, 218, 0.86, 'wow', 'up', -1)
    f.bubble(690, 14, 300, 54, 'Never try this yourself!', (890, 106))
    return f


@figure
def ch04_sandwich():
    f = Fig(290)
    def bread(x, y, c='#e8b878'):
        f.path(f'M{x} {y + 44}V{y + 18}Q{x - 6} {y} {x + 22} {y}H{x + 38}Q{x + 66} {y} {x + 60} {y + 18}V{y + 44}Z', c, INK, 4)
    def cheese(x, y):
        f.path(f'M{x} {y}h60v16h-60z', '#ffd84d', INK, 4)
    for i in range(10):
        bread(20 + (i % 5) * 66, 34 + (i // 5) * 58)
    for i in range(3):
        cheese(20 + i * 74, 176)
    f.text(184, 232, '10 bread + 3 cheese', 28)
    f.arrow(370, 118, 440, 118, INK, 8, 24)
    for i in range(3):
        x = 470 + i * 76
        bread(x, 48)
        cheese(x, 92)
        f.path(f'M{x} 108h60v26h-60z', '#e8b878', INK, 4)
    f.text(572, 184, '3 sandwiches', 28)
    f.text(572, 218, 'cheese ran out first', 25, SOFT, 500)
    for i in range(4):
        bread(720 + (i % 2) * 66, 44 + (i // 2) * 58, '#f2dcbc')
    f.text(782, 184, '4 bread', 28)
    f.text(782, 218, 'left over', 25, SOFT, 500)
    f.tara(918, 100, 0.8, 'happy', 'down', -1)
    f.text(500, 276, 'Limiting = the one that runs out first, not always the smallest pile', 27)
    return f


@figure
def ch04_molecules():
    f = Fig(280)
    for i in range(4):
        f.pair(74 + (i % 2) * 112, 70 + (i // 2) * 82, 'H', 25)
    f.text(130, 222, '4 H~2~', 34)
    f.text(130, 258, '÷ 2 = 2 rounds', 27)
    f.text(262, 124, '+', 44)
    for i, (x, y) in enumerate([(350, 52), (350, 118), (350, 184)]):
        f.pair(x, y - 6, 'O', 27, 2)
    f.text(350, 236, '3 O~2~  ÷ 1', 30)
    f.text(350, 268, '= 3 rounds', 27)
    f.arrow(446, 118, 528, 118, INK, 8, 24)
    for i in range(4):
        f.water(612 + (i % 2) * 118, 52 + (i // 2) * 88, 30, face=False)
    f.text(670, 236, '4 H~2~O made', 30)
    f.text(812, 124, '+', 44)
    f.pair(902, 112, 'O', 28, 2)
    f.text(902, 236, '1 O~2~ left', 30)
    f.text(745, 268, 'hydrogen is limiting', 27, SOFT, 500)
    return f


@figure
def ch04_route():
    f = Fig(240)
    B = [('grams of Al', '300 g'), ('moles of Al', '11.1 mol'), ('moles of Fe', '11.1 mol'), ('grams of Fe', '621 g')]
    for i, (a, b) in enumerate(B):
        x = 12 + i * 262
        f.rect(x, 82, 190, 92, PALE[['amber', 'teal', 'teal', 'amber'][i]], 16, INK, 5)
        f.text(x + 95, 118, a, 28)
        f.text(x + 95, 156, b, 32)
        if i < 3:
            f.arrow(x + 194, 128, x + 256, 128, INK, 7)
    f.text(237, 56, '÷ 26.98 g/mol', 26)
    f.text(499, 56, '× 2 Fe / 2 Al', 26)
    f.text(761, 56, '× 55.85 g/mol', 26)
    f.text(500, 222, 'Scales read grams, equations count moles. So convert, compare, convert back.', 26, SOFT, 500)
    return f


@figure
def ch04_yield():
    f = Fig(290)
    f.beaker(120, 216, 160, 180, '#cfd6dd', 0.8)
    f.text(120, 156, '621 g', 36)
    f.text(120, 254, 'theoretical yield', 27)
    f.beaker(850, 216, 160, 180, '#cfd6dd', 0.8 * 545 / 621)
    f.text(850, 156, '545 g', 36)
    f.text(850, 254, 'actual yield', 27)
    f.arrow(220, 130, 748, 130, INK, 8, 24)
    for x, t in [(330, 'stuck to\nthe crucible'), (490, 'never\nmixed well'), (650, 'side\nreactions')]:
        f.arrow(x, 134, x, 186, ROSE, 6, 18)
        f.text(x, 216, t, 26, SOFT, 500)
    f.tag(484, 72, '545 ÷ 621 × 100 = 88 %', VIOLET, '#fff', 34, 24)
    return f


# ------------------------------------------------------------------ chapter 5
@figure
def ch05_leh():
    f = Fig(400)
    f.path('M330 330L560 110L640 190L760 60L990 330Z', '#cfdbe6', INK, 5)
    f.path('M516 152L560 110L606 156L580 172L558 154L540 174ZM704 120L760 60L816 124L786 144L758 116L730 142Z', '#fff', INK, 4)
    f.rect(0, 326, 1000, 74, '#dcebd6', 0, 'none')
    f.line(0, 328, 1000, 328, INK, 5)
    f.path('M40 316C300 316 420 316 520 262S640 200 700 178', 'none', '#fff', 16)
    f.path('M40 316C300 316 420 316 520 262S640 200 700 178', 'none', SOFT, 4, '14 12')
    def packet(x, y, w, fat, mood):
        h = 108
        f.path(f'M{x - w} {y - h / 2}Q{x} {y - h / 2 - fat} {x + w} {y - h / 2}Q{x + w + fat * .6} {y} {x + w} {y + h / 2}Q{x} {y + h / 2 + fat} {x - w} {y + h / 2}Q{x - w - fat * .6} {y} {x - w} {y - h / 2}Z', '#f7c948', INK, 5)
        f.tag(x, y - 24, 'CHIPS', ROSE, '#fff', 24, 10)
        f.face(x, y + 16, 40, mood)
    packet(150, 226, 48, 4, 'sleepy')
    packet(800, 236, 50, 30, 'wow')
    for a in (0, 90, 180, 270):
        dx, dy = math.cos(math.radians(a)), math.sin(math.radians(a))
        f.arrow(150 + dx * 124, 226 + dy * 104, 150 + dx * 72, 226 + dy * 70, INK, 8, 20)
    for a in (0, 180):
        dx = math.cos(math.radians(a))
        f.arrow(800 + dx * 118, 236, 800 + dx * 82, 236, INK, 4, 14)
    f.text(150, 390, 'Delhi: 99 kPa outside', 29)
    f.text(800, 390, 'Leh: 67 kPa outside', 29)
    f.tara(330, 86, 0.72, 'think', 'think', 1)
    f.bubble(400, 14, 252, 50, 'Who blew it up?', (378, 74))
    return f


@figure
def ch05_laws():
    f = Fig(330)
    rng = np.random.default_rng(4)
    def cyl(x, frac, n=9, hot=False):
        h, top = 150, 64
        yp = top + h * (1 - frac)
        f.rect(x, yp + 14, 120, top + h - yp - 14, PALE['blue'], 0, 'none')
        for i in range(n):
            a, b = i % 3, i // 3
            hh = (top + h - yp - 34)
            f.circle(x + 26 + a * 34, yp + 30 + (b + .1) * hh / 3, 9, ROSE if hot else VIOLET, INK, 3)
        f.path(f'M{x} {top - 6}V{top + h}H{x + 120}V{top - 6}', 'none', INK, 6)
        f.rect(x + 4, yp, 112, 14, '#8b98a5', 3)
        f.line(x + 60, yp, x + 60, yp - 26, INK, 7)
        return yp
    y = cyl(40, 1.0)
    f.arrow(100, 6, 100, 36, INK, 7, 16)
    y = cyl(280, 0.5)
    f.arrow(320, 58, 320, 104, INK, 7, 16)
    f.arrow(360, 58, 360, 104, INK, 7, 16)
    f.arrow(180, 138, 262, 138, INK, 6)
    f.text(220, 250, 'Boyle: double the pressure,', 27)
    f.text(220, 282, 'half the volume', 27)
    f.text(220, 316, '(same temperature)', 25, SOFT, 500)
    f.line(500, 20, 500, 316, '#c5ccd3', 4)
    cyl(580, 0.5)
    y = cyl(820, 1.0, hot=True)
    f.arrow(720, 138, 802, 138, INK, 6)
    f.flame(880, 268, 0.42)
    f.text(640, 246, '150 K', 27)
    f.text(950, 246, '300 K', 27)
    f.text(745, 292, 'Charles: double the kelvins,', 27)
    f.text(745, 322, 'double the volume', 27)
    return f


@figure
def ch05_kelvin():
    f = Fig(330)
    top, bottom = 56, 274
    Y = lambda k: bottom - (bottom - top) * k / 400
    for x, u, side, vals in [(320, '°C', -1, ['100', '25', '0', '−273']), (520, 'K', 1, ['373', '298', '273', '0'])]:
        f.thermometer(x, 40, 230, 0)
        f.rect(x - 6, Y(298), 12, 284 - Y(298), ROSE, 6, 'none')
        f.text(x, 30, u, 32)
        for v, k, up in zip(vals, [373, 298, 273, 0], [-6, -4, 14, 9]):
            f.line(x + side * 16, Y(k), x + side * 32, Y(k), INK, 4)
            f.text(x + side * 42, Y(k) + 5 + up, v, 27, anchor='end' if side < 0 else 'start')
    for t, k, up in [('water boils', 373, -6), ('a warm room', 298, -4), ('ice melts', 273, 14), ('absolute zero', 0, 9)]:
        f.text(200, Y(k) + 5 + up, t, 27, SOFT, 500, 'end')
    f.moli(860, 210, 0.86, 'happy', 'pointleft', -1)
    f.bubble(630, 8, 356, 84, 'Only kelvin starts at a\nreal zero. Add 273.15!', (852, 106))
    return f


@figure
def ch05_real_gas():
    f = Fig(300)
    rng = np.random.default_rng(2)
    f.rect(20, 20, 270, 190, '#fff', 14, INK, 5)
    for x, y in [(60, 60), (120, 130), (180, 56), (240, 110), (80, 180), (200, 176), (150, 90), (252, 44)]:
        f.circle(x, y, 5, INK, 'none')
    f.text(155, 248, 'ideal: dots with no size', 27)
    f.text(155, 282, 'and no attraction', 27)
    f.rect(360, 20, 270, 190, '#fff', 14, INK, 5)
    for x, y in [(420, 70), (560, 62), (430, 160), (566, 160)]:
        f.co2(x, y, 17)
    f.text(495, 248, 'real: they take up', 27)
    f.text(495, 282, 'space (b)', 27)
    f.rect(700, 20, 270, 190, '#fff', 14, INK, 5)
    f.co2(835, 72, 24, True)
    f.co2(835, 162, 24, True)
    for x in (786, 835, 884):
        f.line(x, 100, x, 134, ROSE, 6, '3 10')
    f.text(835, 248, 'real: they pull on', 27)
    f.text(835, 282, 'each other (a)', 27)
    return f


# ------------------------------------------------------------------ chapter 6
@figure
def ch06_milk():
    f = Fig(330)
    def carton(x, y, mood, sour):
        f.path(f'M{x - 50} {y - 100}L{x - 30} {y - 140}H{x + 30}L{x + 50} {y - 100}V{y}H{x - 50}Z', '#fff', INK, 5)
        f.line(x - 50, y - 100, x + 50, y - 100, INK, 5)
        f.text(x, y - 66, 'milk', 28)
        f.face(x, y - 34, 46, mood)
        if sour:
            for d in (-26, 0, 26):
                f.path(f'M{x + d} {y - 154}q10 -10 0 -20t0 -20', 'none', '#7a9a3a', 5)
    f.line(20, 254, 290, 254, INK, 7)
    carton(130, 250, 'sad', True)
    f.circle(244, 72, 32, AMBER, INK, 4)
    f.text(150, 292, 'counter, 40 °C', 28)
    f.text(150, 324, 'sour in hours', 26, SOFT, 500)
    f.rect(340, 30, 230, 226, PALE['blue'], 16, INK, 6)
    f.line(556, 100, 556, 170, INK, 7)
    carton(450, 246, 'happy', False)
    f.text(455, 292, 'fridge, 4 °C', 28)
    f.text(455, 324, 'fine for days', 26, SOFT, 500)
    f.tara(690, 158, 0.86, 'think', 'think', 1)
    f.bubble(596, 14, 220, 50, 'Same milk?', (700, 92))
    f.moli(892, 224, 0.8, 'happy', 'up', -1)
    f.bubble(780, 76, 212, 50, 'Only slower!', (892, 130))
    return f


@figure
def ch06_half_life():
    f = Fig(290)
    for p, (n, t) in enumerate([(16, 'start'), (8, '1 half-life'), (4, '2 half-lives'), (2, '3 half-lives')]):
        x = 14 + p * 250
        f.rect(x, 14, 210, 190, '#fff', 14, INK, 4)
        order = [5, 10, 0, 15, 3, 12, 6, 9, 1, 14, 4, 11, 2, 13, 7, 8]
        for i in range(16):
            cx, cy = x + 36 + (i % 4) * 46, 42 + (i // 4) * 45
            if order.index(i) < n:
                f.circle(cx, cy, 18, VIOLET, INK, 3)
                f.text(cx, cy + 9, 'A', 25, '#fff')
            else:
                f.rect(cx - 16, cy - 16, 32, 32, '#fff', 6, '#9aa5b0', 3)
                f.text(cx, cy + 9, 'B', 24, '#6b7682')
        f.text(x + 105, 240, t, 28)
        f.text(x + 105, 274, f'{n} of 16 left', 26, SOFT, 500)
        if p < 3:
            f.arrow(x + 214, 108, x + 246, 108, INK, 6, 16)
    return f


@figure
def ch06_euler():
    f = Fig(340)
    X = lambda t: 90 + t * 19
    Y = lambda c: 270 - c * 230
    f.arrow(90, 270, 700, 270, INK, 5, 18)
    f.arrow(90, 270, 90, 20, INK, 5, 18)
    f.text(690, 306, 'time', 28)
    f.text(60, 54, '[A]', 28)
    pts = [(t / 2, math.exp(-0.1 * t / 2)) for t in range(0, 61)]
    f.path('M' + 'L'.join(f'{X(t):.1f} {Y(c):.1f}' for t, c in pts), 'none', TEAL, 8)
    c = 1.0
    d = f'M{X(0)} {Y(1)}'
    for t in range(5, 31, 5):
        f.circle(X(t - 5), Y(c), 8, ROSE, INK, 3)
        c *= 0.5
        d += f'L{X(t):.1f} {Y(c):.1f}'
    f.path(d, 'none', ROSE, 5, '14 10')
    f.arrow(330, 74, 262, 118, INK, 4, 14)
    f.text(338, 74, 'true curve', 28, anchor='start')
    f.arrow(300, 306, 212, 236, INK, 4, 14)
    f.text(310, 322, 'big steps fall too far', 28, anchor='start')
    f.moli(880, 226, 0.92, 'happy', 'pointleft', -1)
    f.bubble(566, 14, 420, 92, 'Take a small step, look at the\nnew rate, then step again.', (868, 118))
    return f


@figure
def ch06_orders():
    f = Fig(290)
    for i, (t, ys, l) in enumerate([('zero order', '[A]', 0), ('first order', 'ln [A]', 1), ('second order', '1 / [A]', 2)]):
        x = 60 + i * 330
        f.arrow(x, 200, x + 240, 200, INK, 5, 16)
        f.arrow(x, 200, x, 20, INK, 5, 16)
        up = i == 2
        f.line(x + 14, 170 if up else 50, x + 210, 50 if up else 170, [TEAL, VIOLET, ROSE][i], 9)
        f.text(x + 134, 42 if not up else 180, f'{ys}', 32, anchor='start' if not up else 'middle')
        f.text(x + 232, 232, 't', 28)
        f.text(x + 110, 238, t, 29)
        f.text(x + 110, 274, ['slope = −k', 'slope = −k', 'slope = k'][i], 27, SOFT, 500)
    return f


@figure
def ch06_barrier():
    f = Fig(350)
    f.path('M20 250H170C260 250 270 80 350 80S440 290 530 290H640V340H20Z', '#dcebd6', 'none')
    f.path('M20 250H170C260 250 270 80 350 80S440 290 530 290H640', 'none', INK, 6)
    for x, y, m in [(80, 214, 'sad'), (238, 150, 'flat')]:
        f.circle(x, y, 32, '#b9a6f5', INK, 4)
        f.face(x, y - 2, 34, m)
    f.circle(350, 44, 32, '#b9a6f5', INK, 4)
    f.face(350, 42, 34, 'happy')
    f.rect(554, 226, 60, 60, AMBER, 12, INK, 4)
    f.face(584, 254, 34, 'happy')
    f.line(178, 250, 440, 250, SOFT, 4, '8 8')
    f.arrow(350, 246, 350, 92, ROSE, 6, 18, both=True)
    f.text(372, 206, 'E~a~', 38, anchor='start')
    f.text(92, 326, 'reactants', 28)
    f.text(560, 326, 'products', 28)
    # share of fast molecules, from the Boltzmann factor for 50 kJ/mol
    f.text(810, 46, 'molecules with enough', 27)
    f.text(810, 76, 'energy to get over', 27)
    for x, t, h, n in [(740, '25 °C', 72, '1'), (880, '35 °C', 72 * 1.93, 'about 2 times')]:
        f.rect(x - 44, 286 - h, 88, h, [PALE['blue'], ROSE][x > 800], 8, INK, 5)
        f.text(x, 326, t, 28)
    f.text(740, 200, '1', 32)
    f.text(880, 134, '1.9', 32)
    return f


# ------------------------------------------------------------------ chapter 7
@figure
def ch07_setup():
    f = Fig(430)
    f.line(150, 24, 150, 408, INK, 9)
    f.rect(60, 402, 300, 18, '#8b98a5', 6)
    f.line(150, 80, 268, 80, INK, 8)
    f.rect(252, 14, 36, 210, '#fff', 6, INK, 4)
    f.rect(256, 70, 28, 152, PALE['blue'], 2, 'none')
    for i in range(6):
        f.line(252, 50 + i * 28, 266, 50 + i * 28, INK, 3)
    f.rect(244, 224, 52, 14, '#8b98a5', 4)
    f.path('M264 238V256H276V238', '#fff', INK, 4)
    f.path('M270 264q9 13 0 18q-9 -5 0 -18z', BLUE, INK, 3)
    f.flask(270, 400, 0.72, '#fbd9e7', 0.5, 'happy')
    for y, a, b, x2 in [(110, 'burette:', 'NaOH of known strength', 292), (232, 'tap:', 'one drop at a time', 300), (360, 'flask:', 'measured acid + phenolphthalein', 330)]:
        f.arrow(410, y - 8, x2, y - 8, INK, 4, 14)
        f.text(420, y, a, 28, anchor='start')
        f.text(420 + f.width(a + ' ', 28), y, b, 27, SOFT, 500, 'start')
    f.tara(890, 110, 0.86, 'happy', 'pointleft', -1)
    f.bubble(520, 14, 262, 54, 'Stop at pale pink!', (838, 84))
    return f


@figure
def ch07_scale():
    f = Fig(310)
    cols = ['#d9363e', '#e25a3a', '#ea8135', '#f2a93b', '#f5c84a', '#e6db5c', '#b9d567', '#7fc97f', '#56b8a0', '#4aa3c7', '#4a86d0', '#5a6fce', '#6c5ac8', '#7a49b8', '#83399f']
    w = 63
    for i, c in enumerate(cols):
        x = 27 + i * w
        f.rect(x, 124, w, 58, c, 0, INK, 3)
        f.text(x + w / 2, 163, str(i), 30, '#fff' if i in (0, 1, 10, 11, 12, 13, 14) else INK)
    for v, t, up in [(1.5, 'stomach\nacid', 1), (2.2, 'lemon', 0), (5, 'black coffee', 1), (7, 'pure water', 0), (8.3, 'baking soda', 1), (12.4, 'lime water', 0)]:
        x = 27 + (v + 0.5) * w
        if up:
            f.arrow(x, 88, x, 120, INK, 4, 12)
            f.text(x, 78 - (30 if '\n' in t else 0), t, 26)
        else:
            f.arrow(x, 218, x, 186, INK, 4, 12)
            f.text(x, 244, t, 26)
    f.text(27, 296, 'more H^+^', 28, anchor='start')
    f.text(973, 296, 'less H^+^', 28, anchor='end')
    f.arrow(810, 286, 190, 286, INK, 5, 18)
    f.rect(330, 266, 340, 40, '#fff', 4, 'none')
    f.text(500, 296, 'each step left = 10 times more', 26, SOFT, 500)
    return f


@figure
def ch07_strong_weak():
    f = Fig(384)
    def hplus(x, y):
        f.circle(x, y, 19, '#fff', INK, 4)
        f.text(x, y + 9, 'H^+^', 24)
    f.beaker(180, 262, 320, 220, PALE['blue'], 0.9)
    for i, (x, y) in enumerate([(70, 100), (150, 90), (250, 98), (300, 160), (90, 180), (190, 170)]):
        hplus(x, y)
    for x, y in [(110, 138), (206, 126), (270, 218), (60, 230), (140, 224), (296, 112)]:
        f.circle(x, y, 23, ELEMENT['Cl'][0], INK, 4)
        f.text(x, y + 9, 'Cl^−^', 24, '#fff')
    f.text(180, 302, 'HCl, strong acid', 30)
    f.text(180, 336, 'every molecule splits', 26, SOFT, 500)
    f.beaker(520, 262, 320, 220, PALE['blue'], 0.9)
    for x, y in [(420, 110), (520, 96), (616, 116), (440, 176), (616, 184), (530, 230)]:
        f.rect(x - 42, y - 21, 84, 42, PALE['amber'], 20, INK, 4)
        f.text(x, y + 9, 'HAc', 27)
    hplus(518, 152)
    f.tag(400, 232, 'Ac^−^', INK, '#fff', 25, 12)
    f.text(520, 302, 'acetic acid, weak acid', 30)
    f.text(520, 336, 'only a few split', 26, SOFT, 500)
    a, b = rd('CC(=O)O', 46)
    f.mol(a, b, 848, 124, 1, {'H': 17, '*': 24})
    f.text(850, 250, 'HAc = CH~3~COOH', 29)
    f.text(850, 296, 'Only the H on O', 26, SOFT, 500)
    f.text(850, 328, 'can leave as H^+^', 26, SOFT, 500)
    f.text(500, 376, 'Same concentration, very different amounts of H^+^', 28)
    return f


@figure
def ch07_bisection():
    f = Fig(290)
    X = lambda p: 40 + p * 47
    lo, hi = 0, 14
    for i, (m, t) in enumerate([(7, 'too basic: go left'), (3.5, 'too acidic: go right'), (5.25, 'too basic: go left')]):
        y = 50 + i * 68
        f.line(X(0), y, X(14), y, '#c5ccd3', 6)
        f.line(X(lo), y, X(hi), y, TEAL, 14)
        for v in (lo, hi):
            f.line(X(v), y - 16, X(v), y + 16, INK, 5)
        f.circle(X(m), y, 13, ROSE, INK, 4)
        f.text(X(m), y - 22, f'{m:g}', 27)
        f.text(X(14) + 22, y + 10, t, 26, SOFT, 500, 'start')
        lo, hi = (lo, m) if 'left' in t else (m, hi)
    f.text(X(0), 246, 'pH 0', 27)
    f.text(X(14), 246, '14', 27)
    f.text(500, 278, 'Test the middle, keep the half that holds the answer, repeat.', 27)
    return f


@figure
def ch07_curve():
    f = Fig(400)
    X = lambda v: 100 + v * 11
    Y = lambda p: 330 - p * 21
    f.rect(X(0), Y(10), 50 * 11, Y(8.2) - Y(10), '#fbd3e3', 0, 'none')
    f.arrow(100, 330, 690, 330, INK, 5, 18)
    f.arrow(100, 330, 100, 16, INK, 5, 18)
    for p in (0, 7, 14):
        f.text(86, Y(p) + 9, str(p), 27, anchor='end')
    f.text(134, 34, 'pH', 30)
    f.text(X(25), 366, '25 mL', 27)
    f.text(X(46), 366, 'NaOH added', 27)
    def ph(v):
        tot, lo, hi = 25 + v, 0.0, 14.0
        a, na = 2.5 / tot, 0.1 * v / tot
        for _ in range(40):
            m = (lo + hi) / 2
            h = 10 ** -m
            if h + na - 1e-14 / h - a * 1.8e-5 / (1.8e-5 + h) > 0:
                lo = m
            else:
                hi = m
        return lo
    pts = [(v / 4, ph(v / 4)) for v in range(0, 201)]
    f.path('M' + 'L'.join(f'{X(v):.1f} {Y(p):.1f}' for v, p in pts), 'none', VIOLET, 8)
    f.circle(X(12.5), Y(ph(12.5)), 10, '#fff', INK, 5)
    f.circle(X(25), Y(ph(25)), 10, '#fff', INK, 5)
    f.text(X(12), Y(4.7) + 54, 'flat: a buffer', 28)
    f.text(X(12), Y(4.7) + 84, 'pH = pK~a~ = 4.7', 26, SOFT, 500)
    f.arrow(X(19), 92, X(24.2), Y(ph(25)) - 14, INK, 4, 14)
    f.text(X(12.5), 84, 'steep: end point', 28)
    f.text(X(39), Y(9.1) + 9, 'indicator turns pink', 26)
    for i, (c, t, m) in enumerate([('#fff', 'before', 'sleepy'), ('#fbc6da', 'end point', 'happy'), ('#e5487a', 'too far', 'sad')]):
        y = 118 + i * 126
        f.flask(790, y, 0.66, c, 0.6, m)
        f.text(860, y - 26, t, 29, anchor='start')
    return f


# ------------------------------------------------------------------ chapter 8
@figure
def ch08_tadka():
    f = Fig(360)
    f.path('M40 250H230Q226 300 190 300H80Q44 300 40 250Z', '#4b5563', INK, 5)
    f.path('M230 262H300', 'none', INK, 14)
    f.flame(135, 352, 0.4)
    for x, y in [(80, 232), (120, 238), (170, 230), (196, 240)]:
        f.circle(x, y, 6, '#7a5230', INK, 2)
    rng = np.random.default_rng(11)
    p = [(150, 220)]
    for _ in range(46):
        a = rng.uniform(0, 2 * math.pi)
        x, y = p[-1][0] + 34 * math.cos(a) + 4, p[-1][1] + 34 * math.sin(a) - 1
        p.append((min(max(x, 40), 560), min(max(y, 40), 224)))
    f.path('M' + 'L'.join(f'{x:.0f} {y:.0f}' for x, y in p), 'none', VIOLET, 4)
    f.circle(*p[0], 9, INK, 'none')
    f.circle(*p[-1], 20, AMBER, INK, 4)
    f.face(p[-1][0], p[-1][1] - 1, 23, 'flat')
    f.text(545, 250, 'one scent molecule: fast, but it', 26)
    f.text(545, 280, 'turns at every collision', 26)
    f.arrow(330, 312, 742, 312, TEAL, 6, 18)
    f.text(540, 346, 'moving air carries it across the room', 26, SOFT, 500)
    f.tara(884, 156, 1.0, 'happy', 'up', -1)
    f.bubble(700, 14, 284, 52, 'Mmm, who is cooking?', (880, 84), 26)
    return f


@figure
def ch08_class():
    f = Fig(300)
    f.rect(20, 20, 330, 250, '#2f5f9e', 14, INK, 5)
    for i in range(1, 8):
        f.line(24, 20 + i * 31, 346, 20 + i * 31, '#4a7ab8', 2)
    f.text(185, 62, 'class Particle', 34, '#fff')
    f.text(185, 112, 'has:  x, y, vx, vy', 29, '#fff', 500)
    f.text(185, 156, 'can:  move()', 29, '#fff', 500)
    f.text(185, 194, 'energy()', 29, '#fff', 500)
    f.text(185, 246, 'the blueprint', 27, '#dbe8f7', 500)
    f.arrow(366, 145, 446, 145, INK, 8, 24)
    for i, (x, y, dx, dy, t) in enumerate([(530, 108, 42, -56, '(3, 4)'), (722, 100, -64, -16, '(−4, 1)'), (890, 70, 16, 48, '(1, −3)')]):
        f.arrow(x, y, x + dx * 1.3, y + dy * 1.3, INK, 6, 18)
        f.circle(x, y, 36, [AMBER, TEAL, '#b9a6f5'][i], INK, 5)
        f.face(x, y - 3, 40, 'happy')
        f.text(x, 192, f'v = {t}', 28)
    f.text(710, 246, 'objects: same plan, each with its own numbers', 27, SOFT, 500)
    return f


@figure
def ch08_hits():
    f = Fig(300)
    rng = np.random.default_rng(3)
    for x, w, t, n in [(30, 380, 'roomy box', 2), (520, 190, 'half the space', 4)]:
        f.rect(x, 24, w, 190, '#fff', 4, INK, 8)
        k = 0
        P = [(0.15, .2), (.4, .3), (.7, .22), (.25, .55), (.55, .6), (.82, .55), (.15, .83), (.5, .86), (.8, .84)]
        for a, b in P:
            cx, cy = x + 20 + a * (w - 40), 24 + 14 + b * 160
            f.circle(cx, cy, 12, VIOLET, INK, 3)
        for j in range(n):
            y = 24 + 190 * (j + .5) / n
            f.path(f'M{x + w + 12} {y - 12}l18 -8M{x + w + 14} {y}h22M{x + w + 12} {y + 12}l18 8', 'none', ROSE, 6)
        f.text(x + w / 2, 254, t, 29)
        f.text(x + w / 2, 286, ['hits per second: 1×', 'hits per second: 2×'][x > 100], 27, SOFT, 500)
    f.moli(892, 176, 0.86, 'happy', 'pointleft', -1)
    f.bubble(772, 10, 216, 50, 'Same speeds!', (886, 78))
    return f


@figure
def ch08_spread():
    f = Fig(320)
    X = lambda v: 60 + v * 0.48
    M, T = 0.028, 298
    def mb(v, T):
        a = M / (2 * 8.314 * T)
        return 4 * math.pi * (a / math.pi) ** 1.5 * v * v * math.exp(-a * v * v)
    peak = max(mb(v, 298) for v in range(0, 1500, 10))
    Y = lambda p: 240 - p / peak * 200
    top = [(v, mb(v, 298)) for v in range(0, 1501, 25)]
    hot = [(v, mb(v, 600)) for v in range(0, 1501, 25)]
    f.path('M' + 'L'.join(f'{X(v):.1f} {Y(p):.1f}' for v, p in top) + 'Z', PALE['blue'], 'none')
    cut = [(v, p) for v, p in hot if v >= 1000]
    f.path(f'M{X(1000)} 240L' + 'L'.join(f'{X(v):.1f} {Y(p):.1f}' for v, p in cut) + f'L{X(1500)} 240Z', ROSE, 'none')
    f.path('M' + 'L'.join(f'{X(v):.1f} {Y(p):.1f}' for v, p in top), 'none', BLUE, 7)
    f.path('M' + 'L'.join(f'{X(v):.1f} {Y(p):.1f}' for v, p in hot), 'none', INK, 6, '16 10')
    f.arrow(60, 240, 830, 240, INK, 5, 18)
    f.line(60, 240, 60, 30, INK, 5)
    for v in (500, 1000):
        f.line(X(v), 240, X(v), 252, INK, 4)
        f.text(X(v), 280, str(v), 27)
    f.text(680, 306, 'speed (m/s)', 27, SOFT, 500)
    f.text(330, 66, 'N~2~ at 298 K', 28, anchor='start')
    f.text(478, 124, 'N~2~ at 600 K', 28, anchor='start')
    f.arrow(700, 186, 612, 226, INK, 4, 14)
    f.text(640, 172, 'the fast few', 28, anchor='start')
    f.circle(X(150), 214, 18, VIOLET, INK, 4)
    f.face(X(150), 212, 21, 'sleepy', '#fff')
    f.moli(918, 196, 0.62, 'happy', 'pointleft', -1)
    return f


@figure
def ch08_race():
    f = Fig(330)
    gases = [('H~2~', 2.016), ('He', 4.003), ('N~2~', 28.01), ('O~2~', 32.0), ('CO~2~', 44.01)]
    for i, (g, M) in enumerate(gases):
        v = math.sqrt(3 * 8.314 * 298 / (M / 1000))
        y = 42 + i * 54
        f.line(110, y + 27, 960, y + 27, '#c5ccd3', 3)
        f.text(56, y + 10, g, 32)
        x = 130 + v * 0.36
        for k in range(3):
            f.line(x - 60 - v * 0.03, y - 12 + k * 12, x - 34, y - 12 + k * 12, '#9aa5b0', 4)
        if g == 'H~2~':
            [f.circle(x + d, y, 15, '#fff', INK, 4) for d in (-12, 12)]
        elif g == 'He':
            f.circle(x, y, 17, '#ffe08a', INK, 4)
        elif g == 'CO~2~':
            [f.circle(x + d, y, 17, c, INK, 4) for d, c in ((-26, ELEMENT['O'][0]), (26, ELEMENT['O'][0]), (0, ELEMENT['C'][0]))]
        else:
            [f.circle(x + d, y, 19, ELEMENT[g[0]][0], INK, 4) for d in (-14, 14)]
        f.text(x + 58, y + 10, f'{v:.0f} m/s', 29, anchor='start')
    f.text(500, 322, 'Same temperature, same average energy: the light ones must run faster.', 26, SOFT, 500)
    return f


# ------------------------------------------------------------------ chapter 9
def lone(f, x, y, ang, r=36, d=44):
    a = math.radians(ang)
    cx, cy = x + d * math.cos(a), y + d * math.sin(a)
    f.ellipse(cx, cy, r, 22, '#fff3b8', INK, 3.5, ang)
    for s in (-1, 1):
        f.circle(cx + 6 * math.cos(a) - s * 9 * math.sin(a), cy + 6 * math.sin(a) + s * 9 * math.cos(a), 5, INK, 'none')


def arc(f, x, y, r, a1, a2, col=INK):
    p = [(x + r * math.cos(math.radians(a)), y + r * math.sin(math.radians(a))) for a in np.linspace(a1, a2, 20)]
    f.path('M' + 'L'.join(f'{a:.1f} {b:.1f}' for a, b in p), 'none', col, 5)


def wedge(f, x1, y1, x2, y2, dashed=False):
    L = math.hypot(x2 - x1, y2 - y1)
    ux, uy = -(y2 - y1) / L, (x2 - x1) / L
    if dashed:
        for i in range(1, 8):
            t = i / 8
            w = 3 + 9 * t
            cx, cy = x1 + (x2 - x1) * t, y1 + (y2 - y1) * t
            f.line(cx - ux * w, cy - uy * w, cx + ux * w, cy + uy * w, INK, 4)
    else:
        f.path(f'M{x1} {y1}L{x2 + ux * 12} {y2 + uy * 12}L{x2 - ux * 12} {y2 - uy * 12}Z', INK, INK, 2)


@figure
def ch09_lone_pairs():
    f = Fig(350)
    d = 88
    # methane: two bonds in the page, one towards you, one away
    for x, s, name, ang, lp in [(130, 'C', 'methane, CH~4~', '109.5°', 0), (390, 'N', 'ammonia, NH~3~', '107°', 1), (650, 'O', 'water, H~2~O', '104.5°', 2)]:
        y = 140
        if s == 'C':
            f.bond(x, y, x, y - d)
            f.bond(x, y, x - 82, y + 34)
            wedge(f, x, y, x + 34, y + 84)
            wedge(f, x, y, x + 84, y + 24, True)
            H = [(x, y - d), (x - 82, y + 34), (x + 34, y + 84), (x + 84, y + 24)]
            f.text(x - 46, y - 40, ang, 26)
        elif s == 'N':
            lone(f, x, y, -90, 40, 52)
            f.bond(x, y, x - 82, y + 34)
            wedge(f, x, y, x + 30, y + 84)
            wedge(f, x, y, x + 84, y + 24, True)
            H = [(x - 82, y + 34), (x + 30, y + 84), (x + 84, y + 24)]
            f.text(x - 34, y + 92, ang, 28)
        else:
            lone(f, x, y, -132, 40, 52)
            lone(f, x, y, -48, 40, 52)
            H = []
            for k in (-1, 1):
                a = math.radians(90 + k * 52.25)
                H.append((x + d * math.cos(a), y + d * math.sin(a)))
                f.bond(x, y, *H[-1])
            f.text(x, y + 84, ang, 28)
        f.atom(x, y, 34, s)
        for hx, hy in H:
            f.atom(hx, hy, 22, 'H')
        f.text(x, 290, name, 29)
        f.text(x, 324, ['4 bonds', '3 bonds + 1 lone pair', '2 bonds + 2 lone pairs'][lp], 25, SOFT, 500)
    f.moli(884, 216, 0.88, 'happy', 'pointleft', -1)
    f.bubble(762, 14, 228, 82, 'Lone pairs need\nmore room!', (880, 116))
    return f


@figure
def ch09_coordinates():
    f = Fig(330)
    ox, oy, k = 330, 236, 170
    for i in range(-1, 2):
        f.line(ox + i * k, 26, ox + i * k, 270, '#dfe4e9', 3)
    f.line(110, oy - k, 550, oy - k, '#dfe4e9', 3)
    f.arrow(100, oy, 580, oy, INK, 4, 16)
    f.arrow(ox, 280, ox, 14, INK, 4, 16)
    f.text(588, oy + 34, 'x', 28)
    f.text(ox + 26, 32, 'y', 28)
    hx, hy = 0.757 * k, 0.586 * k
    for s in (-1, 1):
        f.bond(ox, oy, ox + s * hx, oy - hy, 1, 8)
        f.atom(ox + s * hx, oy - hy, 26, 'H')
    f.atom(ox, oy, 38, 'O')
    arc(f, ox, oy, 66, -37.7, -142.3)
    f.rect(ox - 48, oy - 108, 96, 32, '#fff', 6, 'none')
    f.text(ox, oy - 82, '104.5°', 27)
    f.text(ox + hx + 12, oy - hy - 42, '(0.757, 0.586)', 27)
    f.text(ox - hx - 12, oy - hy - 42, '(−0.757, 0.586)', 27)
    f.text(ox + 46, oy + 42, '(0, 0)', 27, anchor='start')
    f.text(650, 98, 'bond length', 30, anchor='start')
    f.text(650, 134, '√(0.757^2^ + 0.586^2^)', 28, SOFT, 500, 'start')
    f.text(650, 168, '= 0.957 Å', 28, SOFT, 500, 'start')
    f.text(650, 226, 'A molecule in a computer', 28, anchor='start')
    f.text(650, 258, 'is a list of these points.', 28, anchor='start')
    f.text(330, 318, 'distances in ångströms', 25, SOFT, 500)
    return f


@figure
def ch09_shapes():
    f = Fig(374)
    r = 24
    def place(x, y, c, pts, orders, name, ex, deg, lp=None, o='F'):
        if lp is not None:
            lone(f, x, y, lp, 28, 36)
        for (dx, dy), n in zip(pts, orders):
            f.bond(x, y, x + dx, y + dy, n, 6, 10)
        for dx, dy in pts:
            f.atom(x + dx, y + dy, r, o)
        f.atom(x, y, 25, c)
        f.text(x, 236, name, 26)
        f.text(x, 292, ex, 27, SOFT, 500)
        f.text(x, 322, deg, 27, SOFT, 500)
    R = 72
    tri = [(R * math.cos(math.radians(a)), R * math.sin(math.radians(a))) for a in (-90, 30, 150)]
    place(100, 116, 'C', [(-62, 0), (62, 0)], [2, 2], 'linear', 'CO~2~', '180°', o='O')
    place(290, 126, 'B', tri, [1] * 3, 'trigonal planar', 'BF~3~', '120°')
    place(480, 100, 'S', [(R * math.cos(math.radians(a)), R * math.sin(math.radians(a))) for a in (30.5, 149.5)], [2, 2], 'bent', 'SO~2~', '119°', lp=-90, o='O')
    x, y = 682, 112                                            # trigonal bipyramid
    f.bond(x, y, x, y - 78); f.bond(x, y, x, y + 78); f.bond(x, y, x - 74, y)
    wedge(f, x, y, x + 52, y + 40); wedge(f, x, y, x + 58, y - 34, True)
    for dx, dy in [(0, -78), (0, 78), (-74, 0), (52, 40), (58, -34)]:
        f.atom(x + dx, y + dy, 23, 'Cl')
    f.atom(x, y, 25, 'P')
    f.text(x, 236, 'trigonal\nbipyramidal', 26, gap=1); f.text(x, 292, 'PCl~5~', 27, SOFT, 500); f.text(x, 322, '90° and 120°', 27, SOFT, 500)
    x = 890                                                    # octahedron
    f.bond(x, y, x, y - 78); f.bond(x, y, x, y + 78)
    for dx, dy, back in [(-70, 26, False), (56, 38, False), (70, -26, True), (-56, -38, True)]:
        wedge(f, x, y, x + dx, y + dy, back)
    for dx, dy in [(0, -78), (0, 78), (70, -26), (-56, -38), (-70, 26), (56, 38)]:
        f.atom(x + dx, y + dy, 22, 'F')
    f.atom(x, y, 25, 'S')
    f.text(x, 236, 'octahedral', 26); f.text(x, 292, 'SF~6~', 27, SOFT, 500); f.text(x, 322, '90°', 27, SOFT, 500)
    f.text(500, 362, 'solid wedge = towards you, striped wedge = away from you', 25, SOFT, 500)
    return f


@figure
def ch09_dipoles():
    f = Fig(350)
    f.co2(190, 120, 40, True)
    f.arrow(166, 54, 84, 54, ROSE, 8, 22)
    f.arrow(214, 54, 296, 54, ROSE, 8, 22)
    f.text(190, 226, 'arrows cancel', 30)
    f.text(190, 262, 'non-polar, a gas', 27, SOFT, 500)
    f.water(520, 90, 48)
    f.arrow(432, 118, 466, 66, ROSE, 8, 20)
    f.arrow(608, 118, 574, 66, ROSE, 8, 20)
    f.text(520, 34, 'δ−', 32)
    f.text(452, 184, 'δ+', 32)
    f.text(588, 184, 'δ+', 32)
    f.text(520, 226, 'arrows add up', 30)
    f.text(520, 262, 'polar, a liquid', 27, SOFT, 500)
    f.moli(860, 214, 0.95, 'happy', 'pointleft', -1)
    f.bubble(690, 14, 300, 84, 'Each arrow points\nto the greedy atom.', (850, 106))
    f.text(430, 316, 'δ+ and δ− mean "slightly positive" and "slightly negative".', 27, SOFT, 500)
    return f


@figure
def ch09_hydrogen_bonds():
    f = Fig(364)
    def w(x, y, turn, mood='happy'):
        f.water(x, y, 38, turn, True, mood)
        return [(x + 1.32 * 38 * math.cos(math.radians(90 + turn + s * 52.25)), y + 1.32 * 38 * math.sin(math.radians(90 + turn + s * 52.25))) for s in (-1, 1)]
    def hb(h, o):
        L = math.hypot(o[0] - h[0], o[1] - h[1])
        ux, uy = (o[0] - h[0]) / L, (o[1] - h[1]) / L
        f.line(h[0] + ux * 26, h[1] + uy * 26, o[0] - ux * 42, o[1] - uy * 42, ROSE, 7, '3 12')
    c, l, r, t = (300, 150), (150, 246), (450, 246), (330, 40)
    hc, hl, hr = w(*c, 0), w(*l, 60), w(*r, -60)
    hb(hc[1], l); hb(hc[0], r)
    o = (140, 92)
    ho = w(*o, -52.25 - 0) ; hb(min(ho, key=lambda p: math.dist(p, c)), c)
    q = (470, 92)
    hq = w(*q, 52.25) ; hb(min(hq, key=lambda p: math.dist(p, c)), c)
    f.text(300, 352, 'dotted: hydrogen bonds', 28)
    f.line(600, 24, 600, 340, '#c5ccd3', 4)
    f.text(800, 40, 'boiling points', 30)
    base, k = 216, 1.15
    f.line(650, base, 950, base, INK, 4)
    f.rect(700, base - 100 * k, 76, 100 * k, BLUE, 6, INK, 4)
    f.rect(840, base, 76, 60 * k, '#f3cf3b', 6, INK, 4)
    f.text(738, base + 36, 'H~2~O', 30)
    f.text(878, base - 14, 'H~2~S', 30)
    f.text(738, base - 100 * k - 12, '+100 °C', 27)
    f.text(878, base + 60 * k + 32, '−60 °C', 27)
    f.text(664, base - 10, '0', 27)
    return f


@figure
def ch09_smiles():
    f = Fig(300)
    f.text(250, 60, 'CC(=O)Nc1ccc(O)cc1', 38)
    f.text(250, 96, 'SMILES: the molecule as one word', 26, SOFT, 500)
    f.arrow(250, 116, 250, 166, INK, 7)
    f.rect(130, 176, 240, 74, PALE['violet'], 16, INK, 5)
    f.text(250, 224, 'RDKit', 38)
    f.arrow(384, 212, 470, 180, INK, 7)
    a, b = rd('CC(=O)Nc1ccc(O)cc1', 58, hydrogens=False)
    f.mol(a, b, 730, 130, 1, {'*': 25})
    f.text(730, 286, 'paracetamol, drawn and measured for you', 26, SOFT, 500)
    return f


# ------------------------------------------------------------------ chapter 10
@figure
def ch10_app():
    f = Fig(280)
    f.rect(14, 24, 260, 190, PALE['amber'], 16, INK, 5)
    for i, (t, p) in enumerate([('moles', .4), ('celsius', .7)]):
        y = 78 + i * 76
        f.text(36, y, t, 28, anchor='start')
        f.line(40, y + 24, 246, y + 24, SOFT, 7)
        f.circle(40 + 206 * p, y + 24, 15, VIOLET, INK, 4)
    f.arrow(284, 118, 354, 118, INK, 8, 22)
    f.rect(364, 54, 250, 130, PALE['teal'], 16, INK, 5)
    f.text(489, 112, 'gas_lab(...)', 34)
    f.text(489, 150, 'your function', 26, SOFT, 500)
    f.arrow(624, 118, 694, 118, INK, 8, 22)
    f.rect(704, 24, 282, 190, '#fff', 16, INK, 5)
    f.path('M734 44V180H964', 'none', INK, 5)
    f.path('M748 56C764 140 820 160 956 168', 'none', ROSE, 8)
    f.text(144, 254, 'sliders choose values', 27)
    f.text(489, 254, 'function calculates', 27)
    f.text(845, 254, 'graph and answer', 27)
    return f


@figure
def ch10_dose():
    f = Fig(330)
    X = lambda t: 70 + t * 17.5
    Y = lambda a: 262 - a * 0.19
    f.rect(X(0), Y(1000), X(24) - X(0), Y(300) - Y(1000), '#e3f3e6', 0, 'none')
    f.arrow(70, 262, 540, 262, INK, 5, 18)
    f.arrow(70, 262, 70, 24, INK, 5, 18)
    amt, pts = 0.0, []
    for i in range(241):
        if i % 60 == 0:
            amt += 500
        pts.append((i / 10, amt))
        amt -= 0.693 / 2.5 * amt * 0.1
    f.path('M70 262L' + 'L'.join(f'{X(t):.1f} {Y(a):.1f}' for t, a in pts[:-1]), 'none', VIOLET, 7)
    for t in (0, 6, 12, 18):
        f.ellipse(X(t) + 6, 286, 17, 10, '#fff', INK, 4)
        f.text(X(t) + 6, 322, f'{t} h', 26)
    f.line(X(0), Y(1000), X(24), Y(1000), ROSE, 5, '12 8')
    f.line(X(0), Y(300), X(24), Y(300), TEAL, 5, '12 8')
    f.text(X(24) + 10, Y(1000) + 9, 'too much', 27, anchor='start')
    f.text(X(24) + 10, Y(300) + 9, 'too little below', 27, anchor='start')
    f.text(X(24) + 10, Y(650) + 9, 'useful band', 27, SOFT, 500, 'start')
    f.tara(872, 138, 0.95, 'think', 'think', -1)
    f.bubble(690, 8, 300, 52, 'Every 6 hours enough?', (870, 76), 26)
    return f


@figure
def ch10_dilution():
    f = Fig(300)
    f.beaker(110, 220, 130, 150, '#e5487a', 0.6)
    f.text(110, 258, '2.0 M stock', 28)
    f.arrow(196, 120, 276, 120, INK, 7)
    f.path('M320 30H344V76Q360 92 360 112T344 148V210L332 232L320 210V148Q304 132 304 112T320 76Z', '#fff', INK, 5)
    f.path('M320 100H344V148V208L332 228L320 208Z', '#e5487a', 'none')
    f.text(332, 262, '12.5 mL', 30)
    f.arrow(390, 120, 466, 120, INK, 7)
    f.path('M540 20H572V110Q640 130 640 184Q640 222 604 222H508Q472 222 472 184Q472 130 540 110Z', '#fff', INK, 5)
    f.path('M476 168Q472 176 472 184Q472 220 508 220H604Q640 220 640 184Q640 176 636 168Q600 122 572 110V74H540V110Q500 124 476 168Z', '#fad3df', 'none')
    f.path('M540 20V110Q472 130 472 184Q472 222 508 222H604Q640 222 640 184Q640 130 572 110V20', 'none', INK, 5)
    f.line(532, 74, 580, 74, INK, 4)
    f.text(556, 262, 'water to 250 mL', 28)
    f.arrow(710, 74, 588, 74, INK, 4, 14)
    f.text(720, 84, 'the line', 27, SOFT, 500, 'start')
    f.text(820, 146, '2.0 × 12.5', 34)
    f.text(820, 186, '= 0.10 × 250', 34)
    f.text(820, 224, 'same moles, more water', 26, SOFT, 500)
    return f


@figure
def ch10_project():
    f = Fig(290)
    S = [('question', 'one sentence'), ('model', 'your program'), ('predict', 'write it down'), ('measure', 'in the lab'), ('compare', 'mind the gap')]
    for i, (a, b) in enumerate(S):
        x = 10 + i * 198
        f.rect(x, 60, 170, 96, PALE[['amber', 'teal', 'violet', 'blue', 'rose'][i]], 16, INK, 5)
        f.text(x + 85, 104, f'{i + 1}. {a}', 29)
        f.text(x + 85, 138, b, 24, SOFT, 500)
        if i < 4:
            f.arrow(x + 172, 108, x + 196, 108, INK, 6, 14)
    f.path('M887 160V206H293V170', 'none', ROSE, 7)
    f.arrow(293, 190, 293, 162, ROSE, 7, 20)
    f.rect(400, 184, 380, 44, '#fff', 8, 'none')
    f.text(590, 216, 'improve the model, go again', 28)
    f.text(500, 34, 'How scientists use a program', 29)
    f.text(500, 272, 'The gap between steps 3 and 4 is where you learn something new.', 27, SOFT, 500)
    return f


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    for name in sys.argv[1:] or FIGS:
        svg = FIGS[name]()
        (OUT / f'{name}.svg').write_text(svg.svg(), encoding='utf8')
        print(name, svg.h)
