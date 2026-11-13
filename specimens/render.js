// Renders the specimens to previews/ (PNG at 2x): node specimens/render.js [page.html ...]
// The committed previews are these, scaled to at most 2400 px wide and saved as JPEG (quality 90).
// A page's .sheet is shot as it is; otherwise its .phone elements are laid side by side.
// Needs Playwright (npm i playwright) and, for the true type, Carbon+ in fonts/ (see fonts/README.md).
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

(async () => {
  const dir = __dirname;
  const out = path.join(dir, '..', 'previews');
  fs.mkdirSync(out, { recursive: true });
  const args = process.argv.slice(2);
  const pages = args.length ? args : fs.readdirSync(dir).filter(f => f.endsWith('.html'));
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1700, height: 1200 }, deviceScaleFactor: 2 });
  for (const p of pages) {
    const page = await ctx.newPage();
    await page.goto('file://' + path.resolve(dir, path.basename(p)));
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(300);
    const name = path.basename(p, '.html');
    const sheet = await page.$('.sheet');
    if (sheet) {
      await sheet.screenshot({ path: path.join(out, name + '.png') });
    } else {
      const phones = await page.$$('.phone');
      const shots = [];
      for (const el of phones) shots.push(await el.screenshot({ omitBackground: true }));
      const tray = await ctx.newPage();
      const imgs = shots.map(s => '<img src="data:image/png;base64,' + s.toString('base64') + '" style="width:412px;display:block">').join('');
      await tray.setContent('<body style="margin:0;background:#020304"><div id="t" style="display:flex;gap:32px;padding:32px;width:max-content">' + imgs + '</div></body>');
      await tray.waitForTimeout(150);
      await (await tray.$('#t')).screenshot({ path: path.join(out, name + '.png') });
      await tray.close();
    }
    await page.close();
    console.log('previews/' + name + '.png');
  }
  await browser.close();
})();
