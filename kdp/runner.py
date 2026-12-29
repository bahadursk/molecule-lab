"""Runs every program in the book and keeps its printed text and pictures for the KDP editions.
Pictures are made at their printed size, because KDP wants no lettering under 7 points."""
import contextlib, copy, io, random, re, sys, types
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
from cycler import cycler

STYLE = {"figure.figsize": (3.7, 2), "figure.constrained_layout.use": True, "savefig.dpi": 400, "font.family": "Inter", "font.size": 7.5,
         "axes.titlesize": 8, "axes.titleweight": "bold", "axes.spines.top": False, "axes.spines.right": False,
         "axes.linewidth": .7, "lines.linewidth": 1.5, "lines.markersize": 3, "legend.frameon": False,
         "legend.fontsize": 7.5, "xtick.labelsize": 7.5, "ytick.labelsize": 7.5, "mathtext.fontset": "dejavusans",
         "axes.prop_cycle": cycler(color=["#3b2a9e", "#0b7a6a", "#c8325f", "#c47d0e", "#30343f"]) + cycler(linestyle=["-", "--", "-.", ":", (0, (5, 1, 1, 1, 1, 1))])}
ELEMENT = {"H": ("#f4f4f4", .62), "C": ("#4a4f5c", 1), "N": ("#8fa3f0", 1), "O": ("#ef8a8a", 1), "F": ("#a7e0a7", .95),
           "S": ("#f3d25c", 1.2), "Cl": ("#8fd48f", 1.15), "P": ("#f0a860", 1.2)}
RADIUS = {"H": .31, "C": .76, "N": .71, "O": .66, "F": .57, "S": 1.05, "Cl": 1.02, "P": 1.07}


def draw_molecule(rows, label=True):
    """A ball-and-stick picture of 3D coordinates. The longest directions of the molecule face the reader."""
    names = [r[0] for r in rows]
    xyz = np.array([r[1] if len(r) == 2 else r[1:4] for r in rows], float)
    mid = xyz - xyz.mean(0)
    if len(rows) > 2:
        axes = np.linalg.svd(mid)[2]
        mid = mid @ axes.T
        flat = np.ptp(mid[:, 2]) < .2
        if not flat:                                     # turn it a little, so that no atom hides another
            a, b = np.radians(24), np.radians(16)
            mid = mid @ np.array([[np.cos(a), 0, np.sin(a)], [0, 1, 0], [-np.sin(a), 0, np.cos(a)]]).T
            mid = mid @ np.array([[1, 0, 0], [0, np.cos(b), -np.sin(b)], [0, np.sin(b), np.cos(b)]]).T
    big = len(rows) > 8
    fig = plt.figure(figsize=(3.4, 1.75) if big else (2.2, 1.25), layout="none")
    ax = fig.add_axes((0, 0, 1, 1))
    parts = []
    for i in range(len(rows)):
        for j in range(i):
            if np.linalg.norm(xyz[i] - xyz[j]) < 1.25 * (RADIUS.get(names[i], .8) + RADIUS.get(names[j], .8)):
                parts.append(((mid[i, 2] + mid[j, 2]) / 2 - .3, "bond", i, j))
        parts.append((mid[i, 2], "atom", i, None))
    for order, (_, kind, i, j) in enumerate(sorted(parts, key=lambda p: p[0])):
        if kind == "bond":
            for width, c in ((6, "#30343f"), (4, "#c9ccd6")):
                ax.plot(mid[[i, j], 0], mid[[i, j], 1], "-", color=c, lw=width * .6, zorder=order, solid_capstyle="round")
        else:
            c, size = ELEMENT.get(names[i], ("#d8b4f0", 1))
            ax.add_patch(plt.Circle(mid[i, :2], .34 * size, fc=c, ec="#30343f", lw=1, zorder=order))
            if label:
                ax.text(*mid[i, :2], names[i], ha="center", va="center", fontsize=7 if big else 8, weight="bold", zorder=order + .5,
                        color="white" if names[i] == "C" else "#14152a")
    ax.set_aspect("equal"); ax.axis("off")
    ax.set_xlim(mid[:, 0].min() - .5, mid[:, 0].max() + .5); ax.set_ylim(mid[:, 1].min() - .5, mid[:, 1].max() + .5)
    plt.show()


def helpers():
    view = types.ModuleType("molview")
    view.show_molecule = lambda atoms, bonds=None, label=True: draw_molecule(atoms, label)
    lab = types.ModuleType("labapp")

    def app(title, sliders, run):
        start = {k: s[2] for k, s in sliders.items()}
        print(title, "with", ", ".join(f"{k} = {v}" for k, v in start.items()))
        run(**start)
    lab.app = app
    p3d = types.ModuleType("py3Dmol")

    class View:
        def __init__(self, **k): pass
        def addModel(self, block, kind):
            lines = block.split("\n"); n = int(lines[3][:3])
            self.rows = [(l.split()[3], [float(v) for v in l.split()[:3]]) for l in lines[4:4 + n]]
        def setStyle(self, *a): pass
        def zoomTo(self): pass
        def show(self): draw_molecule(self.rows)
    p3d.view = View
    sys.modules.update(molview=view, labapp=lab, py3Dmol=p3d)


# named colours that stay apart when the page is printed in grey
matplotlib.colors._colors_full_map.update(red="#8f0e25", green="#58bd6b", magenta="#b0208a", gray="#777777")
matplotlib.colors._colors_full_map.cache.clear()


class Chapter:
    """One chapter's memory, shared by its programs as in a notebook."""
    def __init__(self, n, folder):
        self.n, self.folder, self.count, self.space = n, folder, 0, {"__name__": "__main__"}
        random.seed(n); np.random.seed(n)

    def run(self, code, may_fail=False):
        code = re.sub(r"^[!%].*$", "", code, flags=re.M)
        text, files = io.StringIO(), []

        def show(*a, **k):
            for number in plt.get_fignums():
                self.count += 1
                f = self.folder / f"ch{self.n:02d}-{self.count:02d}.png"
                fig = plt.figure(number)
                fig.savefig(f)
                files.append(f)
            plt.close("all")
        with plt.rc_context(STYLE):
            plt.show = show
            with contextlib.redirect_stdout(text):
                try:
                    exec(compile(code, f"chapter {self.n}", "exec"), self.space)
                    show()
                except Exception:
                    if not may_fail:
                        raise
                    plt.close("all")
        return text.getvalue().rstrip(), files
