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
function makeNotebook(ch, codeOf, myst = false) {
  const cells = [], lines = s => s.replace(/\n$/, '').split(/(?<=\n)/);
  const md = s => cells.push({ cell_type: 'markdown', metadata: {}, source: lines(s) });
  const py = s => cells.push({ cell_type: 'code', metadata: {}, execution_count: null, outputs: [], source: lines(s) });
  const m = s => s.split(/(`[^`]*`)/).map((p, i) => i % 2 ? p : p.replace(/~([^~\s]+)~/g, myst ? '{sub}`$1`' : '<sub>$1</sub>').replace(/\^([^\^\s]+)\^/g, myst ? '{sup}`$1`' : '<sup>$1</sup>')).join('');
  // folded answer: a MyST dropdown in the Jupyter Book, plain HTML in Colab
  const fold = (title, body) => myst ? `:::{dropdown} ${title}\n${body}\n:::` : `<details><summary>${title}</summary>\n\n${body}\n\n</details>`;
  md((myst ? `---\ntitle: "${ch.n}. ${ch.title}"\ndescription: "${ch.question}"\n---\n\n` : '') + (myst ? '' : `# Chapter ${ch.n}: ${ch.title}\n\n*${ch.question}*\n\nFrom **The Molecule Lab: Learning Chemistry by Coding in Python**. Run the cells from top to bottom with Shift + Enter.`) + (myst ? `**${ch.question}**\n\n| | |\n|---|---|\n| Chemistry | ${ch.chem} |\n| Python | ${ch.python} |\n| CBSE | ${ch.cbse} |` : ''));
  const all = ch.blocks.map(b => b.code || b.starter || '').join('\n');
  for (const h of Object.keys(HELPERS)) if (all.includes('from ' + h)) { md('**Set-up.** Run this cell once. It adds a small helper that the chapter uses.'); py(HELPERS[h]); }
  for (const b of ch.blocks) {
    if (b.t === 'text') md(m(b.md));
    else if (b.t === 'note' && myst) md(`:::{${{ warning: 'warning', exam: 'important', python: 'tip' }[b.kind] || 'note'}} ${m(b.title)}\n${m(b.md)}\n:::`);
    else if (b.t === 'note') md(`> **${m(b.title)}**\n>\n` + m(b.md).split('\n').map(l => '> ' + l).join('\n'));
    else if (b.t === 'sim') md(myst ? `:::{seealso} Simulation in the interactive edition\n${m(b.md)}\n:::` : `**Simulation (in the interactive book).** ${m(b.md)}`);
    else if (b.t === 'run' || b.t === 'colab') py(codeOf(b));
    else if (b.t === 'try') {
      md(`### Your turn\n\n${m(b.md)}`); py(codeOf(b));
      py(`# Check your answer\n${b.check}\nprint("Correct!")`); cells.at(-1).metadata = { tags: ['check', 'raises-exception'] };
      md(fold('Show one solution', `\`\`\`python\n${b.solution}\n\`\`\``));
    } else if (b.t === 'quiz') md(`### Quick check\n\n${m(b.q)}\n\n` + b.options.map((o, i) => `${'ABCD'[i]}. ${m(o.text)}`).join('\n\n') + '\n\n' + fold('Answer', `**${'ABCD'[b.options.findIndex(o => o.ok)]}.** ${m(b.why)}`));
    else if (b.t === 'number') md(`### Quick check\n\n${m(b.q)}\n\n` + fold('Answer', `**${b.answer} ${m(b.unit)}.** ${m(b.why)}`));
    else if (b.t === 'notebook') {
      md(`## Lab Notebook\n\n${m(b.md)}`); py('# Your work goes here\n');
      if (b.answer) md(fold('One way to do it', `\`\`\`python\n${b.answer}\n\`\`\``));
    }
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
if (typeof module !== 'undefined') module.exports = { makeNotebook, makeZip };
