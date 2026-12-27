// Renders every specimen to previews/*.jpg at 2x. Futura 100 is used if its licensed files are in fonts/ (see
// fonts/README.md); otherwise Jost. Needs Playwright:
//   npm i playwright && node specimens/render.js            (all)
//   node specimens/render.js palette display                 (some)
const path = require('path');
const { chromium } = require('playwright');
const SHEET = { width: 1280, height: 800 };
const PAGES = ['cover', 'palette', 'combinations', 'type', 'components', 'states', 'layouts', 'display', 'charts', 'icons', 'motion', 'app-icons'];
(async () => {
  const want = process.argv.slice(2);
  const browser = await chromium.launch();
  for (const name of PAGES) {
    if (want.length && !want.includes(name)) continue;
    const page = await browser.newPage({ viewport: SHEET, deviceScaleFactor: 2 });
    page.on('pageerror', (e) => console.log(name, 'error:', e.message));
    await page.goto('file://' + path.join(__dirname, name + '.html'));
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(name === 'states' ? 1400 : 500);
    await page.screenshot({ path: path.join(__dirname, '..', 'previews', name + '.jpg'), type: 'jpeg', quality: 88, fullPage: true });
    await page.close();
    console.log('rendered', name);
  }
  await browser.close();
})();
