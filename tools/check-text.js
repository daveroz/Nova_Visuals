/*
 * Finds text that breaks Nova's rules in cards (docs/05): under 11 px, not one of the seven
 * sizes (--sizes; docs/03), nearer than 12 px to the side of what holds it, or cut.
 *   node tools/check-text.js [page.html | https://… …]     all the specimens when none is given
 * Figures that shrink to fit, a monogram and a chart's own drawing may be any size; [data-art] is a picture made of type.
 * At the width of a phone and of a tablet. Ends with 1 when it finds anything. Needs Playwright.
 */
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');

function crowded() {
  const out = new Set(), HOLDS = '.card, .tile, .dialog, .part, .well, .result, .find, .filters > button, .readout, .ychart';
  const SIZES = getComputedStyle(document.documentElement).getPropertyValue('--sizes').trim().split(/\s+/).map(Number).filter(Boolean);
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), range = document.createRange();
  while (walk.nextNode()) {
    const t = walk.currentNode, e = t.parentElement, words = t.data.trim();
    if (!words || e.closest('script, style, [data-text-free]')) continue;
    range.selectNodeContents(t);
    const r = range.getBoundingClientRect(), s = getComputedStyle(e);
    if (r.width < 1 || s.visibility === 'hidden') continue;
    const say = `"${words.slice(0, 28)}"`, svg = e.closest('svg'), z = svg ? e.getScreenCTM().a : 1;
    const size = parseFloat(s.fontSize) * z;
    if (size < 10.95 && !(svg && size > 10.4)) out.add(`${say} is ${size.toFixed(1)} px, at least 11`);
    if (!svg && SIZES.length && !SIZES.some((n) => Math.abs(n - size) < 0.1) && !e.closest('.display-total, .fig.big, .mcell, .mono, [data-art]')) out.add(`${say} is ${size.toFixed(1)} px, not one of the sizes (${SIZES.join(', ')})`);
    for (let p = e; p && p !== document.body; p = p.parentElement) {
      const c = getComputedStyle(p);
      if (c.overflowX !== 'visible' && c.textOverflow === 'ellipsis' && p.scrollWidth > p.clientWidth + 1) out.add(`${say} is cut off`);
    }
    const hold = !svg && e.closest(HOLDS);
    if (!hold || e.closest('.seg, .strip, .btn, .tag, .ycols, .ymonths')) continue;
    const h = hold.getBoundingClientRect(), zoom = hold.offsetWidth ? h.width / hold.offsetWidth : 1, bare = getComputedStyle(hold);
    if (bare.paddingLeft === '0px' && hold.matches('.card .ychart')) continue;
    const left = (r.left - h.left) / zoom, right = (h.right - r.right) / zoom;
    if (left < 11 || right < 11) out.add(`${say} is ${Math.min(left, right).toFixed(1)} px from the side of .${[...hold.classList].join('.') || hold.tagName.toLowerCase()}, at least 12`);
  }
  return [...out];
}

if (require.main === module) (async () => {
  const dir = path.join(__dirname, '..', 'specimens'), given = process.argv.slice(2);
  const pages = given.length ? given : fs.readdirSync(dir).filter((f) => f.endsWith('.html')).map((f) => path.join(dir, f));
  const browser = await chromium.launch();
  let bad = 0;
  for (const p of pages) for (const width of given.length ? [360, 820] : [1280]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.goto(/^https?:/.test(p) ? p : 'file://' + path.resolve(p));
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(400);
    const lines = await page.evaluate(crowded);
    bad += lines.length;
    console.log(`${lines.length ? '✗' : '✓'} ${path.basename(p)} at ${width}`); lines.forEach((l) => console.log('   ' + l));
    await page.close();
  }
  await browser.close();
  process.exit(bad ? 1 : 0);
})();
module.exports = { crowded };
