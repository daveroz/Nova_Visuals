/*
 * Finds corners that break Nova's rule: inside a round container, a corner = the outer corner - the gap, and at
 * least --least; neither sharper nor rounder. From a gap as big as the corner on, it is the shape's own; pills stay pills.
 *   node tools/check-corners.js [page.html | https://… …]     all the specimens when none is given
 * A shape that stands on its own has the one curve (--r) or a pill's; any other curve is listed too.
 * In a group (.group, .mgrid, .filters) only the group's own corners curve; one that curves inside it is listed too.
 * Every shape that is painted is measured against each round, painted thing that holds it, corner by corner, at the
 * width of a phone and of a tablet. Ends with 1 when anything sharp stands in a curve. Needs Playwright.
 */
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');

function broken() {
  const seen = new Set(), out = [], T = 1; // px that can't be seen
  const box = (e) => e.getBoundingClientRect();
  const painted = (s, e) => /^(IMG|VIDEO|CANVAS)$/.test(e.tagName) || s.backgroundImage !== 'none' || !/^(transparent|rgba\(.*, 0\))$/.test(s.backgroundColor);
  const CORNERS = [['TopLeft', 'left', 'top'], ['TopRight', 'right', 'top'], ['BottomRight', 'right', 'bottom'], ['BottomLeft', 'left', 'bottom']];
  /** A corner as it is drawn: % told in px, scaled as its shape is, and never more than half the short side. */
  const round = (e, s, r, c) => { const v = s[`border${c}Radius`].split(' ')[0], n = parseFloat(v) || 0; return Math.min(v.endsWith('%') ? n / 100 * r.width : n * (e.offsetWidth ? r.width / e.offsetWidth : 1), Math.min(r.width, r.height) / 2); };
  const ONE = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--r')) || 0;
  const grouped = (e) => e.matches('.group, .mgrid, .filters');
  const name = (e) => e.tagName.toLowerCase() + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/).join('.') : '');
  for (const e of document.body.querySelectorAll('*')) {
    const s = getComputedStyle(e), r = box(e), fits = [false, false, false, false];
    if (r.width < 3 || r.height < 3 || s.visibility === 'hidden' || +s.opacity === 0 || e.closest('svg') || !painted(s, e)) continue;
    if (grouped(e.parentElement)) {
      const g = box(e.parentElement);
      for (const [c, x, y] of CORNERS) if (Math.max(Math.abs(r[x] - g[x]), Math.abs(r[y] - g[y])) > 2 && round(e, s, r, c) > T) out.push(`${name(e)} in ${name(e.parentElement)}: ${c} is ${round(e, s, r, c).toFixed(1)}, should be 0 (inside a group)`);
    }
    for (let p = e.parentElement; p && p !== document.body; p = p.parentElement) {
      const ps = getComputedStyle(p), pr = box(p), clips = ps.overflowX !== 'visible';
      CORNERS.forEach(([c, x, y], i) => {
        const R = round(p, ps, pr, c);
        if (R < 2 || !(painted(ps, p) || grouped(p))) return;
        const into = (k) => (k === 'left' || k === 'top' ? r[k] - pr[k] : pr[k] - r[k]); // below 0 it reaches past the edge
        const gap = Math.max(0, into(x), into(y));
        const near = Math.max(0, Math.min(...['left', 'right', 'top', 'bottom'].map(into))); // a piece that slides is alike at all its corners
        if ([gap, near].some((d) => Math.abs(round(e, s, r, c) - (R - d)) <= T)) fits[i] = true; // the rule's own
        const half = Math.min(r.width, r.height) / 2, n = round(e, s, r, c);
        // the smallest curve, but not for a small mark (a bar, a tick, a dot)
        const least = half * 2 < 24 ? 0 : (parseFloat(s.getPropertyValue('--least')) || 0) * (e.offsetWidth ? r.width / e.offsetWidth : 1);
        const need = gap >= R - 0.5 ? 0 : Math.min(Math.max(least, R - gap), half);
        if (need <= T || (clips && gap <= T)) return;
        if (n >= need - T && (n <= need + T || n >= half - T || fits[i])) { fits[i] = true; return; }
        const line = `${name(e)} in ${name(p)}: ${c} is ${n.toFixed(1)}, should be ${need.toFixed(1)} (${R.toFixed(1)} - ${gap.toFixed(1)})`;
        if (!seen.has(line)) { seen.add(line); out.push(line); }
      });
    }
    const z = e.offsetWidth ? r.width / e.offsetWidth : 1;
    if (ONE && !grouped(e.parentElement)) CORNERS.forEach(([c], i) => {
      const n = round(e, s, r, c);
      if (n > T && !fits[i] && Math.abs(n - ONE * z) > T && Math.abs(n - (parseFloat(s.getPropertyValue('--least')) || 0) * z) > T && n < Math.min(r.width, r.height) / 2 - T) out.push(`${name(e)}: ${c} is ${n.toFixed(1)}, a curve of its own; ${ONE} is the one curve`);
    });
  }
  return out;
}

if (require.main === module) (async () => {
  const dir = path.join(__dirname, '..', 'specimens'), given = process.argv.slice(2);
  const pages = given.length ? given : fs.readdirSync(dir).filter((f) => f.endsWith('.html')).map((f) => path.join(dir, f));
  const browser = await chromium.launch();
  let bad = 0;
  for (const p of pages) for (const width of given.length ? [390, 820] : [1280]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.goto(/^https?:/.test(p) ? p : 'file://' + path.resolve(p));
    await page.waitForTimeout(400);
    const lines = await page.evaluate(broken);
    bad += lines.length;
    console.log(`${lines.length ? '✗' : '✓'} ${path.basename(p)} at ${width}`); lines.forEach((l) => console.log('   ' + l));
    await page.close();
  }
  await browser.close();
  process.exit(bad ? 1 : 0);
})();
module.exports = { broken };
