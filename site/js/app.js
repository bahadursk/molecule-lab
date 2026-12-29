{
const $ = (s, r = document) => r.querySelector(s), main = $('#main');
// ---------- what the reader has done, kept in this browser
const KEY = 'molecule-lab-1';
let S = { code: {}, done: {}, lab: {}, scratch: '', v: 1 };
const load = (d) => { if (d && d.code) S = { ...S, ...d }; };
try { load(JSON.parse(localStorage.getItem(KEY))); } catch { }
let saveT; const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { } }, save = () => { clearTimeout(saveT); saveT = setTimeout(keep, 200); };
addEventListener('pagehide', keep);
window.claude?.hot?.snapshot?.(() => S);
const tasks = c => c.blocks.map((b, i) => [b, i]).filter(([b]) => /try|quiz|number/.test(b.t)).map(([b, i]) => c.n + '-' + (b.id || b.t + i));
const score = c => { const t = tasks(c); return [t.filter(k => S.done[k]).length, t.length]; };
const dark = c => { const [r, g, b] = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); const L = .2126 * r + .7152 * g + .0722 * b; return 1.05 / (L + .05) >= (L + .05) / .063 ? '#fff' : '#0d1a1e'; };

// ---------- Python
const Py = {
  w: null, boot: null, busy: null, ran: {}, src: null,
  bar(t, p) { const b = $('#pybar'); b.hidden = !t; if (!t) return; $('span', b).textContent = t; $('i', b).hidden = p == null; if (p != null) $('u', b).style.width = p * 100 + '%'; $('button', b).hidden = p != null; },
  async source() {
    if (this.src) return this.src;
    if ($('#py0')) return this.src = $('#py0').textContent + '\n;' + $('#py1').textContent;
    const out = []; let got = 0;
    for (const f of ['vendor/brython.min.js', 'vendor/brython_stdlib.js']) {
      const r = await fetch(f); if (!r.ok) throw Error('Could not load Python (' + r.status + ')');
      const rd = r.body.getReader(), dec = new TextDecoder(); let s = '';
      for (;;) { const { done, value } = await rd.read(); if (done) break; got += value.length; s += dec.decode(value, { stream: true }); this.bar('Fetching Python, first time only', Math.min(1, got / PYSIZE)); }
      out.push(s + dec.decode());
    }
    return this.src = out.join('\n;');
  },
  start() {
    return this.boot ||= (async () => {
      this.bar('Starting Python', 0); const s = await this.source(); this.bar('Starting Python', 1);
      const [a, b] = WORKER.split('self.mlBoot = ');
      const url = URL.createObjectURL(new Blob(['const RUNTIME = ' + JSON.stringify(RUNTIME) + ';\nself.window = self;\n', s, '\n;', a, 'self.mlBoot = ', b, '\nself.mlBoot();'], { type: 'text/javascript' }));
      await new Promise((ok, no) => { this.w = new Worker(url); this.w.onmessage = e => e.data.k === 'ready' && ok(); this.w.onerror = e => no(Error(e.message || 'Python could not start')); });
      this.bar();
    })().catch(e => { this.bar(); this.boot = null; throw e; });
  },
  stop() { this.w?.terminate(); this.w = this.boot = null; this.ran = {}; const b = this.busy; this.busy = null; this.bar(); b?.stopped(); },
  send(m, on) {
    return new Promise((ok) => {
      const slow = setTimeout(() => this.bar('Python is still working'), 3000);
      const end = v => { clearTimeout(slow); if (this.busy?.m === m) { this.busy = null; this.bar(); } ok(v); };
      this.busy = { m, stopped: () => { clearTimeout(slow); on({ k: 'stopped' }); ok(null); } };
      this.w.onmessage = e => e.data.k === 'done' ? end(e.data.ok) : on(e.data);
      this.w.postMessage(m);
    });
  }
};
$('#pybar button').onclick = () => Py.stop();
let queue = Promise.resolve();
const inTurn = f => queue = queue.then(f, f);

