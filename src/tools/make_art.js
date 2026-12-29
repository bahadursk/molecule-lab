// Draws the logo and the title table of the Jupyter Book.  node src/tools/make_art.js  (needs Playwright)
const path = require('path'), { chromium } = require('playwright');
const OUT = path.join(__dirname, '../../jupyter-book/_static/');
const C = { teal: '#0f9d8a', violet: '#6c4ad6', amber: '#f2a93b', rose: '#e5487a', dark: '#14142b' };
const FONT = "font-family:Inter,'DejaVu Sans',sans-serif";
const hex = Array.from({ length: 6 }, (_, i) => [160 + 124 * Math.cos(i * Math.PI / 3), 150 + 124 * Math.sin(i * Math.PI / 3)]);
const atoms = [30, 90, 150, 210, 270, 330].map((d, i) => [160 + 124 * Math.cos(d * Math.PI / 180), 150 + 124 * Math.sin(d * Math.PI / 180), [C.violet, C.teal, C.rose, C.amber, C.violet, C.teal][i]]);
const mark = `<polygon points="${hex.map(p => p.join()).join(' ')}" fill="#fff" stroke="${C.teal}" stroke-width="15"/>
${atoms.map(a => `<circle cx="${a[0]}" cy="${a[1]}" r="21" fill="${a[2]}"/>`).join('')}
<path d="M116 186 H204 L217 208 Q221 220 208 220 H112 Q99 220 103 208 Z" fill="${C.amber}"/>
<path d="M144 88 V138 L103 208 Q99 220 112 220 H208 Q221 220 217 208 L176 138 V88" fill="none" stroke="${C.violet}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M134 86 H186" stroke="${C.violet}" stroke-width="9" stroke-linecap="round"/>
<circle cx="150" cy="172" r="6" fill="${C.rose}"/><circle cx="168" cy="154" r="5" fill="${C.teal}"/>`;
const logo = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="300" viewBox="0 0 320 300">${mark}</svg>`;
const title = `<div style="width:640px;height:512px;text-align:center;font-style:italic;font-weight:700;${FONT}">${logo.replace('width="320" height="300"', 'width="352" height="330"')}
<div style="font-size:37px;color:${C.violet};margin-top:16px">The Molecule Lab</div><div style="font-size:21px;line-height:1.6;color:${C.teal};margin-top:10px">Learning Chemistry<br>by Coding in Python</div></div>`;
// symbol, name, chapter, colour, column, row
const T = [], add = (row, cols, list) => list.split(';').forEach((s, i) => T.push([...s.split(','), cols[i], row]));
add(1, [1, 12], 'Va,Variables,1,dark;Li,Lists,1,dark');
add(2, [1, 2, 7, 8, 9, 10, 11, 12], 'Di,Dictionaries,2,dark;Lo,Loops,1,dark;Pt,Periodic trends,1,violet;Mm,Molar mass,2,violet;Eq,Balanced equations,3,violet;Lr,Limiting reagent,4,violet;Yd,Percentage yield,4,violet;Gl,Gas laws,5,violet');
add(3, [1, 2, 7, 8, 9, 10, 11, 12], 'Fn,Functions,5,dark;St,Strings,2,dark;Vw,van der Waals,5,violet;Kn,Reaction rates,6,violet;Ar,Arrhenius,6,violet;pH,Acids and bases,7,violet;Ti,Titration,7,violet;Mb,Molecular speeds,8,violet');
add(4, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 'If,Decisions,3,dark;Wh,While loops,6,dark;Mp,Matplotlib,1,teal;Rn,Random numbers,8,teal;3D,py3Dmol,9,teal;Rd,RDKit,9,teal;Bf,Brute force,3,amber;Hl,Half-life,6,amber;Eu,Small steps,6,amber;Bi,Bisection,7,amber;Rw,Random walk,8,amber;Vs,VSEPR shapes,9,violet');
add(5, [5, 6, 7, 8], 'Dp,Dipoles,9,violet;Ap,Apps,10,rose;Te,Testing,10,rose;Pj,Your project,10,rose');
const table = `<div style="width:1440px;box-sizing:border-box;padding:36px 40px 30px;background:#fff;color:${C.dark};text-align:center;${FONT}">
<div style="font-size:40px;font-weight:700">Periodic Table of the Molecule Lab</div>
<div style="font-size:19px;color:#555;line-height:1.55;margin:14px 0 30px">every idea and tool in this book<br>(the small number on each tile is the chapter that introduces it)</div>
<div style="display:grid;grid-template-columns:repeat(12,1fr);grid-auto-rows:104px;gap:12px">${T.map(([s, n, c, k, x, y]) => `<div style="grid-column:${x};grid-row:${y};background:${C[k]};color:#fff;border-radius:7px;position:relative"><span style="position:absolute;left:7px;top:5px;font-size:14px">${c}</span><div style="font-size:31px;font-weight:700;margin-top:21px">${s}</div><div style="font-size:12.5px;line-height:1.1;margin-top:5px;padding:0 2px">${n}</div></div>`).join('')}</div>
<div style="display:flex;justify-content:center;gap:56px;margin-top:32px;font-size:18px">${[['dark', 'Python'], ['teal', 'Libraries'], ['amber', 'Methods'], ['violet', 'Chemistry'], ['rose', 'Your own lab']].map(([k, n]) => `<span><i style="display:inline-block;width:32px;height:32px;border-radius:5px;background:${C[k]};vertical-align:middle;margin-right:12px"></i>${n}</span>`).join('')}</div></div>`;
(async () => {
  const b = await chromium.launch();
  for (const [name, html, scale, clear] of [['logo.png', logo, 1, true], ['logo_title.png', title, 1, true], ['idea_table.png', table, 1.4, false]]) {
    const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: scale });
    await p.setContent(`<body style="margin:0;background:transparent">${html}`);
    await p.locator('body > *').first().screenshot({ path: OUT + name, omitBackground: clear });
  }
  await b.close();
})();
