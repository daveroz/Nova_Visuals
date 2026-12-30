/*
 * Nova's charts beyond the columns (Nova.ychart and Nova.bars are in nova.js, which loads first): each returns HTML, and
 * takes its colours from the families in nova.css. Bars are lit where they start and dark toward their value, with a thin
 * line there, by a light that belongs to the axis, and a ring's parts are lit as bars are. Under a line, straight, stepped or an
 * area's, the light is at the line and its grain scatters away below it. Nova.grain, at the end, paints both.
 */
(function (root) {
  'use strict';
  const W = 348, H = 150, CARD = '#12110F', INK = '#E9E0D0';
  let count = 0;
  const id = () => `nc${++count}`, f = (v) => v.toFixed(2);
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
  const plot = (label, defs, body) => `<div class="plot"><svg viewBox="0 -14 ${W} ${H + 34}" role="img" aria-label="${label || ''}"><defs>${defs}</defs>${body}</svg></div>`;
  /** A shape whose light Nova.grain paints (flat until it has): `kind` bar, lit from the zero line at `zero` as far as `reach`, or
   *  line, scattering down from its top as far as `reach`, or its own foot where that is nearer. */
  const sprayed = (d, family, kind, more) => `<path class="spray" d="${d}" fill="${lamp(family)}" data-family="${family}" data-kind="${kind}" ${Object.entries(more).map(([k, v]) => `data-${k}="${f(v)}"`).join(' ')}/>`;
  /** The chosen moment: a dashed line, from a little over the highest. */
  const moment = (x, y) => `<path d="M${f(x)} ${f(y - 6)}V${H}" stroke="${INK}" stroke-opacity="0.35" stroke-dasharray="2 3"/>`;
  const swatch = (family) => `<i class="key-sw lit-${family}"></i>`;

  /** Above and below: values either side of zero, lit from the zero line, olive over it and rust under it. */
  function diverge(o) {
    const up = Math.max(0, ...o.values), down = Math.max(0, ...o.values.map((v) => -v)), q = (H - 14) / (up + down || 1), z = 4 + up * q, w = 20;
    const X = (i) => 14 + i * (W - 28) / Math.max(1, o.values.length - 1);
    const [over, under] = o.families || ['olive', 'rust'];
    const bars = o.values.map((v, i) => {
      if (!v) return '';
      const h = Math.abs(v) * q, y = v > 0 ? z - h : z, x = f(X(i) - w / 2);
      return `${sprayed(`M${x} ${f(y)}h${w}v${f(h)}h-${w}Z`, v > 0 ? over : under, 'bar', { zero: z, reach: (v > 0 ? up : down) * q })}<rect x="${x}" y="${f(v > 0 ? y : y + h - 1.5)}" width="${w}" height="1.5" fill="${lamp(v > 0 ? over : under)}"/>`
        + (i === o.chosen ? `<text class="value" x="${f(X(i))}" y="${f(v > 0 ? y - 6 : y + h + 12)}" text-anchor="middle">${o.said || v}</text>` : '');
    }).join('');
    return plot(o.label, '', `${bars}<path class="axis" d="M0 ${f(z)}H${W}"/>${names(o.names, X, o.chosen)}`);
  }

  /** An area: its light at the line, scattering away below it, brightest at the chosen point. */
  function area(o) {
    const top = o.top || Math.max(...o.values) * 1.12, X = (i) => i * W / (o.values.length - 1), Y = (v) => H - v / top * H;
    const pts = o.values.map((v, i) => [X(i), Y(v)]), c = curve(pts), fam = o.family || 'sand', [x, y] = pts[o.chosen];
    const under = `M${c.at}${c.d}V${H}H0Z`;
    return plot(o.label, '', `${sprayed(under, fam, 'line', { reach: 130, near: x })}${grid((o.lines || []).map(Y))}<path class="stroke" d="M${c.at}${c.d}" stroke="${lamp(fam)}"/>`
      + `<circle cx="${f(x)}" cy="${f(y)}" r="4.5" fill="${INK}" stroke="${CARD}" stroke-width="2"/><text class="value" x="${f(x - 9)}" y="${f(y - 7)}" text-anchor="end">${o.said || ''}</text><path class="axis" d="M0 ${H}H${W}"/>${names(o.names, X)}`);
  }

  /** A stacked area: each kind with its line, its light scattering down to the kind under it, brightest at the chosen moment, its name beside its end. */
  function stackedArea(o) {
    const n = o.series[0].values.length, R = W - 58, X = (i) => i * R / (n - 1), sum = o.series[0].values.map((_, i) => o.series.reduce((s, k) => s + k.values[i], 0));
    const top = o.top || Math.max(...sum) * 1.09, Y = (v) => H - v / top * H, sx = X(o.chosen);
    let base = Array(n).fill(0), body = '';
    o.series.forEach((s) => {
      const next = base.map((v, i) => v + s.values[i]), hi = curve(next.map((v, i) => [X(i), Y(v)])), lo = curve(base.map((v, i) => [X(i), Y(v) - 1.5]), true), d = `M${hi.at}${hi.d}L${lo.at}${lo.d}Z`;
      body += `${sprayed(d, s.family, 'line', { reach: 0, near: sx })}<path class="stroke thin" d="M${hi.at}${hi.d}" stroke="${lamp(s.family)}"/><text class="name" x="${R + 8}" y="${f((Y(next[n - 1]) + Y(base[n - 1])) / 2 + 3.5)}">${s.name}</text>`;
      base = next;
    });
    return plot(o.label, '', `${grid((o.lines || []).map(Y), R)}${body}${moment(sx, Y(sum[o.chosen]))}<path class="axis" d="M0 ${H}H${W}"/>${names(o.names, X, o.chosen)}`);
  }

  /** Lines: each brighter toward its end, where its name is, its light scattering away below it, or to the next line under it,
   *  brightest at the chosen moment. With stepped, each
   *  value is level until the next: for amounts that hold until they change. */
  function lines(o) {
    const draw = o.stepped ? steps : curve, series = o.stepped ? o.series.map((s) => ({ ...s, values: [...s.values, s.values[s.values.length - 1]] })) : o.series;
    const n = series[0].values.length, R = W - 58, X = (i) => i * R / (n - 1), top = o.top || Math.max(...o.series.flatMap((s) => s.values)) * 1.1, Y = (v) => H - v / top * H;
    const sx = o.chosen == null ? null : X(o.chosen + (o.stepped ? 0.5 : 0)), high = sx == null ? 0 : Math.max(...o.series.map((s) => s.values[o.chosen]));
    let defs = '', body = '';
    series.forEach((s) => {
      const pts = s.values.map((v, i) => [X(i), Y(v)]), c = draw(pts), a = id(), end = pts[n - 1];
      defs += `<linearGradient id="${a}" gradientUnits="userSpaceOnUse" x1="0" x2="${R}" y1="0" y2="0">${ramp(s.family, 0.55, 1)}</linearGradient>`;
      body += `${sprayed(`M${c.at}${c.d}V${H}H0Z`, s.family, 'line', { reach: 66, alone: 1, ...(sx == null ? {} : { near: sx }) })}<path class="stroke" d="M${c.at}${c.d}" stroke="url(#${a})"/><circle cx="${R}" cy="${f(end[1])}" r="3.5" fill="${lamp(s.family)}"/><text class="name" x="${R + 8}" y="${f(end[1] + 3.5)}">${s.name}</text>`;
    });
    return plot(o.label, defs, `${grid((o.lines || []).map(Y), R)}${body}${sx == null ? '' : moment(sx, Y(high))}<path class="axis" d="M0 ${H}H${W}"/>${names(o.names, (i) => X(i + (o.stepped ? 0.5 : 0)), o.chosen)}`);
  }

  /** A ranking: a bar a row in one colour, its light along the scale, the line at its value. */
  function ranking(o) {
    const top = o.top || Math.max(...o.rows.map((r) => r.value)) || 1;
    return `<div class="rank">${o.rows.map((r) => `<span>${r.name}</span><span class="rank-bar"><i class="lit-${o.family || 'navy'}" style="--share:${Math.max(0.004, r.value / top).toFixed(4)}"></i>${r.said || r.value}</span>`).join('')}</div>`;
  }

  /** A whole split into its parts, side by side, each lit from its left. */
  const split = (o) => `<div class="split" role="img" aria-label="${o.label || ''}">${o.parts.filter((p) => p.value > 0).map((p) => `<i class="lit-${p.family}" style="flex:${p.value} 1 0"></i>`).join('')}</div>`;

  /** A ring: each part lit from where it starts, clockwise, as a bar is, 2 px apart, the whole in the middle. */
  function ring(o) {
    const parts = o.parts.filter((p) => p.value > 0).map((p) => `${p.family} ${p.value}`).join(',');
    return `<div class="ring-chart" role="img" aria-label="${o.label || ''}" data-parts="${parts}"><b>${o.said || ''}<small>${o.note || ''}</small></b></div>`;
  }

  /** A scale: how much of a limit is used. A tick for every 2%, longer at every 10%, lit up to the value, a light line there. */
  function scale(o) {
    const at = Math.max(0, Math.min(1, o.value / o.limit)), said = o.format || ((v) => v.toLocaleString('en-US'));
    const ticks = Array.from({ length: 51 }, (_, k) => `<rect x="${k * 2}%" y="${k % 5 ? 12 : 4}" width="1.5" height="${k % 5 ? 16 : 24}"${k % 5 ? '' : ' class="long"'}${k / 50 <= at + 1e-6 ? ` style="fill:${light(o.family || 'olive', 1 - 0.5 * k / 50)}"` : ''}/>`).join('');
    return `<div class="scale" role="img" aria-label="${o.label || `${Math.round(at * 100)}% of ${said(o.limit)}`}"><svg class="scale-ticks">${ticks}<rect class="at" x="${f(at * 100)}%" width="2.5" height="32"/></svg>`
      + `<div class="scale-names"><span>0</span><span>${said(o.limit / 2)}</span><span>${said(o.limit)}</span></div></div>`;
  }

  /*
   * The light with its grain. Nova.grain(scope) paints what `scope` holds: .ystack, .rank-bar and .split over their plain light in nova.css, and
   * what is drawn above (.plot, .ring-chart). Each is painted once, at its very size, and again only when its size changes, so nothing moves and
   * nothing runs. Nova.init calls it; call it again for charts put in later. The brightest specks reach soft yellow, never black and never white.
   */
  const yellow = [255, 224, 142];
  /** Even chances, the same each time for the same row. */
  function dice(row) {
    let seed = (row + 1) * 7919;
    return () => { seed = (seed + 0x6D2B79F5) | 0; let k = Math.imul(seed ^ seed >>> 15, 1 | seed); k = k + Math.imul(k ^ k >>> 7, 61 | k) ^ k; return ((k ^ k >>> 14) >>> 0) / 4294967296; };
  }
  /** Fills a picture w by h in one colour. `at(x, y)` tells where a pixel is: null, outside; { along } from 0 where a bar starts to 1 where its axis ends,
   *  dark toward there by the colour's own steps; or { left } from 1 at a line to 0 where its light has scattered away, only fewer specks and never
   *  a darker colour; `glow` how near the chosen moment it is and `dim` how much of the light there is, from 0 to 1. `edge`: the thin line at a value. `cover`: how much of the pixel is in, for a smooth edge. */
  function spray(w, h, mine, at, turn) {
    const full = Math.max(...mine) > 195 ? .9 : 1; // the palest let down a little
    const steps = [...[.1, .17, .36, .74 * full, full].map((k) => mine.map((x) => x * k)), mine.map((x, i) => x * .6 + yellow[i] * .4), yellow, yellow];
    const canvas = Object.assign(document.createElement('canvas'), { width: w, height: h }), pen = canvas.getContext('2d'), out = pen.createImageData(w, h);
    for (let row = 0; row < (turn ? w : h); row++) {
      const chance = dice(row);
      let speck = 0;
      for (let i = 0; i < (turn ? h : w); i++) {
        const x = turn ? row : i, y = turn ? h - 1 - i : row, p = at(x, y);
        if (!p) continue;
        speck = chance() < .05 ? chance() : speck * .45;
        const dot = (y * w + x) * 4;
        let there = 1, inks = mine;
        if (p.left != null) {
          const glow = p.glow || 0, much = p.dim * (.62 + .75 * glow) * Math.pow(p.left, 2.4 - .2 * glow), glint = (speck * .5 + glow * .3 * p.left) * p.left;
          there = Math.min(.95, much * (.35 + .25 * glow)) + (chance() < much * .8 ? (.6 - .25 * glow) * (.45 + .55 * p.left) : 0);
          inks = mine.map((c, k) => c + (yellow[k] - c) * glint);
        } else if (!p.edge) {
          const light = 14 * (.05 + .265 * Math.pow(1 - Math.max(0, Math.min(1, p.along)), 1.25)), grain = chance() + chance() + chance() - 1.5;
          const v = Math.min(6.9, Math.max(0, light + grain * .55 + speck * 1.5 * light / 4.4)), n = v | 0;
          inks = steps[n].map((c, k) => c + (steps[n + 1][k] - c) * (v - n));
        }
        out.data.set(inks, dot);
        out.data[dot + 3] = 255 * there * (p.cover == null ? 1 : p.cover);
      }
    }
    pen.putImageData(out, 0, 0);
    return canvas;
  }
  /** The canvas an element keeps for its light, sized and empty; none if what it shows (`key`) is painted already. */
  function easel(el, w, h, key) {
    const canvas = el.querySelector('canvas') || el.insertBefore(document.createElement('canvas'), el.firstChild);
    if (!w || !h || canvas.painted === (key = `${w} ${h} ${key}`)) return null;
    canvas.painted = key; canvas.width = w; canvas.height = h;
    return canvas.getContext('2d');
  }
  const thin = (px) => Math.max(1, Math.round(1.5 * px)); // the line at a value

  /** A bar of .ystack, .rank-bar or .split. */
  function paintBar(el, w, h) {
    const kind = el.className.match(/lit-(\w+)/), pen = kind && easel(el, w, h, `${kind[1]} ${el.getAttribute('style')}`);
    if (!pen) return;
    const its = (name, or) => parseFloat(getComputedStyle(el).getPropertyValue(name)) || or, up = !!el.closest('.ystack'), long = up ? h : w;
    // the stretch of the axis' light this bar shows, from 0 to 1
    let from = 0, all = 1;
    if (up) { const foot = its('--foot', 0), reach = its('--head', 88) - foot; from = (its('--at', 0) - foot) / reach; all = h / (el.parentNode.clientHeight * h / (el.clientHeight || 1)) * 100 / reach; }
    else if (el.closest('.rank-bar')) all = its('--share', 1);
    const line = long - thin(root.devicePixelRatio || 1);
    pen.drawImage(spray(w, h, rgb(lamp(kind[1])), (x, y) => { const i = up ? h - 1 - y : x; return { along: from + all * i / long, edge: i >= line }; }, up), 0, 0);
  }

  /** What is drawn: every .spray of a .plot, under its lines and words. */
  function paintPlot(el, w, h) {
    const shapes = Array.from(el.querySelectorAll('.spray')), pen = easel(el, w, h, shapes.map((s) => s.getAttribute('d') + s.dataset.family + s.dataset.near).join());
    if (!pen) return;
    const k = w / W, zero = 14 * k; // px a unit, and where the drawing's 0 is
    const cut = shapes.map((s) => { // each shape, whole, and where it starts and ends in every column
      const c = Object.assign(document.createElement('canvas'), { width: w, height: h }), p = c.getContext('2d', { willReadFrequently: true }), top = new Int32Array(w).fill(-1), foot = new Int32Array(w);
      p.setTransform(k, 0, 0, k, 0, zero); p.fill(new Path2D(s.getAttribute('d')));
      const px = p.getImageData(0, 0, w, h).data;
      for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) if (px[(y * w + x) * 4 + 3] > 8) { if (top[x] < 0) top[x] = y; foot[x] = y; }
      return { c, top, foot };
    });
    shapes.forEach((s, n) => {
      const { kind, family } = s.dataset, num = (name) => +s.dataset[name] * k, { c, top, foot } = cut[n], reach = num('reach');
      let at;
      if (kind === 'bar') { const z = num('zero') + zero; at = (x, y) => (top[x] < 0 || y < top[x] || y > foot[x] ? null : { along: Math.abs(y - z) / reach }); }
      else {
        // beside other lines, no farther than the next one under it, so two colours never mix
        const end = Array.from(top, (t, x) => (s.dataset.alone ? Math.min(foot[x], ...cut.map((o) => o.top[x]).filter((o) => o > t)) : foot[x]));
        // where two lines cross, one light turns into the other speck by speck, half and half at the crossing, never at an edge (steps have their own edges)
        const dim = new Float32Array(w).fill(1), past = new Float32Array(w), wide = 34 * k; // of its light: over the next line, and under it
        if (s.dataset.alone) for (const o of cut) for (let x = 1; o.top !== top && x < w; x++) {
          const a = top[x - 1] - o.top[x - 1], b = top[x] - o.top[x];
          if (Math.min(top[x - 1], o.top[x - 1], top[x], o.top[x]) < 0 || Math.max(Math.abs(a), Math.abs(b)) > 4 * k || a * b > 0 || (!a && !b)) continue;
          for (let i = Math.max(0, Math.ceil(x - wide)); i < Math.min(w, x + wide); i++) { const u = Math.abs(i - x) / wide; const own = .5 + .5 * u * u * (3 - 2 * u); if (top[i] < o.top[i]) past[i] = Math.max(past[i], 1 - own); else dim[i] = Math.min(dim[i], own); }
        }
        const glow = s.dataset.near ? (x) => Math.exp(-(((x - num('near')) / (60 * k)) ** 2)) : () => 0;
        at = (x, y) => (top[x] < 0 || y < top[x] || y > (past[x] ? foot[x] : end[x]) ? null : { left: Math.max(0, 1 - (y - top[x]) / Math.max(1, Math.min(reach || Infinity, foot[x] - top[x]))), glow: glow(x), dim: y > end[x] ? past[x] : dim[x] });
      }
      const lit = spray(w, h, rgb(lamp(family)), at, kind === 'bar'), p = lit.getContext('2d');
      p.globalCompositeOperation = 'destination-in'; p.drawImage(c, 0, 0);
      pen.drawImage(lit, 0, 0);
    });
    el.classList.add('painted');
  }

  /** A ring: 25.5 px thick of its 142 across. The gaps are as wide at the rim as inside, and so are the lines that end the parts. */
  function paintRing(el, w, h) {
    const pen = easel(el, w, h, el.dataset.parts);
    if (!pen) return;
    const parts = el.dataset.parts.split(',').map((p) => p.split(' ')), sum = parts.reduce((s, p) => s + +p[1], 0), k = w / 142, o = w / 2, rim = o, hole = 45.5 * k;
    const half = parts.length > 1 ? k : 0, line = thin(k), TURN = 2 * Math.PI, clamp = (v) => Math.max(0, Math.min(1, v));
    let from = 0;
    parts.forEach(([family, value]) => {
      const a = from, b = from += value / sum * TURN;
      // how far a point is from the straight side at an angle, clockwise of it; far, if it's on the ring's other side
      const past = (angle, x, y) => (x * Math.sin(angle) - y * Math.cos(angle) > 0 ? x * Math.cos(angle) + y * Math.sin(angle) : Infinity);
      pen.drawImage(spray(w, h, rgb(lamp(family)), (px, py) => {
        const x = px + .5 - o, y = py + .5 - o, r = Math.hypot(x, y);
        if (r > rim + 1 || r < hole - 1) return null;
        const q = (Math.atan2(x, -y) + TURN) % TURN;
        const s = past(a, x, y), e = -past(b, x, y), inside = q >= a && q < b;
        if (!inside) return null;
        const start = s === Infinity ? half + 1 : s, end = e === -Infinity ? half + line + 1 : e;
        const cover = clamp(rim - r + .5) * clamp(r - hole + .5) * (half ? clamp(start - half + .5) * clamp(end - half + .5) : 1);
        return cover ? { along: (q - a) / (b - a), edge: half && end < half + line, cover } : null;
      }), 0, 0);
    });
  }

  const seen = new WeakSet();
  const sized = root.ResizeObserver && new ResizeObserver((all) => {
    const px = root.devicePixelRatio || 1;
    for (const { target, contentRect: r } of all) (target.matches('.plot') ? paintPlot : target.matches('.ring-chart') ? paintRing : paintBar)(target, Math.round(r.width * px), Math.round(r.height * px));
  });
  function grain(scope) {
    if (!sized) return; // the plain light
    (scope || document).querySelectorAll(':is(.ystack, .rank-bar, .split) i[class*="lit-"], .plot, .ring-chart').forEach((el) => { if (!seen.has(el)) { seen.add(el); sized.observe(el); } });
  }
  Object.assign(root.Nova, { grain, diverge, area, stackedArea, lines, ranking, split, ring, scale, swatch });
})(typeof window !== 'undefined' ? window : globalThis);
