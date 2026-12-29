// Turns a chapter into a Jupyter/Colab notebook, and packs files into a .zip.
const HELPERS = {
  molview: `%%writefile molview.py
# Helper for The Molecule Lab: 3D molecules with py3Dmol
import subprocess, sys
try:
    import py3Dmol
except ImportError:
    subprocess.check_call([sys.executable, "-m", "pip", "install", "-q", "py3Dmol"])
    import py3Dmol

def show_molecule(atoms, bonds=None, label=True):
    rows = [(a[0], a[1] if len(a) == 2 else a[1:4]) for a in atoms]
    xyz = f"{len(rows)}\\n\\n" + "\\n".join(f"{s} {p[0]} {p[1]} {p[2]}" for s, p in rows)
    view = py3Dmol.view(width=420, height=320)
    view.addModel(xyz, "xyz")
    view.setStyle({"stick": {"radius": 0.12}, "sphere": {"scale": 0.3}})
    if label:
        for s, p in rows:
            view.addLabel(s, {"position": dict(x=float(p[0]), y=float(p[1]), z=float(p[2])),
                              "fontSize": 12, "backgroundOpacity": 0.4})
    view.zoomTo()
    view.show()
`,
  labapp: `%%writefile labapp.py
# Helper for The Molecule Lab: sliders with ipywidgets
import os
from ipywidgets import interact, IntSlider, FloatSlider

def app(title, sliders, run):
    if os.environ.get("MOLECULE_LAB_STATIC"):      # building the printed page: draw it once
        print(title, "with", ", ".join(f"{k} = {s[2]}" for k, s in sliders.items()))
        run(**{k: s[2] for k, s in sliders.items()})
        return
    controls = {}
    for name, s in sliders.items():
        lo, hi, start = s[:3]
        whole = all(isinstance(v, int) for v in (lo, hi, start))
        step = s[3] if len(s) > 3 else (1 if whole else (hi - lo) / 100)
        kind = IntSlider if whole else FloatSlider
        controls[name] = kind(min=lo, max=hi, value=start, step=step, continuous_update=False)
    print(title)

    def quiet(**values):
        run(**values)
    interact(quiet, **controls)
` };
const LEVELS = { 1: ['level-1', '🟢 Beginner · Class 11'], 2: ['level-2', '🟡 Intermediate · Classes 11 and 12'], 3: ['level-3', '🔴 Challenge · projects and beyond the syllabus'] };
// official guides, listed under Further reading when a chapter's code uses the library
const DOCS = [
  ['import numpy', 'NumPy: the absolute basics for beginners', 'https://numpy.org/doc/stable/user/absolute_beginners.html'],
  ['import matplotlib', 'Matplotlib tutorials', 'https://matplotlib.org/stable/tutorials/index.html'],
  ['from labapp', 'Jupyter widgets (ipywidgets)', 'https://ipywidgets.readthedocs.io/'],
  ['from rdkit', 'Getting started with the RDKit in Python', 'https://www.rdkit.org/docs/GettingStartedInPython.html'],
  ['py3Dmol', 'py3Dmol on PyPI', 'https://pypi.org/project/py3Dmol/']];
