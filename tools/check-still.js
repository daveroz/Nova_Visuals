/*
 * Finds a switch or a strip that breaks Nova's rule for a choice (docs/09): another word that moves as the choice does, or
 * a piece that doesn't end up behind the chosen one, or that gets there without sliding.
 *   node tools/check-still.js [page.html | https://… …]     the components' specimen when none is given
 * Every choice of every switch and strip is tapped, at the width of a phone, a narrow one and the sheet's. Ends with 1 when
 * it finds anything. Needs Playwright.
 */
const path = require('path');
const { chromium } = require('playwright');

async function still() {
  const out = [], wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const cells = (el) => [...el.querySelectorAll('button')], chosen = (b) => b.matches('.on, [aria-pressed="true"]');
  const middle = (b) => { const r = document.createRange(); r.selectNodeContents(b); const w = r.getBoundingClientRect(), p = b.parentElement; return (w.left + w.right) / 2 - p.getBoundingClientRect().left + p.scrollLeft; };
  await Promise.all([...document.querySelectorAll('.seg, .strip')].map(async (el) => {
    if (!el.offsetParent) return;
    const name = `.${el.classList[0]} "${cells(el).map((b) => b.textContent.trim()).join(' · ').slice(0, 48)}"`, thumb = el.querySelector('.thumb');
    if (!thumb) return out.push(`${name} has no piece`);
    const fits = el.scrollWidth <= el.clientWidth + 1;
    for (const b of [...cells(el).slice(1), cells(el)[0]]) {
      if (chosen(b)) continue;
      const before = cells(el).map(middle), scroll = el.scrollLeft, from = thumb.getBoundingClientRect().left + scroll;
      b.click();
      await wait(90);
      if (!el.isConnected) return; // the page drew itself afresh: its new strip can't be followed from here
      const mid = thumb.getBoundingClientRect().left + el.scrollLeft;
      await wait(500);
      const t = thumb.getBoundingClientRect(), c = b.getBoundingClientRect(), to = t.left + el.scrollLeft;
      if (Math.abs(mid - from) < 1 || Math.abs(mid - to) < 1) out.push(`${name}: the piece doesn't slide to "${b.textContent.trim()}"`);
      if (Math.abs(t.left - c.left) > 1 || Math.abs(t.width - c.width) > 1) out.push(`${name}: the piece isn't behind "${b.textContent.trim()}"`);
      cells(el).forEach((x, i) => { const by = middle(x) - before[i]; if (Math.abs(by) > 0.3) out.push(`${name}: "${x.textContent.trim()}" moves ${by.toFixed(1)} px when "${b.textContent.trim()}" is chosen`); });
      if (fits && el.scrollLeft !== scroll) out.push(`${name}: scrolls though it fits`);
    }
  }));
  return out;
}

(async () => {
  const given = process.argv.slice(2), pages = given.length ? given : [path.join(__dirname, '..', 'specimens', 'components.html')];
  const browser = await chromium.launch();
  let bad = 0;
  for (const p of pages) for (const width of [360, 412, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    page.on('pageerror', (e) => { bad++; console.log(`${path.basename(p)}: ${e.message}`); });
    await page.goto(/^https?:/.test(p) ? p : 'file://' + path.resolve(p));
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(400);
    for (const line of await page.evaluate(still)) { bad++; console.log(`${path.basename(p)} at ${width}: ${line}`); }
    await page.close();
  }
  await browser.close();
  console.log(bad ? `${bad} to fix` : 'Every other word stays where it is');
  process.exit(bad ? 1 : 0);
})();
