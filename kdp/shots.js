// Takes a still picture of each simulation in the interactive edition, for the print and Kindle editions.
// node kdp/shots.js OUTPUT_FOLDER   (needs puppeteer-core or playwright-core and Chrome; set CHROME if it is not found)
const path = require('path'), fs = require('fs');
const out = path.resolve(process.argv[2]); fs.mkdirSync(out, { recursive: true });
const { chromium } = require('playwright-core');
const STILL = `.stage .ctl,.stage .row,.stage .seg,.stage .field,.stage .step button{display:none!important}
.stage .two{display:grid!important;grid-template-columns:1fr 1fr!important;gap:14px!important;align-items:center}
.stage .two:has(>.ctl){grid-template-columns:1fr!important} .stage{border:0!important;background:#fff!important}
.stage .vat.sq{max-width:280px;height:auto!important;aspect-ratio:1} .stage svg text,.stage .say,.stage .say *,.stage .stackv *,.stage .lg,.stage .legend{font-size:15.5px!important} .stage .ptab button *{font-size:max(1em,12px)}
.stage .say{min-height:0!important;margin:6px 0 0!important}`;
const press = (p, name, times = 1) => p.evaluate(([name, times]) => { const b = [...document.querySelectorAll('.stage button')].find(b => b.innerText.trim() === name || b.textContent.trim() === name); for (let i = 0; i < times; i++) b.click(); }, [name, times]);
// a telling moment in each simulation, because a printed picture cannot be played
const PLAY = {
  2: p => press(p, 'Next step', 3),
  6: async p => { await press(p, 'Start'); await p.waitForTimeout(9000); },
  7: p => press(p, 'Add 1 mL', 20) };
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 620, height: 1000 }, deviceScaleFactor: 4, colorScheme: 'light' });
  const file = 'file://' + path.resolve(__dirname, '../offline/molecule-lab-offline.html');
  for (let n = 1; n <= 10; n++) {
    await p.goto('about:blank'); await p.goto(file + '#chapter-' + n);
    await p.addStyleTag({ content: STILL }); await p.waitForTimeout(700);
    const e = p.locator('.block.sim .stage').first();
    if (await e.count()) { await e.scrollIntoViewIfNeeded(); await (PLAY[n] || (() => 0))(p); await p.waitForTimeout(500); await e.screenshot({ path: `${out}/sim-${n}.png` }); }
  }
  await b.close();
})();
