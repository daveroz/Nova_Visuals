/*
 * Nova's charts beyond the columns (Nova.ychart and Nova.bars are in nova.js, which loads first): each returns HTML, and
 * takes its colours from the families in nova.css. Bars are lit where they start and dark toward their value, with a thin
 * line there, by a light that belongs to the axis. Areas are dark, with light only at what's chosen.
 */
(function (root) {
  'use strict';
  const W = 348, H = 150, CARD = '#12110F', INK = '#E9E0D0';
  let count = 0;
  const id = () => `nc${++count}`, f = (v) => v.toFixed(2);
  const css = () => getComputedStyle(document.documentElement);
  const step = (family, n) => css().getPropertyValue(`--${family}-${n}`).trim() || '#827D73';
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  /** A family's colour in a chart: halfway from its muted steps to a vivid one (--key of .lit-*, nova.css). */
  const own = { navy: '#648BB8', rust: '#B5603A', olive: '#AAA360', sand: '#996340', chestnut: '#B56266', stone: '#8C8679', ochre: '#A38331', moss: '#76A375', spruce: '#39827A', heather: '#8C6FA8', plum: '#C784A4' };
  const lamp = (family) => own[family] || '#8C8679';
  const by = (c, k) => '#' + rgb(c).map((x) => Math.round(x * k).toString(16).padStart(2, '0')).join('');
  /** A family's light, from 0 (near black) to 1 (its colour): the lit parts stay under .75, so nothing outshines the words. */
  function light(family, t) {
    const stops = [[0, '#141311'], [0.3, by(lamp(family), .26)], [0.62, by(lamp(family), .56)], [0.9, by(lamp(family), .9)], [1, lamp(family)]];
    const k = Math.max(0, stops.findIndex((s, i) => i && t <= s[0]) - 1), [a, ca] = stops[k], [b, cb] = stops[k + 1];
    const u = Math.max(0, Math.min(1, (t - a) / (b - a))), x = rgb(ca), y = rgb(cb);
    return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * u)).join(' ')})`;
  }
  const ramp = (family, from, to, n = 8) => Array.from({ length: n + 1 }, (_, i) => `<stop offset="${i / n}" stop-color="${light(family, from + (to - from) * i / n)}"/>`).join('');
  /** A smooth line through the points, as an SVG path; back = the same, drawn from its end. */
  function curve(pts, back) {
    const n = pts.length, m = pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)]; return (b[1] - a[1]) / (b[0] - a[0] || 1); });
    let d = '';
    for (let j = 1; j < n; j++) {
      const i = back ? n - 1 - j : j, h = back ? i + 1 : i - 1, dx = (pts[i][0] - pts[h][0]) / 3;
      d += `C${f(pts[h][0] + dx)} ${f(pts[h][1] + m[h] * dx)} ${f(pts[i][0] - dx)} ${f(pts[i][1] - m[i] * dx)} ${f(pts[i][0])} ${f(pts[i][1])}`;
    }
    const s = pts[back ? n - 1 : 0];
    return { at: `${f(s[0])} ${f(s[1])}`, d };
  }
  /** Steps through the points, each level until the next, the corners eased a little. */
  function steps(pts, back) {
    const p = [];
    pts.forEach((q, i) => { if (i && q[1] !== pts[i - 1][1]) p.push([q[0], pts[i - 1][1]]); if (!i || i === pts.length - 1 || q[1] !== pts[i - 1][1]) p.push(q); });
    if (back) p.reverse();
    const far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), go = (a, b, d) => `${f(a[0] + (b[0] - a[0]) * d / far(a, b))} ${f(a[1] + (b[1] - a[1]) * d / far(a, b))}`;
    let d = '';
    for (let i = 1; i < p.length; i++) {
      const r = i < p.length - 1 ? Math.min(4, far(p[i], p[i - 1]) / 2, far(p[i], p[i + 1]) / 2) : 0;
      d += r > 0.05 ? `L${go(p[i], p[i - 1], r)}Q${f(p[i][0])} ${f(p[i][1])} ${go(p[i], p[i + 1], r)}` : `L${f(p[i][0])} ${f(p[i][1])}`;
    }
    return { at: `${f(p[0][0])} ${f(p[0][1])}`, d };
  }
  const grid = (ys, x1 = W) => ys.map((y) => `<path class="gridline" d="M0 ${f(y)}H${x1}"/>`).join('');
  const names = (list, X, chosen) => list.map((n, i) => (n ? `<text x="${f(X(i))}" y="${H + 14}" text-anchor="${i === 0 && X(0) < 5 ? 'start' : X(i) > W - 5 ? 'end' : 'middle'}"${i === chosen ? ' class="on"' : ''}>${n}</text>` : '')).join('');
  const plot = (label, defs, body) => `<svg class="plot" viewBox="0 -14 ${W} ${H + 34}" role="img" aria-label="${label || ''}"><defs>${defs}</defs>${body}</svg>`;
  const swatch = (family) => `<i class="key-sw lit-${family}"></i>`;

  /** Above and below: values either side of zero, lit from the zero line, olive over it and rust under it. */
  function diverge(o) {
    const up = Math.max(0, ...o.values), down = Math.max(0, ...o.values.map((v) => -v)), q = (H - 14) / (up + down || 1), z = 4 + up * q, w = 20;
    const X = (i) => 14 + i * (W - 28) / Math.max(1, o.values.length - 1), a = id(), b = id();
    const [over, under] = o.families || ['olive', 'rust'];
    const defs = `<linearGradient id="${a}" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${f(z)}" y2="${f(z - up * q)}">${ramp(over, 0.70, 0.22)}</linearGradient>`
      + `<linearGradient id="${b}" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${f(z)}" y2="${f(z + down * q)}">${ramp(under, 0.66, 0.30)}</linearGradient>`;
    const bars = o.values.map((v, i) => {
      if (!v) return '';
      const h = Math.abs(v) * q, y = v > 0 ? z - h : z, x = f(X(i) - w / 2);
      return `<rect x="${x}" y="${f(y)}" width="${w}" height="${f(h)}" fill="url(#${v > 0 ? a : b})"/><rect x="${x}" y="${f(v > 0 ? y : y + h - 1.5)}" width="${w}" height="1.5" fill="${lamp(v > 0 ? over : under)}"/>`
        + (i === o.chosen ? `<text class="value" x="${f(X(i))}" y="${f(v > 0 ? y - 6 : y + h + 12)}" text-anchor="middle">${o.said || v}</text>` : '');
    }).join('');
    return plot(o.label, defs, `${bars}<path class="axis" d="M0 ${f(z)}H${W}"/>${names(o.names, X, o.chosen)}`);
  }

  /** An area: dark under its line, with a warm light only where the chosen point is. */
  function area(o) {
    const top = o.top || Math.max(...o.values) * 1.12, X = (i) => i * W / (o.values.length - 1), Y = (v) => H - v / top * H;
    const pts = o.values.map((v, i) => [X(i), Y(v)]), c = curve(pts), fam = o.family || 'sand', a = id(), b = id(), [x, y] = pts[o.chosen];
    const defs = `<linearGradient id="${a}" x1="0" y1="0" x2="0" y2="1">${ramp(fam, 0.27, 0.08)}</linearGradient>`
      + `<radialGradient id="${b}" gradientUnits="userSpaceOnUse" cx="${f(x)}" cy="${f(y)}" r="78"><stop stop-color="${step('rust', 500)}"/><stop offset="0.2" stop-color="${step('rust', 600)}" stop-opacity="0.92"/><stop offset="0.48" stop-color="${step(fam, 600)}" stop-opacity="0.5"/><stop offset="0.76" stop-color="${step(fam, 600)}" stop-opacity="0.13"/><stop offset="1" stop-color="${step(fam, 600)}" stop-opacity="0"/></radialGradient>`;
    const under = `M${c.at}${c.d}V${H}H0Z`;
    return plot(o.label, defs, `${grid((o.lines || []).map(Y))}<path d="${under}" fill="url(#${a})"/><path d="${under}" fill="url(#${b})"/><path class="stroke" d="M${c.at}${c.d}" stroke="${lamp(fam)}"/>`
      + `<circle cx="${f(x)}" cy="${f(y)}" r="4.5" fill="${INK}" stroke="${CARD}" stroke-width="2"/><text class="value" x="${f(x - 9)}" y="${f(y - 7)}" text-anchor="end">${o.said || ''}</text><path class="axis" d="M0 ${H}H${W}"/>${names(o.names, X)}`);
  }

  /** A stacked area: each kind dark in its own colour, lit where the chosen moment is, its name beside its end. */
  function stackedArea(o) {
    const n = o.series[0].values.length, R = W - 58, X = (i) => i * R / (n - 1), sum = o.series[0].values.map((_, i) => o.series.reduce((s, k) => s + k.values[i], 0));
    const top = o.top || Math.max(...sum) * 1.09, Y = (v) => H - v / top * H, sx = X(o.chosen);
    let base = Array(n).fill(0), defs = '', body = '';
    o.series.forEach((s) => {
      const next = base.map((v, i) => v + s.values[i]), hi = curve(next.map((v, i) => [X(i), Y(v)])), lo = curve(base.map((v, i) => [X(i), Y(v) - 1.5]), true), a = id(), b = id();
      const y0 = Y(next[o.chosen]), tall = Y(base[o.chosen]) - y0, d = `M${hi.at}${hi.d}L${lo.at}${lo.d}Z`;
      defs += `<linearGradient id="${a}" x1="0" y1="0" x2="0" y2="1">${ramp(s.family, 0.44, 0.24)}</linearGradient>`
        + `<radialGradient id="${b}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" gradientTransform="translate(${f(sx)} ${f(y0)}) scale(80 ${f(tall * 1.15)})">${[[0, 1], [0.25, 0.8], [0.5, 0.42], [0.75, 0.12], [1, 0]].map(([k, p]) => `<stop offset="${k}" stop-color="${light(s.family, 0.86)}" stop-opacity="${p}"/>`).join('')}</radialGradient>`;
      body += `<path d="${d}" fill="url(#${a})"/><path d="${d}" fill="url(#${b})"/><text class="name" x="${R + 8}" y="${f((Y(next[n - 1]) + Y(base[n - 1])) / 2 + 3.5)}">${s.name}</text>`;
      base = next;
    });
    return plot(o.label, defs, `${grid((o.lines || []).map(Y), R)}${body}<path d="M${f(sx)} ${f(Y(sum[o.chosen]) - 6)}V${H}" stroke="${INK}" stroke-opacity="0.35" stroke-dasharray="2 3"/><path class="axis" d="M0 ${H}H${W}"/>${names(o.names, X, o.chosen)}`);
  }

  /** Lines: each with a soft glow of its own colour under it, brighter toward its end, where its name is. With stepped, each
   *  value is level until the next: for amounts that hold until they change. */
  function lines(o) {
    const draw = o.stepped ? steps : curve, series = o.stepped ? o.series.map((s) => ({ ...s, values: [...s.values, s.values[s.values.length - 1]] })) : o.series;
    const n = series[0].values.length, R = W - 58, X = (i) => i * R / (n - 1), top = o.top || Math.max(...o.series.flatMap((s) => s.values)) * 1.1, Y = (v) => H - v / top * H;
    let defs = '', body = '';
    series.forEach((s) => {
      const pts = s.values.map((v, i) => [X(i), Y(v)]), c = draw(pts), a = id(), K = 14, end = pts[n - 1];
      defs += `<linearGradient id="${a}" gradientUnits="userSpaceOnUse" x1="0" x2="${R}" y1="0" y2="0">${ramp(s.family, 0.55, 1)}</linearGradient>`;
      for (let k = 1; k <= K; k++) { // the glow: thin slices under the line, so it fades down from the line wherever that goes
        const lo = draw(pts.map(([x, y]) => [x, Math.min(H, y + 34 * k / K)]), true);
        body += `<path d="M${c.at}${c.d}L${lo.at}${lo.d}Z" fill="${light(s.family, 0.72)}" fill-opacity="${(0.075 * (1 - k / (K + 1))).toFixed(3)}"/>`;
      }
      body += `<path class="stroke" d="M${c.at}${c.d}" stroke="url(#${a})"/><circle cx="${R}" cy="${f(end[1])}" r="3.5" fill="${lamp(s.family)}"/><text class="name" x="${R + 8}" y="${f(end[1] + 3.5)}">${s.name}</text>`;
    });
    return plot(o.label, defs, `${grid((o.lines || []).map(Y), R)}${body}<path class="axis" d="M0 ${H}H${W}"/>${names(o.names, X, o.chosen)}`);
  }

  /** A ranking: a bar a row in one colour, its light along the scale, the line at its value. */
  function ranking(o) {
    const top = o.top || Math.max(...o.rows.map((r) => r.value)) || 1;
    return `<div class="rank">${o.rows.map((r) => `<span>${r.name}</span><span class="rank-bar"><i class="lit-${o.family || 'navy'}" style="--share:${Math.max(0.004, r.value / top).toFixed(4)}"></i>${r.said || r.value}</span>`).join('')}</div>`;
  }

  /** A whole split into its parts, side by side, each lit from its left. */
  const split = (o) => `<div class="split" role="img" aria-label="${o.label || ''}">${o.parts.filter((p) => p.value > 0).map((p) => `<i class="lit-${p.family}" style="flex:${p.value} 1 0"></i>`).join('')}</div>`;

  /** A ring: each part from dark to light in its own colour, 2 px apart, the whole in the middle. */
  function ring(o) {
    const all = o.parts.reduce((s, p) => s + p.value, 0) || 1, gap = 1.1;
    let at = 0;
    const stops = o.parts.filter((p) => p.value > 0).flatMap((p) => {
      const from = at + gap, to = at + p.value / all * 360 - gap;
      at = to + gap;
      return [`transparent ${f(from - gap)}deg ${f(from)}deg`, ...Array.from({ length: 9 }, (_, i) => `${light(p.family, 0.26 + 0.62 * (i / 8) ** 1.5)} ${f(from + (to - from) * i / 8)}deg`), `transparent ${f(to)}deg ${f(at)}deg`];
    });
    return `<div class="ring-chart" role="img" aria-label="${o.label || ''}" style="--parts:${stops.join(',')}"><b>${o.said || ''}<small>${o.note || ''}</small></b></div>`;
  }

  /** A scale: how much of a limit is used. A tick for every 2%, longer at every 10%, lit up to the value, a light line there. */
  function scale(o) {
    const at = Math.max(0, Math.min(1, o.value / o.limit)), said = o.format || ((v) => v.toLocaleString('en-US'));
    const ticks = Array.from({ length: 51 }, (_, k) => `<rect x="${k * 2}%" y="${k % 5 ? 12 : 4}" width="1.5" height="${k % 5 ? 16 : 24}"${k % 5 ? '' : ' class="long"'}${k / 50 <= at + 1e-6 ? ` style="fill:${light(o.family || 'olive', 1 - 0.5 * k / 50)}"` : ''}/>`).join('');
    return `<div class="scale" role="img" aria-label="${o.label || `${Math.round(at * 100)}% of ${said(o.limit)}`}"><svg class="scale-ticks">${ticks}<rect class="at" x="${f(at * 100)}%" width="2.5" height="32"/></svg>`
      + `<div class="scale-names"><span>0</span><span>${said(o.limit / 2)}</span><span>${said(o.limit)}</span></div></div>`;
  }

  /*
   * The bars' light with its grain, over the plain one in nova.css: what `scope` holds of .ystack, .rank-bar and .split is
   * painted once, at its very size, and again only when its size changes, so nothing moves and nothing runs. Nova.init calls it; call it
   * again for bars put in later. The light is dark toward the value; the grain moves it along its own steps, and
   * its brightest specks reach soft yellow, never black and never white.
   */
  const yellow = [255, 224, 142];
  function paint(el, w, h) {
    const kind = el.className.match(/lit-(\w+)/), key = `${kind && kind[1]} ${w} ${h} ${el.getAttribute('style')}`;
    if (!kind || !w || !h) return;
    const canvas = el.querySelector('canvas') || el.appendChild(document.createElement('canvas'));
    if (canvas.painted === key) return;
    canvas.painted = key; canvas.width = w; canvas.height = h;
    const its = (name, or) => parseFloat(getComputedStyle(el).getPropertyValue(name)) || or;
    const up = !!el.closest('.ystack'), long = up ? h : w, wide = up ? w : h; // along the bar, and across it
    // the stretch of the axis' light this bar shows, from 0 to 1
    let from = 0, all = 1;
    if (up) { const foot = its('--foot', 0), reach = its('--head', 88) - foot; from = (its('--at', 0) - foot) / reach; all = h / (el.parentNode.clientHeight * h / (el.clientHeight || 1)) * 100 / reach; }
    else if (el.closest('.rank-bar')) all = its('--share', 1);
    const mine = rgb(lamp(kind[1])), full = Math.max(...mine) > 195 ? .9 : 1; // the palest let down a little
    const steps = [...[.1, .17, .36, .74 * full, full].map((k) => mine.map((x) => x * k)), mine.map((x, i) => x * .6 + yellow[i] * .4), yellow, yellow];
    const pen = canvas.getContext('2d'), out = pen.createImageData(w, h), line = long - Math.max(1, Math.round(1.5 * (root.devicePixelRatio || 1)));
    for (let y = 0; y < wide; y++) {
      let seed = (y + 1) * 7919, speck = 0; // so it is the same each time
      const chance = () => { seed = (seed + 0x6D2B79F5) | 0; let k = Math.imul(seed ^ seed >>> 15, 1 | seed); k = k + Math.imul(k ^ k >>> 7, 61 | k) ^ k; return ((k ^ k >>> 14) >>> 0) / 4294967296; };
      for (let x = 0; x < long; x++) {
        const at = Math.max(0, Math.min(1, from + all * x / long)), light = 14 * (.05 + .265 * Math.pow(1 - at, 1.25)), grain = chance() + chance() + chance() - 1.5;
        speck = chance() < .05 ? chance() : speck * .45;
        const v = Math.min(6.9, Math.max(0, light + grain * .55 + speck * 1.5 * light / 4.4)), i = v | 0, dot = (up ? (h - 1 - x) * w + y : y * w + x) * 4;
        for (let k = 0; k < 3; k++) out.data[dot + k] = x >= line ? mine[k] : steps[i][k] + (steps[i + 1][k] - steps[i][k]) * (v - i);
        out.data[dot + 3] = 255;
      }
    }
    pen.putImageData(out, 0, 0);
  }
  const seen = new WeakSet();
  const sized = root.ResizeObserver && new ResizeObserver((all) => {
    const px = root.devicePixelRatio || 1;
    for (const { target, contentRect: r } of all) paint(target, Math.round(r.width * px), Math.round(r.height * px));
  });
  function grain(scope) {
    if (!sized) return; // the plain light
    (scope || document).querySelectorAll(':is(.ystack, .rank-bar, .split) i[class*="lit-"]').forEach((el) => { if (!seen.has(el)) { seen.add(el); sized.observe(el); } });
  }
  Object.assign(root.Nova, { grain, diverge, area, stackedArea, lines, ranking, split, ring, scale, swatch });
})(typeof window !== 'undefined' ? window : globalThis);