// Runs a cell the way a notebook would: earlier cells of the chapter first, if they have not run yet.
async function execute(kind, cell, out, extra) {
  out.innerHTML = ''; const show = printer(out);
  try { await Py.start(); } catch (e) { show({ k: 'error', t: JSON.stringify({ kind: 'Python did not start', msg: e.message, line: null, hint: 'Check your connection and press Run again.' }) }); return null; }
  const sp = 'c' + cell.n, r = Py.ran[sp] ||= {};
  if (r.dirty) { await Py.send({ kind: 'reset', a: sp }, () => { }); Py.ran[sp] = {}; }
  const ran = Py.ran[sp];
  for (const p of cell.before) if (ran[p.id] !== p.code()) {
    let bad = null; const ok = await Py.send({ kind: 'run', a: p.code(), b: sp, c: true }, m => { if (m.k === 'error') bad = m; if (m.k === 'stopped') show(m); });
    if (ok === null) return null;
    if (!ok) { const e = JSON.parse(bad?.t || '{}'); show({ k: 'error', t: JSON.stringify({ kind: 'An earlier cell has an error', msg: `${e.kind}: ${e.msg}`, line: null, hint: `This cell uses code from “${p.label}” above. Fix that one, or press its Reset button, then run this again.` }) }); return null; }
    ran[p.id] = p.code();
  }
  const src = cell.code(), ok = await Py.send(kind === 'check' ? { kind, a: src, b: extra, c: sp } : { kind: 'run', a: src, b: sp, c: false }, show);
  if (kind === 'run' && ok) ran[cell.id] = src; if (kind === 'try') { const q = Py.ran[sp]; if (q) q.dirty = true; }
  if (ok && !out.children.length && kind !== 'check') out.append(h('<p>It ran without printing anything. Add a print() to see a value.</p>'));
  return ok;
}
function printer(out, cellEl) {
  let pre = null;
  return m => {
    if (m.k === 'out' || m.k === 'err') { if (!pre) { pre = h('<pre tabindex="0"></pre>'); out.append(pre); } pre.textContent += m.t; return; }
    pre = null;
    if (m.k === 'fig') { const d = h('<div></div>'); out.append(d); chart(d, JSON.parse(m.t)); }
    else if (m.k === 'mol') { const d = h('<div class="molout" style="padding:0"></div>'); out.append(d); molecule(d, JSON.parse(m.t)); }
    else if (m.k === 'app') appPanel(out, JSON.parse(m.t));
    else if (m.k === 'fail') out.append(note('no', 'Not yet. ' + m.t));
    else if (m.k === 'stopped') out.append(note('no', 'Stopped. If a loop never ends, check the condition that should finish it.'));
    else if (m.k === 'error') { const e = JSON.parse(m.t), d = h('<div class="err" role="alert"><b></b> <span></span><p style="margin:.4em 0 0"></p></div>'); $('b', d).textContent = e.kind + (e.line ? ` on line ${e.line}:` : ':'); $('span', d).textContent = e.msg; $('p', d).textContent = e.hint; if (!e.hint) $('p', d).remove(); out.append(d); out.dispatchEvent(new CustomEvent('line', { detail: e.line })); }
  };
}
const note = (c, t) => { const p = h(`<p class="${c}" role="status"></p>`); p.textContent = t; return p; };
function appPanel(out, a) {
  const w = h('<div class="pyapp"><h3></h3><div class="ctl"></div><div class="res"></div></div>'); $('h3', w).textContent = a.title; out.append(w);
  const res = $('.res', w), vals = {}; let want = false, going = false;
  const go = async () => { want = true; if (going) return; going = true; while (want) { want = false; await inTurn(async () => { if (!Py.w || !w.isConnected) return; const hold = h('<div class="out" style="border:0"></div>'); hold.style.minHeight = res.offsetHeight + 'px'; const buf = []; await Py.send({ kind: 'slide', a: JSON.stringify(vals), b: a.id }, m => buf.push(m)); res.innerHTML = ''; res.append(hold); hold.style.minHeight = ''; const p = printer(hold); buf.forEach(p); }); } going = false; };
  for (const [n, lo, hi, v, st] of a.sliders) { vals[n] = v; const whole = [lo, hi, v, st].every(Number.isInteger); slider($('.ctl', w), n.replace(/_/g, ' '), lo, hi, st, v, x => whole ? x : +x.toFixed(2), x => { vals[n] = x; go(); }); }
  go();
}

