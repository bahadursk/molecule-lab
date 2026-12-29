// Makes the .png copies of the figures for the student notebooks (Colab and Jupyter show them without internet).
// Usage: node src/tools/make_pngs.js      (needs playwright)
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const dir = path.join(__dirname, '..', 'figures');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1000, height: 500 } });
  fs.mkdirSync(path.join(dir, 'png'), { recursive: true });
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.svg'))) {
    await p.setContent('<body style="margin:0">' + fs.readFileSync(path.join(dir, f), 'utf8'));
    await p.locator('svg').screenshot({ path: path.join(dir, 'png', f.replace('.svg', '.png')) });
  }
  await b.close();
})();
