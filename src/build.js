// node build.js  →  ../site (the published page), ../offline (one file), ../notebooks, ../jupyter-book/chapters
const fs = require('fs'), path = require('path');
const here = f => path.join(__dirname, f), read = f => fs.readFileSync(here(f), 'utf8');
function parse(text, n) {
  const [head, ...rest] = text.split('\n---\n'); const body = rest.join('\n---\n');
  const ch = { n, blocks: [] };
  for (const l of head.split('\n')) { const i = l.indexOf(':'); ch[l.slice(0, i)] = l.slice(i + 1).trim(); }
  const L = body.split('\n'); let buf = [];
  const flush = () => { const md = buf.join('\n').trim(); if (md) ch.blocks.push({ t: 'text', md }); buf = []; };
  const until = (i, end) => { const out = []; while (L[++i] !== end) { if (i > L.length) throw Error('unclosed block in ' + n); out.push(L[i]); } return [out, i]; };
  for (let i = 0; i < L.length; i++) {
    let m, out;
    if (m = L[i].match(/^```(run|try|colab|answer) ?(\w*)$/)) {
      flush(); [out, i] = until(i, '```'); const code = out.join('\n');
      if (m[1] === 'try') {
        const [md, a] = code.split('\n---starter\n'), [starter, b] = a.split('\n---check\n'), [check, solution] = b.split('\n---solution\n');
        ch.blocks.push({ t: 'try', id: m[2], md, starter, check, solution });
      } else if (m[1] === 'answer') ch.blocks.filter(b => b.t === 'notebook').at(-1).answer = code;
      else ch.blocks.push({ t: m[1], id: m[2], code });
    } else if (m = L[i].match(/^::: (\w+) ?(.*)$/)) {
      flush(); [out, i] = until(i, ':::'); const md = out.join('\n');
      if (m[1] === 'sim') ch.blocks.push({ t: 'sim', id: m[2], md });
      else if (m[1] === 'notebook') ch.blocks.push({ t: 'notebook', md });
      else if (m[1] === 'figure') ch.blocks.push({ t: 'figure', id: m[2], no: `${n}.${ch.blocks.filter(b => b.t === 'figure').length + 1}`, alt: out[0].replace(/^alt: /, ''), caption: out.slice(1).join(' ') });
      else if (m[1] === 'quiz') ch.blocks.push({ t: 'quiz', q: out[0], options: out.filter(l => /^\([ x]\)/.test(l)).map(l => ({ ok: l[1] === 'x', text: l.slice(4) })), why: out.find(l => l[0] === '=').slice(2) });
      else if (m[1] === 'number') { const k = Object.fromEntries(m[2].split(' ').map(p => p.split('='))); ch.blocks.push({ t: 'number', q: out[0], why: out[1].slice(2), answer: +k.answer, tol: +k.tol, unit: k.unit }); }
      else ch.blocks.push({ t: 'note', kind: m[1], title: m[2], md });
    } else buf.push(L[i]);
  }
  flush(); return ch;
}
const BOOK = fs.readdirSync(here('ch')).sort().map((f, i) => parse(read('ch/' + f), i + 1));
const out = path.join(__dirname, '..');
for (const d of ['site/vendor', 'site/js', 'offline', 'notebooks']) fs.mkdirSync(path.join(out, d), { recursive: true });
const w = (f, d) => fs.writeFileSync(path.join(out, f), d);
const vendor = ['brython.min.js', 'brython_stdlib.js'], V = f => fs.readFileSync(path.join(out, 'vendor', f), 'utf8');
// drawings: src/figures/*.svg, with .png copies (src/tools/make_pngs.js) for the student notebooks
for (const d of ['site/figures', 'jupyter-book/_static/figures']) fs.rmSync(path.join(out, d), { recursive: true, force: true });
const FIG = Object.fromEntries(fs.readdirSync(here('figures')).filter(f => f.endsWith('.svg')).map(f => [f.slice(0, -4), read('figures/' + f)]));
for (const d of ['site/figures', 'jupyter-book/_static/figures']) { fs.mkdirSync(path.join(out, d), { recursive: true }); for (const f in FIG) w(`${d}/${f}.svg`, FIG[f]); }
for (const b of BOOK.flatMap(c => c.blocks)) if (b.t === 'figure') { if (!FIG[b.id]) throw Error('no drawing for ' + b.id); b.h = +FIG[b.id].match(/viewBox="0 0 1000 (\d+)"/)[1]; }
const svgUrl = s => 'data:image/svg+xml;base64,' + Buffer.from(s).toString('base64');
const js = {
  'content.js': '// Made by src/build.js from the chapter files. Edit those, not this.\nconst BOOK = ' + JSON.stringify(BOOK, null, 1) + ';\n',
  'engine.js': 'const RUNTIME = ' + JSON.stringify(read('runtime.py')) + ';\nconst WORKER = ' + JSON.stringify(read('worker.js')) + ';\nconst PYSIZE = ' + vendor.reduce((s, f) => s + Buffer.byteLength(V(f)), 0) + ';\n',
  'mols.js': read('mols.js'), 'md.js': read('md.js'), 'notebook.js': read('notebook.js'), 'sims.js': read('sims.js'), 'app.js': read('app.js') };
for (const f in js) w('site/js/' + f, js[f]);
for (const f of [...vendor, 'BRYTHON-LICENCE.txt']) w('site/vendor/' + f, V(f));
const html = read('index.html'), css = read('book.css');
w('site/book.css', css); w('site/index.html', html);
const safe = s => s.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
w('offline/molecule-lab-offline.html', html
  .replace(/<link[^>]*book\.css[^>]*>/, () => '<style>' + css + '</style>')
  .replace(/<script src="js\/([\w.]+)"><\/script>/g, (_, f) => '<script>' + safe(js[f]) + '</script>')
  .replace('<!-- python -->', () => '<script>const FIGURES = ' + JSON.stringify(Object.fromEntries(BOOK.flatMap(c => c.blocks).filter(b => b.t === 'figure').map(b => [b.id, svgUrl(FIG[b.id])]))) + '</script>\n' + vendor.map((f, i) => `<script type="text/plain" id="py${i}">${safe(V(f))}</script>`).join('\n')));
fs.copyFileSync(path.join(out, 'offline/molecule-lab-offline.html'), path.join(out, 'site/molecule-lab-offline.html'));
// summaries, AI corners and graded exercises
for (const c of BOOK) {
  const [head, ...parts] = read(`extra/${String(c.n).padStart(2, '0')}.md`).split(/^---(?=\w)/m), x = { exercises: [] };
  for (const l of head.trim().split('\n')) { const i = l.indexOf(':'); x[l.slice(0, i)] = l.slice(i + 1).trim(); }
  for (const p of parts) {
    const i = p.indexOf('\n'), name = p.slice(0, i), body = p.slice(i + 1).trim();
    if (/^ex /.test(name)) x.exercises.push({ q: body }); else if (name === 'sol') x.exercises.at(-1).solution = body; else x[name] = body;
  }
  c.extra = x;
}
const { makeNotebook } = require('./notebook.js');
fs.mkdirSync(path.join(out, 'jupyter-book/chapters'), { recursive: true });
for (const c of BOOK) w(`jupyter-book/chapters/chapter-${String(c.n).padStart(2, '0')}.ipynb`, makeNotebook(c, b => b.code ?? b.starter, true));
for (const c of BOOK) w(`notebooks/chapter-${String(c.n).padStart(2, '0')}.ipynb`, makeNotebook(c, b => b.code ?? b.starter, false, id => 'data:image/png;base64,' + fs.readFileSync(here(`figures/png/${id}.png`)).toString('base64')));
fs.writeFileSync(path.join(out, 'book.json'), JSON.stringify(BOOK));
console.log(BOOK.map(c => c.n + ':' + c.blocks.length).join(' '), 'cells', BOOK.flatMap(c => c.blocks).filter(b => /run|try/.test(b.t) || b.answer && b.t === 'notebook').length);