const FIGURE_URL = id => `https://bahadursk.github.io/molecule-lab/interactive/figures/${id}.svg`;
function makeNotebook(ch, codeOf, myst = false, figure = FIGURE_URL) {
  const cells = [], lines = s => s.replace(/\n$/, '').split(/(?<=\n)/);
  const md = s => cells.push({ cell_type: 'markdown', metadata: {}, source: lines(s) });
  const py = s => cells.push({ cell_type: 'code', metadata: {}, execution_count: null, outputs: [], source: lines(s) });
  const m = s => s.split(/(`[^`]*`)/).map((p, i) => i % 2 ? p : p.replace(/~([^~\s]+)~/g, myst ? '{sub}`$1`' : '<sub>$1</sub>').replace(/\^([^\^\s]+)\^/g, myst ? '{sup}`$1`' : '<sup>$1</sup>')).join('');
  // folded answer: a dropdown box in the Jupyter Book, plain HTML in Colab
  const box = (cls, title, body) => myst ? `:::{admonition} ${title}\n:class: ${cls}\n${body}\n:::` : `> **${title}**\n>\n` + body.split('\n').map(l => '> ' + l).join('\n');
  const fold = (title, body) => myst ? box('dropdown', title, body) : `<details><summary>${title}</summary>\n\n${body}\n\n</details>`;
  const m2 = s => s.split(/(```[\s\S]*?```)/).map((p, i) => i % 2 ? p : m(p)).join('');
  const x = ch.extra;      // summary, AI corner and graded exercises (src/extra), used by the Jupyter Book and the Colab notebooks
  md(`# Chapter ${ch.n}: ${ch.title}` + (myst ? '' : `\n\n*${ch.question}*\n\nFrom **The Molecule Lab: Learning Chemistry by Coding in Python**. This notebook works in Jupyter Notebook and in Google Colab. Run the cells from top to bottom with Shift + Enter.`));
  if (myst) {
    const [cls, badge] = LEVELS[x.level];
    md(box(cls, badge, x.assumes) + `\n\n**${ch.question}**\n\n| In this chapter | |\n|---|---|\n| Chemistry | ${ch.chem} |\n| Python | ${ch.python} |\n| CBSE | ${ch.cbse} |\n| Time | ${ch.time} |\n\n<div class="run-row"><span>Run this chapter:</span><a class="run-btn" href="../notebooks/chapter-${String(ch.n).padStart(2, '0')}.ipynb" download>⬇️ Jupyter Notebook</a><a class="run-btn" href="https://colab.research.google.com/github/bahadursk/molecule-lab/blob/main/notebooks/chapter-${String(ch.n).padStart(2, '0')}.ipynb">🚀 Google Colab</a><a class="run-help" href="../front/jupyter_notebook.html">New to Jupyter? Start here</a></div>`);
  }
  const all = ch.blocks.map(b => b.code || b.starter || '').join('\n');
  for (const h of Object.keys(HELPERS)) if (all.includes('from ' + h)) { md('**Set-up.** Run this cell once. It adds a small helper that the chapter uses. You do not need to read it.'); py(HELPERS[h]); if (myst) cells.at(-1).metadata = { tags: ['hide-input'] }; }
  let section = 0;
  const number = s => x ? s.replace(/^## /gm, () => `## ${ch.n}.${++section} `) : s;
  for (const b of ch.blocks) {
    if (b.t === 'text') md(m(number(b.md)));
    else if (b.t === 'figure') md(myst ? `:::{figure} ../_static/figures/${b.id}.svg\n:alt: ${b.alt}\n:figclass: lab-figure\n\n**Figure ${b.no}.** ${m(b.caption)}\n:::` : `![${b.alt.replace(/[\[\]]/g, '')}](${figure(b.id)})\n\n**Figure ${b.no}.** ${m(b.caption)}`);
    else if (b.t === 'note') {
      const [cls, icon] = { warning: ['warning', ''], exam: ['important', ''], python: ['tip', ''] }[b.kind] || ['chem-note', '⚗️ '];
      md(box(cls, (myst ? icon : '') + m(b.title), m(b.md)));
    }
    else if (b.t === 'sim') md(myst ? box('sim-note', '🧪 Try the simulation', `${m(b.md)}\n\n<a href="../interactive/index.html#chapter-${ch.n}">Open it in the interactive edition</a>`) : `**Simulation (in the interactive book).** ${m(b.md)}`);
    else if (b.t === 'run' || b.t === 'colab') py(codeOf(b));
    else if (b.t === 'try') {
      md(`### Your turn\n\n${m(b.md)}`); py(codeOf(b));
      py(`# Check your answer: just run this cell, you do not need to read it\n${b.check}\nprint("Correct!")`); cells.at(-1).metadata = { tags: ['check', 'raises-exception', ...(myst ? ['hide-input'] : [])] };
      md(fold('Show one solution', `\`\`\`python\n${b.solution}\n\`\`\``));
    } else if (b.t === 'quiz') md(`### Quick check\n\n${m(b.q)}\n\n` + b.options.map((o, i) => `${'ABCD'[i]}. ${m(o.text)}`).join('\n\n') + '\n\n' + fold('Answer', `**${'ABCD'[b.options.findIndex(o => o.ok)]}.** ${m(b.why)}`));
    else if (b.t === 'number') md(`### Quick check\n\n${m(b.q)}\n\n` + fold('Answer', `**${b.answer} ${m(b.unit)}.** ${m(b.why)}`));
    else if (b.t === 'notebook') {
      md(`## Lab notebook\n\n${m(b.md)}`); py('# Your work goes here\n');
      if (b.answer) md(fold('One way to do it', `\`\`\`python\n${b.answer}\n\`\`\``));
    }
  }
  if (x) {
    md(box('tip', 'Summary', m(x.summary)));
    const used = DOCS.filter(([word]) => all.includes(word));
    md('## Further reading\n\n' + [['', 'The Python tutorial', 'https://docs.python.org/3/tutorial/'], ...used, ['', 'NCERT Chemistry textbooks for Classes 11 and 12', 'https://ncert.nic.in/textbook.php']].map(([, t, u]) => `- [${t}](${u})`).join('\n'));
    md('## Exercises');
    x.exercises.forEach((e, i) => { md(`**${'★'.repeat(i + 1)} ${i + 1}.** ${m(e.q)}`); if (!myst) py('# Your work goes here\n'); md(fold('Solution', m2(e.solution))); });
    md(box('ml-corner', '🤖 AI corner', m(x.ml)));
  }
  cells.forEach((c, i) => c.id = 'c' + ch.n + '-' + i);
  return JSON.stringify({ cells, metadata: { colab: { provenance: [] }, kernelspec: { display_name: 'Python 3', language: 'python', name: 'python3' }, language_info: { name: 'python' } }, nbformat: 4, nbformat_minor: 5 }, null, 1);
}
function makeZip(files) {
  const enc = new TextEncoder(), parts = [], dir = []; let at = 0;
  const table = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ n >>> 1 : n >>> 1; return n >>> 0; });
  const crc = d => { let c = ~0; for (const b of d) c = table[(c ^ b) & 255] ^ c >>> 8; return ~c >>> 0; };
  const rec = f => { const b = new DataView(new ArrayBuffer(f.reduce((s, x) => s + x[0], 0))); let o = 0; for (const [n, v] of f) { n === 2 ? b.setUint16(o, v, true) : b.setUint32(o, v, true); o += n; } return new Uint8Array(b.buffer); };
  for (const [name, text] of files) {
    const n = enc.encode(name), d = enc.encode(text), c = crc(d);
    const core = [[2, 20], [2, 0x800], [2, 0], [2, 0], [2, 0x21], [4, c], [4, d.length], [4, d.length], [2, n.length], [2, 0]];
    const head = rec([[4, 0x04034b50], ...core]);
    parts.push(head, n, d);
    dir.push(rec([[4, 0x02014b50], [2, 20], ...core, [2, 0], [2, 0], [2, 0], [4, 0], [4, at]]), n);
    at += head.length + n.length + d.length;
  }
  const size = dir.reduce((s, x) => s + x.length, 0);
  return new Blob([...parts, ...dir, rec([[4, 0x06054b50], [2, 0], [2, 0], [2, files.length], [2, files.length], [4, size], [4, at], [2, 0]])], { type: 'application/zip' });
}
if (typeof module !== 'undefined') module.exports = { makeNotebook, makeZip, LEVELS };