// ---------- code editor
const KW = 'False None True and as assert break class continue def del elif else except finally for from global if import in is lambda not or pass raise return try while with yield'.split(' '), RX = /(#[^\n]*)|([frbFRB]{0,2}(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?))|(\b\d[\d_]*\.?\d*(?:[eE][+-]?\d+)?\b)|([A-Za-z_]\w*)(?=(\s*\())?/g;
const paint = s => { let o = '', p = 0; for (const m of s.matchAll(RX)) { o += esc(s.slice(p, m.index)); const c = m[1] ? 'cm' : m[2] ? 'st' : m[3] ? 'nu' : KW.includes(m[4]) ? 'k' : m[5] ? 'fn' : ''; o += c ? `<span class="${c}">${esc(m[0])}</span>` : esc(m[0]); p = m.index + m[0].length; } return o + esc(s.slice(p)) + '\n'; };
function editor(id, text, label, onRun, onEdit) {
  const e = h(`<div class="edit"><pre class="gut" aria-hidden="true"></pre><div class="pane"><div><pre aria-hidden="true"></pre><textarea id="${id}" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="${esc(label)}"></textarea></div></div></div>`);
  const t = $('textarea', e), pre = $('.pane pre', e), gut = $('.gut', e); let bad = null, tabOut = false;
  const draw = () => { pre.innerHTML = paint(t.value); gut.innerHTML = t.value.split('\n').map((_, i) => i + 1 === bad ? `<b>${i + 1}</b>` : i + 1).join('\n'); };
  t.value = text; draw();
  t.oninput = () => { bad = null; draw(); onEdit(t.value); };
  const put = (s, a = t.selectionStart, b = t.selectionEnd) => { t.setSelectionRange(a, b); if (!document.execCommand('insertText', false, s)) { t.setRangeText(s, a, b, 'end'); t.oninput(); } };
  t.onkeydown = k => {
    if (k.key === 'Escape') { tabOut = true; return; }
    if (k.key === 'Enter' && (k.ctrlKey || k.metaKey || k.shiftKey)) { k.preventDefault(); onRun(); }
    else if (k.key === 'Tab' && !tabOut) {
      k.preventDefault(); const a = t.selectionStart, b = t.selectionEnd, s = t.value.lastIndexOf('\n', a - 1) + 1;
      if (a === b && !k.shiftKey) put('    '); else { const old = t.value.slice(s, b), neu = k.shiftKey ? old.replace(/^ {1,4}/gm, '') : old.replace(/^(?=.)/gm, '    '); if (neu !== old) put(neu, s, b); t.setSelectionRange(s, s + neu.length); }
    } else if (k.key === 'Enter') { k.preventDefault(); const a = t.selectionStart, l = t.value.slice(t.value.lastIndexOf('\n', a - 1) + 1, a); put('\n' + l.match(/^ */)[0] + (/:\s*(#.*)?$/.test(l) ? '    ' : '')); }
    if (k.key !== 'Escape' && k.key !== 'Shift') tabOut = false;
  };
  return { el: e, get value() { return t.value; }, set value(v) { t.value = v; bad = null; draw(); onEdit(v); }, mark(n) { bad = n; draw(); } };
}
let cells = {};
function codeCell(c, b, before, opts = {}) {
  const key = c.n + '-' + b.id, first = b.code ?? b.starter, box = h('<div class="block"></div>');
  if (opts.top) box.append(opts.top);
  const out = h('<div class="out" aria-live="polite"></div>'), tools = h('<div class="tools"></div>');
  const go = (kind) => inTurn(async () => { bs.forEach(x => x.disabled = true); const ok = await execute(kind, cell, out, b.check); bs.forEach(x => x.disabled = false); if (kind === 'check' && ok) { out.append(note('yes', 'Correct. Your code passed every check.')); S.done[key] = 1; save(); progress(); } });
  const runK = b.t === 'run' ? 'run' : 'try', ed = editor('code-' + key, S.code[key] ?? first, opts.label || 'Python code', () => go(runK), v => { if (v === first) delete S.code[key]; else S.code[key] = v; save(); reset.hidden = v === first; });
  const cell = { n: c.n, id: b.id, before: [...before], code: () => ed.value, label: (first.match(/^(?!import|from|\s*$).+/m)?.[0] || b.id).slice(0, 40) };
  out.addEventListener('line', e => ed.mark(e.detail));
  const bs = [button(tools, 'Run', () => go(runK), b.check ? '' : 'main')]; if (b.check) bs.push(button(tools, 'Check my answer', () => go('check'), 'main'));
  const reset = button(tools, 'Reset', () => { ed.value = first; out.innerHTML = ''; }, 'quiet'); reset.hidden = ed.value === first;
  const cp = button(tools, 'Copy', async () => { try { await navigator.clipboard.writeText(ed.value); cp.textContent = 'Copied'; } catch { cp.textContent = 'Select the code to copy it'; } setTimeout(() => cp.textContent = 'Copy', 1600); }, 'quiet end');
  box.append(ed.el, tools, out); cells[key] = ed; return [box, cell];
}
const solution = (label, code) => { const d = h(`<details><summary>${label}</summary><div class="edit" style="border-radius:8px"><div class="pane" style="grid-column:1/-1"><div><pre style="padding-left:16px"></pre></div></div></div></details>`); $('pre', d).innerHTML = paint(code); return d; };

// ---------- blocks
function quiz(c, b, i) {
  const key = c.n + '-quiz' + i, e = h(`<div class="block"><div class="pad"><h3>Quick check</h3><p>${inline(b.q)}</p><div class="opts"></div><div class="why" aria-live="polite"></div></div></div>`), o = $('.opts', e);
  b.options.forEach(p => { const x = h(`<button type="button">${inline(p.text)}</button>`); x.onclick = () => { x.className = p.ok ? 'right' : 'wrong'; if (p.ok) { o.querySelectorAll('button').forEach(q => q.disabled = true); $('.why', e).innerHTML = `<p><strong>Yes.</strong> ${inline(b.why)}</p>`; S.done[key] = 1; save(); progress(); } else { x.disabled = true; $('.why', e).innerHTML = '<p>Not that one. Have another look and try again.</p>'; } }; o.append(x); });
  return e;
}
function number(c, b, i) {
  const key = c.n + '-number' + i, e = h(`<div class="block"><div class="pad"><h3>Work it out</h3><p>${inline(b.q)}</p><form class="num"><input id="n-${key}" inputmode="decimal" autocomplete="off" aria-label="Your answer"><span>${inline(b.unit)}</span></form><div class="why" aria-live="polite"></div></div></div>`), f = $('form', e), y = $('.why', e); let tries = 0;
  const sub = button(f, 'Check', () => { }, 'main'); sub.type = 'submit';
  f.onsubmit = k => { k.preventDefault(); const v = parseFloat($('input', f).value.replace(',', '.')); if (isNaN(v)) { y.innerHTML = '<p>Type a number first.</p>'; return; } tries++;
    if (Math.abs(v - b.answer) <= b.tol + 1e-9) { y.innerHTML = `<p><strong>Correct.</strong> ${inline(b.why)}</p>`; S.done[key] = 1; save(); progress(); }
    else { y.innerHTML = `<p>${v > b.answer ? 'Too high.' : 'Too low.'} Try again${tries > 1 ? ', or open the working' : ''}.</p>`; if (tries > 1) y.append(h(`<details><summary>Show the working</summary><p>${inline(b.why)}</p></details>`)); } };
  return e;
}
function chapter(c) {
  cells = {};
  const on = dark(c.colour);
  main.innerHTML = `<article style="--c:${c.colour};--on:${on}"><header class="head"><div class="wrap"><h1>${c.n}. ${esc(c.title)}</h1><p class="q">${inline(c.question)}</p><dl><dt>Chemistry</dt><dd>${esc(c.chem)}</dd><dt>Python</dt><dd>${esc(c.python)}</dd><dt>CBSE</dt><dd>${esc(c.cbse)}</dd></dl></div></header><div class="page"></div></article>`;
  const p = $('.page', main), before = [];
  c.blocks.forEach((b, i) => {
    if (b.t === 'text') p.insertAdjacentHTML('beforeend', render(b.md));
    else if (b.t === 'figure') p.append(h(`<figure><img src="${typeof FIGURES === 'undefined' ? `figures/${b.id}.svg` : FIGURES[b.id]}" alt="${esc(b.alt)}" width="1000" height="${b.h}" loading="lazy"><figcaption><b>Figure ${b.no}.</b> ${inline(b.caption)}</figcaption></figure>`));
    else if (b.t === 'note') p.append(h(`<aside class="note ${b.kind}"><h3>${inline(b.title)}</h3>${render(b.md)}</aside>`));
    else if (b.t === 'sim') { const e = h(`<div class="block sim"><div class="pad"><p>${inline(b.md)}</p></div><div class="pad stage"></div></div>`); p.append(e); SIMS[b.id]($('.stage', e)); }
    else if (b.t === 'run') { const [e, cell] = codeCell(c, b, before); p.append(e); before.push(cell); }
    else if (b.t === 'try') { const [e] = codeCell(c, b, before, { top: h(`<div class="pad"><h3>Your turn</h3>${render(b.md)}</div>`), label: 'Your Python answer' }); const s = solution('Show one solution', b.solution); s.className = 'pad'; s.style.borderTop = '1.5px solid var(--rule)'; e.append(s); p.append(e); }
    else if (b.t === 'colab') p.append(h(`<div class="block"><div class="edit"><div class="pane" style="grid-column:1/-1"><div><pre style="padding-left:16px">${paint(b.code)}</pre></div></div></div></div>`));
    else if (b.t === 'quiz') p.append(quiz(c, b, i)); else if (b.t === 'number') p.append(number(c, b, i));
    else if (b.t === 'notebook') {
      const e = h(`<div class="block lab-b"><div class="pad"><h2 style="margin-top:0">Lab Notebook</h2>${render(b.md)}<textarea class="lab" id="lab-${c.n}" aria-label="Your notes" placeholder="Write your plan, results and explanation here. They are saved in this browser."></textarea></div></div>`), t = $('textarea', e);
      t.value = S.lab[c.n] || ''; t.oninput = () => { S.lab[c.n] = t.value; save(); }; p.append(e);
      if (b.answer) { const [w] = codeCell(c, { t: 'work', id: 'work', code: '# Your work goes here. Everything from this chapter is ready to use.\n' }, before, { label: 'Lab Notebook code' }); w.style.marginTop = '16px'; $('.pad', e).append(w, solution('Show one way to do it', b.answer)); }
    }
  });
  p.append(h(`<p class="score" style="margin-top:40px"></p>`));
  const r = h('<div class="row"></div>'); p.append(r); saver(r, 'Save this chapter as a notebook', () => notebooks([c]));
  const nx = h('<div class="next"></div>'), a = BOOK[c.n - 2], z = BOOK[c.n]; nx.append(h(a ? `<a href="#chapter-${a.n}">Back: ${esc(a.title)}</a>` : '<a href="#home">Back: contents</a>'), h(z ? `<a href="#chapter-${z.n}"><strong>Next: ${esc(z.title)}</strong></a>` : '<a href="#toolbox"><strong>Next: the toolbox</strong></a>')); p.append(nx);
  progress();
}

// ---------- saving files
let dl = null; const offline = !!$('#py0');
const canSave = offline ? Promise.resolve(true) : window.claude?.use ? claude.use('downloads').then(d => !!(dl = d), () => false) : Promise.resolve(/^(localhost|127\.)/.test(location.hostname));
function saver(row, text, make) {
  const b = button(row, text, async () => { const say = t => { b.textContent = t; setTimeout(() => b.textContent = text, 2500); }; try { b.disabled = true; const [name, data] = await make(); if (dl) await dl.save({ filename: name, data }); else { const a = document.createElement('a'); a.href = URL.createObjectURL(data); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); } say('Saved'); } catch (e) { say(e?.code === 'declined' ? 'Not saved' : 'Could not save here'); } finally { b.disabled = false; } });
  b.hidden = true; canSave.then(ok => b.hidden = !ok);
}
const mine = c => b => S.code[c.n + '-' + b.id] ?? b.code ?? b.starter;
const notebooks = cs => { const f = cs.map(c => [`chapter-${String(c.n).padStart(2, '0')}.ipynb`, makeNotebook(c, mine(c))]); return [cs.length > 1 ? 'molecule-lab-notebooks.zip' : f[0][0].replace('.ipynb', '.zip'), makeZip(f)]; };

// ---------- other pages
const tube = c => { const [d, t] = score(c), y = 236 - 40 - (t ? d / t : 0) * 130, on = dark(c.colour); return `<a href="#chapter-${c.n}" aria-label="Chapter ${c.n}: ${esc(c.title)}. ${d} of ${t} done"><svg viewBox="0 0 80 262"><defs><clipPath id="t${c.n}"><path d="M17 12H63V213A23 23 0 0 1 17 213Z"/></clipPath></defs><path d="M17 12H63V213A23 23 0 0 1 17 213Z" fill="#dff3f3" fill-opacity=".16"/><g clip-path="url(#t${c.n})"><rect class="fluid" x="10" y="${y - 24}" width="60" height="280" fill="${c.colour}"/><ellipse cx="40" cy="${y - 24}" rx="23" ry="5" fill="#fff" fill-opacity=".35"/><rect x="50" y="10" width="13" height="240" fill="#00151a" fill-opacity=".2"/><rect x="22" y="22" width="5" height="190" rx="2.5" fill="#fff" fill-opacity=".45"/></g><path d="M17 12V213A23 23 0 0 0 63 213V12" fill="none" stroke="#e8fbfb" stroke-width="2.5"/><rect x="12" y="6" width="56" height="8" rx="4" fill="#e8fbfb"/><text x="40" y="216" fill="${on}">${c.n}</text></svg></a>`; };
function home() {
  const any = Object.keys(S.done).length || Object.keys(S.code).length, last = BOOK.find(c => { const [d, t] = score(c); return d < t; }) || BOOK[0];
  main.innerHTML = `<section class="cover"><div class="wrap"><h1>The Molecule Lab</h1><p class="sub">Learning chemistry by coding in Python</p><p class="lead">Ten chapters for Classes 11 and 12. Each one opens with a mystery and gives you a program that solves it. Every line of Python runs on this page, with nothing to install.</p><div class="row"><a class="btn main" href="#chapter-${last.n}">${any ? 'Carry on with chapter ' + last.n : 'Start chapter 1'}</a></div><nav class="rack" aria-label="Chapters as test tubes">${BOOK.map(tube).join('')}</nav></div></section>
  <nav class="toc wrap" aria-label="Contents">${BOOK.map(c => { const [d, t] = score(c); return `<a href="#chapter-${c.n}"><i style="background:${c.colour};color:${dark(c.colour)}">${c.n}</i><span><b>${esc(c.title)}</b><span>${inline(c.question)}</span></span><small>${d ? `${d} of ${t} done` : c.time}</small></a>`; }).join('')}</nav>
  <section class="how"><div class="wrap"><h2>How to use this book</h2><div class="three"><div><h3>Run, then change</h3><p>Press Run under any program. Then change a number and run it again. You cannot break anything, and Reset brings the original back.</p></div><div><h3>Predict first</h3><p>Before each graph or simulation, say what you expect. A wrong guess that you then understand teaches more than a lucky one.</p></div><div><h3>Fill the tubes</h3><p>Each question and exercise you get right adds to the chapter's test tube. Your code and notes stay in this browser.</p></div></div><div class="row saves"></div><p style="margin-top:20px"><a href="#toolbox">Python toolbox and glossary</a> &nbsp; <a href="#teachers">For teachers</a></p></div></section>`;
  const r = $('.saves', main); saver(r, 'Save all ten notebooks', () => notebooks(BOOK));
  if (!offline) saver(r, 'Save the offline book', async () => { const f = await fetch('molecule-lab-offline.html'); if (!f.ok) throw 0; return ['molecule-lab-offline.html', await f.blob()]; });
  progress();
}
const TOOLS = [['Print a value', 'print("mass", m)'], ['Two decimal places', 'print(f"{m:.2f}")'], ['Powers and roots', '2 ** 3      x ** 0.5'], ['A list', 'v = [3, 5, 8]     v[0]     len(v)'], ['A dictionary', 'd = {"Na": 22.99}     d["Na"]'], ['Repeat for each item', 'for x in v:\n    print(x)'], ['Count from 1 to 5', 'for i in range(1, 6):'], ['Choose', 'if t > 100:\n    print("boils")\nelse:\n    print("liquid")'], ['Your own function', 'def moles(m, M):\n    return m / M'], ['A list from a list', 'squares = [x**2 for x in v]'], ['A graph', 'import matplotlib.pyplot as plt\nplt.plot(x, y)\nplt.show()'], ['An array', 'import numpy as np\nx = np.linspace(0, 10, 101)']];
const WORDS = [['Activation energy', 'The energy that colliding molecules need before they can react.', 6], ['Array', 'A numpy list on which arithmetic works for every element at once.', 7], ['Avogadro constant', '6.022 × 10^23^ particles per mole.', 2], ['Bisection', 'Finding an answer by halving the range again and again.', 7], ['Brute force', 'Trying every possibility until one works.', 3], ['Buffer', 'A mixture that resists changes in pH.', 7], ['Class', 'A blueprint for objects that hold data and do things.', 8], ['Dictionary', 'Values stored under keys, such as symbols.', 1], ['Dipole', 'A separation of slight positive and negative charge.', 9], ['Euler’s method', 'Following a change by taking many small steps.', 6], ['Function', 'A named piece of code that you can use again.', 1], ['Half-life', 'The time taken for half of a reactant to be used up.', 6], ['Isotherm', 'A curve drawn at one constant temperature.', 5], ['Limiting reagent', 'The reactant that runs out first and fixes how much product forms.', 4], ['Lone pair', 'Outer electrons that are not shared in a bond.', 9], ['Matrix', 'A grid of numbers in rows and columns.', 3], ['Molar mass', 'The mass of one mole of a substance, in g/mol.', 2], ['Parser', 'A program that works out the structure of text.', 2], ['Percentage yield', 'Actual product as a percentage of the calculated amount.', 4], ['pK~a~', '−log~10~ of the acid constant. It equals the pH at half-neutralisation.', 7], ['Random walk', 'A path made of steps in random directions.', 8], ['Stack', 'A pile of values where you only touch the top one.', 2], ['VSEPR', 'The rule that electron pairs spread out as far as they can.', 9]];
function toolbox() {
  main.innerHTML = `<div class="page"><h1>Python toolbox</h1><p style="margin-top:14px">The Python in this book, on one page, with a blank cell for trying things out.</p></div>`; const p = $('.page', main);
  const t = h('<table><thead><tr><th>To do this</th><th>Write this</th></tr></thead><tbody></tbody></table>'); TOOLS.forEach(([a, b]) => { const r = h('<table><tbody><tr><td></td><td><pre style="margin:0;font:14.5px/1.5 \'JetBrains Mono\',monospace"></pre></td></tr></tbody></table>').querySelector('tr'); r.cells[0].textContent = a; $('pre', r).innerHTML = paint(b); $('tbody', t).append(r); });
  p.append(t, h('<h2>Scratchpad</h2>'));
  const [e] = codeCell({ n: 'scratch' }, { t: 'run', id: 'pad', code: 'celsius = 37\nprint(celsius + 273.15, "K")\n' }, [], { label: 'Scratchpad' }); p.append(e);
  p.append(h('<h2>Glossary</h2>'), h(`<table class="stack"><thead><tr><th>Word</th><th>Meaning</th><th>Chapter</th></tr></thead><tbody>${WORDS.map(([a, b, c]) => `<tr><td data-l="Word"><strong>${inline(a)}</strong></td><td data-l="Meaning">${inline(b)}</td><td data-l="Chapter"><a href="#chapter-${c}">${c}</a></td></tr>`).join('')}</tbody></table>`));
}
function teachers() {
  main.innerHTML = `<div class="page"><h1>For teachers</h1><p style="margin-top:14px">Each chapter pairs one piece of the CBSE Chemistry (043) syllabus for 2026-27 with one programming idea. Students need no coding experience before Chapter 1. Later chapters assume the Python of the earlier ones, so follow the order if the class is new to programming.</p>
  <table class="stack"><thead><tr><th>Chapter</th><th>CBSE unit</th><th>Python</th><th>Time</th></tr></thead><tbody>${BOOK.map(c => `<tr><td data-l="Chapter"><a href="#chapter-${c.n}">${c.n}. ${esc(c.title)}</a></td><td data-l="CBSE">${esc(c.cbse)}</td><td data-l="Python">${esc(c.python)}</td><td data-l="Time">${esc(c.time)}</td></tr>`).join('')}</tbody></table>
  <h2>Running a lesson</h2><ul><li>Open with the chapter question and collect predictions on the board before anyone touches a computer.</li><li>Use the simulation next. It works on a projector, so one computer is enough for a whole class.</li><li>Put students in pairs for the code. One types, the other reads the program aloud and says what each line does, and they swap at every “Your turn”.</li><li>Leave the last ten minutes for the Lab Notebook question. It makes a good homework task.</li></ul>
  <h2>If computers or internet are scarce</h2><p>The offline book is one HTML file. Copy it to a pen drive and open it in a browser such as Chrome, Edge or Firefox: the lessons, simulations and Python all work without a connection. On a phone, some file apps show only a preview, so open it from the browser. The notebooks run in Google Colab, or offline in Jupyter with numpy and matplotlib installed.</p>
  <h2>Marking</h2><p>The Check buttons test what a student's code does, not how it is written, so different solutions can pass. Progress and notes are stored only in the student's own browser. Ask students to save the chapter notebook and hand that in.</p>
  <h2>What runs in the page</h2><p>Python here is Brython 3.15.1, with small book-sized versions of numpy and matplotlib that cover the commands these chapters use. The same code runs unchanged with the full libraries in Jupyter Notebook and Google Colab. For larger projects, move to the notebooks.</p></div>`;
}

// ---------- moving about
const EXTRA = [['toolbox', 'Toolbox'], ['teachers', 'Teachers']];
$('#tabs').innerHTML = BOOK.map(c => `<a href="#chapter-${c.n}" style="--t:${c.colour}" title="${esc(c.title)}" aria-label="Chapter ${c.n}: ${esc(c.title)}">${c.n}</a>`).join('') + EXTRA.map(([a, b]) => `<a href="#${a}">${b}</a>`).join('');
function progress() { const c = BOOK.find(c => location.hash === '#chapter-' + c.n), s = $('.score', main); if (c && s) { const [d, t] = score(c); s.innerHTML = d === t ? `<strong>All ${t} questions and exercises done.</strong> This chapter's test tube is full.` : `<strong>${d} of ${t}</strong> questions and exercises done in this chapter.`; } }
let first = true;
function route() {
  const k = location.hash.slice(1) || 'home', c = BOOK.find(c => k === 'chapter-' + c.n);
  if (Py.busy) Py.stop();
  c ? chapter(c) : k === 'toolbox' ? toolbox() : k === 'teachers' ? teachers() : home();
  document.querySelectorAll('#tabs a').forEach(a => { if (a.hash === '#' + k) { a.setAttribute('aria-current', 'page'); a.parentNode.scrollLeft = a.offsetLeft - a.parentNode.offsetLeft - 80; } else a.removeAttribute('aria-current'); });
  if (!first) { scrollTo(0, 0); main.focus({ preventScroll: true }); } first = false;
}
addEventListener('hashchange', route);
const start = d => { load(d); route(); };
window.claude?.hot?.ready ? claude.hot.ready(start) : start(window.claude?.hot?.data);
window.bookTest = { cells: () => cells, Py };
}
