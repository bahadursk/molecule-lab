// The ten simulations, and the chart and molecule drawing they share with Python's output.
const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const css = (el, v) => getComputedStyle(el).getPropertyValue(v).trim();
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let uid = 0;
const PALETTE = ['var(--s1)', 'var(--s2)', 'var(--s3)', 'var(--s4)', 'var(--s5)'];
const NAMED = { red: 'var(--s2)', r: 'var(--s2)', blue: 'var(--s1)', b: 'var(--s1)', green: 'var(--s3)', g: 'var(--s3)', gray: 'var(--mute)', grey: 'var(--mute)', magenta: 'var(--s4)', m: 'var(--s4)', orange: 'var(--s5)', black: 'var(--ink)', k: 'var(--ink)' };
const colour = (c, i) => !c ? PALETTE[i % 5] : NAMED[c] || (/^(#[0-9a-f]{3,8}|[a-z]+|tab:[a-z]+|C\d)$/i.test(c) ? (/^C\d$/.test(c) ? PALETTE[c[1] % 5] : c.replace('tab:', '')) : PALETTE[i % 5]);

function ticks(lo, hi, want) {
  const raw = (hi - lo) / Math.max(1, want), p = 10 ** Math.floor(Math.log10(raw)), f = raw / p;
  const step = (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * p, out = [];
  for (let v = Math.ceil(lo / step - 1e-9) * step; v <= hi + step * 1e-9; v += step) out.push(Math.abs(v) < step / 1e6 ? 0 : v);
  const dec = Math.max(0, -Math.floor(Math.log10(step) + 1e-9));
  return out.map(v => [v, Math.abs(v) >= 1e6 || (v && Math.abs(v) < 1e-4) ? v.toExponential(1) : v.toFixed(dec)]);
}
// Draws a figure description (the same shape that the in-page pyplot sends) as SVG.
function drawChart(box, f) {
  const W = Math.max(260, box.clientWidth || 600), H = Math.round(Math.min(380, Math.max(240, W * .56)));
  let xs = [], ys = [];
  for (const s of f.series) {
    const pad = s.k === 'bar' ? s.w / 2 : 0;
    for (const v of s.x) if (v != null) xs.push(v - pad, v + pad);
    for (const v of s.y) if (v != null) ys.push(v);
    if (s.k === 'bar' || s.k === 'hist') ys.push(0);
  }
  for (const l of f.lines) (l.a === 'v' ? xs : ys).push(l.v);
  const range = (v, lim, tight) => {
    let lo = Infinity, hi = -Infinity; for (const x of v) { if (x < lo) lo = x; if (x > hi) hi = x; }
    if (lo > hi) [lo, hi] = [0, 1]; if (lo === hi) { lo -= .5; hi += .5; }
    const p = (hi - lo) * .05; const zero = tight && lo === 0;
    lo = zero ? 0 : lo - p; hi += p;
    return [lim?.[0] ?? lo, lim?.[1] ?? hi];
  };
  const bars = f.series.some(s => s.k === 'bar' || s.k === 'hist');
  const [x0, x1] = range(xs, f.xlim), [y0, y1] = range(ys, f.ylim, bars);
  const yt = ticks(y0, y1, H / 60), xt = f.xticks ? f.xticks[0].map((v, i) => [v, f.xticks[1][i]]) : ticks(x0, x1, W / 90);
  const wide = Math.max(...yt.map(t => t[1].length), 1);
  const items = [...f.series.map((s, i) => [s.label, colour(Array.isArray(s.color) ? null : s.color, i), s]), ...f.lines.map((l, i) => [l.label, colour(l.color, i + f.series.length), l])].filter(a => a[0]);
  const L = 16 + wide * 8 + (f.y ? 20 : 0), R = 14, T = f.t ? 34 : 12, B = f.x ? 48 : 28;
  const X = v => L + (v - x0) / (x1 - x0) * (W - L - R), Y = v => H - B - (v - y0) / (y1 - y0) * (H - T - B);
  const id = 'clip' + ++uid, dash = { '--': '7 5', ':': '2 4', '-.': '8 4 2 4' };
  let g = '';
  for (const [v, t] of yt) g += `<path class="gr" d="M${L} ${Y(v)}H${W - R}"/><text x="${L - 7}" y="${Y(v) + 4}" text-anchor="end">${esc(t)}</text>`;
  for (const [v, t] of xt) if (v >= x0 && v <= x1) g += `<path class="tk" d="M${X(v)} ${H - B}v5"/><text x="${X(v)}" y="${H - B + 19}" text-anchor="middle">${esc(t)}</text>`;
  let s = '';
  f.series.forEach((q, i) => {
    const c = colour(Array.isArray(q.color) ? null : q.color, i), o = q.alpha ?? 1;
    if (q.k === 'line') {
      let d = '', pen = false;
      q.x.forEach((x, j) => { const y = q.y[j]; if (x == null || y == null) { pen = false; return; } d += (pen ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1); pen = true; });
      if (q.ls !== 'none') s += `<path d="${d}" fill="none" stroke="${c}" stroke-width="${q.lw || 2.5}" stroke-linejoin="round" stroke-dasharray="${dash[q.ls] || ''}" opacity="${o}"/>`;
      if (q.marker) q.x.forEach((x, j) => { if (x != null && q.y[j] != null) s += `<circle cx="${X(x)}" cy="${Y(q.y[j])}" r="${q.marker === '.' ? 2.5 : 4}" fill="${c}" opacity="${o}"/>`; });
    } else if (q.k === 'scatter') q.x.forEach((x, j) => { if (x != null && q.y[j] != null) s += `<circle cx="${X(x)}" cy="${Y(q.y[j])}" r="${q.s ? Math.max(1.5, Math.sqrt(q.s) / 1.6) : 4}" fill="${c}" opacity="${q.alpha ?? .8}"/>`; });
    else if (q.k === 'bar') q.x.forEach((x, j) => { const a = X(x - q.w / 2), b = X(x + q.w / 2), y = q.y[j] ?? 0; s += `<rect x="${a}" y="${Math.min(Y(y), Y(0))}" width="${b - a}" height="${Math.abs(Y(y) - Y(0))}" fill="${Array.isArray(q.color) ? colour(q.color[j], i) : c}" opacity="${o}"/>`; });
    else q.y.forEach((y, j) => { const a = X(q.x[j]), b = X(q.x[j + 1]); s += `<rect x="${a + .5}" y="${Y(y)}" width="${Math.max(.5, b - a - 1)}" height="${Math.max(0, Y(0) - Y(y))}" fill="${c}" opacity="${o}"/>`; });
  });
  f.lines.forEach((l, i) => { const c = colour(l.color, i + f.series.length); s += `<path d="${l.a === 'v' ? `M${X(l.v)} ${T}V${H - B}` : `M${L} ${Y(l.v)}H${W - R}`}" stroke="${c}" stroke-width="2" stroke-dasharray="${dash[l.ls] || ''}"/>`; });
  for (const [x, y, t] of f.texts) s += `<text class="an" x="${X(x)}" y="${Y(y)}">${esc(t)}</text>`;
  box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" height="${H}" role="img" aria-label="${esc(f.t || 'Graph of ' + (f.y || 'y') + ' against ' + (f.x || 'x'))}"><clipPath id="${id}"><rect x="${L}" y="${T - 4}" width="${W - L - R}" height="${H - T - B + 5}"/></clipPath>${g}<path class="ax" d="M${L} ${T}V${H - B}H${W - R}"/><g clip-path="url(#${id})">${s}</g>` +
    (f.t ? `<text class="ti" x="${L}" y="19">${esc(f.t)}</text>` : '') + (f.x ? `<text x="${(L + W - R) / 2}" y="${H - 8}" text-anchor="middle">${esc(f.x)}</text>` : '') +
    (f.y ? `<text transform="translate(14 ${(T + H - B) / 2}) rotate(-90)" text-anchor="middle">${esc(f.y)}</text>` : '') + '</svg>' +
    (items.length && f.legend ? '<div class="key">' + items.map(([t, c, q]) => `<span><svg width="26" height="10" aria-hidden="true">${q.k === 'hist' || q.k === 'bar' ? `<rect width="26" height="10" fill="${c}"/>` : `<path d="M0 5H26" stroke="${c}" stroke-width="3" stroke-dasharray="${dash[q.ls] || ''}"/>`}</svg>${esc(t)}</span>`).join('') + '</div>' : '');
}
const chartRO = new ResizeObserver(es => es.forEach(e => { const b = e.target; if (b.spec && Math.abs(b.clientWidth - (b.drawn || 0)) > 4) { b.drawn = b.clientWidth; drawChart(b, b.spec); } }));
function chart(box, spec) { box.classList.add('chart'); box.spec = spec; box.drawn = box.clientWidth; drawChart(box, spec); chartRO.observe(box); }
const fig = (o) => ({ series: [], lines: [], texts: [], x: '', y: '', t: '', legend: false, xlim: null, ylim: null, xticks: null, ...o });
const line = (x, y, label, ls = '-', color = null) => ({ k: 'line', x, y, label, ls, color, marker: null });

// ---------- molecules
const ATOMS = { H: ['#e9edf0', .31, 1.1], C: ['#4a5157', .76, 1.7], N: ['#3b66e0', .71, 1.55], O: ['#e0322b', .66, 1.5], F: ['#4fc06a', .57, 1.45], S: ['#efc22c', 1.05, 1.8], P: ['#f08a24', 1.07, 1.8], B: ['#e79a8d', .84, 1.7], Cl: ['#2fae4a', 1.02, 1.75] };
function autoBonds(a) {
  const out = [];
  for (let i = 0; i < a.length; i++) for (let j = 0; j < i; j++) {
    const d = Math.hypot(a[i][1] - a[j][1], a[i][2] - a[j][2], a[i][3] - a[j][3]);
    if (d < 1.25 * ((ATOMS[a[i][0]]?.[1] ?? .9) + (ATOMS[a[j][0]]?.[1] ?? .9))) out.push([j, i, 1]);
  }
  return out;
}
function molecule(host, mol) {
  const c = h('<canvas class="mol" tabindex="0" role="img" aria-label="3D molecule. Drag, or use the arrow keys, to turn it."></canvas>');
  host.append(c);
  let rx = -.35, ry = .5, spin = false, m = mol, raf = 0;
  const draw = () => {
    const W = c.clientWidth, H = c.clientHeight; if (!W) return;
    const d = Math.min(2, devicePixelRatio || 1); c.width = W * d; c.height = H * d;
    const g = c.getContext('2d'); g.scale(d, d);
    const cen = [1, 2, 3].map(k => m.atoms.reduce((s, a) => s + a[k], 0) / m.atoms.length);
    const reach = Math.max(1.2, ...m.atoms.map(a => Math.hypot(a[1] - cen[0], a[2] - cen[1], a[3] - cen[2]) + (ATOMS[a[0]]?.[2] ?? 1.6) * .32), ...(m.lone || []).map(() => 1.5));
    const z = Math.min(W, H) / 2 / reach * .92, [sx, cx, sy, cy] = [Math.sin(rx), Math.cos(rx), Math.sin(ry), Math.cos(ry)];
    const P = (x, y, w) => { x -= cen[0]; y -= cen[1]; w -= cen[2]; const a = x * cy + w * sy, b = -x * sy + w * cy, e = y * cx - b * sx, f = y * sx + b * cx, k = 1 / (1 - f / reach * .16); return [W / 2 + a * z * k, H / 2 - e * z * k, f, k]; };
    const pts = m.atoms.map(a => P(a[1], a[2], a[3])), items = [];
    m.atoms.forEach((a, i) => items.push([pts[i][2], () => {
      const [x, y, , k] = pts[i], [col, , v] = ATOMS[a[0]] || ['#c06ad0', 1, 1.6], r = v * .3 * z * k;
      const s = g.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); s.addColorStop(0, '#fff'); s.addColorStop(.28, col); s.addColorStop(1, shade(col));
      g.fillStyle = s; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
      if (m.label !== false && r > 9) { g.fillStyle = 'HFSB'.includes(a[0]) || a[0] === 'P' ? '#111' : '#fff'; g.font = `700 ${Math.min(17, r * .95)}px system-ui`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(a[0], x, y + 1); }
    }]));
    const bc = css(c, '--bond') || '#8a949c';
    for (const [i, j, n] of m.bonds || autoBonds(m.atoms)) {
      // start and end each bond just inside the atoms' surfaces, so that it never draws across them
      const p = m.atoms[i], q = m.atoms[j], len = Math.hypot(q[1] - p[1], q[2] - p[2], q[3] - p[3]), in1 = (ATOMS[p[0]]?.[2] ?? 1.6) * .25 / len, in2 = 1 - (ATOMS[q[0]]?.[2] ?? 1.6) * .25 / len;
      const [a, b] = [in1, in2].map(t => P(...[1, 2, 3].map(k => p[k] + (q[k] - p[k]) * t)));
      items.push([(pts[i][2] + pts[j][2]) / 2, () => {
        const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
        for (let r = 0; r < n; r++) { const o = (r - (n - 1) / 2) * z * .17; g.strokeStyle = bc; g.lineWidth = z * (n > 1 ? .085 : .13); g.lineCap = 'butt'; g.beginPath(); g.moveTo(a[0] - dy / l * o, a[1] + dx / l * o); g.lineTo(b[0] - dy / l * o, b[1] + dx / l * o); g.stroke(); }
      }]);
    }
    for (const v of m.lone || []) { const t = P(v[0], v[1], v[2]), o = P(0, 0, 0); items.push([t[2], () => {
      g.save(); g.translate(t[0], t[1]); g.rotate(Math.atan2(t[1] - o[1], t[0] - o[0])); g.fillStyle = css(c, '--lone') || '#8fb7ff'; g.globalAlpha = .55; g.beginPath(); g.ellipse(0, 0, z * .42, z * .3, 0, 0, 7); g.fill(); g.globalAlpha = 1; g.fillStyle = css(c, '--ink'); for (const q of [-1, 1]) { g.beginPath(); g.arc(z * .12, q * z * .09, 2.6, 0, 7); g.fill(); } g.restore(); }]); }
    items.sort((a, b) => a[0] - b[0]).forEach(i => i[1]());
  };
  const loop = () => { if (!c.isConnected) return; if (spin) { ry += .008; draw(); raf = requestAnimationFrame(loop); } };
  let last = null;
  c.onpointerdown = e => { last = [e.clientX, e.clientY]; c.setPointerCapture(e.pointerId); spin = false; };
  c.onpointermove = e => { if (!last) return; ry += (e.clientX - last[0]) * .011; rx += (e.clientY - last[1]) * .011; last = [e.clientX, e.clientY]; draw(); };
  c.onpointerup = c.onpointercancel = () => last = null;
  c.onkeydown = e => { const k = { ArrowLeft: [0, -.15], ArrowRight: [0, .15], ArrowUp: [-.15, 0], ArrowDown: [.15, 0] }[e.key]; if (k) { rx += k[0]; ry += k[1]; e.preventDefault(); draw(); } };
  const molRO = new ResizeObserver(draw); molRO.observe(c);
  return { set(x) { m = x; draw(); }, draw, spin(v) { spin = v && !calm.matches; cancelAnimationFrame(raf); loop(); } };
}
const shade = c => '#' + [1, 3, 5].map(i => Math.round(parseInt(c.slice(i, i + 2), 16) * .5).toString(16).padStart(2, '0')).join('');

// ---------- controls
function slider(host, label, min, max, step, val, show, on) {
  const id = 'sl' + ++uid, e = h(`<label class="sl" for="${id}"><span>${esc(label)}</span><output></output><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}"></label>`);
  const i = e.querySelector('input'), o = e.querySelector('output'), set = () => { o.textContent = show(+i.value); };
  i.oninput = () => { set(); on(+i.value); }; set(); host.append(e);
  return { get v() { return +i.value; }, set v(x) { i.value = x; set(); } };
}
const button = (host, text, on, cls = '') => { const b = h(`<button type="button" class="btn ${cls}">${esc(text)}</button>`); b.onclick = on; host.append(b); return b; };
function choice(host, label, names, on, cur = 0) {
  const w = h(`<div class="seg" role="group" aria-label="${esc(label)}"></div>`); host.append(w);
  const bs = names.map((n, i) => { const b = h(`<button type="button" aria-pressed="${i === cur}">${inline(n)}</button>`); b.onclick = () => { bs.forEach(x => x.setAttribute('aria-pressed', x === b)); on(i); }; w.append(b); return b; });
}
// Runs fn(dt) every frame while the element is on screen and playing.
function player(el, fn, auto = true) {
  let on = auto && !calm.matches, seen = false, last = 0, id = 0;
  const tick = t => { id = 0; if (!el.isConnected || !on || !seen) return; fn(Math.min(.05, (t - last) / 1000 || .016)); last = t; go(); };
  const go = () => { if (!id && on && seen) id = requestAnimationFrame(tick); };
  const playIO = new IntersectionObserver(es => { seen = es.at(-1).isIntersecting; last = performance.now(); go(); }); playIO.observe(el);
  return { get on() { return on; }, set on(v) { on = v; last = performance.now(); go(); } };
}
const EL20 = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca'.split(' '), NAMES = 'Hydrogen Helium Lithium Beryllium Boron Carbon Nitrogen Oxygen Fluorine Neon Sodium Magnesium Aluminium Silicon Phosphorus Sulphur Chlorine Argon Potassium Calcium'.split(' ');

const SIMS = {
  atom(host) {
    let z = 11;
    const g = h('<div class="two"><div><svg class="atom" viewBox="-150 -150 300 300" role="img"></svg></div><div><div class="ptab"></div><p class="say" aria-live="polite"></p><div class="row"></div></div></div>'); host.append(g);
    const svg = g.querySelector('svg'), tab = g.querySelector('.ptab'), say = g.querySelector('.say'), row = g.querySelector('.row');
    const col = i => i === 0 ? 1 : i === 1 ? 8 : i < 18 ? ((i - 2) % 8) + 1 : i - 17, per = i => i < 2 ? 1 : i < 10 ? 2 : i < 18 ? 3 : 4;
    EL20.forEach((s, i) => { const b = h(`<button type="button" aria-label="${NAMES[i]}" style="grid-area:${per(i)}/${col(i)}"><small>${i + 1}</small>${s}</button>`); b.onclick = () => { z = i + 1; draw(); }; tab.append(b); });
    button(row, 'Previous', () => { z = Math.max(1, z - 1); draw(); }); button(row, 'Next element', () => { z = Math.min(20, z + 1); draw(); }, 'main');
    function draw() {
      const sh = []; let e = z; for (const c of [2, 8, 8, 2]) { const n = Math.min(c, e); if (n) sh.push(n); e -= n; }
      svg.setAttribute('aria-label', `${NAMES[z - 1]}: electron shells ${sh.join(', ')}`);
      svg.innerHTML = sh.map((n, i) => { const r = 48 + i * 30, out = i === sh.length - 1; return `<circle r="${r}" fill="none" class="orb${out ? ' out' : ''}"/>` + Array.from({ length: n }, (_, k) => { const a = k / n * 6.2832 - 1.5708; return `<circle cx="${r * Math.cos(a)}" cy="${r * Math.sin(a)}" r="${out ? 8 : 6}" class="ele${out ? ' out' : ''}"/>`; }).join(''); }).join('') + `<circle r="29" class="nuc"/><text class="nsym" y="2" text-anchor="middle">${EL20[z - 1]}</text><text class="nz" y="18" text-anchor="middle">${z}+</text>`;
      const o = sh.at(-1), full = o === 8 || z === 2;
      say.innerHTML = `<strong>${NAMES[z - 1]}</strong> has shells ${sh.join(', ')}. ` + (full ? 'The outer shell is full, so it hardly reacts.' : `${o} outer electron${o > 1 ? 's' : ''}.`);
      tab.querySelectorAll('button').forEach((b, i) => { b.setAttribute('aria-pressed', i === z - 1); b.classList.toggle('kin', i !== z - 1 && col(i) === col(z - 1) && z !== 2 && i !== 1); });
    }
    draw();
  },

  parser(host) {
    const g = h('<div><label class="field">Formula <input id="sim-formula" value="Ca(OH)2" maxlength="24" autocapitalize="off" autocomplete="off" spellcheck="false"></label><div class="tiles"></div><p class="say" aria-live="polite"></p><div class="stackv"></div><div class="row"></div></div>'); host.append(g);
    const inp = g.querySelector('input'), tiles = g.querySelector('.tiles'), say = g.querySelector('.say'), sv = g.querySelector('.stackv'), row = g.querySelector('.row');
    let steps = [], at = 0;
    const back = button(row, 'Back', () => { at--; draw(); }), next = button(row, 'Next step', () => { at++; draw(); }, 'main'); button(row, 'To the end', () => { at = steps.length - 1; draw(); });
    function plan() {
      const f = inp.value.trim(), S = [{}]; let i = 0; steps = [{ a: 0, b: 0, s: [{}], m: 'Start with one empty count.' }];
      const snap = (a, b, m) => steps.push({ a, b, m, s: JSON.parse(JSON.stringify(S)) });
      const num = () => { const s = i; while (/\d/.test(f[i] || '')) i++; return [s, i > s ? +f.slice(s, i) : 1, i > s]; };
      while (i < f.length) {
        const s = i, c = f[i];
        if (c === '(') { S.push({}); i++; snap(s, i, 'Open bracket: put a fresh count on top of the pile.'); }
        else if (c === ')') { if (S.length < 2) { snap(s, s + 1, 'This bracket was never opened, so the parser stops.'); return; } i++; const [, n, has] = num(), top = S.pop(); for (const k in top) S.at(-1)[k] = (S.at(-1)[k] || 0) + top[k] * n; snap(s, i, has ? `Close bracket with a ${n}: multiply everything in the top count by ${n} and add it to the count below.` : 'Close bracket: add the top count to the one below.'); }
        else if (/[A-Z]/.test(c)) { i++; while (/[a-z]/.test(f[i] || '')) i++; const sy = f.slice(s, i), [, n, has] = num(); S.at(-1)[sy] = (S.at(-1)[sy] || 0) + n; snap(s, i, `Read ${sy}${has ? ` and then the number ${n}` : ' with no number after it, which means 1'}. Add ${n} to ${sy}.`); }
        else { snap(s, s + 1, /[a-z]/.test(c) ? `A symbol cannot start with a small letter. Did you mean ${c.toUpperCase()}?` : `The parser does not understand “${c}”.`); return; }
      }
      if (S.length > 1) steps.push({ a: 0, b: 0, s: JSON.parse(JSON.stringify(S)), m: 'The formula ended with a bracket still open.' });
      else snap(0, 0, 'Finished. One count is left, and it is the answer.');
    }
    function draw() {
      at = Math.max(0, Math.min(at, steps.length - 1)); const s = steps[at];
      tiles.innerHTML = [...inp.value.trim()].map((c, i) => `<span class="${i >= s.a && i < s.b ? 'now' : i < s.a || (at === steps.length - 1 && !s.b) ? 'done' : ''}">${esc(c)}</span>`).join('');
      say.textContent = s.m; sv.innerHTML = s.s.map((c, i) => `<div><small>${i ? 'Inside the bracket' : 'Main count'}</small><b>${Object.entries(c).map(([k, v]) => `${esc(k)}: ${v}`).join(' &nbsp; ') || 'empty'}</b></div>`).reverse().join('');
      back.disabled = !at; next.disabled = at >= steps.length - 1;
    }
    inp.oninput = () => { plan(); at = 0; draw(); }; plan(); at = 2; draw();
  },

  balance(host) {
    const EQ = [['Methane', ['CH4', 'O2'], ['CO2', 'H2O']], ['Propane', ['C3H8', 'O2'], ['CO2', 'H2O']], ['Ammonia', ['N2', 'H2'], ['NH3']], ['Rust', ['Fe', 'O2'], ['Fe2O3']], ['Photosynthesis', ['CO2', 'H2O'], ['C6H12O6', 'O2']]];
    const atoms = f => { const o = {}; for (const [, s, n] of f.matchAll(/([A-Z][a-z]*)(\d*)/g)) o[s] = (o[s] || 0) + +(n || 1); return o; };
    const sub = f => f.replace(/\d+/g, '<sub>$&</sub>');
    const top = h('<div class="row"></div>'), eq = h('<div class="eq"></div>'), bars = h('<div class="bal"></div>'), say = h('<p class="say" aria-live="polite"></p>'); host.append(top, eq, bars, say);
    let k, cur; choice(top, 'Reaction', EQ.map(e => e[0]), i => load(i));
    function load(i) { cur = EQ[i]; k = [...cur[1], ...cur[2]].map(() => 1); eq.innerHTML = '';
      k.forEach((_, j) => { if (j) eq.append(h(`<span class="op">${j === cur[1].length ? '→' : '+'}</span>`)); const f = [...cur[1], ...cur[2]][j], s = h(`<span class="step"><button type="button" aria-label="Fewer ${f}">−</button><b>1</b><button type="button" aria-label="More ${f}">+</button><span>${sub(f)}</span></span>`), [a, b] = s.querySelectorAll('button'); a.onclick = () => { k[j] = Math.max(1, k[j] - 1); draw(); }; b.onclick = () => { k[j] = Math.min(12, k[j] + 1); draw(); }; eq.append(s); }); draw(); }
    function draw() { eq.querySelectorAll('.step b').forEach((b, j) => b.textContent = k[j]);
      const L = {}, R = {}; [...cur[1], ...cur[2]].forEach((f, j) => { const t = j < cur[1].length ? L : R; for (const [s, n] of Object.entries(atoms(f))) t[s] = (t[s] || 0) + n * k[j]; });
      const max = Math.max(...Object.values(L), ...Object.values(R)), ok = Object.keys(L).every(s => L[s] === R[s]);
      bars.innerHTML = Object.keys(L).map(s => `<div class="${L[s] === R[s] ? 'ok' : ''}"><span>${L[s]}</span><i><u style="width:${L[s] / max * 100}%"></u></i><b>${s}</b><i><u style="width:${R[s] / max * 100}%"></u></i><span>${R[s]}</span></div>`).join('');
      const g = k.reduce((a, b) => { while (b) [a, b] = [b, a % b]; return a; });
      say.innerHTML = ok ? (g > 1 ? `Balanced, but every number can be divided by ${g}.` : '<strong>Balanced.</strong> Every atom that goes in comes out.') : 'Left side and right side do not match yet.'; }
    load(0);
  },

  limiting(host) {
    const g = h('<div class="two"><div class="ctl"></div><div><svg class="mols" viewBox="0 0 340 230" role="img"></svg><p class="say" aria-live="polite"></p></div></div>'); host.append(g); const c = g.querySelector('.ctl'), svg = g.querySelector('svg'), say = g.querySelector('.say'); let done = false;
    const a = slider(c, 'Hydrogen molecules, H₂', 0, 12, 1, 6, v => v, () => { done = false; draw(); }), b = slider(c, 'Oxygen molecules, O₂', 0, 8, 1, 5, v => v, () => { done = false; draw(); });
    const go = button(h('<div class="row"></div>'), 'React', () => { done = !done; draw(); }, 'main'); c.append(go.parentNode);
    const at = (x, y, r, k) => `<circle cx="${x}" cy="${y}" r="${r}" class="${k}"/>`;
    const H2 = (x, y) => at(x - 6, y, 8, 'aH') + at(x + 6, y, 8, 'aH'), O2 = (x, y) => at(x - 9, y, 12, 'aO') + at(x + 9, y, 12, 'aO'), W = (x, y) => at(x - 11, y + 9, 8, 'aH') + at(x + 11, y + 9, 8, 'aH') + at(x, y, 12, 'aO');
    function draw() { const n = Math.min(a.v / 2, b.v), r = Math.floor(n); let L = [];
      if (done) { for (let i = 0; i < 2 * r; i++) L.push(W); for (let i = 0; i < a.v - 2 * r; i++) L.push(H2); for (let i = 0; i < b.v - r; i++) L.push(O2); } else { for (let i = 0; i < a.v; i++) L.push(H2); for (let i = 0; i < b.v; i++) L.push(O2); }
      svg.innerHTML = L.map((f, i) => f(38 + (i % 6) * 53, 28 + Math.floor(i / 6) * 54)).join(''); go.textContent = done ? 'Undo' : 'React'; go.disabled = !r;
      const lh = a.v - 2 * r, lo = b.v - r, txt = done ? `${2 * r} water made. Left over: ${lh} H₂ and ${lo} O₂.` + (lh && lo ? '' : lh === 0 && lo === 0 ? ' Nothing is wasted.' : lo ? ' Hydrogen was limiting.' : ' Oxygen was limiting.') : `${a.v} H₂ and ${b.v} O₂, not reacted yet. Predict what will be left.`;
      say.textContent = txt; svg.setAttribute('aria-label', txt); }
    draw();
  },

  piston(host) {
    const g = h('<div class="two"><div><svg class="pist" viewBox="0 0 300 270" role="img"></svg><div class="ctl"></div></div><div><div class="ch"></div><p class="say" aria-live="polite"></p></div></div>'); host.append(g); const svg = g.querySelector('svg'), c = g.querySelector('.ctl'), ch = g.querySelector('.ch'), say = g.querySelector('.say');
    const P = slider(c, 'Pressure', 50, 300, 5, 100, v => v + ' kPa', draw), T = slider(c, 'Temperature', 150, 600, 10, 300, v => `${v} K (${(v - 273.15).toFixed(0)} °C)`, draw), n = slider(c, 'Amount of gas', .5, 1.5, .1, 1, v => v.toFixed(1) + ' mol', draw);
    const dots = Array.from({ length: 60 }, (_, i) => [(i * .7549 + .3) % 1, (i * .5698 + .5) % 1]);
    function draw() { const V = n.v * 8.314 * T.v / P.v, hgt = 12 + Math.sqrt(V / 150) * 185, y = 245 - hgt, hot = (T.v - 150) / 450;
      svg.innerHTML = `<rect x="70" y="${y}" width="160" height="${hgt}" style="fill:color-mix(in srgb,var(--s2) ${hot * 60}%,var(--gas))"/>` + dots.slice(0, Math.round(n.v * 40)).map(d => `<circle cx="${78 + d[0] * 144}" cy="${y + 6 + d[1] * (hgt - 12)}" r="3.2" class="gasdot"/>`).join('') + `<path class="wall" d="M66 20V249H234V20"/><rect class="pis" x="71" y="${y - 14}" width="158" height="14" rx="2"/><rect class="pis" x="143" y="${Math.max(4, y - 60)}" width="14" height="${Math.min(46, y - 18)}"/><rect class="wt" x="${150 - 14 - P.v / 8}" y="${Math.max(2, y - 74)}" width="${28 + P.v / 4}" height="18" rx="3"/><text x="150" y="266" text-anchor="middle">${V.toFixed(1)} L</text>`;
      svg.setAttribute('aria-label', `Piston holding ${V.toFixed(1)} litres`);
      const vs = Array.from({ length: 90 }, (_, i) => 4 + i * 1.1), cv = vs.map(v => n.v * 8.314 * T.v / v);
      chart(ch, fig({ x: 'Volume (L)', y: 'Pressure (kPa)', xlim: [0, 100], ylim: [0, 350], series: [line(vs, cv), { k: 'line', x: [V], y: [P.v], ls: 'none', marker: 'o', color: 'red' }] }));
      say.innerHTML = `<strong>PV</strong> = ${(P.v * V).toFixed(0)} and <strong>nRT</strong> = ${(n.v * 8.314 * T.v).toFixed(0)}`; }
    draw();
  },

  kinetics(host) {
    const g = h('<div class="two"><div><canvas class="vat"></canvas><div class="ctl"></div><div class="row"></div></div><div><div class="ch"></div><p class="say" aria-live="polite"></p></div></div>'); host.append(g); const cv = g.querySelector('canvas'), c = g.querySelector('.ctl'), row = g.querySelector('.row'), ch = g.querySelector('.ch'), say = g.querySelector('.say');
    const N = 200; let k = .15, t, A, D, hist, half; const ks = slider(c, 'Rate constant k', .05, .5, .05, .15, v => v.toFixed(2) + ' per second', v => { k = v; reset(false); });
    const p = player(cv, step, false), b = button(row, 'Start', () => { if (A === 0 || t > 40) reset(); p.on = !p.on; b.textContent = p.on ? 'Pause' : 'Start'; }, 'main'); button(row, 'Reset', () => reset(false));
    function reset(run) { t = 0; A = N; half = []; hist = [[0], [N]]; D = Array.from({ length: N }, () => ({ x: Math.random(), y: Math.random(), a: Math.random() * 7, on: true })); if (run === false) { p.on = false; b.textContent = 'Start'; } paint(); plot(); }
    function step(dt) { t += dt; const q = 1 - Math.exp(-k * dt), s = calm.matches ? 0 : .12 * dt; for (const d of D) { if (d.on && Math.random() < q) { d.on = false; A--; } d.x += Math.cos(d.a) * s; d.y += Math.sin(d.a) * s; if (d.x < 0 || d.x > 1) d.a = Math.PI - d.a; if (d.y < 0 || d.y > 1) d.a = -d.a; d.x = Math.min(1, Math.max(0, d.x)); d.y = Math.min(1, Math.max(0, d.y)); }
      while (half.length < 6 && A <= N / 2 ** (half.length + 1)) half.push(t); if (t - hist[0].at(-1) > .2) { hist[0].push(t); hist[1].push(A); plot(); } paint(); if (A === 0 || t > 40) { p.on = false; b.textContent = 'Start again'; } }
    function paint() { const W = cv.clientWidth || 300, H = cv.clientHeight || 200, d = Math.min(2, devicePixelRatio); if (cv.width !== Math.round(W * d)) { cv.width = Math.round(W * d); cv.height = Math.round(H * d); } const x = cv.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, W, H); const on = css(cv, '--s2'), off = css(cv, '--off'); for (const q of D) { x.fillStyle = q.on ? on : off; x.beginPath(); x.arc(8 + q.x * (W - 16), 8 + q.y * (H - 16), 5.5, 0, 7); x.fill(); } }
    function plot() { const xs = Array.from({ length: 81 }, (_, i) => i / 80 * Math.max(5 / k, 10)); chart(ch, fig({ x: 'Time (s)', y: 'Molecules of A', legend: true, ylim: [0, 210], xlim: [0, xs.at(-1)], series: [line(xs, xs.map(v => N * Math.exp(-k * v)), 'theory', '--', 'gray'), line(...hist, 'your run', '-', 'red')] }));
      const gaps = half.slice(0, 3).map((v, i) => (v - (half[i - 1] || 0)).toFixed(1) + ' s'); say.textContent = `${A} of ${N} still A after ${t.toFixed(1)} s.` + (gaps.length ? ` Half-lives so far: ${gaps.join(', ')}.` : ''); }
    reset(false); const vatRO = new ResizeObserver(paint); vatRO.observe(cv);
  },

  titration(host) {
    const g = h('<div><div class="row top"></div><div class="two"><div><svg class="tit" viewBox="0 0 260 300" role="img"></svg><div class="row"></div></div><div><div class="ch"></div><p class="say" aria-live="polite"></p></div></div></div>'); host.append(g); const svg = g.querySelector('svg'), row = g.querySelectorAll('.row')[1], ch = g.querySelector('.ch'), say = g.querySelector('.say'); let weak = false, v = 0, pts;
    choice(g.querySelector('.top'), 'Acid', ['Hydrochloric acid', 'Ethanoic (acetic) acid'], i => { weak = !!i; v = 0; pts = null; draw(); });
    const pH = v => { const tot = 25 + v, acid = 2.5 / tot, na = .1 * v / tot; let lo = 0, hi = 14; for (let i = 0; i < 45; i++) { const m = (lo + hi) / 2, H = 10 ** -m; if (H + na - 1e-14 / H - (weak ? acid * 1.8e-5 / (1.8e-5 + H) : acid) > 0) lo = m; else hi = m; } return (lo + hi) / 2; };
    const add = d => () => { if (v >= 50) return; v = Math.min(50, +(v + d).toFixed(2)); draw(); };
    button(row, 'Add 5 mL', add(5)); button(row, 'Add 1 mL', add(1)); button(row, 'One drop', add(.05), 'main'); button(row, 'Start again', () => { v = 0; pts = null; draw(); });
    function draw() { const p = pH(v); pts ||= [[], []]; pts[0].push(v); pts[1].push(p); const pink = 1 / (1 + 10 ** (9.3 - p)), top = 20 + v * 2.2, y = 262 - 20 - v * .5;
      svg.innerHTML = `<rect class="liq" x="121" y="${top}" width="18" height="${Math.max(0, 134 - top)}"/><path class="glass" d="M120 12V136L127 150V166M140 12V136L133 150V166"/>` + [0, 10, 20, 30, 40, 50].map(m => `<path class="glass" d="M140 ${20 + m * 2.2}h7"/><text x="152" y="${24 + m * 2.2}">${m}</text>`).join('') + `<rect class="tap" x="112" y="139" width="36" height="8" rx="3"/><clipPath id="fl"><path d="M112 176V206L62 274Q58 284 70 284H190Q202 284 198 274L148 206V176Z"/></clipPath><g clip-path="url(#fl)"><rect class="liq" x="40" y="${y}" width="180" height="80"/><rect x="40" y="${y}" width="180" height="80" fill="#e5148a" opacity="${(pink * .85).toFixed(3)}"/></g><path class="glass" d="M112 176V206L62 274Q58 284 70 284H190Q202 284 198 274L148 206V176M107 176H153"/>`;
      const c = pink < .06 ? 'Colourless' : pink < .5 ? 'Faintest pink' : 'Pink'; say.innerHTML = `<strong>pH ${p.toFixed(2)}</strong> after ${v.toFixed(2)} mL. ${c}.` + (Math.abs(v - 25) < .001 ? ' This is the exact end point.' : ''); svg.setAttribute('aria-label', say.textContent);
      chart(ch, fig({ x: 'NaOH added (mL)', y: 'pH', xlim: [0, 50], ylim: [0, 14], series: [{ ...line(pts[0], pts[1]), marker: 'o' }] })); }
    draw(); v = 20; draw();
  },

  box(host) {
    const g = h('<div class="two"><div><canvas class="vat sq"></canvas></div><div><div class="ctl"></div><div class="row"></div><div class="ch"></div><p class="say"></p></div></div>'); host.append(g); const cv = g.querySelector('canvas'), ch = g.querySelector('.ch'), say = g.querySelector('.say'); let T = 300, acc = 0, trail = [], bins = new Array(24).fill(0);
    const N = 160, R = .012, D = []; const gs = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.2832 * Math.random()), S = () => .16 * Math.sqrt(T / 300);
    for (let i = 0; i < N; i++) D.push({ x: ((i % 13) + .7) / 13.4, y: (Math.floor(i / 13) + .7) / 13.4, u: gs() * S(), v: gs() * S() });
    const fix = () => { const e = D.reduce((s, d) => s + d.u ** 2 + d.v ** 2, 0) / N / 2, f = S() / Math.sqrt(e); for (const d of D) { d.u *= f; d.v *= f; } }; fix();
    slider(g.querySelector('.ctl'), 'Temperature', 100, 900, 50, 300, v => v + ' K', v => { T = v; fix(); bins.fill(0); plot(); });
    const p = player(cv, step), b = button(g.querySelector('.row'), p.on ? 'Pause' : 'Play', () => { p.on = !p.on; b.textContent = p.on ? 'Pause' : 'Play'; }, 'main');
    function step(dt) { for (const d of D) { d.x += d.u * dt; d.y += d.v * dt; if (d.x < R && d.u < 0 || d.x > 1 - R && d.u > 0) d.u *= -1; if (d.y < R && d.v < 0 || d.y > 1 - R && d.v > 0) d.v *= -1; }
      for (let i = 0; i < N; i++) for (let j = 0; j < i; j++) { const a = D[i], c = D[j], dx = a.x - c.x, dy = a.y - c.y, q = dx * dx + dy * dy; if (q < 4 * R * R && q > 0) { const w = ((a.u - c.u) * dx + (a.v - c.v) * dy) / q; if (w < 0) { a.u -= w * dx; a.v -= w * dy; c.u += w * dx; c.v += w * dy; } } }
      trail.push([D[80].x, D[80].y]); if (trail.length > 260) trail.shift(); acc += dt; for (const d of D) { const s = Math.hypot(d.u, d.v) / .16 * 298, i = Math.floor(s / 75); if (i < 24) bins[i]++; } if (acc > .4) { acc = 0; plot(); } paint(); }
    function paint() { const W = cv.clientWidth, d = Math.min(2, devicePixelRatio); if (!W) return; if (cv.width !== Math.round(W * d)) cv.width = cv.height = Math.round(W * d); const x = cv.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, W, W); x.strokeStyle = css(cv, '--s2'); x.lineWidth = 2; x.beginPath(); trail.forEach((q, i) => x[i ? 'lineTo' : 'moveTo'](q[0] * W, q[1] * W)); x.stroke(); const c1 = css(cv, '--s1'), c2 = css(cv, '--s2'); D.forEach((q, i) => { x.fillStyle = i === 80 ? c2 : c1; x.beginPath(); x.arc(q.x * W, q.y * W, R * W * (i === 80 ? 1.35 : 1), 0, 7); x.fill(); }); }
    // The spread along each axis is sqrt(RT/M): 298 m/s for nitrogen at 300 K, shown as 0.16 box widths per second
    function plot() { const tot = bins.reduce((a, b) => a + b, 0), sd = 298 * Math.sqrt(T / 300), xs = Array.from({ length: 70 }, (_, i) => i * 1800 / 69), y = xs.map(v => 100 * 75 * v / sd ** 2 * Math.exp(-v * v / 2 / sd ** 2)); const s = [{ ...line(xs, y, 'Maxwell-Boltzmann'), color: 'black' }]; if (tot) s.unshift({ k: 'hist', x: Array.from({ length: 25 }, (_, i) => i * 75), y: bins.map(b => b / tot * 100), label: 'this gas', color: 'blue' });
      chart(ch, fig({ x: 'Speed (m/s, nitrogen in a flat box)', y: '% of particles', legend: true, xlim: [0, 1800], ylim: [0, 28], series: s })); say.textContent = `Average speed about ${(sd * 1.2533).toFixed(0)} m/s.`; }
    plot(); const boxRO = new ResizeObserver(paint); boxRO.observe(cv);
  },

  shapes(host) {
    const rad = Math.PI / 180, ring = (n, r, y, o = 0) => Array.from({ length: n }, (_, i) => [r * Math.cos(o + i * 2 * Math.PI / n), y, r * Math.sin(o + i * 2 * Math.PI / n)]);
    const bent = (l, a) => [1, -1].map(s => [s * l * Math.sin(a * rad / 2), -l * Math.cos(a * rad / 2), 0]);
    const nh = (() => { const r = 2 * 1.01 * Math.sin(53.5 * rad) / Math.sqrt(3); return ring(3, r, -Math.sqrt(1.01 ** 2 - r * r)); })(), t = 1.09 / Math.sqrt(3);
    const mk = (c, l, pts, n = 1, lone = []) => ({ atoms: [[c, 0, 0, 0], ...pts.map(p => [l, ...p])], bonds: pts.map((_, i) => [0, i + 1, n]), lp: lone });
    const M = [['CO~2~', mk('C', 'O', [[1.16, 0, 0], [-1.16, 0, 0]], 2), 'Linear, 180°. Two groups of electrons and no lone pairs on carbon.'], ['BF~3~', mk('B', 'F', ring(3, 1.31, 0)), 'Trigonal planar, 120°. Three bond pairs, no lone pairs.'],
      ['CH~4~', mk('C', 'H', [[t, t, t], [-t, -t, t], [-t, t, -t], [t, -t, -t]]), 'Tetrahedral, 109.5°. Four bond pairs, no lone pairs.'], ['NH~3~', mk('N', 'H', nh, 1, [[0, .95, 0]]), 'Trigonal pyramidal, 107°. Three bond pairs and one lone pair.'],
      ['H~2~O', mk('O', 'H', bent(.96, 104.5), 1, [[0, .55, .8], [0, .55, -.8]]), 'Bent, 104.5°. Two bond pairs and two lone pairs.'], ['PCl~5~', mk('P', 'Cl', [[0, 2.14, 0], [0, -2.14, 0], ...ring(3, 2.02, 0)]), 'Trigonal bipyramidal, 90° and 120°. Five bond pairs.'],
      ['SF~6~', mk('S', 'F', [[1.56, 0, 0], [-1.56, 0, 0], [0, 1.56, 0], [0, -1.56, 0], [0, 0, 1.56], [0, 0, -1.56]]), 'Octahedral, 90°. Six bond pairs.'],
      ...['Benzene', 'Ethanoic acid', 'Paracetamol', 'Caffeine'].map(n => [n, { ...BIGMOLS[n], lp: [] }, { Benzene: 'A flat ring. Each carbon is trigonal planar, 120°.', 'Ethanoic acid': 'The acid in vinegar. One carbon is tetrahedral and the other is planar.', Paracetamol: 'The molecule you counted in Chapter 2.', Caffeine: 'Two joined rings. Every atom is still following the same few rules.' }[n]])];
    const top = h('<div class="row"></div>'), v = h('<div class="molbox"></div>'), say = h('<p class="say" aria-live="polite"></p>'), row = h('<div class="row"></div>'); host.append(top, v, say, row); let cur = 4, lone = true;
    choice(top, 'Molecule', M.map(m => m[0]), i => { cur = i; draw(); }, cur); const mv = molecule(v, { ...M[cur][1], lone: M[cur][1].lp });
    const b = button(row, 'Hide lone pairs', () => { lone = !lone; draw(); }), s = button(row, 'Turn slowly', () => { mv.spin(true); });
    function draw() { const m = M[cur]; mv.set({ ...m[1], lone: lone ? m[1].lp : [] }); say.innerHTML = `<strong>${inline(m[0])}</strong> ${m[2]}`; b.textContent = lone ? 'Hide lone pairs' : 'Show lone pairs'; b.disabled = !m[1].lp.length; }
    draw();
  }
};
