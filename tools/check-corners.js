/*
 * Finds corners that break Nova's rule: inside a round container, a corner = the outer corner - the gap, and at
 * most it halves; neither sharper nor rounder. Pills stay pills.
 *   node tools/check-corners.js [page.html | https://… …]     all the specimens when none is given
 * A shape that stands on its own has the one curve (--r) or a pill's; any other curve is listed too.
 * In a group (.group, .mgrid, .filters) a corner inside is half the group's own, never sharper than --least.
 * Every shape that is painted is measured against each round, painted thing that holds it, corner by corner, at the
 * width of a phone and of a tablet. Ends with 1 when anything sharp stands in a curve. Needs Playwright.
 */
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');

function broken() {
  const out = [], T = 1; // px that can't be seen
  const box = (e) => e.getBoundingClientRect();
  const painted = (s, e) => /^(IMG|VIDEO|CANVAS)$/.test(e.tagName) || s.backgroundImage !== 'none' || !/^(transparent|rgba\(.*, 0\))$/.test(s.backgroundColor);
  const CORNERS = [['TopLeft', 'left', 'top'], ['TopRight', 'right', 'top'], ['BottomRight', 'right', 'bottom'], ['BottomLeft', 'left', 'bottom']];
  /** A corner as it is drawn: % told in px, scaled as its shape is, and never more than half the short side. */
  const round = (e, s, r, c) => { const v = s[`border${c}Radius`].split(' ')[0], n = parseFloat(v) || 0; return Math.min(v.endsWith('%') ? n / 100 * r.width : n * (e.offsetWidth ? r.width / e.offsetWidth : 1), Math.min(r.width, r.height) / 2); };
  const ONE = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--r')) || 0;
  const LEAST = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--least')) || 0;
  const grouped = (e) => e.matches('.group, .mgrid, .filters');
  const name = (e) => e.tagName.toLowerCase() + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/).join('.') : '');
  for (const e of document.body.querySelectorAll('*')) {
    const s = getComputedStyle(e), r = box(e);
    if (r.width < 3 || r.height < 3 || s.visibility === 'hidden' || +s.opacity === 0 || e.closest('svg') || !painted(s, e)) continue;
    if (grouped(e.parentElement)) {
      const g = box(e.parentElement), z = e.offsetWidth ? r.width / e.offsetWidth : 1;
      const inner = Math.max(LEAST * z, round(e.parentElement, getComputedStyle(e.parentElement), g, 'TopLeft') / 2);
      for (const [c, x, y] of CORNERS) if (Math.max(Math.abs(r[x] - g[x]), Math.abs(r[y] - g[y])) > 2 && Math.abs(round(e, s, r, c) - Math.min(inner, r.width / 2, r.height / 2)) > T) out.push(`${name(e)} in ${name(e.parentElement)}: ${c} is ${round(e, s, r, c).toFixed(1)}, should be ${inner.toFixed(1)} (inside a group)`);
    }
    const half = Math.min(r.width, r.height) / 2, zoom = e.offsetWidth ? r.width / e.offsetWidth : 1;
    const held = [false, false, false, false]; // by something round: the nearest that is decides
    for (let p = e.parentElement; p && p !== document.body; p = p.parentElement) {
      const ps = getComputedStyle(p), pr = box(p), clips = ps.overflowX !== 'visible';
      if (!(painted(ps, p) || grouped(p)) || pr.width < 3) continue;
      const screen = p.closest('.phone') ? box(p.closest('.phone')) : { left: 0, right: document.documentElement.clientWidth }; // a specimen's drawn phone is a screen too
      if (pr.left <= screen.left + T && pr.right >= screen.right - T) continue; // a sheet from side to side is a page: what's on it stands alone
      const into = (k) => (k === 'left' || k === 'top' ? r[k] - pr[k] : pr[k] - r[k]); // below 0 it reaches past the edge
      const near = Math.max(0, Math.min(...['left', 'right', 'top', 'bottom'].map(into))); // a piece that slides is alike at all its corners
      const Rs = CORNERS.map(([c]) => round(p, ps, pr, c));
      if (Math.max(...Rs) < 2) continue;
      CORNERS.forEach(([c, x, y], i) => {
        const R = Rs[i], n = round(e, s, r, c), gap = Math.max(0, into(x), into(y));
        const nested = (d) => Math.min(half, Math.max(LEAST * zoom, R / 2, R - d));
        if (held[i] || R < 2) return;
        held[i] = true;
        if ((clips && gap <= T) || n >= half - T || grouped(e.parentElement)) return; // cut by it; a pill; told above
        if ([gap, near].some((d) => Math.abs(n - nested(d)) <= T)) return;
        if (n <= T && (half < 12 || R - gap <= T)) return; // a small mark, or a square one far from the curve
        out.push(`${name(e)} in ${name(p)}: ${c} is ${n.toFixed(1)}, should be ${nested(gap).toFixed(1)} (inside ${R.toFixed(1)}, ${gap.toFixed(1)} away)`);
      });
    }
    if (ONE && !grouped(e.parentElement)) CORNERS.forEach(([c], i) => {
      const n = round(e, s, r, c);
      if (!held[i] && n > T && Math.abs(n - ONE * zoom) > T && n < half - T) out.push(`${name(e)}: ${c} is ${n.toFixed(1)}, a curve of its own; ${ONE} is the one curve`);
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
