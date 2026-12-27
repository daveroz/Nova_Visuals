/*
 * Finds scrolling that breaks Nova's rules (docs/18): something that scrolls up and down inside something else that does; a
 * sideways row that ends exactly at the edge, so nothing says there is more; a list in a dialog whose foot doesn't fade.
 *   node tools/check-scroll.js [page.html | https://… …]     all the specimens when none is given
 * Ends with 1 when it finds anything. Needs Playwright.
 */
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');

function stuck() {
  const out = [], name = (e) => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/).join('.') : '');
  const on = (v) => v === 'auto' || v === 'scroll';
  const down = (e) => on(getComputedStyle(e).overflowY) && e.scrollHeight > e.clientHeight + 2;
  for (const e of document.body.querySelectorAll('*')) {
    const s = getComputedStyle(e), r = e.getBoundingClientRect();
    if (r.width < 3 || r.height < 3 || s.visibility === 'hidden') continue;
    if (down(e)) {
      for (let p = e.parentElement; p && p !== document.body; p = p.parentElement) if (down(p)) { out.push(`${name(e)} scrolls inside ${name(p)}, which scrolls too`); break; }
      if (e.closest('.dialog') && !e.matches('textarea, .dialog') && e.scrollHeight - e.clientHeight - e.scrollTop > 2 && !(s.maskImage || s.webkitMaskImage || '').includes('gradient')) out.push(`${name(e)} has more under it and its foot doesn't fade`);
    }
    if (on(s.overflowX) && e.scrollWidth > e.clientWidth + 2 && e.scrollLeft < 2) {
      const cut = [...e.children].some((c) => { const b = c.getBoundingClientRect(); return b.left < r.right - 7 && b.right > r.right + 7; });
      if (!cut && !/mandatory/.test(s.scrollSnapType)) out.push(`${name(e)} goes on sideways, and nothing is cut at its edge to say so`);
    }
  }
  return out;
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
    const lines = await page.evaluate(stuck);
    bad += lines.length;
    console.log(`${lines.length ? '✗' : '✓'} ${path.basename(p)}`); lines.forEach((l) => console.log('   ' + l));
    await page.close();
  }
  await browser.close();
  process.exit(bad ? 1 : 0);
})();
module.exports = { stuck };
