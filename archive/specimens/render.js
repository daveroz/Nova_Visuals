// Renders every specimen to previews/*.jpg at 2x. Needs Futura 100 in fonts/ (see fonts/README.md) and Playwright:
//   npm i playwright && node specimens/render.js            (all)
//   node specimens/render.js app-clocks converter            (some)
const path = require('path');
const { chromium } = require('playwright');
const PHONE = { width: 411, height: 900 };
const SHEET = { width: 1280, height: 800 };
const PAGES = [
  ['cover', 'cover.html', SHEET],
  ['palette', 'palette.html', SHEET],
  ['type', 'type.html', SHEET],
  ['materials', 'materials.html', SHEET],
  ['components', 'components.html', SHEET],
  ['icons', 'icons.html', SHEET],
  ['face', 'face.html', SHEET],
  ['skies', 'skies.html', SHEET],
  ['motion', 'motion.html', SHEET],
  ['app-clocks', 'app.html?tab=0', PHONE],
  ['app-rates', 'app.html?tab=1', PHONE],
  ['app-widgets', 'app.html?tab=2', PHONE],
  ['app-status', 'app.html?tab=3', PHONE],
  ['converter', 'converter.html', PHONE],
  ['widgets', 'widgets.html', { width: 411, height: 1060 }],
  ['widgets-playing', 'widgets.html?playing=8B5CF6', { width: 411, height: 1060 }],
];
(async () => {
  const want = process.argv.slice(2);
  const browser = await chromium.launch();
  for (const [name, file, vp] of PAGES) {
    if (want.length && !want.includes(name)) continue;
    const page = await browser.newPage({ viewport: vp, deviceScaleFactor: 2 });
    page.on('pageerror', (e) => console.log(name, 'error:', e.message));
    await page.goto('file://' + path.join(__dirname, file));
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(__dirname, '..', 'previews', name + '.jpg'), type: 'jpeg', quality: 88, fullPage: vp === SHEET });
    await page.close();
    console.log('rendered', name);
  }
  await browser.close();
})();
