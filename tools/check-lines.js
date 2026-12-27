/*
 * Finds borders: a shape with a line all round it, which Nova never draws (docs/04). A line on one side is a guide.
 *   node tools/check-lines.js [page.html | https://… …]     all the specimens when none is given
 * A keyboard's focus line is the one allowed; [data-art] is a picture (a swatch of the page's own black needs its edge).
 * Ends with 1 when it finds anything. Needs Playwright.
 */
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');

function bordered() {
  const out = new Set(), clear = (c) => /^(transparent|rgba\(.*, 0\))$/.test(c);
  for (const e of document.body.querySelectorAll('*')) {
    const r = e.getBoundingClientRect();
    if (r.width < 3 || r.height < 3 || e.closest('svg, [data-art]') || !e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
    for (const part of ['', '::before', '::after']) {
      const s = getComputedStyle(e, part || null);
      if (part && s.content === 'none') continue;
      if (+s.opacity === 0) continue;
      const sides = ['Top', 'Right', 'Bottom', 'Left'].filter((k) => parseFloat(s[`border${k}Width`]) > 0 && s[`border${k}Style`] !== 'none' && !clear(s[`border${k}Color`]));
      // a shadow with no blur and no shift, only spread, is a line too: "<colour> 0px 0px 0px 1.5px [inset]"
      const ring = s.boxShadow.split(/,(?![^(]*\))/).some((one) => / 0px 0px 0px [1-9.]/.test(one.replace(/ 0px 0px 0px 0px/, '')) && !/, 0\)/.test(one));
      const outline = parseFloat(s.outlineWidth) > 0 && s.outlineStyle !== 'none' && !clear(s.outlineColor) && !e.matches(':focus-visible');
      if (sides.length > 2 || ring || outline) out.add(`${e.tagName.toLowerCase()}${typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/).join('.') : ''}${part} has a line round it`);
    }
  }
  return [...out];
}

if (require.main === module) (async () => {
  const dir = path.join(__dirname, '..', 'specimens'), given = process.argv.slice(2);
  const pages = given.length ? given : fs.readdirSync(dir).filter((f) => f.endsWith('.html')).map((f) => path.join(dir, f));
  const browser = await chromium.launch();
  let bad = 0;
  for (const p of pages) {
    const page = await browser.newPage({ viewport: { width: given.length ? 390 : 1280, height: 900 } });
    await page.goto(/^https?:/.test(p) ? p : 'file://' + path.resolve(p));
    await page.waitForTimeout(400);
    const lines = await page.evaluate(bordered);
    bad += lines.length;
    console.log(`${lines.length ? '✗' : '✓'} ${path.basename(p)}`); lines.forEach((l) => console.log('   ' + l));
    await page.close();
  }
  await browser.close();
  process.exit(bad ? 1 : 0);
})();
module.exports = { bordered };
